import { parseReadinessAnswers, scoreReadiness } from "@/lib/readiness";
import { sql } from "@/lib/db";

export const runtime = "nodejs";

const MAX_PDF_BYTES = 8 * 1024 * 1024;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function json(body: unknown, status = 200) {
  return Response.json(body, {
    status,
    headers: { "cache-control": "no-store" },
  });
}

function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim().slice(0, max);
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

async function ensureTable() {
  await sql(`
    create table if not exists readiness_checks (
      id uuid primary key default gen_random_uuid(),
      created_at timestamptz not null default now(),
      updated_at timestamptz not null default now(),
      email text,
      answers jsonb not null,
      score integer not null,
      band text not null,
      top_weaknesses jsonb not null,
      sector text,
      statement_url text,
      pdf_filename text,
      pdf_content_type text,
      pdf_size integer,
      pdf_bytes bytea,
      utm_source varchar(100),
      utm_medium varchar(100),
      utm_campaign varchar(120),
      utm_content varchar(120)
    )
  `);
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return json({ ok: false, error: "The result could not be read. Please try again." }, 400);
    }
    const input = body as Record<string, unknown>;
    if (clean(input.fax_number, 80)) return json({ ok: true });

    const id = clean(input.id, 40);
    const email = clean(input.email, 160).toLowerCase();
    if (!UUID_RE.test(id)) return json({ ok: false, error: "This result could not be updated." }, 400);
    if (!EMAIL_RE.test(email)) return json({ ok: false, error: "Please enter a valid email address." }, 400);

    try {
      await ensureTable();
      const updated = await sql<{ id: string }>(
        "update readiness_checks set email = $2, updated_at = now() where id = $1 returning id",
        [id, email],
      );
      if (!updated[0]) return json({ ok: false, error: "This result could not be updated." }, 404);
    } catch {
      return json({ ok: false, error: "We could not store that email. You can still use the results on this page." }, 500);
    }
    return json({ ok: true });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ ok: false, error: "The check could not be read. Please try again." }, 400);
  }

  if (clean(form.get("fax_number"), 80)) {
    return json({ ok: true, id: "ignored" });
  }

  let parsedAnswers: unknown;
  try {
    parsedAnswers = JSON.parse(String(form.get("answers") ?? ""));
  } catch {
    return json({ ok: false, error: "Please complete each question." }, 400);
  }

  const answers = parseReadinessAnswers(parsedAnswers);
  if (!answers) return json({ ok: false, error: "Please complete each question." }, 400);

  const websiteRaw = answers.statementUrl ?? "";
  const websiteUrl = websiteRaw ? normaliseUrl(websiteRaw) : null;
  if (websiteRaw && !websiteUrl) {
    return json({ ok: false, error: "Please enter a valid statement URL, or leave it blank." }, 400);
  }

  const pdfEntry = form.get("pdf");
  let pdfFilename: string | null = null;
  let pdfContentType: string | null = null;
  let pdfSize: number | null = null;
  let pdfBytes: Buffer | null = null;
  if (pdfEntry instanceof File && pdfEntry.size > 0) {
    if (pdfEntry.size > MAX_PDF_BYTES) {
      return json({ ok: false, error: "Please upload a PDF smaller than 8 MB, or skip the upload." }, 400);
    }
    const bytes = Buffer.from(await pdfEntry.arrayBuffer());
    if (bytes.subarray(0, 4).toString("utf8") !== "%PDF") {
      return json({ ok: false, error: "Please upload a PDF, or skip the upload." }, 400);
    }
    pdfFilename = safeFilename(pdfEntry.name);
    pdfContentType = "application/pdf";
    pdfSize = bytes.length;
    pdfBytes = bytes;
  }

  const result = scoreReadiness({ ...answers, statementUrl: websiteUrl ?? undefined });

  try {
    await ensureTable();
    const rows = await sql<{ id: string }>(
      `insert into readiness_checks (
        answers, score, band, top_weaknesses, sector, statement_url,
        pdf_filename, pdf_content_type, pdf_size, pdf_bytes,
        utm_source, utm_medium, utm_campaign, utm_content
      ) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)
      returning id`,
      [
        JSON.stringify(answers),
        result.score,
        result.band,
        JSON.stringify(result.weaknesses),
        answers.sector,
        websiteUrl,
        pdfFilename,
        pdfContentType,
        pdfSize,
        pdfBytes,
        clean(form.get("utm_source"), 100) || null,
        clean(form.get("utm_medium"), 100) || null,
        clean(form.get("utm_campaign"), 120) || null,
        clean(form.get("utm_content"), 120) || null,
      ],
    );
    return json({ ok: true, id: rows[0]?.id, result });
  } catch {
    return json({
      ok: true,
      id: null,
      result,
      stored: false,
    });
  }
}
