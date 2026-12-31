import { createHash, randomBytes, timingSafeEqual } from "node:crypto";

export function newPortalToken(): string {
  return randomBytes(32).toString("hex");
}

export function hashPortalToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function tokenHint(token: string): string {
  return token.slice(-4);
}

export function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

export function opsSessionValue(password: string): string {
  return createHash("sha256").update(`anaxa-ops-session:${password}`).digest("hex");
}
