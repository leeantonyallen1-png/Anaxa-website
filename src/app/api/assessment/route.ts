import { TRADE_SECTORS } from "@/lib/content";
import { sql } from "@/lib/db";
import { createEnquiry } from "@/lib/orders/workflow";

export const runtime = "nodejs";

const MAX_PDF_BYTES = 8 * 1024 * 1024;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function json(body: unknown, status = 200) {
  return Response.json(body, {
    status,
    headers: { "cache-control": "no-store" },
  });
}

function clean(value: FormDataEntryValue | null, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

function normaliseUrl(raw: string): string | null {
  if (!raw) return null;
  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    const url = new URL(withProtocol);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    if (!url.hostname.includes(".")) return null;
    return url.toString();
  } catch {
    return null;
  }
}

function safeFilename(name: string): string {
  const base = name.split(/[/\\]/).pop() ?? "capability-statement.pdf";
  return base.replace(/[^\w.\- ()]/g, "_").slice(0, 180) || "capability-statement.pdf";
}

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ ok: false, error: "The form could not be read. Please try again." }, 400);
  }

  if (clean(form.get("fax_number"), 80)) {
    return json({ ok: true });
  }

  const name = clean(form.get("name"), 120);
  const companyName = clean(form.get("company_name"), 160);
  const tradeSector = clean(form.get("trade_sector"), 80);
  const waLocation = clean(form.get("wa_location"), 80);
  const email = clean(form.get("email"), 160).toLowerCase();
  const phone = clean(form.get("phone"), 40);
  const websiteRaw = clean(form.get("website_url"), 300);
  const websiteUrl = websiteRaw ? normaliseUrl(websiteRaw) : null;
  const noExistingRaw = clean(form.get("no_existing_materials"), 12).toLowerCase();
  const noExistingMaterials = noExistingRaw === "true" || noExistingRaw === "on" || noExistingRaw === "1";
  const intakeNote = clean(form.get("intake_note"), 200);

  if (name.length < 2) return json({ ok: false, error: "Please enter your name." }, 400);
  if (tradeSector && !TRADE_SECTORS.includes(tradeSector as (typeof TRADE_SECTORS)[number])) {
    return json({ ok: false, error: "Please choose a trade or sector, or leave it blank." }, 400);
  }
  if (!EMAIL_RE.test(email)) return json({ ok: false, error: "Please enter a valid email address." }, 400);
  if (websiteRaw && !websiteUrl) {
    return json({ ok: false, error: "Please enter a valid website URL, or leave it blank and upload a PDF." }, 400);
  }
  if (noExistingMaterials && intakeNote.length < 3) {
    return json({ ok: false, error: "Please tell us your trade and WA region." }, 400);
  }

  const pdfEntry = form.get("pdf");
  let pdfFilename: string | null = null;
  let pdfContentType: string | null = null;
  let pdfSize: number | null = null;
  let pdfBytes: Buffer | null = null;

  if (pdfEntry instanceof File && pdfEntry.size > 0) {
    if (pdfEntry.size > MAX_PDF_BYTES) {
      return json({ ok: false, error: "Please upload a PDF smaller than 8 MB." }, 400);
    }
    const bytes = Buffer.from(await pdfEntry.arrayBuffer());
    if (bytes.subarray(0, 4).toString("utf8") !== "%PDF") {
      return json({ ok: false, error: "Please upload a PDF capability statement." }, 400);
    }
    pdfFilename = safeFilename(pdfEntry.name);
    pdfContentType = "application/pdf";
    pdfSize = bytes.length;
    pdfBytes = bytes;
  }

  if (!noExistingMaterials && !websiteUrl && !pdfBytes) {
    return json(
      { ok: false, error: "Please add your website URL or upload your current capability statement PDF." },
      400,
    );
  }

  try {
    const recent = await sql<{ count: string }>(
      "select count(*)::text as count from assessment_requests where email = $1 and created_at > now() - interval '1 hour'",
      [email],
    );
    if (Number(recent[0]?.count ?? 0) >= 5) {
      return json(
        { ok: false, error: "This email has already sent several requests. Please email hello@anaxabids.com.au if you need to add anything." },
        429,
      );
    }

    const inserted = await sql<{ id: string }>(
      `insert into assessment_requests (
        name, company_name, trade_sector, wa_location, email, phone, website_url,
        pdf_filename, pdf_content_type, pdf_size, pdf_bytes, no_existing_materials, intake_note
      ) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
      returning id`,
      [
        name,
        companyName || null,
        tradeSector || null,
        waLocation || (noExistingMaterials ? intakeNote.slice(0, 80) : null),
        email,
        phone || null,
        websiteUrl,
        pdfFilename,
        pdfContentType,
        pdfSize,
        pdfBytes,
        noExistingMaterials,
        intakeNote || null,
      ],
    );
    try {
      await createEnquiry({
        contact_name: name,
        email,
        phone: phone || null,
        company_name: companyName || null,
        trade_sector: tradeSector || null,
        wa_location: waLocation || (noExistingMaterials ? intakeNote.slice(0, 80) : null),
        website_url: websiteUrl,
        intake_note: intakeNote || null,
        has_existing_materials: !noExistingMaterials,
        has_pdf: Boolean(pdfBytes),
        source: "assessment",
        assessment_request_id: inserted[0]?.id ?? null,
        actor: "system",
      });
    } catch {
      // Assessment storage already succeeded; ops can open the order from the enquiry later.
    }
  } catch {
    return json(
      { ok: false, error: "We could not store this request. Please email hello@anaxabids.com.au and we will pick it up from there." },
      500,
    );
  }

  return json({ ok: true });
}
