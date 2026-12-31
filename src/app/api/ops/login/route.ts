import { cookies } from "next/headers";
import { json } from "@/lib/orders/http";
import {
  OPS_COOKIE,
  opsCookieOptions,
  opsPassword,
  opsSessionValue,
  passwordConfigured,
  verifyOpsPassword,
} from "@/lib/orders/ops-auth";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!passwordConfigured()) {
    return json({ ok: false, error: "Ops login is not configured." }, 503);
  }
  let body: { password?: string };
  try {
    body = (await request.json()) as { password?: string };
  } catch {
    return json({ ok: false, error: "The login could not be read." }, 400);
  }
  if (!verifyOpsPassword(String(body.password ?? ""))) {
    return json({ ok: false, error: "That password is not correct." }, 401);
  }
  const jar = await cookies();
  jar.set(OPS_COOKIE, opsSessionValue(opsPassword()), opsCookieOptions());
  return json({ ok: true });
}
