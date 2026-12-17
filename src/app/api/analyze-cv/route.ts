import { NextRequest, NextResponse } from "next/server";
import {
  hasEnoughLocalProfileData,
  parseCvText,
} from "../../../features/profiles/cvTextParser";
import { extractPdfData } from "../../../features/profiles/cvExtraction";
import {
  checkRateLimit,
  generateAIResponse,
  getGenAI,
  sanitizeInput,
} from "../../../server/api-helpers";

export const runtime = "nodejs";

const MAX_CV_FILE_BYTES = 3.5 * 1024 * 1024;
const CV_IMAGE_MIME_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

type CvVisionSource = { base64: string; mimeType: string };
type CvExtraction =
  | { text: string; photoDataUrl?: string }
  | { vision: CvVisionSource }
  | { status: number; error: string };

async function extractCvFile(sourceFile: unknown): Promise<CvExtraction> {
  if (
    !sourceFile ||
    typeof sourceFile !== "object" ||
    !("base64" in sourceFile) ||
    typeof sourceFile.base64 !== "string"
  ) {
    return {
      status: 400,
      error: "Envía el contenido del archivo en sourceFile.base64.",
    };
  }

  const file = sourceFile as { base64: string; mimeType?: unknown };
  const base64 = file.base64.trim().replace(/^data:[^,;]*;base64,/i, "");
  if (base64.length > Math.ceil(MAX_CV_FILE_BYTES / 3) * 4) {
    return { status: 413, error: "El archivo supera el límite de 3,5 MB." };
  }
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(base64)) {
    return {
      status: 400,
      error: "El contenido del archivo no es Base64 válido.",
    };
  }

  const buffer = Buffer.from(base64, "base64");
  const canonicalBase64 = buffer.toString("base64");
  if (
    base64 !== canonicalBase64 &&
    base64 !== canonicalBase64.replace(/=+$/, "")
  ) {
    return {
      status: 400,
      error: "El contenido del archivo no es Base64 válido.",
    };
  }
  if (buffer.length > MAX_CV_FILE_BYTES) {
    return { status: 413, error: "El archivo supera el límite de 3,5 MB." };
  }

  const mimeType =
    typeof file.mimeType === "string" ? file.mimeType.toLowerCase() : "";
  if (CV_IMAGE_MIME_TYPES.has(mimeType)) {
    return { vision: { base64, mimeType } };
  }

  const isPdf = buffer.subarray(0, 1024).includes("%PDF-");
  const isZip = buffer
    .subarray(0, 4)
    .equals(Buffer.from([0x50, 0x4b, 0x03, 0x04]));
  if (!isPdf && !isZip) {
    return {
      status: 415,
      error:
        "El formato no es compatible. Usa un archivo PDF, DOCX o imagen JPG, PNG o WEBP.",
    };
  }

  let text: string;
  try {
    if (isPdf) {
      const extractedPdf = await extractPdfData(new Uint8Array(buffer));
      const cleanText = sanitizeInput(extractedPdf.text);
      if (cleanText.length < 20) {
        return {
          status: 422,
          error:
            "El archivo no contiene suficiente texto extraíble. Si es un escaneo, usa un PDF con texto seleccionable o pega el texto del CV.",
        };
      }
      return {
        text: cleanText,
        ...(extractedPdf.photoDataUrl
          ? { photoDataUrl: extractedPdf.photoDataUrl }
          : {}),
      };
    }
    const { default: mammoth } = await import("mammoth");
    text = (await mammoth.extractRawText({ buffer })).value;
  } catch (error) {
    if (error instanceof Error && error.name === "PasswordException") {
      return {
        status: 422,
        error:
          "El PDF está protegido. Quita la contraseña o pega el texto del CV.",
      };
    }
    return {
      status: 422,
      error: `No se pudo leer el ${isPdf ? "PDF" : "DOCX"}. Comprueba que el archivo se abra correctamente o pega el texto del CV.`,
    };
  }

  const cleanText = sanitizeInput(text);
  if (cleanText.length < 20) {
    return {
      status: 422,
      error:
        "El archivo no contiene suficiente texto extraíble. Si es un escaneo, usa un PDF con texto seleccionable o pega el texto del CV.",
    };
  }
  return { text: cleanText };
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const rateLimited = checkRateLimit(req, "analyze-cv", 20, 60 * 1000);
  if (rateLimited) return rateLimited;

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: "El cuerpo de la solicitud debe ser JSON válido." },
      { status: 400 }
    );
  }

  try {
    const { sourceFile, cvText: rawCvText, targetRole: rawTargetRole } = body;
    const manualText = sanitizeInput(rawCvText);
    const extracted =
      sourceFile == null ? undefined : await extractCvFile(sourceFile);
    const cvText =
      extracted && "text" in extracted ? extracted.text : manualText;
    const vision =
      extracted && "vision" in extracted ? extracted.vision : undefined;

    if (!vision && cvText.length < 20) {
      if (extracted && "error" in extracted) {
        return NextResponse.json(
          { error: extracted.error },
          { status: extracted.status }
        );
      }
      return NextResponse.json(
        {
          error:
            "Adjunta un PDF, DOCX o imagen, o pega al menos 20 caracteres del CV.",
        },
        { status: 400 }
      );
    }

    const targetRole =
      sanitizeInput(rawTargetRole) || "Posición Ejecutiva / Tech";
    const localProfile = parseCvText(cvText);
    const extractedPhoto =
      extracted && "photoDataUrl" in extracted
        ? extracted.photoDataUrl
        : undefined;

    if (!vision && hasEnoughLocalProfileData(localProfile)) {
      const wordCount = cvText.split(/\s+/).length;
      const isTech =
        /javascript|typescript|react|python|java|cloud|aws|devops|backend|frontend|ai|data/i.test(
          cvText
        );
      const isDirector =
        /director|gerente|head of|vp|chief|cfo|cto|cmo|ceo|liderazgo/i.test(
          cvText
        );
      return NextResponse.json({
        candidateName: localProfile.candidateName,
        headline: localProfile.headline,
        seniorityLevel: isDirector
          ? "Director / C-Level (+10 años)"
          : isTech
            ? "Senior Tech Specialist (6-9 años)"
            : "Senior Professional (5-8 años)",
        fitScore: Math.min(94, Math.max(78, Math.round(75 + wordCount / 40))),
        recommendedRoles: localProfile.headline ? [localProfile.headline] : [],
        executiveSummary: localProfile.executiveSummary,
        experience: localProfile.experience,
        education: localProfile.education,
        skills: localProfile.skills,
        contact: localProfile.contact,
        ...(extractedPhoto ? { photoDataUrl: extractedPhoto } : {}),
        provider: "local",
      });
    }

    const systemPrompt = `Actúa como Director de Selección y Headhunter Sénior de Nexo Talento en España.
Analiza el siguiente CV para la posición objetivo "${targetRole}".
Aplica los criterios de selección de 2026 (Metodología STAR, adecuación a bandas salariales de España, competencias de liderazgo, brechas formativas y compliance con la Directiva UE de Transparencia).
Devuelve EXCLUSIVAMENTE un JSON válido con: candidateName, headline, seniorityLevel, fitScore, marketSalaryEstimate, strengths, growthAreas, recommendedRoles, executiveSummary, experience, education, skills, contact.`;

    let aiResult: {
      text: string;
      provider: "gemini" | "nvidia" | "openai" | "heuristic";
    };

    if (vision) {
      const ai = getGenAI();
      if (!ai) {
        return NextResponse.json(
          {
            error:
              "El análisis de imágenes no está disponible temporalmente. Inténtalo de nuevo en unos minutos.",
          },
          { status: 503 }
        );
      }
      try {
        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: `${systemPrompt}\n\nExtrae el nombre y la información visible de la imagen. No inventes datos.`,
                },
                {
                  inlineData: {
                    mimeType: vision.mimeType,
                    data: vision.base64,
                  },
                },
              ],
            },
          ],
          config: { responseMimeType: "application/json" },
        });
        aiResult = { text: response.text || "", provider: "gemini" };
      } catch (error) {
        console.warn("Gemini no pudo analizar la imagen:", error);
        return NextResponse.json(
          {
            error:
              "No se pudo analizar la imagen en este momento. Inténtalo de nuevo.",
          },
          { status: 503 }
        );
      }
    } else {
      aiResult = await generateAIResponse(
        systemPrompt,
        `CV a evaluar:\n"""\n${cvText}\n"""`,
        true
      );
    }

    if (aiResult.text) {
      try {
        const cleanJson = aiResult.text
          .trim()
          .replace(/^```json\s*/, "")
          .replace(/\s*```$/, "");
        const parsed = JSON.parse(cleanJson) as Record<string, unknown>;
        return NextResponse.json({
          ...parsed,
          ...(extractedPhoto ? { photoDataUrl: extractedPhoto } : {}),
          provider: aiResult.provider,
        });
      } catch (parseErr) {
        console.warn("Fallo al parsear JSON devuelto por AI:", parseErr);
      }
    }

    const parsedProfile = parseCvText(cvText);
    const wordCount = cvText.split(/\s+/).length;
    const isTech =
      /javascript|typescript|react|python|java|cloud|aws|devops|backend|frontend|ai|data/i.test(
        cvText
      );
    const isDirector =
      /director|gerente|head of|vp|chief|cfo|cto|cmo|ceo|liderazgo/i.test(
        cvText
      );

    return NextResponse.json({
      candidateName: parsedProfile.candidateName || "Candidato Evaluado",
      headline: parsedProfile.headline,
      seniorityLevel: isDirector
        ? "Director / C-Level (+10 años)"
        : isTech
          ? "Senior Tech Specialist (6-9 años)"
          : "Senior Professional (5-8 años)",
      fitScore: Math.min(94, Math.max(78, Math.round(75 + wordCount / 40))),
      marketSalaryEstimate: isDirector
        ? "85.000 € - 130.000 € + 25% Variable"
        : isTech
          ? "65.000 € - 90.000 € Bruto Anual"
          : "55.000 € - 75.000 € Bruto Anual",
      strengths: [
        "Sólida trayectoria profesional con experiencia demostrada en el sector",
        "Capacidad probada de gestión y orientación a consecución de objetivos",
        "Competencias adaptadas a las demandas del mercado laboral español 2026",
      ],
      growthAreas: [
        "Cuantificar con mayor precisión los logros en términos de EBITDA, facturación y ahorro",
        "Estructurar las experiencias bajo el formato STAR para entrevistas de Executive Search",
        "Destacar certificaciones clave y proyectos de transformación digital",
      ],
      recommendedRoles: parsedProfile.headline
        ? [parsedProfile.headline]
        : isDirector
          ? [
              "Director de Operaciones",
              "Chief Technology Officer (CTO)",
              "Director de Unidad de Negocio",
            ]
          : isTech
            ? [
                "Tech Lead / Engineering Manager",
                "Senior Cloud Architect",
                "Lead Software Engineer",
              ]
            : [
                "Head of Department",
                "Senior Project Manager",
                "Business Development Lead",
              ],
      executiveSummary:
        parsedProfile.executiveSummary ||
        "El perfil presenta una base técnica y ejecutiva sólida. Recomendamos reforzar las métricas cuantificables de impacto para maximizar la claridad del perfil profesional.",
      experience: parsedProfile.experience,
      education: parsedProfile.education,
      skills: parsedProfile.skills,
      contact: parsedProfile.contact,
      ...(extractedPhoto ? { photoDataUrl: extractedPhoto } : {}),
      provider: "heuristic",
    });
  } catch (error) {
    console.error("Error en /api/analyze-cv:", error);
    return NextResponse.json(
      { error: "Error analizando el CV." },
      { status: 500 }
    );
  }
}
