import { parseAttribution } from "@/lib/attribution";
import { clean, EMAIL_RE, json } from "@/lib/orders/http";
import { createEnquiry, WorkflowError } from "@/lib/orders/workflow";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: "The enquiry could not be read." }, 400);
  }

  const contactName = clean(body.contact_name ?? body.name, 120);
  const email = clean(body.email, 160).toLowerCase();
  if (contactName.length < 2) return json({ ok: false, error: "Please enter your name." }, 400);
  if (!EMAIL_RE.test(email)) return json({ ok: false, error: "Please enter a valid email address." }, 400);

  try {
    const result = await createEnquiry({
      contact_name: contactName,
      email,
      phone: clean(body.phone, 40) || null,
      company_name: clean(body.company_name, 160) || null,
      trade_sector: clean(body.trade_sector, 80) || null,
      wa_location: clean(body.wa_location, 80) || null,
      website_url: clean(body.website_url, 300) || null,
      intake_note: clean(body.intake_note, body.source === "readiness" ? 4000 : 400) || null,
      has_existing_materials:
        body.has_existing_materials == null ? null : Boolean(body.has_existing_materials),
      unusual_requirements: clean(body.unusual_requirements, 400) || null,
      source: body.source === "readiness" ? "readiness" : "direct",
      actor: "customer",
      attribution: parseAttribution(body),
    });
    return json({
      ok: true,
      created: result.created,
      message:
        "Thank you. Anaxa will review the enquiry. Payment details are issued after a place is reserved.",
    });
  } catch (error) {
    if (error instanceof WorkflowError) return json({ ok: false, error: error.message }, error.status);
    return json({ ok: false, error: "The enquiry could not be stored. Please email hello@anaxabids.com.au." }, 500);
  }
}
