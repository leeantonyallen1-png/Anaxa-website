import { FIT_SECTORS } from "./constants";
import type { FitBand, FitDecision, FitReason } from "./types";

export type QualificationInput = {
  trade_sector?: string | null;
  wa_location?: string | null;
  website_url?: string | null;
  has_pdf?: boolean;
  has_existing_materials?: boolean | null;
  intake_note?: string | null;
  company_name?: string | null;
  unusual_requirements?: string | null;
};

const RED_FLAG_PATTERNS: { code: string; label: string; pattern: RegExp; impact: number }[] = [
  {
    code: "tender_win_promise",
    label: "The enquiry asks for a guaranteed tender win.",
    pattern: /guarantee(d)? (a )?(tender|win)|promise (a )?win/i,
    impact: -30,
  },
  {
    code: "invent_credentials",
    label: "The enquiry asks Anaxa to invent credentials or project history.",
    pattern: /invent|make up|fake (iso|insurance|project)|backdate/i,
    impact: -40,
  },
  {
    code: "residential_only",
    label: "The work described is residential-only rather than commercial or civil supply.",
    pattern: /residential only|home renovation|domestic only/i,
    impact: -20,
  },
];

export function scoreFit(input: QualificationInput): {
  score: number;
  band: FitBand;
  decision: FitDecision;
  reasons: FitReason[];
  decline_suggestion: string | null;
} {
  const reasons: FitReason[] = [];
  let score = 40;
  const blob = [input.intake_note, input.unusual_requirements, input.company_name, input.trade_sector]
    .filter(Boolean)
    .join(" ");

  if (input.trade_sector && FIT_SECTORS.includes(input.trade_sector as (typeof FIT_SECTORS)[number])) {
    score += 25;
    reasons.push({
      code: "sector_fit",
      label: `${input.trade_sector} is a core Anaxa sector.`,
      impact: 25,
    });
  } else if (input.trade_sector === "Other") {
    score += 8;
    reasons.push({
      code: "sector_other",
      label: "Sector is listed as Other, so fit needs a human look.",
      impact: 8,
    });
  } else {
    reasons.push({
      code: "sector_unknown",
      label: "Trade or sector was not supplied.",
      impact: 0,
    });
  }

  if (input.wa_location && /wa|perth|western australia|pilbara|kimberley|goldfields|southwest|south west/i.test(input.wa_location)) {
    score += 10;
    reasons.push({
      code: "wa_location",
      label: `Location “${input.wa_location}” is in Western Australia.`,
      impact: 10,
    });
  } else if (input.wa_location) {
    score += 4;
    reasons.push({
      code: "location_supplied",
      label: `Location supplied: ${input.wa_location}.`,
      impact: 4,
    });
  } else {
    reasons.push({
      code: "location_missing",
      label: "WA location was not supplied.",
      impact: 0,
    });
  }

  const hasEvidence = Boolean(input.website_url) || Boolean(input.has_pdf) || input.has_existing_materials === true;
  if (hasEvidence) {
    score += 20;
    reasons.push({
      code: "has_evidence",
      label: "The enquiry includes a website, PDF, or other existing materials.",
      impact: 20,
    });
  } else if (input.has_existing_materials === false && (input.intake_note?.trim().length ?? 0) >= 3) {
    score += 10;
    reasons.push({
      code: "greenfield_intake",
      label: "Greenfield intake: trade and region were supplied, but no current statement yet.",
      impact: 10,
    });
  } else {
    score -= 10;
    reasons.push({
      code: "no_evidence",
      label: "No website, PDF, or project evidence was supplied with the enquiry.",
      impact: -10,
    });
  }

  if (input.company_name && input.company_name.trim().length >= 2) {
    score += 5;
    reasons.push({
      code: "company_named",
      label: "A company name was supplied.",
      impact: 5,
    });
  }

  if (/urgent|this week|tomorrow|asap|48 hours/i.test(blob)) {
    score -= 5;
    reasons.push({
      code: "tight_timeline",
      label: "The enquiry asks for a very tight timeline. Delivery is 5–7 business days from complete inputs.",
      impact: -5,
    });
  } else {
    reasons.push({
      code: "timeline_ok",
      label: "No impossible timeline was stated.",
      impact: 0,
    });
  }

  for (const flag of RED_FLAG_PATTERNS) {
    if (flag.pattern.test(blob)) {
      score += flag.impact;
      reasons.push({ code: flag.code, label: flag.label, impact: flag.impact });
    }
  }

  score = Math.max(0, Math.min(100, score));
  const band: FitBand = score >= 70 ? "high" : score >= 45 ? "medium" : "low";
  const hardFail = reasons.some((reason) => reason.code === "invent_credentials" || reason.code === "tender_win_promise");
  const decision: FitDecision = hardFail || band === "low" ? "declined" : band === "medium" ? "review" : "qualified";
  const decline_suggestion =
    decision === "declined"
      ? "Thank you for contacting Anaxa. We only rebuild evidence-backed capability statements for WA trade and civil contractors, and we never invent credentials or promise tender wins. If you have real project, insurance and licence evidence, reply to hello@anaxabids.com.au and we can look again. For a single tender scan, BidCheck AU at https://bidcheck.au may be a better first step."
      : null;

  return { score, band, decision, reasons, decline_suggestion };
}
