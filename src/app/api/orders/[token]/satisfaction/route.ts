import { clean, json } from "@/lib/orders/http";
import { loadPortal } from "@/lib/orders/portal";
import { getOrderByToken } from "@/lib/orders/store";
import { saveSatisfaction, WorkflowError } from "@/lib/orders/workflow";

export const runtime = "nodejs";

export async function POST(request: Request, context: { params: Promise<{ token: string }> }) {
  const { token } = await context.params;
  const order = await getOrderByToken(token);
  if (!order) return json({ ok: false, error: "This portal link is not valid." }, 404);
  let body: { rating?: number; comment?: string };
  try {
    body = (await request.json()) as { rating?: number; comment?: string };
  } catch {
    return json({ ok: false, error: "The rating could not be read." }, 400);
  }
  try {
    await saveSatisfaction(order.id, Number(body.rating), clean(body.comment, 1000));
    return json({ ok: true, ...(await loadPortal(token)) });
  } catch (error) {
    if (error instanceof WorkflowError) return json({ ok: false, error: error.message }, error.status);
    return json({ ok: false, error: "The rating could not be saved." }, 500);
  }
}
