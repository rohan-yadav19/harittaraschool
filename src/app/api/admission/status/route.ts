import { NextResponse } from "next/server";
import { getApplicantFromToken } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  const applicant = await getApplicantFromToken(request.headers.get("authorization"));
  if (!applicant) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  const full = await prisma.applicant.findUnique({
    where: { id: applicant.id },
    select: { id: true, name: true, email: true, phone: true, grade: true, message: true, status: true, createdAt: true },
  });
  if (!full) return NextResponse.json({ error: "Not found." }, { status: 404 });
  return NextResponse.json(full);
}
