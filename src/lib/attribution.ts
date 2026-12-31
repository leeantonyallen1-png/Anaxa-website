export const QA_UTM_SOURCE = "qa_live_deploy";

export const ORDER_SECTORS = [
  "Civil & Earthmoving",
  "Mining services / remote site",
  "Industrial maintenance / shutdowns",
  "Trade contractor",
  "Electrical",
  "Fabrication & Engineering",
  "Plumbing & Mechanical",
  "Commercial Construction",
  "Other",
] as const;

export type OrderSector = (typeof ORDER_SECTORS)[number];

const READINESS_TO_ORDER: Record<string, OrderSector> = {
  "civil-earthworks": "Civil & Earthmoving",
  "mining-services": "Mining services / remote site",
  "industrial-maintenance": "Industrial maintenance / shutdowns",
  trade: "Trade contractor",
  other: "Other",
};

export function orderSectorFromReadiness(value: string | null | undefined): OrderSector | "" {
  if (!value) return "";
  if (value in READINESS_TO_ORDER) return READINESS_TO_ORDER[value];
  return (ORDER_SECTORS as readonly string[]).includes(value) ? (value as OrderSector) : "";
}

export function isQaUtmSource(value: string | null | undefined): boolean {
  return (value ?? "").trim() === QA_UTM_SOURCE;
}

export type AttributionFields = {
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_content: string | null;
  readiness_check_id: string | null;
};

function clip(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const cleaned = value.replace(/[\u0000-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim().slice(0, max);
  return cleaned || null;
}

export function parseAttribution(input: Record<string, unknown>): AttributionFields {
  const readiness = clip(input.readiness_check_id ?? input.readiness_id, 80);
  return {
    utm_source: clip(input.utm_source, 100),
    utm_medium: clip(input.utm_medium, 100),
    utm_campaign: clip(input.utm_campaign, 120),
    utm_content: clip(input.utm_content, 120),
    readiness_check_id: readiness && /^[0-9a-f-]{8,80}$/i.test(readiness) ? readiness : null,
  };
}
