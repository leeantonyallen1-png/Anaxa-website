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

const UTM_STORAGE_KEY = "anaxa_utm";
const INTERNAL_HOSTS = new Set(["anaxabids.com.au", "www.anaxabids.com.au"]);

type UtmFields = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
};

function clip(value: string, max: number): string {
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

export function deviceTypeFromViewport(width = typeof window === "undefined" ? 1280 : window.innerWidth) {
  if (width < 768) return "mobile";
  if (width < 1024) return "tablet";
  return "desktop";
}

export function externalReferrerHost(): string | undefined {
  if (typeof document === "undefined" || !document.referrer) return undefined;
  try {
    const host = new URL(document.referrer).hostname.toLowerCase();
    if (!host || INTERNAL_HOSTS.has(host) || host === window.location.hostname) return undefined;
    return host.slice(0, 255);
  } catch {
    return undefined;
  }
}

export function captureSessionUtms(search: string): UtmFields {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const incoming: UtmFields = {};
  const source = params.get("utm_source");
  const medium = params.get("utm_medium");
  const campaign = params.get("utm_campaign");
  const content = params.get("utm_content");
  if (source) incoming.utm_source = clip(source, 100);
  if (medium) incoming.utm_medium = clip(medium, 100);
  if (campaign) incoming.utm_campaign = clip(campaign, 120);
  if (content) incoming.utm_content = clip(content, 120);

  if (Object.keys(incoming).length > 0) {
    try {
      sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(incoming));
    } catch {
      // Ignore private-mode storage failures; attribution is best-effort.
    }
    return incoming;
  }

  try {
    const stored = sessionStorage.getItem(UTM_STORAGE_KEY);
    if (!stored) return {};
    const parsed = JSON.parse(stored) as UtmFields;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function trackEvent(
  eventType: PageEventType,
  extras: { cta_label?: string; includeReferrer?: boolean; search?: string } = {},
) {
  if (typeof window === "undefined") return;

  const utm = captureSessionUtms(extras.search ?? window.location.search);
  const payload = {
    event_type: eventType,
    path: window.location.pathname || "/",
    referrer_host: extras.includeReferrer ? externalReferrerHost() : undefined,
    utm_source: utm.utm_source,
    utm_medium: utm.utm_medium,
    utm_campaign: utm.utm_campaign,
    utm_content: utm.utm_content,
    cta_label: extras.cta_label ? clip(extras.cta_label, 120) : undefined,
    device_type: deviceTypeFromViewport(),
  };
  const body = JSON.stringify(payload);

  try {
    if (typeof navigator.sendBeacon === "function") {
      const blob = new Blob([body], { type: "application/json" });
      if (navigator.sendBeacon("/api/track", blob)) return;
    }
  } catch {
    // Fall through to fetch keepalive.
  }

  void fetch("/api/track", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => undefined);
}
