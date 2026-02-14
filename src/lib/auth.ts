import jwt from "jsonwebtoken";
import { prisma } from "./prisma";

const JWT_SECRET = process.env.JWT_SECRET ?? "dev-secret-change-in-production";

export type JWTPayload = { applicantId: string; email: string };

export function signToken(payload: JWTPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
}

export function verifyToken(token: string): JWTPayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JWTPayload;
    return decoded;
  } catch {
    return null;
  }
}

export async function getApplicantFromToken(
  authHeader: string | null
): Promise<{ id: string; email: string; name: string; status: string } | null> {
  if (!authHeader?.startsWith("Bearer ")) return null;
  const token = authHeader.slice(7);
  const payload = verifyToken(token);
  if (!payload) return null;
  const applicant = await prisma.applicant.findUnique({
    where: { id: payload.applicantId },
    select: { id: true, email: true, name: true, status: true },
  });
  return applicant;
}
