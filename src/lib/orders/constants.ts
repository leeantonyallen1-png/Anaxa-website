export const ORDER_STATUSES = [
  "enquiry",
  "qualified",
  "declined",
  "reserved",
  "awaiting_deposit",
  "deposit_paid",
  "collecting_evidence",
  "evidence_checks",
  "drafting",
  "design",
  "awaiting_fact_confirmation",
  "facts_confirmed",
  "human_review",
  "customer_review",
  "revision_requested",
  "approved",
  "awaiting_balance",
  "delivered",
  "cancelled",
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const PIPELINE_STAGES: { id: OrderStatus; label: string }[] = [
  { id: "enquiry", label: "Enquiry" },
  { id: "qualified", label: "Qualified" },
  { id: "reserved", label: "Reserved" },
  { id: "awaiting_deposit", label: "Awaiting deposit" },
  { id: "deposit_paid", label: "Deposit paid" },
  { id: "collecting_evidence", label: "Evidence" },
  { id: "evidence_checks", label: "Checks" },
  { id: "drafting", label: "Drafting" },
  { id: "design", label: "Design" },
  { id: "awaiting_fact_confirmation", label: "Fact confirm" },
  { id: "facts_confirmed", label: "Facts confirmed" },
  { id: "human_review", label: "Human review" },
  { id: "customer_review", label: "Customer review" },
  { id: "revision_requested", label: "Revision" },
  { id: "approved", label: "Approved" },
  { id: "awaiting_balance", label: "Awaiting balance" },
  { id: "delivered", label: "Delivered" },
  { id: "declined", label: "Declined" },
  { id: "cancelled", label: "Cancelled" },
];

export const FOUNDING_SLOTS = ["FC-01", "FC-02", "FC-03"] as const;
export type FoundingSlot = (typeof FOUNDING_SLOTS)[number];

export const FACT_SECTIONS = [
  "company",
  "people",
  "projects",
  "insurances",
  "licences",
  "safety",
] as const;
export type FactSection = (typeof FACT_SECTIONS)[number];

export const CHECKLIST_SECTIONS = [
  { id: "company", label: "Company basics" },
  { id: "services", label: "Services" },
  { id: "people", label: "People and key personnel" },
  { id: "workforce", label: "Workforce numbers" },
  { id: "plant", label: "Plant and equipment" },
  { id: "projects", label: "Projects" },
  { id: "insurances", label: "Insurances" },
  { id: "licences", label: "Licences, tickets and accreditations" },
  { id: "safety", label: "Safety statistics" },
  { id: "branding", label: "Branding and photos" },
  { id: "tenders", label: "Target tenders and registers" },
] as const;

export type ChecklistSectionId = (typeof CHECKLIST_SECTIONS)[number]["id"];

export const HUMAN_REVIEW_ITEMS = [
  {
    id: "golden_rule",
    label:
      "Golden rule: if you can swap the company name and the statement still works, it fails.",
  },
  { id: "facts_match_evidence", label: "Every factual claim matches uploaded evidence." },
  { id: "no_invented_credentials", label: "No invented credentials, values, dates or referees." },
  { id: "dates_awst", label: "Dates use DD MMM YYYY and insurance/licence currency is honest." },
  { id: "no_superlatives", label: "No unsupported superlatives (leading, best, unmatched)." },
  { id: "safety_denominators", label: "Safety stats include hours worked and the reporting period." },
  { id: "referee_consent", label: "Referee names appear only where consent was recorded." },
  { id: "pricing_untouched", label: "Offer, pricing and GST wording were not changed." },
] as const;

export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;

export const ALLOWED_UPLOAD_TYPES: Record<string, string[]> = {
  "application/pdf": [".pdf"],
  "image/jpeg": [".jpg", ".jpeg"],
  "image/png": [".png"],
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
};

export const FIT_SECTORS = [
  "Civil & Earthmoving",
  "Mining services / remote site",
  "Industrial maintenance / shutdowns",
  "Trade contractor",
  "Electrical",
  "Fabrication & Engineering",
  "Plumbing & Mechanical",
  "Commercial Construction",
] as const;

export const SUPERLATIVES = [
  "leading",
  "best",
  "unmatched",
  "unrivalled",
  "unrivaled",
  "number one",
  "no. 1",
  "#1",
  "world-class",
  "world class",
  "premier",
  "foremost",
  "unparalleled",
] as const;

export const STAGE_LABELS: Record<OrderStatus, string> = Object.fromEntries(
  PIPELINE_STAGES.map((stage) => [stage.id, stage.label]),
) as Record<OrderStatus, string>;

export function formatStatusHeading(status: string): string {
  const spaced = status.replaceAll("_", " ").trim();
  if (!spaced) return status;
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}
