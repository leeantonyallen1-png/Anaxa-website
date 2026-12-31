import type { ChecklistSectionId, FactSection, FoundingSlot, OrderStatus } from "./constants";

export type { ChecklistSectionId, FactSection, FoundingSlot, OrderStatus };

export type FitBand = "high" | "medium" | "low";
export type FitDecision = "pending" | "qualified" | "review" | "declined";
export type PricingTier = "founding" | "standard";
export type Actor = "system" | "ops" | "customer" | "agent";

export type FitReason = {
  code: string;
  label: string;
  impact: number;
};

export type CompanyEvidence = {
  legal_name?: string;
  trading_name?: string;
  abn?: string;
  acn?: string;
  address?: string;
  phone?: string;
  email?: string;
  website?: string;
  about?: string;
};

export type ServicesEvidence = {
  summary?: string;
  items?: string;
  geography?: string;
};

export type PersonEvidence = {
  name?: string;
  role?: string;
  years?: string;
  tickets?: string;
};

export type WorkforceEvidence = {
  direct?: string;
  subcontract?: string;
  apprentices?: string;
  period?: string;
};

export type PlantItem = {
  type?: string;
  count?: string;
  notes?: string;
};

export type ProjectEvidence = {
  client_descriptor?: string;
  location?: string;
  value?: string;
  start_date?: string;
  end_date?: string;
  scope?: string;
  outcomes?: string;
  referee_consent?: boolean;
  referee_name?: string;
};

export type InsuranceEvidence = {
  type?: string;
  amount?: string;
  expiry?: string;
  certificate_amount?: string;
  certificate_expiry?: string;
  file_id?: string;
};

export type LicenceEvidence = {
  name?: string;
  number?: string;
  expiry?: string;
  file_id?: string;
};

export type SafetyEvidence = {
  hours_worked?: string;
  period?: string;
  lti?: string;
  mti?: string;
  tri?: string;
  notes?: string;
};

export type BrandingEvidence = {
  notes?: string;
  colours?: string;
  file_ids?: string[];
};

export type TendersEvidence = {
  registers?: string;
  targets?: string;
  unusual_requirements?: string;
};

export type EvidencePack = {
  company?: CompanyEvidence;
  services?: ServicesEvidence;
  people?: PersonEvidence[];
  workforce?: WorkforceEvidence;
  plant?: PlantItem[];
  projects?: ProjectEvidence[];
  insurances?: InsuranceEvidence[];
  licences?: LicenceEvidence[];
  safety?: SafetyEvidence;
  branding?: BrandingEvidence;
  tenders?: TendersEvidence;
};

export type OrderRecord = {
  id: string;
  created_at: string;
  updated_at: string;
  status: OrderStatus;
  source: string;
  is_demo: boolean;
  contact_name: string;
  email: string;
  phone: string | null;
  company_name: string | null;
  trade_sector: string | null;
  wa_location: string | null;
  website_url: string | null;
  intake_note: string | null;
  has_existing_materials: boolean | null;
  assessment_request_id: string | null;
  readiness_ref: string | null;
  readiness_check_id: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_content: string | null;
  fit_score: number | null;
  fit_band: FitBand | null;
  fit_reasons: FitReason[];
  fit_decision: FitDecision;
  decline_suggestion: string | null;
  founding_slot: FoundingSlot | null;
  pricing_tier: PricingTier | null;
  deposit_cents: number | null;
  balance_cents: number | null;
  payment_links_visible: boolean;
  deposit_paid_at: string | null;
  deposit_stripe_ref: string | null;
  balance_paid_at: string | null;
  balance_stripe_ref: string | null;
  portal_token_hash: string | null;
  portal_token_hint: string | null;
  evidence: EvidencePack;
  evidence_progress: number;
  agent_notes: string | null;
  require_human_review: boolean;
  human_review_completed_at: string | null;
  human_review_checklist: Record<string, boolean>;
  revision_count: number;
  revisions_included: number;
  customer_approved_at: string | null;
  live_slug: string | null;
  hosting_end_date: string | null;
  verified_as_at: string | null;
  delivered_at: string | null;
  satisfaction_rating: number | null;
  satisfaction_comment: string | null;
  human_minutes: number;
  unusual_requirements: string | null;
};

export type OrderEvent = {
  id: string;
  order_id: string;
  created_at: string;
  actor: Actor;
  event_type: string;
  summary: string;
  payload: Record<string, unknown>;
};

export type OrderFileMeta = {
  id: string;
  order_id: string;
  created_at: string;
  section: string;
  kind: string;
  filename: string;
  content_type: string;
  byte_size: number;
};

export type OrderIssue = {
  id: string;
  order_id: string;
  created_at: string;
  updated_at: string;
  source: string;
  severity: "low" | "medium" | "high";
  code: string;
  section: string | null;
  ops_message: string;
  customer_message: string;
  status: "open" | "resolved" | "waived";
  resolved_at: string | null;
};

export type OutboundMessage = {
  id: string;
  order_id: string | null;
  created_at: string;
  kind: string;
  to_email: string;
  subject: string;
  body: string;
  status: "queued" | "approved" | "sent" | "cancelled";
  send_after: string | null;
  approved_at: string | null;
  sent_at: string | null;
};

export type Confirmation = {
  section: FactSection;
  confirmed_at: string;
  confirmed_name: string | null;
};

export type DetectedIssue = {
  severity: "low" | "medium" | "high";
  code: string;
  section: ChecklistSectionId | FactSection | "general";
  ops_message: string;
  customer_message: string;
};

export type PaymentView = {
  visible: boolean;
  links_enabled: boolean;
  held_message: string | null;
  tier: PricingTier | null;
  founding_slot: FoundingSlot | null;
  deposit_aud: number | null;
  balance_aud: number | null;
  total_aud: number | null;
  deposit_link: string | null;
  balance_link: string | null;
  balance_fallback: string | null;
  payment_copy: string | null;
  deposit_paid_at: string | null;
  balance_paid_at: string | null;
  gst_note: string;
};
