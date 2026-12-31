import type { OrderStatus } from "@/lib/orders/constants";
import { ORDER_STATUSES } from "@/lib/orders/constants";
import { clean, json } from "@/lib/orders/http";
import { denyUnlessOps, requestOrigin } from "@/lib/orders/ops-guard";
import { verifyOpsBearer } from "@/lib/orders/ops-auth";
import type { Actor } from "@/lib/orders/types";
import {
  addIssue,
  advanceOrder,
  completeHumanReview,
  deliverOrder,
  logMinutes,
  markPayment,
  orderDetail,
  qualifyOrder,
  queueCustomMessage,
  reserveOrder,
  resolveIssue,
  rotatePortalToken,
  runChecks,
  saveEvidence,
  setAgentNotes,
  WorkflowError,
} from "@/lib/orders/workflow";
import type { EvidencePack } from "@/lib/orders/types";

export const runtime = "nodejs";

function actorFor(request: Request): Actor {
  return verifyOpsBearer(request.headers.get("authorization")) ? "agent" : "ops";
}

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const denied = await denyUnlessOps(request);
  if (denied) return denied;
  const { id } = await context.params;
  const actor = actorFor(request);
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: "The action could not be read." }, 400);
  }
  const action = clean(body.action, 40);
  const origin = requestOrigin(request);

  try {
    let portalToken: string | undefined;
    if (action === "qualify") await qualifyOrder(id, actor);
    else if (action === "reserve") {
      const reserved = await reserveOrder(id, actor, clean(body.slot, 8) || null, origin);
      portalToken = reserved.portal_token;
    } else if (action === "mark_deposit") {
      await markPayment(id, actor, "deposit", clean(body.stripe_ref, 120) || "manual");
    } else if (action === "mark_balance") {
      await markPayment(id, actor, "balance", clean(body.stripe_ref, 120) || "manual");
    } else if (action === "save_evidence") {
      await saveEvidence(id, (body.evidence ?? {}) as EvidencePack, actor);
    } else if (action === "run_checks") await runChecks(id, actor);
    else if (action === "advance") {
      const target = clean(body.status, 40) as OrderStatus;
      if (!ORDER_STATUSES.includes(target)) return json({ ok: false, error: "Unknown stage." }, 400);
      await advanceOrder(id, actor, target, origin);
    } else if (action === "human_review") {
      await completeHumanReview(id, actor, (body.checklist ?? {}) as Record<string, boolean>);
    } else if (action === "deliver") {
      await deliverOrder(id, actor, {
        live_slug: clean(body.live_slug, 80),
        verified_as_at: clean(body.verified_as_at, 32) || undefined,
        origin,
      });
    } else if (action === "minutes") {
      await logMinutes(id, Number(body.minutes), actor, clean(body.stage, 40), clean(body.note, 240));
    } else if (action === "notes") {
      await setAgentNotes(id, clean(body.notes, 8000), actor);
    } else if (action === "issue") {
      await addIssue(id, actor, {
        severity: (clean(body.severity, 12) as "low" | "medium" | "high") || "medium",
        code: clean(body.code, 80) || "agent_flag",
        section: clean(body.section, 40) || undefined,
        ops_message: clean(body.ops_message, 500),
        customer_message: clean(body.customer_message, 500),
      });
    } else if (action === "resolve_issue") {
      await resolveIssue(clean(body.issue_id, 80), body.status === "waived" ? "waived" : "resolved", actor);
    } else if (action === "queue_message") {
      await queueCustomMessage(id, {
        kind: clean(body.kind, 40) || "other",
        subject: clean(body.subject, 180),
        body: String(body.body ?? "").slice(0, 8000),
        to_email: clean(body.to_email, 160) || undefined,
      });
    } else if (action === "rotate_token") {
      portalToken = await rotatePortalToken(id, actor);
    } else {
      return json({ ok: false, error: "Unknown action." }, 400);
    }

    const detail = await orderDetail(id);
    return json({
      ok: true,
      portal_token: portalToken,
      portal_path: portalToken ? `/order/${portalToken}` : undefined,
      ...detail,
      order: { ...detail.order, portal_token_hash: undefined },
    });
  } catch (error) {
    if (error instanceof WorkflowError) return json({ ok: false, error: error.message }, error.status);
    return json({ ok: false, error: error instanceof Error ? error.message : "The action failed." }, 500);
  }
}
