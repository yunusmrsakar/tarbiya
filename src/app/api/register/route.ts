import { NextRequest, NextResponse } from "next/server";
import { addRegistration } from "@/lib/db";
import { randomUUID } from "crypto";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      studentName,
      parentName,
      email,
      phone,
      age,
      grade,
      emergencyContact,
      emergencyPhone,
    } = body;

    if (!studentName || !parentName || !email || !phone || !age || !emergencyContact || !emergencyPhone) {
      return NextResponse.json(
        { error: "All required fields must be provided" },
        { status: 400 }
      );
    }

    addRegistration({
      id: randomUUID(),
      studentName,
      parentName,
      email,
      phone,
      age,
      grade: grade || "",
      emergencyContact,
      emergencyPhone,
      registeredAt: new Date().toISOString(),
      paymentStatus: "pending",
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
