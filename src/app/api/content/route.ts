import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SITE_CONTENT_PATH = path.join(process.cwd(), "data", "site-content.json");

export async function GET(): Promise<NextResponse> {
  try {
    if (fs.existsSync(SITE_CONTENT_PATH)) {
      const data = fs.readFileSync(SITE_CONTENT_PATH, "utf-8");
      return NextResponse.json(JSON.parse(data));
    }
    return NextResponse.json({ hero: {}, contact: {}, vacancies: [] });
  } catch (error) {
    console.error("[API /content] Error leyendo configuración pública:", error);
    return NextResponse.json(
      { error: "Error leyendo configuración pública del sitio." },
      { status: 500 }
    );
  }
}
