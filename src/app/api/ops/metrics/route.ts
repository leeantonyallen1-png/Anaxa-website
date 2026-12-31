import { json } from "@/lib/orders/http";
import { loadMetrics } from "@/lib/orders/metrics";
import { denyUnlessOps } from "@/lib/orders/ops-guard";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const denied = await denyUnlessOps(request);
  if (denied) return denied;
  const url = new URL(request.url);
  const days = Number(url.searchParams.get("days") || "7");
  try {
    const metrics = await loadMetrics(Number.isFinite(days) ? days : 7);
    return json({ ok: true, metrics });
  } catch {
    return json({ ok: false, error: "Metrics could not be loaded." }, 500);
  }
}
