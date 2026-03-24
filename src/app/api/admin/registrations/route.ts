import { NextRequest, NextResponse } from "next/server";
import { getRegistrations } from "@/lib/db";

export async function GET(request: NextRequest) {
  const password = request.headers.get("x-admin-password");

  if (password !== (process.env.ADMIN_PASSWORD || "admin123")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const registrations = getRegistrations();
  return NextResponse.json(registrations);
}
