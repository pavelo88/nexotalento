import { NextRequest, NextResponse } from "next/server";
import { handleLeadSubmission } from "../../../server/lead-handler";

export const runtime = "nodejs";

export async function POST(req: NextRequest): Promise<NextResponse> {
  return handleLeadSubmission(req);
}
