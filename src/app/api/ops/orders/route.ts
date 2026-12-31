import { clean, EMAIL_RE, json } from "@/lib/orders/http";
import { denyUnlessOps } from "@/lib/orders/ops-guard";
import { listOrders } from "@/lib/orders/store";
import { createEnquiry, foundingSlotsTaken, WorkflowError } from "@/lib/orders/workflow";
import { paymentView } from "@/lib/orders/pricing";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const denied = await denyUnlessOps(request);
  if (denied) return denied;
  const url = new URL(request.url);
  const status = url.searchParams.get("status") || undefined;
  const orders = await listOrders(status);
  return json({
    ok: true,
    founding_slots_taken: await foundingSlotsTaken(),
    orders: orders.map((order) => ({
      ...order,
      payment: paymentView(order),
      portal_token_hash: undefined,
    })),
  });
}

export async function POST(request: Request) {
  const denied = await denyUnlessOps(request);
  if (denied) return denied;
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: "The order could not be read." }, 400);
  }
  const contactName = clean(body.contact_name ?? body.name, 120);
  const email = clean(body.email, 160).toLowerCase();
  if (contactName.length < 2) return json({ ok: false, error: "Contact name is required." }, 400);
  if (!EMAIL_RE.test(email)) return json({ ok: false, error: "A valid email is required." }, 400);
  try {
    const result = await createEnquiry({
      contact_name: contactName,
      email,
      phone: clean(body.phone, 40) || null,
      company_name: clean(body.company_name, 160) || null,
      trade_sector: clean(body.trade_sector, 80) || null,
      wa_location: clean(body.wa_location, 80) || null,
      website_url: clean(body.website_url, 300) || null,
      intake_note: clean(body.intake_note, 400) || null,
      has_existing_materials:
        body.has_existing_materials == null ? Boolean(body.website_url) : Boolean(body.has_existing_materials),
      has_pdf: Boolean(body.has_pdf),
      unusual_requirements: clean(body.unusual_requirements, 400) || null,
      source: "ops",
      is_demo: Boolean(body.is_demo),
      actor: "ops",
    });
    return json({ ok: true, created: result.created, order: result.order });
  } catch (error) {
    if (error instanceof WorkflowError) return json({ ok: false, error: error.message }, error.status);
    return json({ ok: false, error: "The order could not be created." }, 500);
  }
}
