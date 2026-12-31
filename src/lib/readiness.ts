export const READINESS_SECTORS = [
  { id: "civil-earthworks", label: "Civil earthworks and infrastructure" },
  { id: "mining-services", label: "Mining services and remote-site work" },
  { id: "industrial-maintenance", label: "Industrial maintenance and shutdowns" },
  { id: "trade", label: "Trade contractor (electrical, mechanical, fabrication or similar)" },
  { id: "other", label: "Other industrial or construction subcontracting" },
] as const;

export type ReadinessSector = (typeof READINESS_SECTORS)[number]["id"];

export type ReadinessAnswers = {
  sector: string;
  currentStatement: string;
  projects: string;
  insurances: string;
  licences: string;
  safety: string;
  plant: string;
  people: string;
  registers: string[];
  tailoring: string;
  statementUrl?: string;
};

export type WeaknessId =
  | "no_statement"
  | "projects"
  | "insurances"
  | "licences"
  | "safety"
  | "plant"
  | "people"
  | "registers"
  | "tailoring"
  | "chatgpt";

export type WeaknessResult = {
  id: WeaknessId;
  title: string;
  finding: string;
  improvement: string;
  score: number;
};

export type ReadinessResult = {
  score: number;
  band: "Needs work before screening" | "Partial — gaps a buyer will notice" | "Mostly ready — tighten the proof";
  weaknesses: WeaknessResult[];
  recommendedSlug: string | null;
};

const REQUIRED_SINGLE = [
  "sector",
  "currentStatement",
  "projects",
  "insurances",
  "licences",
  "safety",
  "plant",
  "people",
  "tailoring",
] as const;

export const READINESS_QUESTIONS = [
  {
    id: "sector",
    prompt: "Which work best describes your business?",
    options: READINESS_SECTORS.map((item) => ({ id: item.id, label: item.label })),
  },
  {
    id: "currentStatement",
    prompt: "What capability statement do you have now?",
    options: [
      { id: "none", label: "None — we send a website, email or verbal intro" },
      { id: "old", label: "An older Word or PDF that has not been rebuilt recently" },
      { id: "chatgpt", label: "A draft written mainly with ChatGPT or a similar tool" },
      { id: "recent", label: "A recent statement we already send with tenders" },
    ],
  },
  {
    id: "projects",
    prompt: "Does it list specific projects with contract values and dates?",
    options: [
      { id: "complete", label: "Yes — named or clearly described jobs, with values and dates" },
      { id: "partial", label: "Some projects, but values or dates are missing" },
      { id: "generic", label: "Only a general experience paragraph or service list" },
      { id: "none", label: "No project proof is written down" },
    ],
  },
  {
    id: "insurances",
    prompt: "Are insurances shown with amounts and expiry dates?",
    options: [
      { id: "complete", label: "Yes — type, amount and expiry for the covers buyers ask for" },
      { id: "amounts", label: "Amounts are shown, but expiries are missing" },
      { id: "mentioned", label: "Insurance is mentioned, without amounts or expiries" },
      { id: "none", label: "Insurance is not in the statement" },
    ],
  },
  {
    id: "licences",
    prompt: "Are licences, tickets or registrations listed so a buyer can check them?",
    options: [
      { id: "complete", label: "Yes — licence or ticket types, numbers or classes, and who holds them" },
      { id: "partial", label: "Some licences are named, without enough detail to verify" },
      { id: "none", label: "Licences and tickets are not listed" },
    ],
  },
  {
    id: "safety",
    prompt: "Are safety statistics shown with hours worked for a defined period?",
    options: [
      { id: "complete", label: "Yes — hours worked plus LTI, TRIFR or equivalent for a stated period" },
      { id: "stats_only", label: "Some safety figures, but hours worked or the period is missing" },
      { id: "none", label: "No safety statistics — only a commitment to safety" },
    ],
  },
  {
    id: "plant",
    prompt: "Is plant and equipment listed clearly enough for the work you tender?",
    options: [
      { id: "complete", label: "Yes — key plant, owned or hired, matched to the work" },
      { id: "basic", label: "A short list, without ownership, capacity or relevance" },
      { id: "none", label: "Plant is not listed" },
      { id: "na", label: "Plant is not central to our work" },
    ],
  },
  {
    id: "people",
    prompt: "Are key people named with the roles a buyer would contact?",
    options: [
      { id: "complete", label: "Yes — estimating, operations or site leads with roles" },
      { id: "names", label: "Names appear, without clear roles or responsibility" },
      { id: "none", label: "No key people are named" },
    ],
  },
  {
    id: "tailoring",
    prompt: "How do you currently tailor material for each tender?",
    options: [
      { id: "same", label: "We send the same PDF every time" },
      { id: "light", label: "We make light edits to the cover letter or first page" },
      { id: "rewrite", label: "We rewrite from scratch for most tenders" },
      { id: "chatgpt", label: "We paste the tender into ChatGPT and tidy the output" },
      { id: "nothing", label: "We do not send a capability statement" },
    ],
  },
] as const;

export const REGISTER_OPTIONS = [
  { id: "tenders-wa", label: "Tenders WA" },
  { id: "local-gov", label: "Local government panels or VendorPanel" },
  { id: "mining", label: "Mining owner or contractor portals" },
  { id: "icn", label: "ICN Gateway" },
  { id: "none", label: "None yet, or not sure" },
] as const;

const WEAKNESS_COPY: Record<
  WeaknessId,
  { title: string; finding: Record<string, string>; improvement: string }
> = {
  no_statement: {
    title: "No screening document a buyer can file",
    finding: {
      none: "You currently have no capability statement. Procurement teams screening Tenders WA, VendorPanel or a local-government panel cannot find ABN, insurance, project proof or a contact desk in one place.",
      chatgpt:
        "A draft can read smoothly and still need a review before screening, so insurance, licences and project figures are checked against the evidence pack.",
      default: "The current material is not yet a complete capability statement a buyer can screen quickly.",
    },
    improvement:
      "Build a 4–6 page statement that leads with credentials, relevant work and a named estimating contact, then keep a hosted living page so those facts stay findable after the PDF is sent.",
  },
  projects: {
    title: "Project proof is too thin to compare",
    finding: {
      partial: "Some projects are listed, but missing values or dates stop a buyer from judging whether the work is relevant and recent.",
      generic: "Experience is described in general terms. A buyer cannot see specific jobs, locations, values or dates.",
      none: "No project proof is written down, so the statement cannot answer “have you done this work before?”",
      default: "Project evidence is not yet specific enough for procurement screening.",
    },
    improvement:
      "List recent jobs with a client descriptor, location, contract value, dates, scope and a substantiated outcome. Reconcile the figures so they match what you would put in a tender schedule.",
  },
  insurances: {
    title: "Insurance cannot be verified from the statement",
    finding: {
      amounts: "Insurance amounts appear, but expiry dates are missing. A buyer cannot tell whether the cover is current.",
      mentioned: "Insurance is mentioned without dollar limits or expiries. “Available on request” slows screening and looks incomplete.",
      none: "Insurance is not in the statement. Public liability, workers compensation and any plant or contract-works cover are standard pre-qual questions.",
      default: "Insurance details are not yet complete enough to verify.",
    },
    improvement:
      "Show each required cover with the amount, insurer descriptor and expiry, and keep Certificates of Currency ready. Flag any gap honestly rather than implying cover you cannot evidence.",
  },
  licences: {
    title: "Licences and tickets are not checkable",
    finding: {
      partial: "Some licences are named, but a buyer cannot see class, number or who holds them.",
      none: "Licences, high-risk work tickets or registrations are not listed, so a buyer cannot confirm you are qualified for the work.",
      default: "Licence evidence is incomplete.",
    },
    improvement:
      "List the licences and tickets that match the work you tender, with enough detail to verify, and note expiry or renewal where it applies.",
  },
  safety: {
    title: "Safety claims are not backed by hours worked",
    finding: {
      stats_only: "Safety figures appear without hours worked or a defined period, so LTI or TRIFR numbers cannot be interpreted.",
      none: "The statement commits to safety without hours worked, LTIs or TRIFR. Buyers treat that as an unanswered pre-qual question.",
      default: "Safety reporting is incomplete.",
    },
    improvement:
      "State hours worked, LTI count and TRIFR (or your recorded equivalent) for a named period. If a figure is not yet tracked, say so and put it on the gap checklist.",
  },
  plant: {
    title: "Delivery capacity is hard to see",
    finding: {
      basic: "Plant is listed only briefly, without ownership, capacity or a link to the work you tender.",
      none: "Plant and equipment are not listed, so a buyer cannot see whether you can resource the package.",
      default: "Plant evidence is too thin for screening.",
    },
    improvement:
      "Add a concise plant schedule: key machines, owned or hired, and any control or maintenance points that matter to the work.",
  },
  people: {
    title: "A buyer cannot see who would deliver the work",
    finding: {
      names: "People are named without clear roles, so estimating and site responsibility stay vague.",
      none: "No key people are named. Procurement contacts need to know who prices the work and who runs it.",
      default: "Key-person evidence is incomplete.",
    },
    improvement:
      "Name the estimating contact and the delivery leads, with roles. Keep personal mobile numbers optional; a monitored estimating desk is enough for screening.",
  },
  registers: {
    title: "The statement is not aimed at the registers you use",
    finding: {
      none: "You are not yet targeting a named register, or you are unsure. The statement still needs the answers those portals ask for: insurance, safety, projects and contacts.",
      default:
        "The current material is not organised around the pre-qual questions used on Tenders WA, local-government panels, VendorPanel or mining portals.",
    },
    improvement:
      "Map the statement to the registers you actually use. Put findable answers for insurance, safety, relevant projects and contacts up front, and do not describe portal registration as formal prequalification.",
  },
  tailoring: {
    title: "Each tender starts from a weak or generic base",
    finding: {
      same: "Sending the same PDF every time leaves buyers to hunt for the answers that matter to their package.",
      rewrite: "Rewriting from scratch for most tenders is slow and makes figures drift between versions.",
      nothing: "If no capability statement is sent, the buyer screens whatever fragments they already have.",
      default: "Tender tailoring is not yet built on a stable, evidence-backed master.",
    },
    improvement:
      "Keep one verified master statement, then tailor a short cover note to the package. Do not rebuild the facts for every tender.",
  },
  chatgpt: {
    title: "A draft still needs review before it is sent",
    finding: {
      default:
        "AI can draft and analyse evidence, but Anaxa delivers a reviewed, branded, client-approved statement with a hosted credentials page.",
    },
    improvement:
      "Use a person-reviewed, evidence-backed statement. Every insurance, licence, safety and project claim should be checked against a document you can produce, then published on a living page with a verified-as-at date.",
  },
};

const PRIORITY: WeaknessId[] = [
  "no_statement",
  "chatgpt",
  "insurances",
  "projects",
  "safety",
  "licences",
  "registers",
  "people",
  "plant",
  "tailoring",
];

function add(scores: Record<WeaknessId, number>, id: WeaknessId, points: number) {
  scores[id] += points;
}

export function isReadinessSector(value: string): value is ReadinessSector {
  return READINESS_SECTORS.some((item) => item.id === value);
}

export function parseReadinessAnswers(input: unknown): ReadinessAnswers | null {
  if (!input || typeof input !== "object") return null;
  const raw = input as Record<string, unknown>;
  const answers: Partial<ReadinessAnswers> = {};
  for (const key of REQUIRED_SINGLE) {
    const value = raw[key];
    if (typeof value !== "string" || !value.trim()) return null;
    answers[key] = value.trim();
  }
  const registers = raw.registers;
  if (!Array.isArray(registers) || registers.length === 0 || registers.some((item) => typeof item !== "string")) {
    return null;
  }
  const allowedRegisters = new Set(REGISTER_OPTIONS.map((item) => item.id));
  const cleanedRegisters = registers.map((item) => String(item)).filter((item) => allowedRegisters.has(item as (typeof REGISTER_OPTIONS)[number]["id"]));
  if (cleanedRegisters.length === 0) return null;
  if (!isReadinessSector(answers.sector ?? "")) return null;

  const statementUrl = typeof raw.statementUrl === "string" ? raw.statementUrl.trim() : "";
  return {
    sector: answers.sector!,
    currentStatement: answers.currentStatement!,
    projects: answers.projects!,
    insurances: answers.insurances!,
    licences: answers.licences!,
    safety: answers.safety!,
    plant: answers.plant!,
    people: answers.people!,
    registers: cleanedRegisters,
    tailoring: answers.tailoring!,
    statementUrl: statementUrl || undefined,
  };
}

export function scoreReadiness(answers: ReadinessAnswers): ReadinessResult {
  const scores = Object.fromEntries(PRIORITY.map((id) => [id, 0])) as Record<WeaknessId, number>;
  const findings: Partial<Record<WeaknessId, string>> = {};

  if (answers.currentStatement === "none") {
    add(scores, "no_statement", 10);
    findings.no_statement = "none";
  } else if (answers.currentStatement === "chatgpt") {
    add(scores, "chatgpt", 9);
    add(scores, "no_statement", 4);
    findings.no_statement = "chatgpt";
  } else if (answers.currentStatement === "old") {
    add(scores, "no_statement", 3);
    add(scores, "tailoring", 2);
  }

  if (answers.projects === "none") {
    add(scores, "projects", 9);
    findings.projects = "none";
  } else if (answers.projects === "generic") {
    add(scores, "projects", 8);
    findings.projects = "generic";
  } else if (answers.projects === "partial") {
    add(scores, "projects", 5);
    findings.projects = "partial";
  }

  if (answers.insurances === "none") {
    add(scores, "insurances", 9);
    findings.insurances = "none";
  } else if (answers.insurances === "mentioned") {
    add(scores, "insurances", 8);
    findings.insurances = "mentioned";
  } else if (answers.insurances === "amounts") {
    add(scores, "insurances", 5);
    findings.insurances = "amounts";
  }

  if (answers.licences === "none") {
    add(scores, "licences", 7);
    findings.licences = "none";
  } else if (answers.licences === "partial") {
    add(scores, "licences", 4);
    findings.licences = "partial";
  }

  if (answers.safety === "none") {
    add(scores, "safety", 8);
    findings.safety = "none";
  } else if (answers.safety === "stats_only") {
    add(scores, "safety", 5);
    findings.safety = "stats_only";
  }

  if (answers.plant === "none") {
    add(scores, "plant", 6);
    findings.plant = "none";
  } else if (answers.plant === "basic") {
    add(scores, "plant", 4);
    findings.plant = "basic";
  }

  if (answers.people === "none") {
    add(scores, "people", 6);
    findings.people = "none";
  } else if (answers.people === "names") {
    add(scores, "people", 3);
    findings.people = "names";
  }

  if (answers.registers.includes("none") || answers.registers.length === 0) {
    add(scores, "registers", 5);
    findings.registers = "none";
  } else {
    add(scores, "registers", 2);
  }

  if (answers.tailoring === "chatgpt") {
    add(scores, "chatgpt", 8);
    add(scores, "tailoring", 4);
    findings.tailoring = "chatgpt";
  } else if (answers.tailoring === "nothing") {
    add(scores, "tailoring", 7);
    add(scores, "no_statement", 3);
    findings.tailoring = "nothing";
  } else if (answers.tailoring === "rewrite") {
    add(scores, "tailoring", 5);
    findings.tailoring = "rewrite";
  } else if (answers.tailoring === "same") {
    add(scores, "tailoring", 4);
    findings.tailoring = "same";
  }

  if (answers.sector === "mining-services" && !answers.registers.includes("mining")) {
    add(scores, "registers", 3);
  }
  if (answers.sector === "civil-earthworks" && !answers.registers.includes("tenders-wa") && !answers.registers.includes("local-gov")) {
    add(scores, "registers", 2);
  }

  const ranked = PRIORITY.map((id) => ({ id, score: scores[id] }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || PRIORITY.indexOf(a.id) - PRIORITY.indexOf(b.id));

  const top = ranked.slice(0, 3);
  while (top.length < 3) {
    const fallback = PRIORITY.find((id) => !top.some((item) => item.id === id));
    if (!fallback) break;
    top.push({ id: fallback, score: 1 });
  }

  const weaknesses: WeaknessResult[] = top.map((item) => {
    const copy = WEAKNESS_COPY[item.id];
    const findingKey = findings[item.id] ?? "default";
    return {
      id: item.id,
      title: copy.title,
      finding: copy.finding[findingKey] ?? copy.finding.default,
      improvement: copy.improvement,
      score: item.score,
    };
  });

  const penalty = PRIORITY.reduce((sum, id) => sum + scores[id], 0);
  const score = Math.max(8, Math.min(96, 100 - penalty * 2));
  const band =
    score < 45 ? "Needs work before screening" : score < 72 ? "Partial — gaps a buyer will notice" : "Mostly ready — tighten the proof";

  const recommendedSlug = recommendedPortfolioSlug(answers.sector);

  return { score, band, weaknesses, recommendedSlug };
}

export function recommendedPortfolioSlug(sector: string): string | null {
  if (sector === "civil-earthworks") return "mardella-civil";
  if (sector === "mining-services") return "banded-ridge-mining";
  if (sector === "industrial-maintenance") return "vernier-mechanical";
  return null;
}

export function recommendedPortfolioPath(sector: string): string {
  const slug = recommendedPortfolioSlug(sector);
  return slug ? `/portfolio/${slug}` : "/portfolio";
}

export function readinessBandMeaning(band: ReadinessResult["band"]): string {
  if (band === "Needs work before screening") {
    return "A buyer would struggle to find the pre-qual answers, evidence and project proof they need.";
  }
  if (band === "Partial — gaps a buyer will notice") {
    return "Some screening answers are present, but the gaps below are likely to slow a reviewer.";
  }
  return "Most of the screening pack is in place. Tighten the remaining proof before the next tender.";
}
