import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const SLUGS = ["mardella-civil", "banded-ridge-mining", "vernier-mechanical"];

const SITE_BRAND = {
  "mardella-civil": {
    sectorKey: "civil-earthworks",
    identity: "mardella",
    primary: "#1B2623",
    secondary: "#F1EDE4",
    accent: "#B55228",
    background: "#FAF8F4",
    headingFont: "Newsreader",
    bodyFont: "IBM Plex Sans",
    dataFont: "IBM Plex Sans",
    logoSvgPath: "/portfolios/mardella-civil/brand/mardella-mark.svg",
    wordmark: "Mardella",
    wordmarkSub: "Civil & Earthworks",
    logoMode: "typeset",
  },
  "banded-ridge-mining": {
    sectorKey: "mining-services",
    identity: "banded",
    primary: "#16171A",
    secondary: "#F4F2EE",
    accent: "#A63D26",
    background: "#F4F2EE",
    headingFont: "Barlow Condensed",
    bodyFont: "Barlow",
    dataFont: "DM Mono",
    logoSvgPath: "/portfolios/banded-ridge-mining/brand/ridge-mark.svg",
    wordmark: "Banded Ridge",
    wordmarkSub: "Mining Services",
    logoMode: "typeset",
  },
  "vernier-mechanical": {
    sectorKey: "industrial-maintenance",
    identity: "vernier",
    primary: "#0E1B2B",
    secondary: "#263241",
    accent: "#0E7490",
    background: "#FFFFFF",
    headingFont: "Space Grotesk",
    bodyFont: "IBM Plex Sans",
    dataFont: "IBM Plex Sans",
    logoSvgPath: "/portfolios/vernier-mechanical/brand/logo.svg",
    wordmark: "Vernier",
    wordmarkSub: "Mechanical & Shutdowns",
    logoMode: "svg",
  },
};

function formatHours(value) {
  if (typeof value === "number") return value.toLocaleString("en-AU");
  return String(value);
}

function capabilityText(item) {
  if (typeof item === "string") return item;
  return `${item.title}: ${item.summary}`;
}

function plantText(item) {
  if (typeof item === "string") return item;
  return `${item.qty} × ${item.item} — ${item.spec}`;
}

function competencyText(item) {
  if (typeof item === "string") return item;
  const holders = item.holders ? ` (${item.holders})` : "";
  const notes = item.notes ? ` — ${item.notes}` : "";
  return `${item.item}${holders}${notes}`;
}

function workforceBreakdown(workforce) {
  if (typeof workforce.breakdown === "string") return workforce.breakdown;
  return workforce.breakdown
    .map((row) => `${row.count} ${row.category || row.role}`)
    .join("; ");
}

function personNote(person) {
  const tickets = Array.isArray(person.tickets) ? person.tickets.join("; ") : "";
  return [person.experience, person.location, tickets].filter(Boolean).join(" · ");
}

function contactFrom(source) {
  const contact = source.contact ?? {};
  if (source.slug === "mardella-civil") {
    return {
      desk: contact.estimatingDesk,
      email: contact.email,
      phone: contact.phone,
      location: contact.depot,
    };
  }
  if (source.slug === "banded-ridge-mining") {
    return {
      desk: contact.primaryContact,
      email: contact.tenderDeskEmail,
      phone: contact.phone,
      location: (contact.yards ?? []).join(" · "),
    };
  }
  return {
    desk: contact.refereesNote ?? "",
    email: contact.email,
    phone: contact.phone,
    location: contact.address,
  };
}

function parseImprovements(markdown) {
  const numbered = markdown
    .split(/\n/)
    .reduce((acc, line) => {
      if (/^#{2,3} \d/.test(line)) acc.push([line]);
      else if (acc.length) acc[acc.length - 1].push(line);
      return acc;
    }, []);
  return numbered.slice(0, 3).map((lines) => {
    const title = lines[0].replace(/^#{2,3} \d+\.\s*/, "").trim();
    const text = lines.join("\n");
    const before = (text.match(/\*\*Before[^*]*:\*\*\s*([\s\S]*?)(?=\n- \*\*After|\n- \*\*Why|$)/) || [])[1];
    const after = (text.match(/\*\*After[^*]*:\*\*\s*([\s\S]*?)(?=\n- \*\*Why|$)/) || [])[1];
    const why = (text.match(/\*\*Why[^*]*:\*\*\s*([\s\S]*?)(?=\n##|\n###|$)/) || [])[1];
    if (!before || !after || !why) {
      throw new Error(`Could not parse improvement "${title}"`);
    }
    return {
      title,
      before: before.replace(/\*\*/g, "").replace(/\s+/g, " ").trim(),
      after: after.replace(/\*\*/g, "").replace(/\s+/g, " ").trim(),
      whyProcurementCares: why.replace(/\*\*/g, "").replace(/\s+/g, " ").trim(),
    };
  });
}

async function pageList(slug, pattern) {
  const dir = path.join(ROOT, "public/portfolios", slug, "pages");
  const names = (await readdir(dir)).filter((name) => pattern.test(name)).sort((a, b) => {
    const na = Number((a.match(/(\d+)/) || [])[1] || 0);
    const nb = Number((b.match(/(\d+)/) || [])[1] || 0);
    return na - nb || a.localeCompare(b);
  });
  return names.map((name) => `/portfolios/${slug}/pages/${name}`);
}

for (const slug of SLUGS) {
  const source = JSON.parse(await readFile(path.join(ROOT, "src/content/portfolios", slug, "source/content.source.json"), "utf8"));
  const improvementsMd = await readFile(path.join(ROOT, "src/content/portfolios", slug, "source/improvements.md"), "utf8");
  const credits = await readFile(path.join(ROOT, "public/portfolios", slug, "photos/CREDITS.md"), "utf8");
  const brand = SITE_BRAND[slug];
  const photos = (await readdir(path.join(ROOT, "public/portfolios", slug, "photos")))
    .filter((name) => /\.(jpe?g|png|webp)$/i.test(name))
    .map((name) => `/portfolios/${slug}/photos/${name}`);
  const beforePages = await pageList(slug, /^before/i);
  const afterPages = await pageList(slug, /^after-\d+\.png$/i);
  const phonePages = await pageList(slug, /^phone-after-\d+\.png$/i);
  const safety = source.safety ?? {};
  const content = {
    slug,
    companyName: source.companyName,
    shortName: source.shortName || brand.wordmark,
    sectorKey: brand.sectorKey,
    tagline: source.tagline,
    fictionalNotice: source.fictionalNotice,
    verifiedAsAt: source.verifiedAsAt,
    identity: brand.identity,
    brand: {
      primary: brand.primary,
      secondary: brand.secondary,
      accent: brand.accent,
      background: brand.background,
      headingFont: brand.headingFont,
      bodyFont: brand.bodyFont,
      dataFont: brand.dataFont,
      logoSvgPath: brand.logoSvgPath,
      logoMode: brand.logoMode,
      wordmark: brand.wordmark,
      wordmarkSub: brand.wordmarkSub,
      photoStyle: source.brand?.photoStyle || source.brand?.direction || "",
      tone: source.brand?.tone || source.brand?.direction || "",
    },
    overview: source.overview,
    capabilities: source.capabilities.map(capabilityText),
    people: source.people.map((person) => ({
      name: person.name,
      role: person.role,
      note: personNote(person),
    })),
    workforce: {
      total: source.workforce.total,
      breakdown: workforceBreakdown(source.workforce),
      note: source.workforce.note || (source.workforce.peakShutdownMobilisation
        ? `${source.workforce.total} permanent core trades, ${source.workforce.casualPool} casual pool, ${source.workforce.peakShutdownMobilisation}+ peak shutdown mobilisation`
        : ""),
    },
    plant: source.plant.map(plantText),
    competencies: source.competencies.map(competencyText),
    projects: source.projects.map((project) => ({
      title: project.title,
      clientDescriptor: project.clientDescriptor,
      location: project.location,
      value: project.value,
      dates: project.dates,
      scope: project.scope,
      outcomes: project.outcomes,
    })),
    insurances: source.insurances.map((item) => ({
      type: item.type,
      amount: item.amount,
      insurerDescriptor: item.insurerDescriptor,
      expiry: item.expiry,
      status: item.status,
    })),
    safety: {
      hoursWorked: formatHours(safety.hoursWorked),
      LTI: String(safety.LTI),
      TRIFR: String(safety.TRIFR),
      period: safety.period,
      MTI: safety.MTI == null ? "" : String(safety.MTI),
      RWI: safety.RWI == null ? "" : String(safety.RWI),
      note: safety.note || safety.notes || safety.formula || "",
    },
    evidence: source.evidence.map((item) => ({
      item: item.item,
      type: item.type,
      status: item.status,
      expiry: item.expiry,
      reference: item.reference,
    })),
    contact: contactFrom(source),
    improvements: parseImprovements(improvementsMd),
    files: {
      beforePdf: `/portfolios/${slug}/before.pdf`,
      afterPdf: `/portfolios/${slug}/after.pdf`,
      masterZip: `/portfolios/${slug}/master.zip`,
      pagePngs: [...beforePages, ...afterPages],
      phonePagePngs: phonePages,
    },
    photos,
    photoCredits: credits,
    liveUrl: source.liveUrl,
    abn: source.abn,
    acn: source.acn,
  };
  await writeFile(
    path.join(ROOT, "src/content/portfolios", slug, "content.json"),
    `${JSON.stringify(content, null, 2)}\n`,
  );
  console.log(`wrote ${slug} improvements=${content.improvements.length} people=${content.people.map((p) => p.name).join(", ")}`);
}
