import { COMPANY } from "@/lib/content";
import { formatAwstDate } from "./dates";
import { formatAud } from "./pricing";
import { missingChecklistLabels } from "./evidence";
import { queueMessage } from "./store";
import type { EvidencePack, OrderRecord } from "./types";

export async function queuePortalInvite(order: OrderRecord, portalUrl: string): Promise<void> {
  await queueMessage({
    orderId: order.id,
    kind: "portal_invite",
    toEmail: order.email,
    subject: "Your Anaxa evidence portal",
    body: [
      `Hello ${order.contact_name},`,
      "",
      "Your Anaxa evidence portal is ready. Open this private link (no password):",
      portalUrl,
      "",
      "Please complete the checklist with facts and files you already hold. Anaxa never invents credentials.",
      "",
      `Questions: ${COMPANY.email}`,
    ].join("\n"),
  });
}

export async function queuePaymentInvite(order: OrderRecord, portalUrl: string): Promise<void> {
  const founding = order.pricing_tier === "founding";
  await queueMessage({
    orderId: order.id,
    kind: "payment_invite",
    toEmail: order.email,
    subject: founding ? "Anaxa reservation — deposit payment" : "Anaxa reservation — payment details",
    body: [
      `Hello ${order.contact_name},`,
      "",
      `Your place is reserved${order.founding_slot ? ` as ${order.founding_slot}` : ""}.`,
      founding
        ? `The deposit is ${formatAud(order.deposit_cents)} AUD. The balance of ${formatAud(order.balance_cents)} AUD is due on final delivery. ${COMPANY.gstNote}.`
        : `The standard package is ${formatAud((order.deposit_cents ?? 0) + (order.balance_cents ?? 0))} AUD flat. The deposit is ${formatAud(order.deposit_cents)} AUD and the balance of ${formatAud(order.balance_cents)} AUD is due on final delivery. ${COMPANY.gstNote}.`,
      "Payment details are issued after a place is reserved. Open your portal for the current payment status:",
      portalUrl,
      "",
      `Questions: ${COMPANY.email}`,
    ].join("\n"),
  });
}

export async function queueDeclineDraft(order: OrderRecord): Promise<void> {
  await queueMessage({
    orderId: order.id,
    kind: "decline_redirect",
    toEmail: order.email,
    subject: "Anaxa — next step for your enquiry",
    body: [
      `Hello ${order.contact_name},`,
      "",
      order.decline_suggestion ||
        "Thank you for contacting Anaxa. We only rebuild evidence-backed capability statements and never invent credentials.",
      "",
      `Questions: ${COMPANY.email}`,
    ].join("\n"),
  });
}

export async function queueEvidenceReminder(order: OrderRecord, pack: EvidencePack): Promise<void> {
  const missing = missingChecklistLabels(pack);
  if (missing.length === 0) return;
  await queueMessage({
    orderId: order.id,
    kind: "evidence_reminder",
    toEmail: order.email,
    subject: "Anaxa — evidence still needed",
    body: [
      `Hello ${order.contact_name},`,
      "",
      "These checklist items still need facts or files:",
      ...missing.map((item) => `- ${item}`),
      "",
      "Open your private portal link to save progress. Incomplete packs pause the delivery clock at no extra cost.",
      "",
      `Questions: ${COMPANY.email}`,
    ].join("\n"),
  });
}

export async function queueDeadlineReminder(order: OrderRecord, dueLabel: string): Promise<void> {
  await queueMessage({
    orderId: order.id,
    kind: "deadline_reminder",
    toEmail: order.email,
    subject: "Anaxa — approaching date on your evidence pack",
    body: [
      `Hello ${order.contact_name},`,
      "",
      `A date on your pack is approaching: ${dueLabel}.`,
      "Please confirm or upload the current document in your portal.",
      "",
      `Questions: ${COMPANY.email}`,
    ].join("\n"),
  });
}

export async function queueFactConfirmation(order: OrderRecord, portalUrl: string): Promise<void> {
  await queueMessage({
    orderId: order.id,
    kind: "fact_confirmation",
    toEmail: order.email,
    subject: "Anaxa — please confirm the facts",
    body: [
      `Hello ${order.contact_name},`,
      "",
      "Please open your portal and tick-confirm each factual section (company, people, projects, insurances, licences, safety) before final design.",
      portalUrl,
      "",
      `Questions: ${COMPANY.email}`,
    ].join("\n"),
  });
}

export async function queueDraftReady(order: OrderRecord, portalUrl: string): Promise<void> {
  await queueMessage({
    orderId: order.id,
    kind: "draft_ready",
    toEmail: order.email,
    subject: "Anaxa — draft ready for review",
    body: [
      `Hello ${order.contact_name},`,
      "",
      "Your draft capability statement is ready to review in the portal.",
      "One consolidated revision round is included.",
      portalUrl,
      "",
      `Questions: ${COMPANY.email}`,
    ].join("\n"),
  });
}

export async function queueDelivery(order: OrderRecord, portalUrl: string): Promise<void> {
  await queueMessage({
    orderId: order.id,
    kind: "delivery",
    toEmail: order.email,
    subject: "Anaxa — your capability statement is ready",
    body: [
      `Hello ${order.contact_name},`,
      "",
      "Your PDF and editable master are in the portal.",
      order.live_slug ? `Live credentials page: https://anaxabids.com.au/live/${order.live_slug}` : "",
      order.hosting_end_date ? `Included hosting ends: ${formatAwstDate(order.hosting_end_date)}` : "",
      order.verified_as_at ? `Verified as at: ${formatAwstDate(order.verified_as_at)}` : "",
      portalUrl,
      "",
      `Questions: ${COMPANY.email}`,
    ]
      .filter((line) => line !== "")
      .join("\n"),
  });
}

export async function queueRenewalReminder(order: OrderRecord, sendAfter: string): Promise<void> {
  await queueMessage({
    orderId: order.id,
    kind: "renewal_reminder",
    toEmail: order.email,
    subject: "Anaxa — hosted page renewal coming up",
    body: [
      `Hello ${order.contact_name},`,
      "",
      order.hosting_end_date
        ? `Your included 12-month hosted Living Capability Statement page ends on ${formatAwstDate(order.hosting_end_date)}.`
        : "Your included hosted page period is approaching its end.",
      "The optional Always-Current Pass is $79/mo. There is no forced subscription. After the included 12 months the URL stays live as a Verified-As-At Contact Snapshot.",
      "",
      `Questions: ${COMPANY.email}`,
    ].join("\n"),
    sendAfter,
  });
}
