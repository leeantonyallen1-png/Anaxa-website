import { clean, json } from "@/lib/orders/http";
import { loadPortal } from "@/lib/orders/portal";
import { getOrderByToken } from "@/lib/orders/store";
import { customerReview, WorkflowError } from "@/lib/orders/workflow";

export const runtime = "nodejs";

export async function POST(request: Request, context: { params: Promise<{ token: string }> }) {
  const { token } = await context.params;
  const order = await getOrderByToken(token);
  if (!order) return json({ ok: false, error: "This portal link is not valid." }, 404);
  let body: { action?: string; note?: string };
  try {
    body = (await request.json()) as { action?: string; note?: string };
  } catch {
    return json({ ok: false, error: "The review could not be read." }, 400);
  }
  if (body.action !== "approve" && body.action !== "revise") {
    return json({ ok: false, error: "Choose approve or request a revision." }, 400);
  }
  try {
    await customerReview(order.id, body.action, clean(body.note, 1000));
    return json({ ok: true, ...(await loadPortal(token)) });
  } catch (error) {
    if (error instanceof WorkflowError) return json({ ok: false, error: error.message }, error.status);
    return json({ ok: false, error: "The review could not be saved." }, 500);
  }
}
