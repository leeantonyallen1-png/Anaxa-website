import { FACT_SECTIONS } from "./constants";
import { formatAwstDate, formatAwstDateTime } from "./dates";
import { checklistProgress } from "./evidence";
import { paymentView } from "./pricing";
import { getOrderByToken, listConfirmations, listFiles, listIssues } from "./store";
import type { OrderRecord } from "./types";

export function publicOrder(order: OrderRecord) {
  return {
    id: order.id,
    status: order.status,
    is_demo: order.is_demo,
    contact_name: order.contact_name,
    company_name: order.company_name,
    email: order.email,
    founding_slot: order.founding_slot,
    pricing_tier: order.pricing_tier,
    evidence: order.evidence,
    evidence_progress: order.evidence_progress,
    revision_count: order.revision_count,
    revisions_included: order.revisions_included,
    customer_approved_at: order.customer_approved_at,
    live_slug: order.live_slug,
    hosting_end_date: order.hosting_end_date,
    hosting_end_label: order.hosting_end_date ? formatAwstDate(order.hosting_end_date) : null,
    verified_as_at: order.verified_as_at,
    verified_as_at_label: order.verified_as_at ? formatAwstDate(order.verified_as_at) : null,
    delivered_at: order.delivered_at,
    satisfaction_rating: order.satisfaction_rating,
    satisfaction_comment: order.satisfaction_comment,
    payment_links_visible: order.payment_links_visible,
  };
}

export async function loadPortal(token: string) {
  const order = await getOrderByToken(token);
  if (!order) return null;
  const [files, issues, confirmations] = await Promise.all([
    listFiles(order.id),
    listIssues(order.id),
    listConfirmations(order.id),
  ]);
  const customerIssues = issues
    .filter((issue) => issue.status === "open")
    .map((issue) => ({
      id: issue.id,
      severity: issue.severity,
      section: issue.section,
      message: issue.customer_message,
    }));
  return {
    order: publicOrder(order),
    payment: paymentView(order),
    checklist: checklistProgress(order.evidence ?? {}),
    files: files.map((file) => ({
      id: file.id,
      section: file.section,
      kind: file.kind,
      filename: file.filename,
      content_type: file.content_type,
      byte_size: file.byte_size,
      created_at: file.created_at,
    })),
    issues: customerIssues,
    confirmations: confirmations.map((item) => ({
      ...item,
      confirmed_label: formatAwstDateTime(item.confirmed_at),
    })),
    fact_sections: FACT_SECTIONS,
    can_edit_evidence: [
      "collecting_evidence",
      "evidence_checks",
      "deposit_paid",
      "revision_requested",
    ].includes(order.status),
    can_confirm_facts: ["awaiting_fact_confirmation", "design", "facts_confirmed", "human_review"].includes(
      order.status,
    ),
    can_review_draft: ["customer_review"].includes(order.status),
    can_download_delivery: order.status === "delivered",
  };
}
