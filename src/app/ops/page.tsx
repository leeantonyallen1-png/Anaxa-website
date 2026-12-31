import Link from "next/link";
import { redirect } from "next/navigation";
import { PIPELINE_STAGES } from "@/lib/orders/constants";
import { formatAwstDateTime } from "@/lib/orders/dates";
import { hasOpsSession } from "@/lib/orders/ops-auth";
import { listMessages, listOrders } from "@/lib/orders/store";
import { foundingSlotsTaken } from "@/lib/orders/workflow";
import { loadMetrics } from "@/lib/orders/metrics";
import { unresolvedLaunchControls } from "@/lib/orders/payment-links";
import { OpsCreateForm } from "./OpsCreateForm";

export const dynamic = "force-dynamic";

export default async function OpsHomePage() {
  if (!(await hasOpsSession())) redirect("/ops/login");
  const [orders, messages, slots, metrics] = await Promise.all([
    listOrders(),
    listMessages(),
    foundingSlotsTaken(),
    loadMetrics(7),
  ]);

  return (
    <>
      <header className="portal-top">
        <div className="ops-wrap" style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
          <div>
            <p className="portal-kicker">Anaxa ops</p>
            <p className="portal-brand">Delivery pipeline</p>
          </div>
          <form action="/api/ops/logout" method="post">
            <button className="btn btn-ghost-light" type="submit">
              Sign out
            </button>
          </form>
        </div>
      </header>
      <main className="ops-wrap portal-main">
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
        <section className="portal-card">
          <h1>Last 7 days</h1>
          <div className="metrics-grid">
            <div className="metric">
              Qualified enquiries<strong>{metrics.qualified_enquiries}</strong>
            </div>
            <div className="metric">
              Diagnostic completions<strong>{metrics.diagnostic_completions}</strong>
            </div>
            <div className="metric">
              Reservations<strong>{metrics.reservations}</strong>
            </div>
            <div className="metric">
              Paid conversions<strong>{metrics.paid_conversions}</strong>
            </div>
            <div className="metric">
              Revenue AUD<strong>${metrics.revenue_aud}</strong>
            </div>
            <div className="metric">
              Human min / order<strong>{metrics.human_handling_minutes_per_order}</strong>
            </div>
          </div>
          <p className="muted">Founding slots taken: {slots.join(", ") || "none"}.</p>
          <h2>Readiness completions by UTM</h2>
          {metrics.readiness_by_utm.length === 0 ? (
            <p className="muted">No customer readiness completions in this window.</p>
          ) : (
            <ul>
              {metrics.readiness_by_utm.map((row) => (
                <li key={`${row.utm_source}-${row.utm_campaign}-${row.utm_content}`}>
                  {row.utm_source} · {row.utm_campaign} · {row.utm_content}: {row.count}
                </li>
              ))}
            </ul>
          )}
          <h2>Enquiries by UTM</h2>
          {metrics.enquiries_by_utm.length === 0 ? (
            <p className="muted">No customer enquiries in this window.</p>
          ) : (
            <ul>
              {metrics.enquiries_by_utm.map((row) => (
                <li key={`enquiry-${row.utm_source}-${row.utm_campaign}-${row.utm_content}`}>
                  {row.utm_source} · {row.utm_campaign} · {row.utm_content}: {row.count}
                </li>
              ))}
            </ul>
          )}
          <p className="muted">
            QA traffic ({metrics.qa_live_deploy.utm_source}) is excluded from the customer figures above:
            {" "}
            {metrics.qa_live_deploy.diagnostic_completions} readiness completions,{" "}
            {metrics.qa_live_deploy.enquiries_by_utm.reduce((sum, row) => sum + row.count, 0)} enquiries,{" "}
            {metrics.qa_live_deploy.page_views} page views.
          </p>
        </section>

        <section className="portal-card">
          <h2>New enquiry</h2>
          <OpsCreateForm />
        </section>

        <section className="ops-board">
          {PIPELINE_STAGES.map((stage) => (
            <div className="ops-col" key={stage.id}>
              <h2>
                {stage.label} ({orders.filter((order) => order.status === stage.id).length})
              </h2>
              {orders
                .filter((order) => order.status === stage.id)
                .map((order) => (
                  <Link className="ops-card" href={`/ops/orders/${order.id}`} key={order.id}>
                    <strong>{order.company_name || order.contact_name}</strong>
                    <div className="muted">
                      {order.founding_slot || order.pricing_tier || "unreserved"} · {order.fit_score ?? "—"} fit
                    </div>
                    <div className="muted">
                      {order.utm_source || "no utm"} · {order.utm_campaign || "no campaign"}
                      {order.readiness_check_id ? ` · readiness ${order.readiness_check_id}` : ""}
                    </div>
                    {order.is_demo ? <div>Fictional demo</div> : null}
                  </Link>
                ))}
            </div>
          ))}
        </section>

        <section className="portal-card">
          <h2>Queued messages</h2>
          {messages.length === 0 ? <p className="muted">No queued messages.</p> : null}
          {messages.slice(0, 20).map((message) => (
            <article key={message.id} className="ops-card">
              <strong>{message.subject}</strong>
              <div className="muted">
                {message.status} · {message.to_email} · {formatAwstDateTime(message.created_at)}
              </div>
              <pre style={{ whiteSpace: "pre-wrap", font: "inherit" }}>{message.body}</pre>
            </article>
          ))}
        </section>
      </main>
    </>
  );
}
