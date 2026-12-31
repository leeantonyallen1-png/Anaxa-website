#!/usr/bin/env node
/**
 * Creates a clearly fictional demo order and, with --run, walks it through every
 * delivery stage against a local Anaxa server.
 *
 *   ANAXA_OPS_TOKEN=... node scripts/seed-demo-order.mjs --base http://127.0.0.1:3000 --run
 */

const args = new Set(process.argv.slice(2));
const baseFlag = process.argv.indexOf("--base");
const base = (baseFlag >= 0 ? process.argv[baseFlag + 1] : process.env.ANAXA_BASE_URL) || "http://127.0.0.1:3000";
const token = process.env.ANAXA_OPS_TOKEN?.trim() || "";
const runJourney = args.has("--run");

if (!token) {
  console.error("Set ANAXA_OPS_TOKEN");
  process.exit(1);
}

const headers = {
  authorization: `Bearer ${token}`,
  "content-type": "application/json",
};

async function api(path, options = {}) {
  const response = await fetch(`${base}${path}`, options);
  const text = await response.text();
  let body = null;
  try {
    body = text ? JSON.parse(text) : null;
  } catch {
    body = { raw: text };
  }
  if (!response.ok) {
    throw new Error(`${options.method || "GET"} ${path} -> ${response.status} ${body?.error || text}`);
  }
  return body;
}

function pdfBytes(label) {
  const content = `%PDF-1.1
1 0 obj<<>>endobj
2 0 obj<< /Length 44 >>stream
BT /F1 12 Tf 20 100 Td (${label}) Tj ET
endstream
endobj
trailer<<>>
%%EOF
`;
  return Buffer.from(content, "utf8");
}

function pngBytes() {
  return Buffer.from(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
    "base64",
  );
}

const incompletePack = {
  company: {
    legal_name: "Harbourline Civil Pty Ltd (Fictional demo)",
    trading_name: "Harbourline Civil (Fictional demo)",
    abn: "00 000 000 000",
    address: "Demo yard, Welshpool WA",
    email: "demo.harbourline@example.test",
    website: "https://example.test/harbourline-demo",
    about: "Fictional demo contractor used only to exercise the Anaxa delivery journey.",
  },
  services: {
    summary: "The leading civil contractor for Perth Metro bulk earthworks. Fictional demo copy.",
    items: "Bulk earthworks, drainage, roadworks",
    geography: "Perth Metro and Peel (fictional demo)",
  },
  people: [{ name: "Alex Demo", role: "Demo operations lead", years: "12", tickets: "White card" }],
  workforce: { direct: "18", subcontract: "4", period: "FY26" },
  plant: [{ type: "20t excavator", count: "2", notes: "Fictional demo fleet" }],
  projects: [
    {
      client_descriptor: "Demo local government client",
      location: "Armadale WA",
      value: "420000",
      start_date: "2025-06-01",
      end_date: "2025-03-01",
      scope: "Fictional demo drainage and earthworks package",
      outcomes: "Completed 1.2 km of demo drainage",
      referee_consent: true,
      referee_name: "Demo Referee",
    },
    {
      client_descriptor: "Demo head contractor",
      location: "Kwinana WA",
      value: "310000",
      start_date: "2025-01-10",
      end_date: "2025-04-20",
      scope: "Fictional demo bulk earthworks",
      outcomes: "Moved 18,000 m3",
      referee_consent: false,
    },
    {
      client_descriptor: "Demo utility alliance",
      location: "Rockingham WA",
      value: "275000",
      start_date: "2024-11-01",
      end_date: "2025-02-15",
      scope: "Fictional demo service trenching",
      outcomes: "2.4 km of trench reinstated",
      referee_consent: false,
    },
  ],
  insurances: [
    {
      type: "Public Liability",
      amount: "20000000",
      expiry: "2027-06-30",
      certificate_amount: "10000000",
      certificate_expiry: "2027-06-30",
    },
  ],
  licences: [{ name: "Demo civil contractor registration", number: "DEMO-001", expiry: "2027-12-31" }],
  safety: { lti: "0", notes: "Fictional demo stats without hours yet" },
  branding: { notes: "Fictional demo logo pack", colours: "Charcoal and ochre" },
  tenders: { registers: "VendorPanel (demo)", targets: "Local government civil panels" },
};

const resolvedPack = {
  ...incompletePack,
  services: {
    ...incompletePack.services,
    summary: "Perth Metro bulk earthworks, drainage and roadworks for commercial civil clients. Fictional demo copy.",
  },
  projects: incompletePack.projects.map((project, index) =>
    index === 0 ? { ...project, start_date: "2025-03-01", end_date: "2025-06-01" } : project,
  ),
  insurances: [
    {
      type: "Public Liability",
      amount: "20000000",
      expiry: "2027-06-30",
      certificate_amount: "20000000",
      certificate_expiry: "2027-06-30",
    },
  ],
  safety: {
    hours_worked: "42000",
    period: "FY26",
    lti: "0",
    mti: "1",
    tri: "4.8",
    notes: "Fictional demo safety statistics with hours and period.",
  },
};

async function upload(portalToken, section, filename, bytes, type) {
  const form = new FormData();
  form.set("section", section);
  form.set("file", new Blob([bytes], { type }), filename);
  const response = await fetch(`${base}/api/orders/${portalToken}/files`, { method: "POST", body: form });
  const body = await response.json();
  if (!response.ok || !body.ok) throw new Error(body.error || "upload failed");
  return body;
}

async function main() {
  const created = await api("/api/ops/orders", {
    method: "POST",
    headers,
    body: JSON.stringify({
      contact_name: "Alex Demo",
      email: `demo.harbourline.${Date.now()}@example.test`,
      company_name: "Harbourline Civil (Fictional demo)",
      trade_sector: "Civil & Earthmoving",
      wa_location: "Welshpool, WA",
      website_url: "https://example.test/harbourline-demo",
      intake_note: "Fictional demo enquiry with a current capability statement PDF.",
      has_existing_materials: true,
      has_pdf: true,
      is_demo: true,
    }),
  });
  const orderId = created.order.id;
  console.log(`Created fictional demo order ${orderId} status=${created.order.status} fit=${created.order.fit_score}`);

  if (!runJourney) {
    console.log(JSON.stringify({ order_id: orderId }, null, 2));
    return;
  }

  const reserved = await api(`/api/ops/orders/${orderId}/action`, {
    method: "POST",
    headers,
    body: JSON.stringify({ action: "reserve", slot: "FC-01" }),
  });
  const portalToken = reserved.portal_token;
  console.log(`Reserved FC-01 portal=/order/${portalToken}`);

  await api(`/api/ops/orders/${orderId}/action`, {
    method: "POST",
    headers,
    body: JSON.stringify({ action: "mark_deposit", stripe_ref: "demo_cs_fictional_deposit" }),
  });
  console.log("Deposit marked paid");

  await api(`/api/orders/${portalToken}/evidence`, {
    method: "PATCH",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ evidence: incompletePack, run_checks: true }),
  });
  let detail = await api(`/api/ops/orders/${orderId}`, { headers });
  const open = detail.issues.filter((issue) => issue.status === "open");
  console.log(`Checks after incomplete pack: ${open.length} open issues`);
  for (const issue of open) console.log(` - ${issue.code}: ${issue.ops_message}`);
  const codes = new Set(open.map((issue) => issue.code));
  const needed = ["project_dates_contradiction_1", "missing_insurance_certificate_1", "unsupported_superlative"];
  for (const code of needed) {
    if (![...codes].some((item) => item === code || item.startsWith(code))) {
      throw new Error(`Expected issue ${code} was not detected`);
    }
  }

  await upload(portalToken, "projects", "demo-project.pdf", pdfBytes("Fictional demo project evidence"), "application/pdf");
  await upload(portalToken, "insurances", "demo-coc.png", pngBytes(), "image/png");
  await upload(portalToken, "licences", "demo-licence.pdf", pdfBytes("Fictional demo licence"), "application/pdf");
  await api(`/api/orders/${portalToken}/evidence`, {
    method: "PATCH",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ evidence: resolvedPack, run_checks: true }),
  });
  detail = await api(`/api/ops/orders/${orderId}`, { headers });
  const stillOpen = detail.issues.filter(
    (issue) => issue.status === "open" && needed.includes(issue.code),
  );
  if (stillOpen.length > 0) {
    throw new Error(`Issues not resolved: ${stillOpen.map((issue) => issue.code).join(", ")}`);
  }
  console.log("Resolved contradiction, missing evidence, and unsupported claim");

  await api(`/api/ops/orders/${orderId}/drafts`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      kind: "draft_pdf",
      filename: "harbourline-demo-draft.pdf",
      content_type: "application/pdf",
      base64: pdfBytes("Fictional demo draft").toString("base64"),
    }),
  });
  await api(`/api/ops/orders/${orderId}/drafts`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      kind: "draft_master",
      filename: "harbourline-demo-master.docx",
      content_type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      base64: Buffer.from("PK fictional demo master").toString("base64"),
    }),
  });
  await api(`/api/ops/orders/${orderId}/action`, {
    method: "POST",
    headers,
    body: JSON.stringify({ action: "notes", notes: "Fictional demo draft attached by seed script. No real client facts." }),
  });
  await api(`/api/ops/orders/${orderId}/action`, {
    method: "POST",
    headers,
    body: JSON.stringify({ action: "advance", status: "design" }),
  });
  await api(`/api/ops/orders/${orderId}/action`, {
    method: "POST",
    headers,
    body: JSON.stringify({ action: "advance", status: "awaiting_fact_confirmation" }),
  });
  await api(`/api/orders/${portalToken}/confirm`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      sections: ["company", "people", "projects", "insurances", "licences", "safety"],
      name: "Alex Demo",
    }),
  });
  await api(`/api/ops/orders/${orderId}/action`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      action: "human_review",
      checklist: {
        golden_rule: true,
        facts_match_evidence: true,
        no_invented_credentials: true,
        dates_awst: true,
        no_superlatives: true,
        safety_denominators: true,
        referee_consent: true,
        pricing_untouched: true,
      },
    }),
  });
  await api(`/api/orders/${portalToken}/review`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ action: "revise", note: "Fictional demo revision: tighten project 1 outcome wording." }),
  });
  await api(`/api/ops/orders/${orderId}/drafts`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      kind: "draft_pdf",
      filename: "harbourline-demo-draft-r1.pdf",
      content_type: "application/pdf",
      base64: pdfBytes("Fictional demo revised draft").toString("base64"),
    }),
  });
  await api(`/api/ops/orders/${orderId}/action`, {
    method: "POST",
    headers,
    body: JSON.stringify({ action: "advance", status: "customer_review" }),
  });
  await api(`/api/orders/${portalToken}/review`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ action: "approve" }),
  });
  await api(`/api/ops/orders/${orderId}/action`, {
    method: "POST",
    headers,
    body: JSON.stringify({ action: "mark_balance", stripe_ref: "demo_cs_fictional_balance" }),
  });
  await api(`/api/ops/orders/${orderId}/action`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      action: "deliver",
      live_slug: "harbourline-civil-demo",
      verified_as_at: "2026-12-31",
    }),
  });
  await api(`/api/orders/${portalToken}/satisfaction`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ rating: 5, comment: "Fictional demo rating." }),
  });
  await api(`/api/ops/orders/${orderId}/action`, {
    method: "POST",
    headers,
    body: JSON.stringify({ action: "minutes", minutes: 12, note: "Fictional demo human handling" }),
  });

  detail = await api(`/api/ops/orders/${orderId}`, { headers });
  const metrics = await api("/api/ops/metrics?days=7", { headers });
  console.log(`Final status=${detail.order.status} live=${detail.order.live_slug}`);
  console.log(`Metrics revenue_aud=${metrics.metrics.revenue_aud} paid=${metrics.metrics.paid_conversions}`);
  console.log(JSON.stringify({ order_id: orderId, portal_token: portalToken, portal_path: `/order/${portalToken}` }, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
