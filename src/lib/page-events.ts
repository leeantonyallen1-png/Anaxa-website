import { sql } from "@/lib/db";

export const PAGE_EVENT_TYPES = [
  "page_view",
  "cta_start_statement",
  "cta_free_scope_check",
  "cta_stripe_deposit",
  "cta_stripe_full",
  "cta_live_demo",
  "cta_pdf_download",
  "cta_copy_prequal",
  "assessment_submitted",
  "diagnostic_started",
  "diagnostic_completed",
] as const;

export type PageEventType = (typeof PAGE_EVENT_TYPES)[number];

export const DEVICE_TYPES = ["mobile", "tablet", "desktop"] as const;
export type DeviceType = (typeof DEVICE_TYPES)[number];

const PAGE_EVENT_TYPE_SET = new Set<string>(PAGE_EVENT_TYPES);
const DEVICE_TYPE_SET = new Set<string>(DEVICE_TYPES);
const INTERNAL_HOSTS = new Set(["anaxabids.com.au", "www.anaxabids.com.au"]);
const BOT_UA = /bot|crawl|spider|headless|lighthouse|pingdom|uptimerobot/i;

const cache = globalThis as unknown as { pageEventsReady?: Promise<void> };

export function isBotUserAgent(userAgent: string | null): boolean {
  if (!userAgent) return false;
  return BOT_UA.test(userAgent);
}

export function isPageEventType(value: string): value is PageEventType {
  return PAGE_EVENT_TYPE_SET.has(value);
}

function cleanText(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const cleaned = value.replace(/[\u0000-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim().slice(0, max);
  return cleaned || null;
}

export function normalizePath(value: unknown): string | null {
  const raw = cleanText(value, 512);
  if (!raw) return null;
  let path = raw;
  try {
    if (/^https?:\/\//i.test(raw)) {
      path = new URL(raw).pathname;
    }
  } catch {
    return null;
  }
  path = path.split("?")[0]?.split("#")[0] ?? "";
  if (!path.startsWith("/")) path = `/${path}`;
  path = path.replace(/\/{2,}/g, "/");
  if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
  return path.slice(0, 255) || "/";
}

export function normalizeReferrerHost(value: unknown): string | null {
  const raw = cleanText(value, 255);
  if (!raw) return null;
  let host = raw.toLowerCase();
  try {
    if (host.includes("://")) host = new URL(host).hostname.toLowerCase();
  } catch {
    return null;
  }
  host = host.replace(/:\d+$/, "").replace(/\.$/, "");
  if (!/^[a-z0-9.-]+$/.test(host) || !host.includes(".")) return null;
  if (INTERNAL_HOSTS.has(host)) return null;
  return host.slice(0, 255);
}

export function normalizeDeviceType(value: unknown): DeviceType | null {
  const raw = cleanText(value, 16)?.toLowerCase() ?? "";
  return DEVICE_TYPE_SET.has(raw) ? (raw as DeviceType) : null;
}

export type PageEventInput = {
  event_type: PageEventType;
  path: string;
  referrer_host: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_content: string | null;
  cta_label: string | null;
  device_type: DeviceType | null;
};

export function parsePageEvent(body: unknown): PageEventInput | null {
  if (!body || typeof body !== "object") return null;
  const input = body as Record<string, unknown>;
  const eventType = cleanText(input.event_type, 64);
  const path = normalizePath(input.path);
  if (!eventType || !isPageEventType(eventType) || !path) return null;
  return {
    event_type: eventType,
    path,
    referrer_host: normalizeReferrerHost(input.referrer_host),
    utm_source: cleanText(input.utm_source, 100),
    utm_medium: cleanText(input.utm_medium, 100),
    utm_campaign: cleanText(input.utm_campaign, 120),
    utm_content: cleanText(input.utm_content, 120),
    cta_label: cleanText(input.cta_label, 120),
    device_type: normalizeDeviceType(input.device_type),
  };
}

export async function ensurePageEventsTable(): Promise<void> {
  cache.pageEventsReady ??= (async () => {
    await sql(`
      create table if not exists page_events (
        id bigserial primary key,
        created_at timestamptz not null default now(),
        event_type varchar(64) not null,
        path varchar(255) not null,
        referrer_host varchar(255),
        utm_source varchar(100),
        utm_medium varchar(100),
        utm_campaign varchar(120),
        utm_content varchar(120),
        cta_label varchar(120),
        device_type varchar(16)
      )
    `);
    await sql("create index if not exists page_events_created_at_idx on page_events (created_at desc)");
    await sql(
      "create index if not exists page_events_event_type_created_at_idx on page_events (event_type, created_at desc)",
    );
    await sql(
      "create index if not exists page_events_utm_source_campaign_idx on page_events (utm_source, utm_campaign)",
    );
  })().catch((error: unknown) => {
    cache.pageEventsReady = undefined;
    throw error;
  });
  await cache.pageEventsReady;
}

export async function insertPageEvent(event: PageEventInput): Promise<void> {
  await ensurePageEventsTable();
  await sql(
    `insert into page_events (
      event_type, path, referrer_host, utm_source, utm_medium, utm_campaign, utm_content, cta_label, device_type
    ) values ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
    [
      event.event_type,
      event.path,
      event.referrer_host,
      event.utm_source,
      event.utm_medium,
      event.utm_campaign,
      event.utm_content,
      event.cta_label,
      event.device_type,
    ],
  );
}
