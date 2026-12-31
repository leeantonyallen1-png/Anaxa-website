import { SUPERLATIVES } from "./constants";
import { formatAwstDate, parseFlexibleDate, startOfAwstDay } from "./dates";
import { collectEvidenceText, parseMoney } from "./evidence";
import type { DetectedIssue, EvidencePack, OrderFileMeta } from "./types";

function textHasSuperlative(text: string): string | null {
  const lower = text.toLowerCase();
  for (const word of SUPERLATIVES) {
    const pattern = new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
    if (pattern.test(lower)) return word;
  }
  return null;
}

function daysUntil(expiry: Date, today: Date): number {
  return Math.round((expiry.getTime() - today.getTime()) / (24 * 60 * 60 * 1000));
}

export function runEvidenceChecks(
  pack: EvidencePack,
  files: OrderFileMeta[],
  unusualRequirements?: string | null,
): DetectedIssue[] {
  const issues: DetectedIssue[] = [];
  const today = startOfAwstDay();
  const fileIds = new Set(files.filter((file) => file.kind === "evidence").map((file) => file.id));
  const filesBySection = (section: string) =>
    files.filter((file) => file.kind === "evidence" && file.section === section);

  const company = pack.company ?? {};
  if (company.abn && !filesBySection("company").length && !company.website && !company.legal_name) {
    issues.push({
      severity: "medium",
      code: "missing_company_evidence",
      section: "company",
      ops_message: "Company ABN is entered but no company extract, website, or supporting file is attached.",
      customer_message: "Please confirm your ABN and upload a company extract or other proof if you have it.",
    });
  }

  (pack.projects ?? []).forEach((project, index) => {
    const n = index + 1;
    const started = Boolean(
      project.client_descriptor || project.location || project.value || project.scope || project.outcomes,
    );
    if (!started) return;
    if (!project.client_descriptor || !project.location || !project.value || !project.scope || !project.outcomes) {
      issues.push({
        severity: "high",
        code: `missing_project_fields_${n}`,
        section: "projects",
        ops_message: `Project ${n} is missing one or more of: client descriptor, location, value, scope, outcomes.`,
        customer_message: `Please complete project ${n}: client descriptor, location, value, dates, scope and measurable outcomes.`,
      });
    }
    if (!project.start_date || !project.end_date) {
      issues.push({
        severity: "high",
        code: `missing_project_dates_${n}`,
        section: "projects",
        ops_message: `Project ${n} is missing a start or end date.`,
        customer_message: `Please confirm the start and end dates for project ${n}.`,
      });
    }
    const start = project.start_date ? parseFlexibleDate(project.start_date) : null;
    const end = project.end_date ? parseFlexibleDate(project.end_date) : null;
    if (start && end && end.getTime() < start.getTime()) {
      issues.push({
        severity: "high",
        code: `project_dates_contradiction_${n}`,
        section: "projects",
        ops_message: `Project ${n} ends on ${formatAwstDate(end)} which is before the start date ${formatAwstDate(start)}.`,
        customer_message: `Please confirm the dates for project ${n}. The end date is earlier than the start date.`,
      });
    }
    const value = parseMoney(project.value);
    if (project.value && (value == null || value <= 0)) {
      issues.push({
        severity: "medium",
        code: `project_value_invalid_${n}`,
        section: "projects",
        ops_message: `Project ${n} value “${project.value}” is not a usable dollar amount.`,
        customer_message: `Please confirm the contract value for project ${n}.`,
      });
    }
    if (project.referee_name && !project.referee_consent) {
      issues.push({
        severity: "medium",
        code: `referee_without_consent_${n}`,
        section: "projects",
        ops_message: `Project ${n} names a referee without recorded consent.`,
        customer_message: `Please confirm referee consent for project ${n}, or remove the referee name.`,
      });
    }
    if (index === 0 && !filesBySection("projects").length) {
      issues.push({
        severity: "medium",
        code: "missing_project_evidence",
        section: "projects",
        ops_message: "Projects are listed but no project evidence file is uploaded.",
        customer_message: "Please upload project evidence such as a contract extract, completion note, or photo pack.",
      });
    }
  });

  const projectValues = (pack.projects ?? [])
    .map((project) => parseMoney(project.value))
    .filter((value): value is number => value != null);
  if (projectValues.length >= 2) {
    const max = Math.max(...projectValues);
    const min = Math.min(...projectValues);
    if (min > 0 && max / min >= 50) {
      issues.push({
        severity: "low",
        code: "project_value_spread",
        section: "projects",
        ops_message: `Project values range from ${min} to ${max}, a spread of 50× or more. Confirm none are typos.`,
        customer_message: "Please confirm the project values. One figure looks much larger or smaller than the others.",
      });
    }
  }

  (pack.insurances ?? []).forEach((policy, index) => {
    const n = index + 1;
    if (!policy.type && !policy.amount && !policy.expiry) return;
    const insuranceFiles = filesBySection("insurances");
    if ((!policy.file_id || !fileIds.has(policy.file_id)) && insuranceFiles.length < n) {
      issues.push({
        severity: "high",
        code: `missing_insurance_certificate_${n}`,
        section: "insurances",
        ops_message: `Insurance ${n} (${policy.type || "unnamed"}) has no certificate upload.`,
        customer_message: `Please upload the certificate of currency for ${policy.type || `insurance ${n}`}.`,
      });
    }
    const entered = parseMoney(policy.amount);
    const certificate = parseMoney(policy.certificate_amount);
    if (entered != null && certificate != null && entered !== certificate) {
      issues.push({
        severity: "high",
        code: `insurance_amount_mismatch_${n}`,
        section: "insurances",
        ops_message: `Insurance ${n} amount ${policy.amount} does not match the certificate field ${policy.certificate_amount}.`,
        customer_message: `Please confirm the insured amount for ${policy.type || `insurance ${n}`}. The figure entered does not match the certificate amount.`,
      });
    }
    const expiry = policy.expiry ? parseFlexibleDate(policy.expiry) : null;
    if (policy.expiry && !expiry) {
      issues.push({
        severity: "medium",
        code: `insurance_expiry_unreadable_${n}`,
        section: "insurances",
        ops_message: `Insurance ${n} expiry “${policy.expiry}” could not be read.`,
        customer_message: `Please confirm the expiry date for ${policy.type || `insurance ${n}`} as DD MMM YYYY.`,
      });
    }
    if (expiry) {
      const remaining = daysUntil(expiry, today);
      if (remaining < 0) {
        issues.push({
          severity: "high",
          code: `insurance_expired_${n}`,
          section: "insurances",
          ops_message: `Insurance ${n} expired on ${formatAwstDate(expiry)} AWST.`,
          customer_message: `Please upload a current certificate for ${policy.type || `insurance ${n}`}. The expiry entered is ${formatAwstDate(expiry)}.`,
        });
      } else if (remaining <= 60) {
        issues.push({
          severity: "medium",
          code: `insurance_expiring_${n}`,
          section: "insurances",
          ops_message: `Insurance ${n} expires on ${formatAwstDate(expiry)} AWST (${remaining} days).`,
          customer_message: `Please confirm ${policy.type || `insurance ${n}`}. It expires on ${formatAwstDate(expiry)}.`,
        });
      }
    }
    if (policy.certificate_expiry && policy.expiry) {
      const certExpiry = parseFlexibleDate(policy.certificate_expiry);
      const enteredExpiry = parseFlexibleDate(policy.expiry);
      if (certExpiry && enteredExpiry && formatAwstDate(certExpiry) !== formatAwstDate(enteredExpiry)) {
        issues.push({
          severity: "medium",
          code: `insurance_expiry_mismatch_${n}`,
          section: "insurances",
          ops_message: `Insurance ${n} expiry ${policy.expiry} does not match certificate expiry ${policy.certificate_expiry}.`,
          customer_message: `Please confirm the expiry date for ${policy.type || `insurance ${n}`}.`,
        });
      }
    }
  });

  (pack.licences ?? []).forEach((licence, index) => {
    const n = index + 1;
    if (!licence.name && !licence.number && !licence.expiry) return;
    const licenceFiles = filesBySection("licences");
    if ((!licence.file_id || !fileIds.has(licence.file_id)) && licenceFiles.length < n) {
      issues.push({
        severity: "high",
        code: `missing_licence_upload_${n}`,
        section: "licences",
        ops_message: `Licence ${n} (${licence.name || "unnamed"}) has no upload.`,
        customer_message: `Please upload a copy of ${licence.name || `licence ${n}`}.`,
      });
    }
    const expiry = licence.expiry ? parseFlexibleDate(licence.expiry) : null;
    if (licence.expiry && expiry) {
      const remaining = daysUntil(expiry, today);
      if (remaining < 0) {
        issues.push({
          severity: "high",
          code: `licence_expired_${n}`,
          section: "licences",
          ops_message: `Licence ${n} expired on ${formatAwstDate(expiry)} AWST.`,
          customer_message: `Please upload a current copy of ${licence.name || `licence ${n}`}. The expiry entered is ${formatAwstDate(expiry)}.`,
        });
      } else if (remaining <= 60) {
        issues.push({
          severity: "medium",
          code: `licence_expiring_${n}`,
          section: "licences",
          ops_message: `Licence ${n} expires on ${formatAwstDate(expiry)} AWST.`,
          customer_message: `Please confirm ${licence.name || `licence ${n}`}. It expires on ${formatAwstDate(expiry)}.`,
        });
      }
    }
  });

  const safety = pack.safety ?? {};
  if (safety.lti || safety.mti || safety.tri || safety.notes) {
    if (!safety.hours_worked || !safety.period) {
      issues.push({
        severity: "high",
        code: "safety_missing_denominator",
        section: "safety",
        ops_message: "Safety statistics were entered without hours worked and/or the reporting period.",
        customer_message: "Please confirm hours worked and the reporting period for the safety statistics.",
      });
    }
  }

  const blob = collectEvidenceText(pack);
  const superlative = textHasSuperlative(blob);
  if (superlative) {
    issues.push({
      severity: "medium",
      code: "unsupported_superlative",
      section: "services",
      ops_message: `Unsupported superlative “${superlative}” appears in the evidence pack.`,
      customer_message: `Please confirm or reword the claim that uses “${superlative}”. Capability statements cannot use unsupported superlatives.`,
    });
  }

  const unusual = [unusualRequirements, pack.tenders?.unusual_requirements, pack.services?.summary]
    .filter(Boolean)
    .join(" ");
  if (/within 48 hours|same day|overnight delivery|guarantee.*prequal/i.test(unusual)) {
    issues.push({
      severity: "medium",
      code: "unusual_requirement",
      section: "tenders",
      ops_message: "Unusual delivery or prequalification requirement flagged for owner review.",
      customer_message: "Please confirm the deadline or register requirement you noted so we can check it against the 5–7 business day delivery window.",
    });
  }

  const seen = new Set<string>();
  return issues.filter((issue) => {
    if (seen.has(issue.code)) return false;
    seen.add(issue.code);
    return true;
  });
}
