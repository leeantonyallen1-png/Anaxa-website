import { json } from "@/lib/orders/http";
import { denyUnlessOps } from "@/lib/orders/ops-guard";
import { orderDetail, WorkflowError } from "@/lib/orders/workflow";

export const runtime = "nodejs";

export async function GET(request: Request, context: { params: Promise<{ id: string }> }) {
  const denied = await denyUnlessOps(request);
  if (denied) return denied;
  const { id } = await context.params;
  try {
    const detail = await orderDetail(id);
    return json({
      ok: true,
      ...detail,
      order: { ...detail.order, portal_token_hash: undefined },
    });
  } catch (error) {
    if (error instanceof WorkflowError) return json({ ok: false, error: error.message }, error.status);
    return json({ ok: false, error: "The order could not be loaded." }, 500);
  }
}
