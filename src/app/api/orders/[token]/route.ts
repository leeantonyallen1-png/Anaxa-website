import { json } from "@/lib/orders/http";
import { loadPortal } from "@/lib/orders/portal";

export const runtime = "nodejs";

export async function GET(_request: Request, context: { params: Promise<{ token: string }> }) {
  const { token } = await context.params;
  if (!token || token.length < 32) return json({ ok: false, error: "This portal link is not valid." }, 404);
  const portal = await loadPortal(token);
  if (!portal) return json({ ok: false, error: "This portal link is not valid." }, 404);
  return json({ ok: true, ...portal });
}
