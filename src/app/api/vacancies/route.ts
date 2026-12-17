import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { INITIAL_JOBS } from "../../../data/jobsData";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SITE_CONTENT_PATH = path.join(process.cwd(), "data", "site-content.json");

export async function GET(): Promise<NextResponse> {
  try {
    if (fs.existsSync(SITE_CONTENT_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(SITE_CONTENT_PATH, "utf-8")) as {
        vacancies?: unknown;
      };
      if (Array.isArray(parsed.vacancies) && parsed.vacancies.length > 0) {
        return NextResponse.json(parsed.vacancies);
      }
    }
    return NextResponse.json(INITIAL_JOBS);
  } catch (error) {
    console.error("[API /vacancies] Error leyendo vacantes:", error);
    return NextResponse.json(
      { error: "Error leyendo vacantes del sitio." },
      { status: 500 }
    );
  }
}
