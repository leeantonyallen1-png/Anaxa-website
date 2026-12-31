import { cookies } from "next/headers";
import { OPS_COOKIE } from "@/lib/orders/ops-auth";

export const runtime = "nodejs";

export async function POST() {
  const jar = await cookies();
  jar.delete(OPS_COOKIE);
  return new Response(null, {
    status: 303,
    headers: { Location: "/ops/login" },
  });
}
