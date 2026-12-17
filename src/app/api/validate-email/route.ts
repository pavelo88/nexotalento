import { NextRequest, NextResponse } from "next/server";
import { validateRealEmail } from "../../../server/emailValidator";
import { checkRateLimit } from "../../../server/api-helpers";

export const runtime = "nodejs";

export async function POST(req: NextRequest): Promise<NextResponse> {
  const rateLimited = checkRateLimit(req, "validate-email", 30, 60 * 1000);
  if (rateLimited) return rateLimited;

  try {
    const body = (await req.json().catch(() => ({}))) as { email?: unknown };
    const { email } = body;

    if (!email || typeof email !== "string") {
      return NextResponse.json(
        { valid: false, error: "El correo electrónico es requerido." },
        { status: 400 }
      );
    }

    const result = await validateRealEmail(email);
    if (!result.valid) {
      return NextResponse.json(result, { status: 422 });
    }
    return NextResponse.json(result);
  } catch (err) {
    console.error("[EmailValidator] Error validando correo:", err);
    return NextResponse.json(
      { valid: false, error: "Error interno al validar el correo." },
      { status: 500 }
    );
  }
}
