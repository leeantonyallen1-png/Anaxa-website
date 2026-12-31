import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

export const FICTIONAL_NOTICE = "Fictional illustrative deliverable — no real client data";

export type PortfolioBrand = {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  headingFont: string;
  bodyFont: string;
  logoSvgPath: string;
  photoStyle: string;
  tone: string;
};

export type PortfolioPerson = {
  name: string;
  role: string;
  note?: string;
};

export type PortfolioProject = {
  title: string;
  clientDescriptor: string;
  location: string;
  value: string;
  dates: string;
  scope: string;
  outcomes: string[];
};

export type PortfolioInsurance = {
  type: string;
  amount: string;
  insurerDescriptor: string;
  expiry: string;
  status: string;
};

export type PortfolioEvidence = {
  item: string;
  type: string;
  status: string;
  expiry: string;
  reference: string;
};

export type PortfolioImprovement = {
  title: string;
  before: string;
  after: string;
  whyProcurementCares: string;
};

export type PortfolioContact = {
  desk: string;
  email: string;
  phone: string;
  location: string;
};

export type PortfolioFiles = {
  beforePdf: string;
  afterPdf: string;
  masterZip: string;
  pagePngs: string[];
};

export type PortfolioContent = {
  slug: string;
  companyName: string;
  sectorKey: string;
  tagline: string;
  fictionalNotice: string;
  verifiedAsAt: string;
  brand: PortfolioBrand;
  overview: string;
  capabilities: string[];
  people: PortfolioPerson[];
  workforce: { total: number; breakdown: string };
  plant: string[];
  competencies: string[];
  projects: PortfolioProject[];
  insurances: PortfolioInsurance[];
  safety: { hoursWorked: string; LTI: string; TRIFR: string; period: string };
  evidence: PortfolioEvidence[];
  contact: PortfolioContact;
  improvements: [PortfolioImprovement, PortfolioImprovement, PortfolioImprovement];
  files: PortfolioFiles;
  photos?: string[];
  photoCredits?: string;
  liveUrl?: string;
  abn?: string;
  acn?: string;
};

export const SECTOR_LABELS: Record<string, string> = {
  "civil-earthworks": "Civil earthworks and infrastructure",
  "mining-services": "Mining services and remote-site",
  "industrial-maintenance": "Industrial maintenance and shutdown",
  placeholder: "Placeholder fixture",
};

const CONTENT_ROOT = path.join(process.cwd(), "src/content/portfolios");
const PUBLIC_ROOT = path.join(process.cwd(), "public/portfolios");

function pageNumber(name: string): number {
  const match = name.match(/(\d+)/);
  return match ? Number(match[1]) : 0;
}

async function discoverPortfolioAssets(slug: string) {
  const root = path.join(PUBLIC_ROOT, slug);
  const pagesDir = path.join(root, "pages");
  const photosDir = path.join(root, "photos");
  const brandDir = path.join(root, "brand");
  const pageFiles = (await readdir(pagesDir).catch(() => []))
    .filter((name) => name.toLowerCase().endsWith(".png"))
    .sort((a, b) => {
      const beforeA = /before/i.test(a) ? 0 : 1;
      const beforeB = /before/i.test(b) ? 0 : 1;
      return beforeA - beforeB || pageNumber(a) - pageNumber(b) || a.localeCompare(b);
    });
  const photoFiles = (await readdir(photosDir).catch(() => [])).filter((name) =>
    /\.(jpe?g|png|webp)$/i.test(name),
  );
  const brandFiles = await readdir(brandDir).catch(() => []);
  const logo =
    brandFiles.find((name) => /logo/i.test(name) && name.endsWith(".svg") && !/light/i.test(name)) ??
    brandFiles.find((name) => name.endsWith(".svg") && !/qr/i.test(name));
  const credits = await readFile(path.join(photosDir, "CREDITS.md"), "utf8").catch(() => "");
  return {
    beforePdf: `/portfolios/${slug}/before.pdf`,
    afterPdf: `/portfolios/${slug}/after.pdf`,
    masterZip: `/portfolios/${slug}/master.zip`,
    pagePngs: pageFiles.map((name) => `/portfolios/${slug}/pages/${name}`),
    photos: photoFiles.map((name) => `/portfolios/${slug}/photos/${name}`),
    photoCredits: credits || undefined,
    logoSvgPath: logo ? `/portfolios/${slug}/brand/${logo}` : undefined,
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function asString(value: unknown, field: string): string {
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`Portfolio field ${field} must be a non-empty string`);
  }
  return value;
}

function asOptionalString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function asStringArray(value: unknown, field: string): string[] {
  if (!Array.isArray(value) || value.some((item) => typeof item !== "string")) {
    throw new Error(`Portfolio field ${field} must be a string array`);
  }
  return value;
}

export function parsePortfolioContent(raw: unknown): PortfolioContent {
  if (!isRecord(raw)) throw new Error("Portfolio content must be an object");
  const brand = raw.brand;
  const workforce = raw.workforce;
  const safety = raw.safety;
  const contact = raw.contact;
  const files = raw.files;
  if (!isRecord(brand) || !isRecord(workforce) || !isRecord(safety) || !isRecord(contact) || !isRecord(files)) {
    throw new Error("Portfolio content is missing brand, workforce, safety, contact or files");
  }
  if (!Array.isArray(raw.improvements) || raw.improvements.length !== 3) {
    throw new Error("Portfolio improvements must contain exactly 3 items");
  }
  if (!Array.isArray(raw.people) || !Array.isArray(raw.projects) || !Array.isArray(raw.insurances) || !Array.isArray(raw.evidence)) {
    throw new Error("Portfolio people, projects, insurances and evidence must be arrays");
  }

  const improvements = raw.improvements.map((item, index) => {
    if (!isRecord(item)) throw new Error(`Improvement ${index} must be an object`);
    return {
      title: asString(item.title, `improvements[${index}].title`),
      before: asString(item.before, `improvements[${index}].before`),
      after: asString(item.after, `improvements[${index}].after`),
      whyProcurementCares: asString(item.whyProcurementCares, `improvements[${index}].whyProcurementCares`),
    };
  }) as PortfolioContent["improvements"];

  return {
    slug: asString(raw.slug, "slug"),
    companyName: asString(raw.companyName, "companyName"),
    sectorKey: asString(raw.sectorKey, "sectorKey"),
    tagline: asString(raw.tagline, "tagline"),
    fictionalNotice: asString(raw.fictionalNotice, "fictionalNotice"),
    verifiedAsAt: asString(raw.verifiedAsAt, "verifiedAsAt"),
    brand: {
      primary: asString(brand.primary, "brand.primary"),
      secondary: asString(brand.secondary, "brand.secondary"),
      accent: asString(brand.accent, "brand.accent"),
      background: asString(brand.background, "brand.background"),
      headingFont: asString(brand.headingFont, "brand.headingFont"),
      bodyFont: asString(brand.bodyFont, "brand.bodyFont"),
      logoSvgPath: asString(brand.logoSvgPath, "brand.logoSvgPath"),
      photoStyle: asString(brand.photoStyle, "brand.photoStyle"),
      tone: asString(brand.tone, "brand.tone"),
    },
    overview: asString(raw.overview, "overview"),
    capabilities: asStringArray(raw.capabilities, "capabilities"),
    people: raw.people.map((item, index) => {
      if (!isRecord(item)) throw new Error(`people[${index}] must be an object`);
      return {
        name: asString(item.name, `people[${index}].name`),
        role: asString(item.role, `people[${index}].role`),
        note: typeof item.note === "string" ? item.note : undefined,
      };
    }),
    workforce: {
      total: typeof workforce.total === "number" ? workforce.total : Number(workforce.total),
      breakdown: asString(workforce.breakdown, "workforce.breakdown"),
    },
    plant: asStringArray(raw.plant, "plant"),
    competencies: asStringArray(raw.competencies, "competencies"),
    projects: raw.projects.map((item, index) => {
      if (!isRecord(item)) throw new Error(`projects[${index}] must be an object`);
      return {
        title: asString(item.title, `projects[${index}].title`),
        clientDescriptor: asString(item.clientDescriptor, `projects[${index}].clientDescriptor`),
        location: asString(item.location, `projects[${index}].location`),
        value: asString(item.value, `projects[${index}].value`),
        dates: asString(item.dates, `projects[${index}].dates`),
        scope: asString(item.scope, `projects[${index}].scope`),
        outcomes: asStringArray(item.outcomes, `projects[${index}].outcomes`),
      };
    }),
    insurances: raw.insurances.map((item, index) => {
      if (!isRecord(item)) throw new Error(`insurances[${index}] must be an object`);
      return {
        type: asString(item.type, `insurances[${index}].type`),
        amount: asString(item.amount, `insurances[${index}].amount`),
        insurerDescriptor: asString(item.insurerDescriptor, `insurances[${index}].insurerDescriptor`),
        expiry: asString(item.expiry, `insurances[${index}].expiry`),
        status: asString(item.status, `insurances[${index}].status`),
      };
    }),
    safety: {
      hoursWorked: asString(safety.hoursWorked, "safety.hoursWorked"),
      LTI: asString(safety.LTI, "safety.LTI"),
      TRIFR: asString(safety.TRIFR, "safety.TRIFR"),
      period: asString(safety.period, "safety.period"),
    },
    evidence: raw.evidence.map((item, index) => {
      if (!isRecord(item)) throw new Error(`evidence[${index}] must be an object`);
      return {
        item: asString(item.item, `evidence[${index}].item`),
        type: asString(item.type, `evidence[${index}].type`),
        status: asString(item.status, `evidence[${index}].status`),
        expiry: asString(item.expiry, `evidence[${index}].expiry`),
        reference: asString(item.reference, `evidence[${index}].reference`),
      };
    }),
    contact: {
      desk: asOptionalString(contact.desk),
      email: asString(contact.email, "contact.email"),
      phone: asString(contact.phone, "contact.phone"),
      location: asString(contact.location, "contact.location"),
    },
    improvements,
    files: {
      beforePdf: asString(files.beforePdf, "files.beforePdf"),
      afterPdf: asString(files.afterPdf, "files.afterPdf"),
      masterZip: asString(files.masterZip, "files.masterZip"),
      pagePngs: asStringArray(files.pagePngs, "files.pagePngs"),
    },
    photos: Array.isArray(raw.photos) ? raw.photos.filter((item): item is string => typeof item === "string") : undefined,
    photoCredits: typeof raw.photoCredits === "string" ? raw.photoCredits : undefined,
    liveUrl: typeof raw.liveUrl === "string" ? raw.liveUrl : undefined,
    abn: typeof raw.abn === "string" ? raw.abn : undefined,
    acn: typeof raw.acn === "string" ? raw.acn : undefined,
  };
}

export async function listPortfolioSlugs(): Promise<string[]> {
  const entries = await readdir(CONTENT_ROOT, { withFileTypes: true }).catch(() => []);
  return entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort();
}

export async function loadPortfolio(slug: string): Promise<PortfolioContent | null> {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  try {
    const raw = JSON.parse(await readFile(path.join(CONTENT_ROOT, slug, "content.json"), "utf8")) as unknown;
    const content = parsePortfolioContent(raw);
    if (content.slug !== slug) return null;
    const discovered = await discoverPortfolioAssets(slug);
    return {
      ...content,
      brand: {
        ...content.brand,
        logoSvgPath: discovered.logoSvgPath ?? content.brand.logoSvgPath,
      },
      files: {
        beforePdf: discovered.beforePdf,
        afterPdf: discovered.afterPdf,
        masterZip: discovered.masterZip,
        pagePngs: discovered.pagePngs.length > 0 ? discovered.pagePngs : content.files.pagePngs,
      },
      photos: discovered.photos.length > 0 ? discovered.photos : content.photos,
      photoCredits: discovered.photoCredits ?? content.photoCredits,
    };
  } catch {
    return null;
  }
}

export async function listPortfolios(): Promise<PortfolioContent[]> {
  const slugs = await listPortfolioSlugs();
  const items = await Promise.all(slugs.map((slug) => loadPortfolio(slug)));
  return items.filter((item): item is PortfolioContent => item !== null);
}

export function sectorLabel(sectorKey: string): string {
  return SECTOR_LABELS[sectorKey] ?? sectorKey;
}

export function portfolioForSector(sectorKey: string, portfolios: PortfolioContent[]): PortfolioContent | null {
  return portfolios.find((item) => item.sectorKey === sectorKey) ?? portfolios[0] ?? null;
}

export function googleFontsHref(brand: PortfolioBrand): string {
  const families = [brand.headingFont, brand.bodyFont]
    .filter((name, index, all) => all.indexOf(name) === index)
    .map((name) => `family=${encodeURIComponent(name).replace(/%20/g, "+")}:wght@400;600;700`)
    .join("&");
  return `https://fonts.googleapis.com/css2?${families}&display=swap`;
}
