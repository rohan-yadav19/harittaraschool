import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  phone: z.string().optional(),
  grade: z.string().optional(),
  message: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }
    const { name, email, password, phone, grade, message } = parsed.data;

    const existing = await prisma.applicant.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "An enquiry with this email already exists." },
        { status: 409 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const applicant = await prisma.applicant.create({
      data: {
        name,
        email,
        password: hashedPassword,
        phone: phone ?? null,
        grade: grade ?? null,
        message: message ?? null,
        status: "Pending",
      },
      select: { id: true, email: true, name: true, status: true },
    });

    return NextResponse.json({
      message: "Enquiry submitted successfully. Your application status is Pending.",
      applicant: { id: applicant.id, email: applicant.email, name: applicant.name, status: applicant.status },
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Failed to submit enquiry." },
      { status: 500 }
    );
  }
}
