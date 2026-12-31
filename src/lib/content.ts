export const COMPANY = {
  legalName: "A.C.N. 699 029 591 PTY LTD",
  tradingName: "Anaxa",
  abn: "32 699 029 591",
  acn: "699 029 591",
  email: "hello@anaxabids.com.au",
  site: "https://anaxabids.com.au",
  bidcheck: "https://bidcheck.au",
  gstNote: "No GST charged — not currently registered for GST",
} as const;

export const LAST_CHECKED = "24 Dec 2026 (Illustrative)";

export const OFFER_TERMS = {
  delivery:
    "5–7 business days from receipt of complete client inputs (discovery call + evidence pack).",
  payment:
    "Payment details are issued after a place is reserved. A deposit is due to start. The balance is due on final delivery, before handover of the final files and hosting. The Founding Client Offer is $995 AUD flat: $497.50 deposit and $497.50 on final delivery. The standard package is $1,250 AUD flat: $625 deposit and $625 on final delivery. Flat pricing, no GST charged while unregistered.",
  standardPayment:
    "The standard package is $1,250 AUD flat: $625 deposit and $625 on final delivery. Payment details are issued after a place is reserved.",
  cancellation:
    "Full deposit refund if cancelled before discovery begins. If cancelled after discovery or drafting starts, work completed to date is retained and any unused portion is handled fairly in writing.",
  insufficientEvidence:
    "Anaxa never invents credentials, safety metrics, or project claims. If key proof (e.g. CoCs, licences, project values) is missing, we either pause the delivery clock at no extra cost until you supply it, or deliver the statement with verified facts only and flag missing items on your Tender-Readiness Gap Checklist.",
  hosting:
    "12 months of initial hosted Living Capability Statement page access is included with every capability statement rebuild. No forced subscription.",
  passCancellation:
    "Cancelling the optional $79/mo Always-Current Pass during the first 12 months leaves your included 12-month live hosted Living Capability Statement page intact. Cancelling only pauses quarterly refreshes; the live page remains active for the full included 12 months before transitioning to the static Verified-As-At Contact Snapshot.",
  fallback:
    "If the optional $79/mo Always-Current Pass is cancelled during the first 12 months, quarterly refreshes pause and the included live hosted Living Capability Statement page remains active for the full included 12 months. After those 12 months, or if the pass is not renewed after that included period, the QR code and URL never break or 404. The page switches cleanly to a static Verified-As-At Contact Snapshot showing the original last-checked date, estimating desk contact details, and PDF download, while pausing live Current status ticks on time-sensitive credentials such as insurance CoCs so nothing stale is ever misrepresented as current.",
  bidcheckFounding:
    "1 complimentary BidCheck AU assessment (https://bidcheck.au) is included with the first 3 Founding Client Offer places, subject to BidCheck AU being available for customer use. This complimentary assessment is not bundled by default in the $1,250 standard package.",
  bidcheckDistinct:
    "BidCheck AU is a separate tender-assessment product: $79 for a single assessment, or $99/mo for unlimited scans. Anaxa’s optional Always-Current Pass is $79/mo and keeps a hosted Living Capability Statement page current.",
} as const;

export const PRIVACY_RETENTION_NOTE =
  "Private uploads are used solely for your assessment or capability statement, stored privately, and never shared publicly. If you do not proceed, they are permanently deleted within 30 days, or immediately on request by emailing hello@anaxabids.com.au.";

export const TRADE_SECTORS = [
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

export type TradeSector = (typeof TRADE_SECTORS)[number];

export const BUYER_QUESTIONS = [
  {
    number: "01",
    question: "Are you qualified?",
    before:
      "No ABN/ACN on the cover, a Hotmail address and fax number, and vague compliance copy. Insurance is “available on request” with no dollar limits.",
    after:
      "Page 1 Key Credentials at a Glance surfaces ABN/ACN, $20M Public Liability, WA Statutory Workers Comp, $8M Plant, $5M Contract Works, ISO 9001:2015 scope and validity, and honest HSEQ wording. Portal registration is not claimed as formal prequalification.",
  },
  {
    number: "02",
    question: "Can you do our work?",
    before:
      "A full page of Mission/Vision/Values, then 22 catch-all services mixing commercial civil earthworks with driveway repairs, yard cleanups and pool excavations.",
    after:
      "Page 1 leads with work and geography: bulk earthworks, subdivision and civil infrastructure across Perth Metro and Regional WA. Four focused commercial civil pillars sit at the top of Page 2, with no residential filler.",
  },
  {
    number: "03",
    question: "Have you done it before?",
    before:
      "The real 2024–2026 projects are buried in a misaligned Word table: no contract values, vague clients, a “Mar 2106” date typo, and residential odd-job rows.",
    after:
      "A clean six-project 2024–2026 track record table reconciled to $6.54M, backed by four evidenced case studies structured as Challenge / Action / Substantiated Result.",
  },
  {
    number: "04",
    question: "Can we trust your claims?",
    before:
      "Unattributed testimonials, no safety figures, Kewdale in the text versus Welshpool on the cover, mixed fonts, and typos.",
    after:
      "FY24–FY26 safety reporting, explicit ISO 9001 scope and currency, honest non-certified HSEQ alignment, grounded WA local content framing, and referee handling that requires prior client consent.",
  },
  {
    number: "05",
    question: "Can you deliver?",
    before:
      "A bare plant list with no fleet numbers, machine-control specs, maintenance assurance or named delivery leadership, then half a page of empty space.",
    after:
      "A 21-unit owned fleet schedule with Trimble 3D-GPS machine control, Welshpool OEM preventive maintenance, named leadership for ~25 direct WA personnel, and a four-stage civil delivery and QA workflow.",
  },
  {
    number: "06",
    question: "How do we engage you?",
    before:
      "A personal Hotmail address, a dead fax number, and “give Dave a call for a free quote” buried at the bottom of page 6.",
    after:
      "An Estimating & Tender Desk bar on Page 1, repeated in a grounded Page 5 engagement block. The estimating and compliance pack is available on request, with no unrealistic turnaround promises.",
  },
] as const;

export const INCLUDED = [
  {
    title: "Discovery interview and credential review",
    body: "A structured evidence-pack intake so every claim is checked against your actual 2026 projects, insurances, licences, plant and HSEQ systems.",
  },
  {
    title: "4–6 page written and designed capability statement PDF plus editable master",
    body: "Executive A4 layout engineered for initial procurement screening and comfortable reading on a phone. You keep the editable master.",
  },
  {
    title: "3–4 evidence-backed case studies",
    body: "Structured as Challenge / Action / Substantiated Result, with clean referee-verification framing.",
  },
  {
    title: "One consolidated revision round",
    body: "A tight pass to finalise wording, figures and sign-off.",
  },
  {
    title: "Tender-Readiness Gap Checklist",
    body: "Plain-English notes on missing evidence, compliance gaps or documentation upgrades spotted in review. Deeper tender-readiness consulting is priced separately.",
  },
  {
    title: "12 months hosted Living Capability Statement page",
    body: "Initial hosted page access is included with every rebuild. No forced subscription. Cancelling the optional $79/mo Always-Current Pass during the first 12 months leaves your included 12-month live hosted Living Capability Statement page intact. Cancelling only pauses quarterly refreshes; the live page remains active for the full included 12 months before transitioning to the static Verified-As-At Contact Snapshot.",
  },
] as const;
