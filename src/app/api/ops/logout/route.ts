import { cookies } from "next/headers";
import { OPS_COOKIE } from "@/lib/orders/ops-auth";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const jar = await cookies();
  jar.delete(OPS_COOKIE);
  return Response.redirect(new URL("/ops/login", request.url), 303);
}
