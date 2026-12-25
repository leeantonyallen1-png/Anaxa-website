export const PREQUAL_DISCLAIMER =
  "ILLUSTRATIVE FICTIONAL COMPOSITE (ANAXA DEMO) — NOT A REAL CONTRACTOR; DO NOT USE FOR LIVE PRE-QUALIFICATION";

export const PREQUAL_TEXT = `${PREQUAL_DISCLAIMER}
Redbank Civil & Earthmoving Pty Ltd
Last Checked: 24 Dec 2026 (Illustrative)
ABN: 00 123 456 789 | ACN: 123 456 789 [Document-Reviewed — ABN Lookup]
ISO 9001:2015 Certified (#AU-000000, Scope: Civil Earthworks & Subdivision Infrastructure) — Expires: 15 Oct 2027 [Document-Reviewed]
HSEQ & Environmental Management Systems: Documented, aligned to ISO 45001 & ISO 14001 (not third-party certified) [Client-Supplied]
Public & Products Liability: $20,000,000 — Expires: 30 Sep 2027 [Document-Reviewed]
WA Workers Compensation: Statutory (WorkCover WA) — Expires: 30 Jun 2027 [Document-Reviewed]
Plant & Equipment: $8,000,000 | Contract Works: $5,000,000 — Expires: 30 Sep 2027 [Document-Reviewed]
Safety Record (FY24–FY26, 145,200 hrs): 0 LTIs (0.0 LTIFR) | 1 MTI (6.9 TRIFR) | 0 WorkSafe WA Notices [Client-Supplied]
Track Record (2024–2026): 6 completed WA civil projects totalling $6.54M ex GST [Client-Supplied]
Depot: Welshpool WA
Estimating Desk: tenders@redbankcivil.example.com.au | (08) 9000 0100
${PREQUAL_DISCLAIMER}`;

export type EvidenceStatus = "Document-Reviewed" | "Client-Supplied";

export const EVIDENCE_LEGEND =
  "Document-Reviewed: certificate or register checked. Client-Supplied: shown as provided by the business.";

export const CREDENTIALS = [
  {
    title: "Legal entity",
    detail: "ABN 00 123 456 789 · ACN 123 456 789",
    scope: "Active, WA · Redbank Civil & Earthmoving Pty Ltd",
    expiry: "No scheduled expiry · Next review 24 Dec 2027",
    lastChecked: "24 Dec 2026 (Illustrative)",
    evidence: "Document-Reviewed" as const,
  },
  {
    title: "ISO 9001:2015",
    detail: "Certified · #AU-000000",
    scope: "Scope: Civil Earthworks & Subdivision Infrastructure",
    expiry: "15 Oct 2027",
    lastChecked: "24 Dec 2026 (Illustrative)",
    evidence: "Document-Reviewed" as const,
  },
  {
    title: "HSEQ & environmental systems",
    detail: "Documented internal systems",
    scope: "Aligned to ISO 45001 and ISO 14001. Not third-party certified.",
    expiry: "No third-party certificate · Next review 24 Dec 2027",
    lastChecked: "24 Dec 2026 (Illustrative)",
    evidence: "Client-Supplied" as const,
  },
  {
    title: "Public & Products Liability",
    detail: "$20,000,000",
    scope: "Any one occurrence · current schedule",
    expiry: "30 Sep 2027",
    lastChecked: "24 Dec 2026 (Illustrative)",
    evidence: "Document-Reviewed" as const,
  },
  {
    title: "WA Workers Compensation",
    detail: "Statutory (WorkCover WA)",
    scope: "WorkCover WA compliant",
    expiry: "30 Jun 2027",
    lastChecked: "24 Dec 2026 (Illustrative)",
    evidence: "Document-Reviewed" as const,
  },
  {
    title: "Plant and Contract Works",
    detail: "Plant $8,000,000 · Contract Works $5,000,000",
    scope: "Owned fleet and heavy motor · single contract limit",
    expiry: "30 Sep 2027",
    lastChecked: "24 Dec 2026 (Illustrative)",
    evidence: "Document-Reviewed" as const,
  },
  {
    title: "FY24–FY26 safety record",
    detail: "145,200 hours worked",
    scope: "0 LTIs (0.0 LTIFR) · 1 MTI (6.9 TRIFR) · 0 WorkSafe WA notices",
    expiry: "Next refresh 24 Mar 2027",
    lastChecked: "24 Dec 2026 (Illustrative)",
    evidence: "Client-Supplied" as const,
  },
] as const;

export type SectorFilter = "all" | "builders" | "government" | "industrial";

export const PROJECTS = [
  {
    id: "forrestfield",
    name: "Forrestfield Industrial Park Stage 3",
    scope: "42,000 m³ bulk earthworks, 1,100 m RCP drainage and roadbase",
    client: "WA Tier-2 Builder",
    sector: "builders" as const,
    location: "Forrestfield, WA",
    value: 1850000,
    valueLabel: "$1.85M",
    completed: "Mar 2026",
    evidence: "Client-Supplied" as const,
  },
  {
    id: "kewdale",
    name: "Kewdale Logistics Hub",
    scope: "AS 3798 Level 1 sand pad, 340 m retaining and B-double hardstand",
    client: "Industrial Developer",
    sector: "industrial" as const,
    location: "Kewdale, WA",
    value: 1400000,
    valueLabel: "$1.40M",
    completed: "Nov 2025",
    evidence: "Client-Supplied" as const,
  },
  {
    id: "canning",
    name: "Canning Vale Arterial Upgrade",
    scope: "680 m stormwater culverts, GPT and live-traffic road widening",
    client: "Metro Local Gov",
    sector: "government" as const,
    location: "Canning Vale, WA",
    value: 920000,
    valueLabel: "$920K",
    completed: "Jul 2025",
    evidence: "Document-Reviewed" as const,
  },
  {
    id: "northam",
    name: "Northam Freight Access Road",
    scope: "3.2 km heavy-haul earthworks, culverts and 3D-GPS gravel sheeting",
    client: "Regional WA Shire",
    sector: "government" as const,
    location: "Northam, WA",
    value: 680000,
    valueLabel: "$680K",
    completed: "Feb 2025",
    evidence: "Document-Reviewed" as const,
  },
  {
    id: "malaga",
    name: "Malaga Trade Precinct",
    scope: "8-lot industrial subdivision earthworks, stormwater and kerbing",
    client: "WA Tier-2 Builder",
    sector: "builders" as const,
    location: "Malaga, WA",
    value: 1150000,
    valueLabel: "$1.15M",
    completed: "Sep 2024",
    evidence: "Client-Supplied" as const,
  },
  {
    id: "cockburn",
    name: "Cockburn Central Works Depot",
    scope: "Heavy-duty hardstand sub-base and kerb realignment",
    client: "Metro Local Gov",
    sector: "government" as const,
    location: "Cockburn, WA",
    value: 540000,
    valueLabel: "$540K",
    completed: "Apr 2024",
    evidence: "Document-Reviewed" as const,
  },
] as const;

export const CASE_STUDIES = [
  {
    id: "forrestfield",
    sector: "builders" as const,
    title: "Forrestfield Industrial Park — Stage 3 Subdivision",
    meta: "WA Tier-2 Commercial & Industrial Builder · 11-lot industrial civil package · Forrestfield, WA",
    period: "Aug 2025 – Mar 2026",
    value: "$1.85M",
    photo: "/photos/cover-earthworks.png",
    photoAlt: "WA bulk earthworks pad with excavators and a grader at dusk",
    challenge:
      "Tight 30-week civil program with variable clay subgrades requiring rapid cut-to-fill balancing before vertical warehouse construction could commence.",
    action:
      "Self-performed 42,000 m³ cut-to-fill using owned Trimble 3D-GPS plant, installed 1,100 m RCP stormwater drainage, lime-stabilised subgrade, and trimmed 6,800 m² roadbase.",
    result:
      "9 days ahead of program; 100% first-pass NATA compaction and proof-roll; 0 LTIs across 14,200 hrs; completed within approved lump sum with zero disputed variations.",
    referee: "Senior Project Manager · WA Tier-2 Commercial Builder",
    evidence: "Client-Supplied" as const,
  },
  {
    id: "kewdale",
    sector: "industrial" as const,
    title: "Kewdale Logistics Hub — Pad, Retaining and Hardstand",
    meta: "Industrial Logistics Developer · 9,500 m² warehouse civil package · Kewdale, WA",
    period: "May 2025 – Nov 2025",
    value: "$1.40M",
    photo: "/photos/fleet-welshpool.png",
    photoAlt: "Owned civil fleet lined up outside the Welshpool depot workshop",
    challenge:
      "Unexpected soft clay pockets uncovered during site strip threatened spoil-disposal cost overruns and delayed structural steel erection dates.",
    action:
      "Engineered on-site lime stabilisation in coordination with geotech, built 18,500 m³ AS 3798 Level 1 sand pad, 340 m precast retaining walls, deep services, and B-double hardstand.",
    result:
      "Handed over 6 days early for steel erection; 100% AS 3798 Level 1 geotech sign-off first pass; avoided about $140K in off-site spoil disposal; 0 LTIs across 11,400 hrs.",
    referee: "Development Manager · Industrial Logistics Developer",
    evidence: "Client-Supplied" as const,
  },
  {
    id: "canning",
    sector: "government" as const,
    title: "Canning Vale Arterial Stormwater and Road Upgrade",
    meta: "Perth Metro Local Government · Live-traffic arterial civil upgrade · Canning Vale, WA",
    period: "Jan 2025 – Jul 2025",
    value: "$920K",
    photo: "/photos/case-stormwater.png",
    photoAlt: "Stormwater culverts and pipes in a live-traffic road corridor",
    challenge:
      "High-volume commuter corridor with dense underground utilities requiring staged drainage and widening works without full road closures.",
    action:
      "Executed BYDA pot-holing, staged traffic management, 680 m reinforced concrete culverts, gross pollutant trap, kerbing, and asphalt tie-ins using local WA suppliers.",
    result:
      "Completed on schedule within the $920K fixed lump sum; 0 utility strikes or public safety incidents; zero defects recorded at practical completion.",
    referee: "Manager Engineering · Perth Metro Local Government",
    evidence: "Document-Reviewed" as const,
  },
  {
    id: "northam",
    sector: "government" as const,
    title: "Northam Freight Access Road and Bulk Earthworks",
    meta: "Regional WA Shire · 3.2 km heavy-haul rural freight road reconstruction · Northam, WA",
    period: "Sep 2024 – Feb 2025",
    value: "$680K",
    photo: "/photos/case-roadworks.png",
    photoAlt: "Motor grader working a regional WA freight road at sunset",
    challenge:
      "Agricultural freight route had to remain operational throughout reconstruction and reach practical completion prior to autumn rain windows.",
    action:
      "Delivered staged bulk earthworks, batter re-profiling, concrete culvert headwalls, table-drain upgrades, and 3D-GPS final-trim gravel sheeting with regional gravel and haulage partners.",
    result:
      "Completed 2 weeks ahead of the seasonal deadline and 4% under approved capital budget; 0 LTIs across 6,400 hrs; zero freight-access disruptions.",
    referee: "Director of Infrastructure · Regional WA Shire",
    evidence: "Document-Reviewed" as const,
  },
] as const;

export const FILTERS: { id: SectorFilter; label: string }[] = [
  { id: "all", label: "All (6 · $6.54M)" },
  { id: "builders", label: "Commercial Builders" },
  { id: "government", label: "Local Government" },
  { id: "industrial", label: "Industrial Developers" },
];

export function formatMoney(value: number) {
  return `$${value.toLocaleString("en-AU")}`;
}
