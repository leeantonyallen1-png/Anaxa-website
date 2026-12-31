import Link from "next/link";
import { redirect } from "next/navigation";
import { OpsEvidenceView } from "@/components/OpsEvidenceView";
import { formatStatusHeading, HUMAN_REVIEW_ITEMS } from "@/lib/orders/constants";
import { formatAwstDate, formatAwstDateTime } from "@/lib/orders/dates";
import { hasOpsSession } from "@/lib/orders/ops-auth";
import { orderDetail } from "@/lib/orders/workflow";
import { unresolvedLaunchControls } from "@/lib/orders/payment-links";
import { OpsOrderActions } from "./OpsOrderActions";

export const dynamic = "force-dynamic";

export default async function OpsOrderPage({ params }: { params: Promise<{ id: string }> }) {
  if (!(await hasOpsSession())) redirect("/ops/login");
  const { id } = await params;
  const detail = await orderDetail(id);
  const { order } = detail;

  return (
    <>
      <header className="portal-top">
        <div className="ops-wrap">
          <p className="portal-kicker">
            <Link href="/ops">← Pipeline</Link>
          </p>
          <p className="portal-brand">{order.company_name || order.contact_name}</p>
        </div>
      </header>
      <main className="ops-wrap portal-main">
        {order.is_demo ? <p className="demo-banner">Fictional demo order — not a real client.</p> : null}
        {unresolvedLaunchControls().length > 0 ? (
          <div className="demo-banner">
            <p>Launch controls still unresolved:</p>
            <ul>
              {unresolvedLaunchControls().map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ) : null}
        {detail.payment.visible ? (
          <section className="portal-card">
            <h2>Payment</h2>
            <p>{detail.payment.payment_copy}</p>
            {detail.payment.held_message ? <p>{detail.payment.held_message}</p> : null}
            {detail.payment.links_enabled && detail.payment.deposit_link ? (
              <p>
                Deposit link: <a href={detail.payment.deposit_link}>{detail.payment.deposit_link}</a>
              </p>
            ) : null}
            {detail.payment.links_enabled && detail.payment.balance_link ? (
              <p>
                Balance link: <a href={detail.payment.balance_link}>{detail.payment.balance_link}</a>
              </p>
            ) : null}
          </section>
        ) : null}
        <section className="portal-card">
          <h1>{formatStatusHeading(order.status)}</h1>
          <p>
            {order.contact_name} · {order.email}
          </p>
          <p className="muted">
            Source {order.source}
            {order.trade_sector ? ` · ${order.trade_sector}` : ""}
            {order.utm_source ? ` · utm_source ${order.utm_source}` : " · no utm_source"}
            {order.utm_campaign ? ` · utm_campaign ${order.utm_campaign}` : ""}
            {order.utm_content ? ` · utm_content ${order.utm_content}` : ""}
            {order.readiness_check_id ? ` · readiness ${order.readiness_check_id}` : ""}
          </p>
          <p className="muted">
            Fit {order.fit_score ?? "—"} ({order.fit_band ?? "unscored"} / {order.fit_decision}) · human minutes{" "}
            {order.human_minutes}
          </p>
          <ul>
            {order.fit_reasons.map((reason) => (
              <li key={reason.code}>
                {reason.label} ({reason.impact > 0 ? "+" : ""}
                {reason.impact})
              </li>
            ))}
          </ul>
          {order.decline_suggestion ? <p>{order.decline_suggestion}</p> : null}
        </section>

        <OpsOrderActions
          orderId={order.id}
          status={order.status}
          reviewItems={HUMAN_REVIEW_ITEMS.map((item) => ({ id: item.id, label: item.label }))}
        />

        <section className="portal-card">
          <h2>Issues</h2>
          {detail.issues.length === 0 ? <p className="muted">No issues recorded.</p> : null}
          {detail.issues.map((issue) => (
            <article key={issue.id} className="ops-card">
              <strong>
                {issue.severity} · {issue.status} · {issue.code}
              </strong>
              <p>{issue.ops_message}</p>
              <p className="muted">Customer: {issue.customer_message}</p>
            </article>
          ))}
        </section>

        <section className="portal-card">
          <h2>Checklist</h2>
          <p>
            {detail.checklist.completed}/{detail.checklist.total} complete ({detail.checklist.percent}%)
          </p>
          <ul>
            {detail.checklist.sections.map((section) => (
              <li key={section.id}>
                {section.complete ? "Done" : "Open"} — {section.label}
              </li>
            ))}
          </ul>
        </section>

        <section className="portal-card">
          <h2>Evidence</h2>
          <OpsEvidenceView evidence={order.evidence} />
          <div className="file-list">
            {detail.files.map((file) => (
              <a key={file.id} href={`/api/ops/files/${file.id}`}>
                {file.kind}: {file.filename}
              </a>
            ))}
          </div>
        </section>

        <section className="portal-card">
          <h2>Queued messages</h2>
          {detail.messages.map((message) => (
            <article key={message.id} className="ops-card">
              <strong>{message.subject}</strong>
              <div className="muted">
                {message.status} · {formatAwstDateTime(message.created_at)}
              </div>
              <pre style={{ whiteSpace: "pre-wrap", font: "inherit" }}>{message.body}</pre>
            </article>
          ))}
        </section>

        <section className="portal-card">
          <h2>Events</h2>
          <ul>
            {detail.events.map((event) => (
              <li key={event.id}>
                {formatAwstDateTime(event.created_at)} · {event.actor} · {event.summary}
              </li>
            ))}
          </ul>
          {order.hosting_end_date ? <p>Hosting ends {formatAwstDate(order.hosting_end_date)}</p> : null}
          {order.agent_notes ? <p>Agent notes: {order.agent_notes}</p> : null}
        </section>
      </main>
    </>
  );
}
