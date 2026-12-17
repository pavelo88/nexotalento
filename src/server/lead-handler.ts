import fs from "fs";
import path from "path";
import nodemailer from "nodemailer";
import { NextRequest, NextResponse } from "next/server";
import { createLead } from "./firestore-repository";
import { checkRateLimit, sanitizeAttribution, sanitizeInput } from "./api-helpers";

function createMailTransporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.hostinger.com",
    port: Number(process.env.SMTP_PORT) || 465,
    secure: process.env.SMTP_SECURE !== "false",
    auth: {
      user: process.env.SMTP_USER || "",
      pass: process.env.SMTP_PASS || "",
    },
    tls: { rejectUnauthorized: false },
  });
}

export async function handleLeadSubmission(req: NextRequest): Promise<NextResponse> {
  const rateLimited = checkRateLimit(req, "contact-leads", 3, 15 * 60 * 1000);
  if (rateLimited) return rateLimited;

  try {
    const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
    const name = sanitizeInput(body.name) || "Sin nombre";
    const email = sanitizeInput(body.email) || "Sin email";
    const phone = sanitizeInput(body.phone) || "Sin teléfono";
    const company = sanitizeInput(body.company) || "Sin empresa";
    const role = sanitizeInput(body.role) || "Sin cargo especificado";
    const serviceType = sanitizeInput(body.serviceType) || "Consulta General";
    const message = sanitizeInput(body.message) || "Sin mensaje";
    const source = sanitizeInput(body.source, 200) || "Formulario web";
    const leadType = sanitizeInput(body.leadType, 80) || "contact";
    const attribution = sanitizeAttribution(body.attribution);

    const leadId = await createLead({
      name,
      email,
      phone,
      company,
      role,
      serviceType,
      message,
      source,
      leadType,
      attribution,
    });
    const createdAt = new Date().toISOString();

    const newLead = {
      id: leadId,
      createdAt,
      name,
      email,
      phone,
      company,
      role,
      serviceType,
      message,
      source,
      attribution,
    };
    console.info("[Lead] Registrado en Firebase.", { leadId, source });

    if (
      process.env.NODE_ENV !== "production" &&
      process.env.ALLOW_LEGACY_LEADS_JSON === "true"
    ) {
      try {
        const dataDir = path.join(process.cwd(), "data");
        if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
        const leadsFile = path.join(dataDir, "leads.json");
        let existingLeads: unknown[] = [];
        if (fs.existsSync(leadsFile)) {
          try {
            existingLeads = JSON.parse(fs.readFileSync(leadsFile, "utf-8"));
          } catch {
            existingLeads = [];
          }
          if (!Array.isArray(existingLeads)) existingLeads = [];
        }
        existingLeads.unshift(newLead);
        fs.writeFileSync(leadsFile, JSON.stringify(existingLeads, null, 2), "utf-8");
      } catch (fsErr) {
        console.warn("[Backup] No se pudo escribir en data/leads.json:", fsErr);
      }
    }

    const toEmail = process.env.CONTACT_TO_EMAIL || "info@nexotalento.com";
    const smtpUser = process.env.SMTP_USER || "";
    const asyncTasks: Promise<unknown>[] = [];

    if (smtpUser) {
      const transporter = createMailTransporter();
      const notifHtml = `
        <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:auto;background:#0f172a;color:#e2e8f0;border-radius:12px;overflow:hidden">
          <div style="background:linear-gradient(135deg,#082041,#00A9A3);padding:24px 28px">
            <h1 style="margin:0;font-size:20px;color:#fff">🎯 Nuevo Lead — Nexo Talento</h1>
            <p style="margin:4px 0 0;font-size:13px;color:rgba(255,255,255,.75)">${createdAt}</p>
          </div>
          <div style="padding:24px 28px">
            <table style="width:100%;border-collapse:collapse;font-size:13px">
              <tr><td style="padding:8px 0;border-bottom:1px solid #1e293b;color:#94a3b8;width:35%">ID Lead</td><td style="padding:8px 0;border-bottom:1px solid #1e293b;font-weight:bold">${leadId}</td></tr>
              <tr><td style="padding:8px 0;border-bottom:1px solid #1e293b;color:#94a3b8">Nombre</td><td style="padding:8px 0;border-bottom:1px solid #1e293b">${name}</td></tr>
              <tr><td style="padding:8px 0;border-bottom:1px solid #1e293b;color:#94a3b8">Email</td><td style="padding:8px 0;border-bottom:1px solid #1e293b">${email}</td></tr>
              <tr><td style="padding:8px 0;border-bottom:1px solid #1e293b;color:#94a3b8">Teléfono</td><td style="padding:8px 0;border-bottom:1px solid #1e293b">${phone}</td></tr>
              <tr><td style="padding:8px 0;border-bottom:1px solid #1e293b;color:#94a3b8">Empresa</td><td style="padding:8px 0;border-bottom:1px solid #1e293b">${company}</td></tr>
              <tr><td style="padding:8px 0;border-bottom:1px solid #1e293b;color:#94a3b8">Servicio</td><td style="padding:8px 0;border-bottom:1px solid #1e293b">${serviceType}</td></tr>
              <tr><td style="padding:8px 0;border-bottom:1px solid #1e293b;color:#94a3b8">Cargo</td><td style="padding:8px 0;border-bottom:1px solid #1e293b">${role}</td></tr>
              <tr><td style="padding:8px 0;color:#94a3b8">Mensaje</td><td style="padding:8px 0">${message}</td></tr>
            </table>
          </div>
          <div style="padding:16px 28px;background:#0b1526;font-size:11px;color:#475569">
            Enviado desde <strong>www.nexotalento.com</strong>
          </div>
        </div>`;

      asyncTasks.push(
        transporter
          .sendMail({
            from: `"Nexo Talento Web" <${smtpUser}>`,
            to: toEmail,
            subject: `🎯 Nuevo Lead: ${name} — ${serviceType}`,
            html: notifHtml,
            replyTo: email,
          })
          .catch((mailErr) =>
            console.error("[Email] Error enviando notificación:", mailErr)
          )
      );

      if (email && email.includes("@") && email !== "Sin email") {
        const ackHtml = `
          <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:auto;background:#f8fafc;color:#0f172a;border-radius:12px;overflow:hidden;border:1px solid #e2e8f0">
            <div style="background:linear-gradient(135deg,#082041,#00A9A3);padding:28px">
              <h1 style="margin:0;font-size:20px;color:#fff">Hola, ${name} 👋</h1>
              <p style="margin:6px 0 0;color:rgba(255,255,255,.85);font-size:14px">Hemos recibido tu solicitud en Nexo Talento</p>
            </div>
            <div style="padding:28px">
              <p style="font-size:15px;line-height:1.7">Gracias por contactar con nosotros. Un <strong>Senior Talent Partner</strong> revisará tu información y se pondrá en contacto contigo en un plazo máximo de <strong>24 horas hábiles</strong>.</p>
              <div style="background:#f0f9ff;border-left:4px solid #00A9A3;border-radius:6px;padding:16px;margin:20px 0">
                <p style="margin:0;font-size:13px;font-weight:bold;color:#082041">Tu solicitud en resumen:</p>
                <ul style="margin:8px 0 0;padding-left:18px;font-size:13px;color:#334155;line-height:1.8">
                  <li><strong>Servicio:</strong> ${serviceType}</li>
                  <li><strong>Posición / Perfil:</strong> ${role}</li>
                  ${message !== "Sin mensaje" ? `<li><strong>Tu mensaje:</strong> ${message}</li>` : ""}
                </ul>
              </div>
              <p style="font-size:13px;color:#475569">Si necesitas respuesta inmediata, puedes contactarnos directamente por WhatsApp:</p>
              <a href="https://wa.me/34614143763" style="display:inline-block;background:#25d366;color:#fff;font-weight:bold;padding:12px 24px;border-radius:8px;text-decoration:none;font-size:14px">💬 WhatsApp Directo</a>
            </div>
            <div style="padding:16px 28px;background:#f1f5f9;font-size:11px;color:#64748b;text-align:center">
              © ${new Date().getFullYear()} Nexo Talento Consultores S.L. — info@nexotalento.com
            </div>
          </div>`;

        asyncTasks.push(
          transporter
            .sendMail({
              from: `"Nexo Talento" <${smtpUser}>`,
              to: email,
              subject: `✅ Recibimos tu solicitud, ${name} — Nexo Talento`,
              html: ackHtml,
              replyTo: toEmail,
            })
            .catch((ackErr) =>
              console.error("[Email] Error enviando acuse de recibo:", ackErr)
            )
        );
      }
    }

    await Promise.allSettled(asyncTasks);

    return NextResponse.json({
      success: true,
      message: "Lead registrado, email enviado y guardado con éxito.",
      leadId,
    });
  } catch (error) {
    console.error("Error procesando contacto:", error);
    return NextResponse.json(
      { error: "Error registrando el contacto." },
      { status: 500 }
    );
  }
}
