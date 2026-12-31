import { json } from "@/lib/orders/http";
import { loadPortal } from "@/lib/orders/portal";
import { getOrderByToken } from "@/lib/orders/store";
import type { EvidencePack } from "@/lib/orders/types";
import { runChecks, saveEvidence, WorkflowError } from "@/lib/orders/workflow";

export const runtime = "nodejs";

export async function PATCH(request: Request, context: { params: Promise<{ token: string }> }) {
  const { token } = await context.params;
  const order = await getOrderByToken(token);
  if (!order) return json({ ok: false, error: "This portal link is not valid." }, 404);
  let body: { evidence?: EvidencePack; run_checks?: boolean };
  try {
    body = (await request.json()) as { evidence?: EvidencePack; run_checks?: boolean };
  } catch {
    return json({ ok: false, error: "The evidence pack could not be read." }, 400);
  }
  try {
    if (body.evidence) await saveEvidence(order.id, body.evidence, "customer");
    if (body.run_checks) await runChecks(order.id, "customer");
    const portal = await loadPortal(token);
    return json({ ok: true, ...portal });
  } catch (error) {
    if (error instanceof WorkflowError) return json({ ok: false, error: error.message }, error.status);
    return json({ ok: false, error: "The evidence pack could not be saved." }, 500);
  }
}
