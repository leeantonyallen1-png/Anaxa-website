import { sql } from "@/lib/db";
import { hashPortalToken } from "./crypto";
import type {
  Actor,
  Confirmation,
  EvidencePack,
  FitReason,
  OrderEvent,
  OrderFileMeta,
  OrderIssue,
  OrderRecord,
  OutboundMessage,
} from "./types";
import type { FactSection, OrderStatus } from "./constants";

function asIso(value: unknown): string | null {
  if (!value) return null;
  if (value instanceof Date) return value.toISOString();
  return String(value);
}

function asDate(value: unknown): string | null {
  if (!value) return null;
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  const text = String(value);
  return text.slice(0, 10);
}

function asJson<T>(value: unknown, fallback: T): T {
  if (value == null) return fallback;
  if (typeof value === "string") {
    try {
      return JSON.parse(value) as T;
    } catch {
      return fallback;
    }
  }
  return value as T;
}

function asBool(value: unknown): boolean {
  return value === true || value === "t" || value === "true";
}

export function mapOrder(row: Record<string, unknown>): OrderRecord {
  return {
    id: String(row.id),
    created_at: asIso(row.created_at) ?? "",
    updated_at: asIso(row.updated_at) ?? "",
    status: row.status as OrderStatus,
    source: String(row.source ?? "direct"),
    is_demo: asBool(row.is_demo),
    contact_name: String(row.contact_name ?? ""),
    email: String(row.email ?? ""),
    phone: (row.phone as string | null) ?? null,
    company_name: (row.company_name as string | null) ?? null,
    trade_sector: (row.trade_sector as string | null) ?? null,
    wa_location: (row.wa_location as string | null) ?? null,
    website_url: (row.website_url as string | null) ?? null,
    intake_note: (row.intake_note as string | null) ?? null,
    has_existing_materials:
      row.has_existing_materials == null ? null : asBool(row.has_existing_materials),
    assessment_request_id: (row.assessment_request_id as string | null) ?? null,
    readiness_ref: (row.readiness_ref as string | null) ?? null,
    readiness_check_id: (row.readiness_check_id as string | null) ?? (row.readiness_ref as string | null) ?? null,
    utm_source: (row.utm_source as string | null) ?? null,
    utm_medium: (row.utm_medium as string | null) ?? null,
    utm_campaign: (row.utm_campaign as string | null) ?? null,
    utm_content: (row.utm_content as string | null) ?? null,
    fit_score: row.fit_score == null ? null : Number(row.fit_score),
    fit_band: (row.fit_band as OrderRecord["fit_band"]) ?? null,
    fit_reasons: asJson<FitReason[]>(row.fit_reasons, []),
    fit_decision: (row.fit_decision as OrderRecord["fit_decision"]) ?? "pending",
    decline_suggestion: (row.decline_suggestion as string | null) ?? null,
    founding_slot: (row.founding_slot as OrderRecord["founding_slot"]) ?? null,
    pricing_tier: (row.pricing_tier as OrderRecord["pricing_tier"]) ?? null,
    deposit_cents: row.deposit_cents == null ? null : Number(row.deposit_cents),
    balance_cents: row.balance_cents == null ? null : Number(row.balance_cents),
    payment_links_visible: asBool(row.payment_links_visible),
    deposit_paid_at: asIso(row.deposit_paid_at),
    deposit_stripe_ref: (row.deposit_stripe_ref as string | null) ?? null,
    balance_paid_at: asIso(row.balance_paid_at),
    balance_stripe_ref: (row.balance_stripe_ref as string | null) ?? null,
    portal_token_hash: (row.portal_token_hash as string | null) ?? null,
    portal_token_hint: (row.portal_token_hint as string | null) ?? null,
    evidence: asJson<EvidencePack>(row.evidence, {}),
    evidence_progress: Number(row.evidence_progress ?? 0),
    agent_notes: (row.agent_notes as string | null) ?? null,
    require_human_review: row.require_human_review == null ? true : asBool(row.require_human_review),
    human_review_completed_at: asIso(row.human_review_completed_at),
    human_review_checklist: asJson<Record<string, boolean>>(row.human_review_checklist, {}),
    revision_count: Number(row.revision_count ?? 0),
    revisions_included: Number(row.revisions_included ?? 1),
    customer_approved_at: asIso(row.customer_approved_at),
    live_slug: (row.live_slug as string | null) ?? null,
    hosting_end_date: asDate(row.hosting_end_date),
    verified_as_at: asDate(row.verified_as_at),
    delivered_at: asIso(row.delivered_at),
    satisfaction_rating: row.satisfaction_rating == null ? null : Number(row.satisfaction_rating),
    satisfaction_comment: (row.satisfaction_comment as string | null) ?? null,
    human_minutes: Number(row.human_minutes ?? 0),
    unusual_requirements: (row.unusual_requirements as string | null) ?? null,
  };
}

export async function getOrder(id: string): Promise<OrderRecord | null> {
  const rows = await sql<Record<string, unknown>>("select * from orders where id = $1", [id]);
  return rows[0] ? mapOrder(rows[0]) : null;
}

export async function getOrderByToken(token: string): Promise<OrderRecord | null> {
  const rows = await sql<Record<string, unknown>>(
    "select * from orders where portal_token_hash = $1",
    [hashPortalToken(token)],
  );
  return rows[0] ? mapOrder(rows[0]) : null;
}

export async function listOrders(status?: string): Promise<OrderRecord[]> {
  const rows = status
    ? await sql<Record<string, unknown>>(
        "select * from orders where status = $1 order by updated_at desc",
        [status],
      )
    : await sql<Record<string, unknown>>("select * from orders order by updated_at desc");
  return rows.map(mapOrder);
}

export async function findOpenOrderByEmail(email: string): Promise<OrderRecord | null> {
  const rows = await sql<Record<string, unknown>>(
    `select * from orders
     where email = $1 and status not in ('delivered', 'declined', 'cancelled')
     order by created_at desc limit 1`,
    [email],
  );
  return rows[0] ? mapOrder(rows[0]) : null;
}

export async function insertEvent(
  orderId: string,
  actor: Actor,
  eventType: string,
  summary: string,
  payload: Record<string, unknown> = {},
): Promise<void> {
  await sql(
    `insert into order_events (order_id, actor, event_type, summary, payload)
     values ($1,$2,$3,$4,$5::jsonb)`,
    [orderId, actor, eventType, summary, JSON.stringify(payload)],
  );
}

export async function listEvents(orderId: string): Promise<OrderEvent[]> {
  const rows = await sql<Record<string, unknown>>(
    "select * from order_events where order_id = $1 order by created_at asc, id asc",
    [orderId],
  );
  return rows.map((row) => ({
    id: String(row.id),
    order_id: String(row.order_id),
    created_at: asIso(row.created_at) ?? "",
    actor: row.actor as Actor,
    event_type: String(row.event_type),
    summary: String(row.summary),
    payload: asJson<Record<string, unknown>>(row.payload, {}),
  }));
}

const JSON_COLUMNS = new Set(["fit_reasons", "evidence", "human_review_checklist"]);

export async function touchOrder(id: string, fields: Record<string, unknown>): Promise<OrderRecord> {
  const keys = Object.keys(fields);
  if (keys.length === 0) {
    const current = await getOrder(id);
    if (!current) throw new Error("Order not found");
    return current;
  }
  const sets = keys.map((key, index) =>
    JSON_COLUMNS.has(key) ? `${key} = $${index + 2}::jsonb` : `${key} = $${index + 2}`,
  );
  const values = keys.map((key) => {
    const value = fields[key];
    if (JSON_COLUMNS.has(key) && typeof value !== "string") return JSON.stringify(value);
    return value;
  });
  const rows = await sql<Record<string, unknown>>(
    `update orders set ${sets.join(", ")}, updated_at = now() where id = $1 returning *`,
    [id, ...values],
  );
  if (!rows[0]) throw new Error("Order not found");
  return mapOrder(rows[0]);
}

export async function listFiles(orderId: string, includeDrafts = true): Promise<OrderFileMeta[]> {
  const rows = await sql<Record<string, unknown>>(
    includeDrafts
      ? `select id, order_id, created_at, section, kind, filename, content_type, byte_size
         from order_files where order_id = $1 order by created_at desc`
      : `select id, order_id, created_at, section, kind, filename, content_type, byte_size
         from order_files where order_id = $1 and kind = 'evidence' order by created_at desc`,
    [orderId],
  );
  return rows.map((row) => ({
    id: String(row.id),
    order_id: String(row.order_id),
    created_at: asIso(row.created_at) ?? "",
    section: String(row.section),
    kind: String(row.kind),
    filename: String(row.filename),
    content_type: String(row.content_type),
    byte_size: Number(row.byte_size),
  }));
}

export async function getFile(fileId: string): Promise<(OrderFileMeta & { bytes: Buffer }) | null> {
  const rows = await sql<Record<string, unknown>>("select * from order_files where id = $1", [fileId]);
  const row = rows[0];
  if (!row) return null;
  const raw = row.bytes;
  const bytes = Buffer.isBuffer(raw)
    ? raw
    : raw instanceof Uint8Array
      ? Buffer.from(raw)
      : Buffer.from(String(raw));
  return {
    id: String(row.id),
    order_id: String(row.order_id),
    created_at: asIso(row.created_at) ?? "",
    section: String(row.section),
    kind: String(row.kind),
    filename: String(row.filename),
    content_type: String(row.content_type),
    byte_size: Number(row.byte_size),
    bytes,
  };
}

export async function insertFile(input: {
  orderId: string;
  section: string;
  kind: string;
  filename: string;
  contentType: string;
  bytes: Buffer;
}): Promise<OrderFileMeta> {
  const rows = await sql<Record<string, unknown>>(
    `insert into order_files (order_id, section, kind, filename, content_type, byte_size, bytes)
     values ($1,$2,$3,$4,$5,$6,$7)
     returning id, order_id, created_at, section, kind, filename, content_type, byte_size`,
    [
      input.orderId,
      input.section,
      input.kind,
      input.filename,
      input.contentType,
      input.bytes.length,
      input.bytes,
    ],
  );
  const row = rows[0];
  return {
    id: String(row.id),
    order_id: String(row.order_id),
    created_at: asIso(row.created_at) ?? "",
    section: String(row.section),
    kind: String(row.kind),
    filename: String(row.filename),
    content_type: String(row.content_type),
    byte_size: Number(row.byte_size),
  };
}

export async function listIssues(orderId: string): Promise<OrderIssue[]> {
  const rows = await sql<Record<string, unknown>>(
    "select * from order_issues where order_id = $1 order by created_at desc",
    [orderId],
  );
  return rows.map((row) => ({
    id: String(row.id),
    order_id: String(row.order_id),
    created_at: asIso(row.created_at) ?? "",
    updated_at: asIso(row.updated_at) ?? "",
    source: String(row.source),
    severity: row.severity as OrderIssue["severity"],
    code: String(row.code),
    section: (row.section as string | null) ?? null,
    ops_message: String(row.ops_message),
    customer_message: String(row.customer_message),
    status: row.status as OrderIssue["status"],
    resolved_at: asIso(row.resolved_at),
  }));
}

export async function listConfirmations(orderId: string): Promise<Confirmation[]> {
  const rows = await sql<Record<string, unknown>>(
    "select section, confirmed_at, confirmed_name from order_confirmations where order_id = $1",
    [orderId],
  );
  return rows.map((row) => ({
    section: row.section as FactSection,
    confirmed_at: asIso(row.confirmed_at) ?? "",
    confirmed_name: (row.confirmed_name as string | null) ?? null,
  }));
}

export async function listMessages(orderId?: string): Promise<OutboundMessage[]> {
  const rows = orderId
    ? await sql<Record<string, unknown>>(
        "select * from outbound_messages where order_id = $1 order by created_at desc",
        [orderId],
      )
    : await sql<Record<string, unknown>>(
        "select * from outbound_messages order by created_at desc limit 200",
      );
  return rows.map((row) => ({
    id: String(row.id),
    order_id: (row.order_id as string | null) ?? null,
    created_at: asIso(row.created_at) ?? "",
    kind: String(row.kind),
    to_email: String(row.to_email),
    subject: String(row.subject),
    body: String(row.body),
    status: row.status as OutboundMessage["status"],
    send_after: asIso(row.send_after),
    approved_at: asIso(row.approved_at),
    sent_at: asIso(row.sent_at),
  }));
}

export async function queueMessage(input: {
  orderId: string | null;
  kind: string;
  toEmail: string;
  subject: string;
  body: string;
  sendAfter?: string | null;
}): Promise<void> {
  await sql(
    `insert into outbound_messages (order_id, kind, to_email, subject, body, send_after)
     values ($1,$2,$3,$4,$5,$6)`,
    [input.orderId, input.kind, input.toEmail, input.subject, input.body, input.sendAfter ?? null],
  );
}

export async function getSetting<T>(key: string, fallback: T): Promise<T> {
  const rows = await sql<{ value: unknown }>("select value from ops_settings where key = $1", [key]);
  if (!rows[0]) return fallback;
  return asJson<T>(rows[0].value, fallback);
}

export async function tableExists(name: string): Promise<boolean> {
  const rows = await sql<{ exists: boolean }>(
    `select exists (
       select 1 from information_schema.tables
       where table_schema = 'public' and table_name = $1
     ) as exists`,
    [name],
  );
  return Boolean(rows[0]?.exists);
}

export async function columnExists(table: string, column: string): Promise<boolean> {
  const rows = await sql<{ exists: boolean }>(
    `select exists (
       select 1 from information_schema.columns
       where table_schema = 'public' and table_name = $1 and column_name = $2
     ) as exists`,
    [table, column],
  );
  return Boolean(rows[0]?.exists);
}
