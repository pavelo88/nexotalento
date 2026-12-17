import { NextRequest, NextResponse } from "next/server";
import { createTrackingEvent } from "../../../server/firestore-repository";
import { checkRateLimit, sanitizeInput } from "../../../server/api-helpers";

export const runtime = "nodejs";

export async function POST(req: NextRequest): Promise<NextResponse> {
  const rateLimited = checkRateLimit(req, "events", 60, 60 * 1000);
  if (rateLimited) return rateLimited;

  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const eventName = sanitizeInput(body.eventName, 80);

  if (!eventName) {
    return NextResponse.json({ error: "Evento inválido." }, { status: 400 });
  }

  try {
    await createTrackingEvent({
      eventName,
      category: sanitizeInput(body.category, 80) || "General",
      label: sanitizeInput(body.label, 160),
      path: sanitizeInput(body.path, 200) || "/",
      jobId: sanitizeInput(body.jobId, 100) || undefined,
      jobTitle: sanitizeInput(body.jobTitle, 160) || undefined,
      leadType: sanitizeInput(body.leadType, 80) || undefined,
    });
    return NextResponse.json({ success: true }, { status: 202 });
  } catch {
    return NextResponse.json({ success: false }, { status: 202 });
  }
}
