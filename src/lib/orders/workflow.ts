import { sql } from "@/lib/db";
import { FACT_SECTIONS, FOUNDING_SLOTS, HUMAN_REVIEW_ITEMS, type FoundingSlot, type OrderStatus } from "./constants";
import { newPortalToken, hashPortalToken, tokenHint } from "./crypto";
import { addCalendarMonths, toIsoDate } from "./dates";
import { checklistProgress, mergeEvidence } from "./evidence";
import { runEvidenceChecks } from "./checks";
import { centsForTier, paymentView } from "./pricing";
import { findReadinessByEmail, findReadinessById } from "./readiness";
import type { AttributionFields } from "@/lib/attribution";
import {
  queueDeclineDraft,
  queueDelivery,
  queueDraftReady,
  queueEvidenceReminder,
  queueFactConfirmation,
  queuePaymentInvite,
  queuePortalInvite,
  queueRenewalReminder,
} from "./reminders";
import { scoreFit } from "./scoring";
import {
  columnExists,
  findOpenOrderByEmail,
  getOrder,
  getSetting,
  insertEvent,
  insertFile,
  listConfirmations,
  listEvents,
  listFiles,
  listIssues,
  listMessages,
  queueMessage,
  touchOrder,
} from "./store";
import { verifyStripeReference } from "./stripe";
import type { Actor, EvidencePack, OrderRecord } from "./types";

export class WorkflowError extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.status = status;
  }
}

function portalUrl(token: string, origin?: string): string {
  const base = origin?.replace(/\/$/, "") || "https://anaxabids.com.au";
  return `${base}/order/${token}`;
}

async function issuePortalToken(orderId: string): Promise<string> {
  const token = newPortalToken();
  await touchOrder(orderId, {
    portal_token_hash: hashPortalToken(token),
    portal_token_hint: tokenHint(token),
  });
  return token;
}

export async function createEnquiry(input: {
  contact_name: string;
  email: string;
  phone?: string | null;
  company_name?: string | null;
  trade_sector?: string | null;
  wa_location?: string | null;
  website_url?: string | null;
  intake_note?: string | null;
  has_existing_materials?: boolean | null;
  has_pdf?: boolean;
  source: "assessment" | "readiness" | "direct" | "ops";
  assessment_request_id?: string | null;
  is_demo?: boolean;
  unusual_requirements?: string | null;
  actor?: Actor;
  attribution?: AttributionFields;
}): Promise<{ order: OrderRecord; portal_token: string | null; created: boolean }> {
  const email = input.email.trim().toLowerCase();
  const existing = await findOpenOrderByEmail(email);
  if (existing) {
    await insertEvent(existing.id, input.actor ?? "system", "enquiry_linked", "Existing open order linked by email.", {
      source: input.source,
    });
    return { order: existing, portal_token: null, created: false };
  }

  const readiness =
    (input.attribution?.readiness_check_id
      ? await findReadinessById(input.attribution.readiness_check_id)
      : null) ?? (await findReadinessByEmail(email));
  const attribution = {
    utm_source: input.attribution?.utm_source || readiness?.utm_source || null,
    utm_medium: input.attribution?.utm_medium || readiness?.utm_medium || null,
    utm_campaign: input.attribution?.utm_campaign || readiness?.utm_campaign || null,
    utm_content: input.attribution?.utm_content || readiness?.utm_content || null,
    readiness_check_id: input.attribution?.readiness_check_id || readiness?.ref || null,
  };
  const hasAttribution = await columnExists("orders", "utm_source");
  const rows = await sql<Record<string, unknown>>(
    hasAttribution
      ? `insert into orders (
      status, source, is_demo, contact_name, email, phone, company_name, trade_sector, wa_location,
      website_url, intake_note, has_existing_materials, assessment_request_id, readiness_ref,
      unusual_requirements, evidence, utm_source, utm_medium, utm_campaign, utm_content, readiness_check_id
    ) values (
      'enquiry', $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, '{}'::jsonb, $15, $16, $17, $18, $19
    ) returning *`
      : `insert into orders (
      status, source, is_demo, contact_name, email, phone, company_name, trade_sector, wa_location,
      website_url, intake_note, has_existing_materials, assessment_request_id, readiness_ref,
      unusual_requirements, evidence
    ) values (
      'enquiry', $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, '{}'::jsonb
    ) returning *`,
    [
      readiness && input.source === "direct" ? "readiness" : input.source,
      Boolean(input.is_demo),
      input.contact_name,
      email,
      input.phone || null,
      input.company_name || readiness?.company_name || null,
      input.trade_sector || readiness?.trade_sector || null,
      input.wa_location || readiness?.wa_location || null,
      input.website_url || null,
      input.intake_note || readiness?.intake_note || null,
      input.has_existing_materials ?? null,
      input.assessment_request_id || null,
      attribution.readiness_check_id,
      input.unusual_requirements || null,
      ...(hasAttribution
        ? [
            attribution.utm_source,
            attribution.utm_medium,
            attribution.utm_campaign,
            attribution.utm_content,
            attribution.readiness_check_id,
          ]
        : []),
    ],
  );
  const order = (await getOrder(String(rows[0].id)))!;
  await insertEvent(order.id, input.actor ?? "system", "enquiry_created", "Enquiry recorded.", {
    source: order.source,
    readiness_ref: order.readiness_ref,
  });
  const qualified = await qualifyOrder(order.id, input.actor ?? "system", {
    has_pdf: input.has_pdf,
  });
  return { order: qualified.order, portal_token: null, created: true };
}

export async function qualifyOrder(
  orderId: string,
  actor: Actor,
  extra?: { has_pdf?: boolean },
): Promise<{ order: OrderRecord }> {
  const order = await getOrder(orderId);
  if (!order) throw new WorkflowError("Order not found", 404);
  const scored = scoreFit({
    trade_sector: order.trade_sector,
    wa_location: order.wa_location,
    website_url: order.website_url,
    has_pdf: extra?.has_pdf,
    has_existing_materials: order.has_existing_materials,
    intake_note: order.intake_note,
    company_name: order.company_name,
    unusual_requirements: order.unusual_requirements,
  });

  let status: OrderStatus = order.status;
  if (order.status === "enquiry" || order.status === "qualified" || order.status === "declined") {
    status = scored.decision === "declined" ? "declined" : "qualified";
  }

  const updated = await touchOrder(orderId, {
    fit_score: scored.score,
    fit_band: scored.band,
    fit_reasons: JSON.stringify(scored.reasons),
    fit_decision: scored.decision,
    decline_suggestion: scored.decline_suggestion,
    status,
  });
  await insertEvent(orderId, actor, "qualified", `Fit score ${scored.score} (${scored.band}, ${scored.decision}).`, {
    score: scored.score,
    reasons: scored.reasons,
  });
  if (scored.decision === "declined") {
    await queueDeclineDraft(updated);
    await insertEvent(orderId, "system", "decline_queued", "Polite decline/redirect draft queued for review.");
  }
  return { order: updated };
}

export async function foundingSlotsTaken(): Promise<FoundingSlot[]> {
  const rows = await sql<{ founding_slot: FoundingSlot }>(
    "select founding_slot from orders where founding_slot is not null",
  );
  return rows.map((row) => row.founding_slot);
}

export async function reserveOrder(
  orderId: string,
  actor: Actor,
  slot?: string | null,
  origin?: string,
): Promise<{ order: OrderRecord; portal_token: string }> {
  const order = await getOrder(orderId);
  if (!order) throw new WorkflowError("Order not found", 404);
  if (!["qualified", "enquiry"].includes(order.status) && order.fit_decision === "declined") {
    throw new WorkflowError("Declined orders cannot be reserved.");
  }
  if (order.fit_decision === "pending") {
    await qualifyOrder(orderId, actor);
  }
  const taken = await foundingSlotsTaken();
  let foundingSlot: FoundingSlot | null = null;
  let tier: "founding" | "standard" = "standard";

  if (slot) {
    if (!FOUNDING_SLOTS.includes(slot as FoundingSlot)) {
      throw new WorkflowError("Founding slot must be FC-01, FC-02 or FC-03.");
    }
    if (taken.length >= 3 && order.founding_slot !== slot) {
      throw new WorkflowError("All three founding places are reserved.");
    }
    if (taken.includes(slot as FoundingSlot) && order.founding_slot !== slot) {
      throw new WorkflowError(`${slot} is already reserved.`);
    }
    foundingSlot = slot as FoundingSlot;
    tier = "founding";
  } else if (taken.length < 3) {
    throw new WorkflowError("Reserve a founding slot FC-01–FC-03 while founding places remain, or wait until all 3 are taken for the standard flow.");
  }

  const agreedPrice = order.deposit_cents != null && order.pricing_tier != null;
  const cents = agreedPrice
    ? { deposit: order.deposit_cents as number, balance: order.balance_cents ?? 0 }
    : centsForTier(tier);
  if (agreedPrice) {
    tier = order.pricing_tier as "founding" | "standard";
    foundingSlot = order.founding_slot;
  }
  const requireStandard = await getSetting<boolean>("require_human_review_standard", true);
  const token = await issuePortalToken(orderId);
  const updated = await touchOrder(orderId, {
    status: "awaiting_deposit",
    founding_slot: foundingSlot,
    pricing_tier: tier,
    deposit_cents: cents.deposit,
    balance_cents: cents.balance,
    payment_links_visible: true,
    require_human_review: tier === "founding" ? true : Boolean(requireStandard),
  });
  await insertEvent(orderId, actor, "reserved", foundingSlot ? `Reserved founding slot ${foundingSlot}.` : "Reserved on the standard package.", {
    slot: foundingSlot,
    tier,
  });
  const url = portalUrl(token, origin);
  await queuePortalInvite(updated, url);
  await queuePaymentInvite(updated, url);
  return { order: updated, portal_token: token };
}

export async function markPayment(
  orderId: string,
  actor: Actor,
  which: "deposit" | "balance",
  stripeRef: string,
): Promise<OrderRecord> {
  const order = await getOrder(orderId);
  if (!order) throw new WorkflowError("Order not found", 404);
  if (!order.payment_links_visible) {
    throw new WorkflowError("Payment can only be marked after a reservation.");
  }
  const verification = await verifyStripeReference(stripeRef);
  if (verification.checked && verification.paid === false) {
    throw new WorkflowError(verification.detail);
  }
  if (which === "deposit") {
    if (!["awaiting_deposit", "reserved", "deposit_paid"].includes(order.status) && !order.deposit_paid_at) {
      if (order.status !== "awaiting_deposit") {
        throw new WorkflowError("Deposit can be marked after reservation.");
      }
    }
    const updated = await touchOrder(orderId, {
      deposit_paid_at: new Date().toISOString(),
      deposit_stripe_ref: stripeRef,
      status: order.status === "awaiting_deposit" || order.status === "reserved" ? "collecting_evidence" : order.status,
    });
    await insertEvent(orderId, actor, "deposit_paid", "Deposit marked paid.", {
      stripe_ref: stripeRef,
      verification,
    });
    return updated;
  }
  if (!order.customer_approved_at && order.status !== "approved" && order.status !== "awaiting_balance") {
    throw new WorkflowError("Balance is marked after customer approval.");
  }
  const updated = await touchOrder(orderId, {
    balance_paid_at: new Date().toISOString(),
    balance_stripe_ref: stripeRef,
    status: "awaiting_balance",
  });
  await insertEvent(orderId, actor, "balance_paid", "Balance marked paid.", {
    stripe_ref: stripeRef,
    verification,
  });
  return updated;
}

export async function saveEvidence(orderId: string, incoming: EvidencePack, actor: Actor): Promise<OrderRecord> {
  const order = await getOrder(orderId);
  if (!order) throw new WorkflowError("Order not found", 404);
  const allowed: OrderStatus[] = [
    "collecting_evidence",
    "evidence_checks",
    "deposit_paid",
    "drafting",
    "revision_requested",
  ];
  if (!allowed.includes(order.status) && actor === "customer") {
    throw new WorkflowError("Evidence can be edited while the pack is open.");
  }
  const evidence = mergeEvidence(order.evidence ?? {}, incoming);
  const progress = checklistProgress(evidence);
  const updated = await touchOrder(orderId, {
    evidence: JSON.stringify(evidence),
    evidence_progress: progress.percent,
    status: order.status === "deposit_paid" ? "collecting_evidence" : order.status,
  });
  await insertEvent(orderId, actor, "evidence_saved", `Evidence saved (${progress.percent}% complete).`, {
    progress: progress.percent,
  });
  return updated;
}

export async function runChecks(orderId: string, actor: Actor): Promise<OrderRecord> {
  const order = await getOrder(orderId);
  if (!order) throw new WorkflowError("Order not found", 404);
  const files = await listFiles(orderId);
  const detected = runEvidenceChecks(order.evidence ?? {}, files, order.unusual_requirements);
  const existing = await listIssues(orderId);
  const openRuleCodes = new Set(existing.filter((issue) => issue.source === "rules" && issue.status === "open").map((issue) => issue.code));
  const detectedCodes = new Set(detected.map((issue) => issue.code));

  for (const issue of detected) {
    if (openRuleCodes.has(issue.code)) continue;
    await sql(
      `insert into order_issues (order_id, source, severity, code, section, ops_message, customer_message)
       values ($1,'rules',$2,$3,$4,$5,$6)`,
      [orderId, issue.severity, issue.code, issue.section, issue.ops_message, issue.customer_message],
    );
  }
  for (const issue of existing.filter((item) => item.source === "rules" && item.status === "open")) {
    if (!detectedCodes.has(issue.code)) {
      await sql(
        `update order_issues set status = 'resolved', resolved_at = now(), updated_at = now() where id = $1`,
        [issue.id],
      );
    }
  }

  const nextStatus: OrderStatus =
    order.status === "collecting_evidence" || order.status === "deposit_paid" ? "evidence_checks" : order.status;
  const updated = await touchOrder(orderId, { status: nextStatus });
  await insertEvent(orderId, actor, "checks_run", `Automated checks found ${detected.length} issue(s).`, {
    count: detected.length,
    codes: detected.map((issue) => issue.code),
  });
  await queueEvidenceReminder(updated, updated.evidence ?? {});
  return updated;
}

export async function advanceOrder(
  orderId: string,
  actor: Actor,
  target: OrderStatus,
  origin?: string,
): Promise<OrderRecord> {
  const order = await getOrder(orderId);
  if (!order) throw new WorkflowError("Order not found", 404);

  if (target === "drafting") {
    const openHigh = (await listIssues(orderId)).filter((issue) => issue.status === "open" && issue.severity === "high");
    if (openHigh.length > 0 && actor !== "ops") {
      throw new WorkflowError("Resolve or waive high-severity issues before drafting.");
    }
  }
  if (target === "awaiting_fact_confirmation") {
    const files = await listFiles(orderId);
    if (!files.some((file) => file.kind === "draft_pdf" || file.kind === "final_pdf")) {
      throw new WorkflowError("Attach a draft PDF before fact confirmation.");
    }
  }
  if (target === "human_review") {
    const confirmations = await listConfirmations(orderId);
    const missing = FACT_SECTIONS.filter((section) => !confirmations.some((item) => item.section === section));
    if (missing.length > 0) {
      throw new WorkflowError(`Customer must confirm: ${missing.join(", ")}.`);
    }
  }
  if (target === "customer_review") {
    if (order.require_human_review && !order.human_review_completed_at) {
      throw new WorkflowError("Human quality review is required before customer review.");
    }
  }
  if (target === "delivered") {
    throw new WorkflowError("Use the deliver action to complete delivery.");
  }

  const updated = await touchOrder(orderId, { status: target });
  await insertEvent(orderId, actor, "stage_advanced", `Stage set to ${target}.`, { from: order.status, to: target });

  if (target === "awaiting_fact_confirmation" && order.portal_token_hash) {
    await queueFactConfirmation(updated, `${origin?.replace(/\/$/, "") || "https://anaxabids.com.au"}/order/(token on file)`);
  }
  if (target === "customer_review") {
    await queueDraftReady(updated, `${origin?.replace(/\/$/, "") || "https://anaxabids.com.au"}/order/(token on file)`);
  }
  return updated;
}

export async function confirmFacts(
  orderId: string,
  sections: string[],
  name: string,
): Promise<OrderRecord> {
  const order = await getOrder(orderId);
  if (!order) throw new WorkflowError("Order not found", 404);
  for (const section of sections) {
    if (!FACT_SECTIONS.includes(section as (typeof FACT_SECTIONS)[number])) continue;
    await sql(
      `insert into order_confirmations (order_id, section, confirmed_name)
       values ($1,$2,$3)
       on conflict (order_id, section) do update set confirmed_at = now(), confirmed_name = excluded.confirmed_name`,
      [orderId, section, name],
    );
  }
  const confirmations = await listConfirmations(orderId);
  const complete = FACT_SECTIONS.every((section) => confirmations.some((item) => item.section === section));
  let status = order.status;
  if (complete && (order.status === "awaiting_fact_confirmation" || order.status === "design")) {
    status = order.require_human_review ? "human_review" : "customer_review";
  }
  const updated = await touchOrder(orderId, { status });
  await insertEvent(orderId, "customer", "facts_confirmed", `Customer confirmed: ${sections.join(", ")}.`, {
    sections,
    complete,
  });
  return updated;
}

export async function completeHumanReview(
  orderId: string,
  actor: Actor,
  checklist: Record<string, boolean>,
): Promise<OrderRecord> {
  const order = await getOrder(orderId);
  if (!order) throw new WorkflowError("Order not found", 404);
  const missing = HUMAN_REVIEW_ITEMS.filter((item) => !checklist[item.id]);
  if (missing.length > 0) {
    throw new WorkflowError("Complete every human-review checklist item, including the golden rule.");
  }
  const updated = await touchOrder(orderId, {
    human_review_checklist: JSON.stringify(checklist),
    human_review_completed_at: new Date().toISOString(),
    status: "customer_review",
  });
  await insertEvent(orderId, actor, "human_review_completed", "Human quality review signed off.");
  return updated;
}

export async function customerReview(
  orderId: string,
  action: "approve" | "revise",
  note?: string,
): Promise<OrderRecord> {
  const order = await getOrder(orderId);
  if (!order) throw new WorkflowError("Order not found", 404);
  if (order.status !== "customer_review" && order.status !== "revision_requested") {
    throw new WorkflowError("The draft is not open for customer review.");
  }
  if (action === "revise") {
    if (order.revision_count >= order.revisions_included) {
      throw new WorkflowError("The included revision round has already been used. Extra rounds are quoted separately.");
    }
    const updated = await touchOrder(orderId, {
      revision_count: order.revision_count + 1,
      status: "revision_requested",
    });
    await insertEvent(orderId, "customer", "revision_requested", "Customer requested the included revision.", {
      note: note || null,
      revision_count: updated.revision_count,
    });
    return updated;
  }
  const updated = await touchOrder(orderId, {
    customer_approved_at: new Date().toISOString(),
    status: "awaiting_balance",
  });
  await insertEvent(orderId, "customer", "customer_approved", "Customer approved the draft.");
  return updated;
}

export async function deliverOrder(
  orderId: string,
  actor: Actor,
  input: { live_slug: string; verified_as_at?: string; origin?: string },
): Promise<OrderRecord> {
  const order = await getOrder(orderId);
  if (!order) throw new WorkflowError("Order not found", 404);
  if ((order.balance_cents ?? 0) > 0 && !order.balance_paid_at) {
    throw new WorkflowError("Mark the balance paid before delivery.");
  }
  if ((order.balance_cents ?? 0) === 0 && !order.deposit_paid_at) {
    throw new WorkflowError("Mark the agreed payment before delivery.");
  }
  if (!order.customer_approved_at) throw new WorkflowError("Customer approval is required before delivery.");
  const slug = input.live_slug.trim().toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-");
  if (slug.length < 3) throw new WorkflowError("A live page slug is required.");
  const deliveredAt = new Date();
  const hostingEnd = addCalendarMonths(deliveredAt, 12);
  const renewalAt = addCalendarMonths(deliveredAt, 11);
  const files = await listFiles(orderId);
  const draftPdf = files.find((file) => file.kind === "draft_pdf");
  const draftMaster = files.find((file) => file.kind === "draft_master");
  if (draftPdf) {
    await sql("update order_files set kind = 'final_pdf' where id = $1", [draftPdf.id]);
  }
  if (draftMaster) {
    await sql("update order_files set kind = 'final_master' where id = $1", [draftMaster.id]);
  }
  const updated = await touchOrder(orderId, {
    status: "delivered",
    live_slug: slug,
    verified_as_at: input.verified_as_at || toIsoDate(deliveredAt),
    hosting_end_date: toIsoDate(hostingEnd),
    delivered_at: deliveredAt.toISOString(),
  });
  await insertEvent(orderId, actor, "delivered", `Delivered with live slug ${slug}.`, {
    hosting_end_date: updated.hosting_end_date,
    verified_as_at: updated.verified_as_at,
  });
  const origin = input.origin?.replace(/\/$/, "") || "https://anaxabids.com.au";
  await queueDelivery(updated, `${origin}/order/(token on file)`);
  await queueRenewalReminder(updated, renewalAt.toISOString());
  return updated;
}

export async function logMinutes(
  orderId: string,
  minutes: number,
  actor: Actor,
  stage?: string,
  note?: string,
): Promise<OrderRecord> {
  if (!Number.isFinite(minutes) || minutes <= 0 || minutes > 480) {
    throw new WorkflowError("Minutes must be between 1 and 480.");
  }
  const order = await getOrder(orderId);
  if (!order) throw new WorkflowError("Order not found", 404);
  await sql(
    `insert into order_time_logs (order_id, minutes, stage, note, actor) values ($1,$2,$3,$4,$5)`,
    [orderId, Math.round(minutes), stage || order.status, note || null, actor],
  );
  const updated = await touchOrder(orderId, { human_minutes: order.human_minutes + Math.round(minutes) });
  await insertEvent(orderId, actor, "minutes_logged", `${Math.round(minutes)} human minutes logged.`, {
    minutes: Math.round(minutes),
    stage: stage || order.status,
  });
  return updated;
}

export async function setAgentNotes(orderId: string, notes: string, actor: Actor): Promise<OrderRecord> {
  const updated = await touchOrder(orderId, { agent_notes: notes });
  await insertEvent(orderId, actor, "agent_notes", "Agent notes updated.");
  return updated;
}

export async function addIssue(
  orderId: string,
  actor: Actor,
  input: {
    severity: "low" | "medium" | "high";
    code: string;
    section?: string;
    ops_message: string;
    customer_message: string;
  },
): Promise<void> {
  await sql(
    `insert into order_issues (order_id, source, severity, code, section, ops_message, customer_message)
     values ($1,$2,$3,$4,$5,$6,$7)`,
    [
      orderId,
      actor === "agent" ? "agent" : "ops",
      input.severity,
      input.code,
      input.section || null,
      input.ops_message,
      input.customer_message,
    ],
  );
  await insertEvent(orderId, actor, "issue_posted", input.ops_message, { code: input.code });
}

export async function resolveIssue(issueId: string, status: "resolved" | "waived", actor: Actor): Promise<void> {
  const rows = await sql<{ order_id: string }>(
    `update order_issues set status = $2, resolved_at = now(), updated_at = now() where id = $1 returning order_id`,
    [issueId, status],
  );
  if (!rows[0]) throw new WorkflowError("Issue not found", 404);
  await insertEvent(rows[0].order_id, actor, "issue_resolved", `Issue ${status}.`, { issue_id: issueId });
}

export async function rotatePortalToken(orderId: string, actor: Actor): Promise<string> {
  const order = await getOrder(orderId);
  if (!order) throw new WorkflowError("Order not found", 404);
  const token = await issuePortalToken(orderId);
  await insertEvent(orderId, actor, "portal_token_rotated", "Portal magic link rotated.");
  return token;
}

export async function attachDraft(
  orderId: string,
  actor: Actor,
  input: { kind: "draft_pdf" | "draft_master"; filename: string; contentType: string; bytes: Buffer },
) {
  const order = await getOrder(orderId);
  if (!order) throw new WorkflowError("Order not found", 404);
  const file = await insertFile({
    orderId,
    section: "draft",
    kind: input.kind,
    filename: input.filename,
    contentType: input.contentType,
    bytes: input.bytes,
  });
  if (order.status === "evidence_checks" || order.status === "collecting_evidence") {
    await touchOrder(orderId, { status: "drafting" });
  }
  await insertEvent(orderId, actor, "draft_attached", `${input.kind} attached: ${input.filename}.`, {
    file_id: file.id,
  });
  return file;
}

export async function orderDetail(orderId: string) {
  const order = await getOrder(orderId);
  if (!order) throw new WorkflowError("Order not found", 404);
  const [events, files, issues, messages, confirmations] = await Promise.all([
    listEvents(orderId),
    listFiles(orderId),
    listIssues(orderId),
    listMessages(orderId),
    listConfirmations(orderId),
  ]);
  return {
    order,
    events,
    files,
    issues,
    messages,
    confirmations,
    payment: paymentView(order),
    checklist: checklistProgress(order.evidence ?? {}),
  };
}

export async function saveSatisfaction(orderId: string, rating: number, comment: string): Promise<OrderRecord> {
  if (rating < 1 || rating > 5) throw new WorkflowError("Rating must be 1 to 5.");
  const order = await getOrder(orderId);
  if (!order) throw new WorkflowError("Order not found", 404);
  if (order.status !== "delivered") throw new WorkflowError("Satisfaction is collected after delivery.");
  const updated = await touchOrder(orderId, {
    satisfaction_rating: rating,
    satisfaction_comment: comment || null,
  });
  await insertEvent(orderId, "customer", "satisfaction", `Customer rated delivery ${rating}/5.`);
  return updated;
}

export async function queueCustomMessage(
  orderId: string,
  input: { kind: string; subject: string; body: string; to_email?: string },
): Promise<void> {
  const order = await getOrder(orderId);
  if (!order) throw new WorkflowError("Order not found", 404);
  await queueMessage({
    orderId,
    kind: input.kind || "other",
    toEmail: input.to_email || order.email,
    subject: input.subject,
    body: input.body,
  });
  await insertEvent(orderId, "agent", "message_queued", `Queued message: ${input.subject}`);
}

export { portalUrl };
