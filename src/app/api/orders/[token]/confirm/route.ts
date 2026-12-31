import { clean, json } from "@/lib/orders/http";
import { loadPortal } from "@/lib/orders/portal";
import { getOrderByToken } from "@/lib/orders/store";
import { confirmFacts, WorkflowError } from "@/lib/orders/workflow";

export const runtime = "nodejs";

export async function POST(request: Request, context: { params: Promise<{ token: string }> }) {
  const { token } = await context.params;
  const order = await getOrderByToken(token);
  if (!order) return json({ ok: false, error: "This portal link is not valid." }, 404);
  let body: { sections?: string[]; name?: string };
  try {
    body = (await request.json()) as { sections?: string[]; name?: string };
  } catch {
    return json({ ok: false, error: "The confirmation could not be read." }, 400);
  }
  const sections = Array.isArray(body.sections) ? body.sections.map((item) => String(item)) : [];
  if (sections.length === 0) return json({ ok: false, error: "Tick at least one factual section." }, 400);
  try {
    await confirmFacts(order.id, sections, clean(body.name, 120) || order.contact_name);
    return json({ ok: true, ...(await loadPortal(token)) });
  } catch (error) {
    if (error instanceof WorkflowError) return json({ ok: false, error: error.message }, error.status);
    return json({ ok: false, error: "The confirmation could not be saved." }, 500);
  }
}
