import { cookies } from "next/headers";
import { opsSessionValue, safeEqual } from "./crypto";

export { opsSessionValue };

export const OPS_COOKIE = "anaxa_ops_session";

export function opsPassword(): string {
  return process.env.ANAXA_OPS_PASSWORD?.trim() ?? "";
}

export function opsToken(): string {
  return process.env.ANAXA_OPS_TOKEN?.trim() ?? "";
}

export function passwordConfigured(): boolean {
  return opsPassword().length >= 8;
}

export function tokenConfigured(): boolean {
  return opsToken().length >= 16;
}

export function verifyOpsPassword(candidate: string): boolean {
  const expected = opsPassword();
  if (!expected || !candidate) return false;
  return safeEqual(opsSessionValue(candidate), opsSessionValue(expected));
}

export function verifyOpsBearer(header: string | null): boolean {
  const expected = opsToken();
  if (!expected || !header) return false;
  const match = header.match(/^Bearer\s+(.+)$/i);
  if (!match) return false;
  return safeEqual(match[1].trim(), expected);
}

export async function hasOpsSession(): Promise<boolean> {
  const expected = opsPassword();
  if (!expected) return false;
  const jar = await cookies();
  const value = jar.get(OPS_COOKIE)?.value ?? "";
  if (!value) return false;
  return safeEqual(value, opsSessionValue(expected));
}

export async function requireOpsRequest(request: Request): Promise<boolean> {
  if (verifyOpsBearer(request.headers.get("authorization"))) return true;
  return hasOpsSession();
}

export function opsCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12,
  };
}
