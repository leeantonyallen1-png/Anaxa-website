import { sql } from "@/lib/db";
import { QA_UTM_SOURCE } from "@/lib/attribution";
import { businessDaysBetween } from "./dates";
import { columnExists, tableExists } from "./store";

const CUSTOMER_UTM = `coalesce(utm_source, '') <> '${QA_UTM_SOURCE}'`;
const QA_UTM = `utm_source = '${QA_UTM_SOURCE}'`;

type UtmBreakdownRow = {
  utm_source: string;
  utm_campaign: string;
  utm_content: string;
  count: number;
};

async function utmBreakdown(
  table: "readiness_checks" | "page_events" | "orders",
  since: string,
  extraWhere: string,
  qa: boolean,
): Promise<UtmBreakdownRow[]> {
  const rows = await sql<{
    utm_source: string;
    utm_campaign: string;
    utm_content: string;
    count: string;
  }>(
    `select
       coalesce(utm_source, '(direct)') as utm_source,
       coalesce(utm_campaign, '(none)') as utm_campaign,
       coalesce(utm_content, '(none)') as utm_content,
       count(*)::text as count
     from ${table}
     where created_at >= ${since}
       and ${extraWhere}
       and ${qa ? QA_UTM : CUSTOMER_UTM}
     group by 1, 2, 3
     order by count(*) desc, 1, 2, 3`,
  );
  return rows.map((row) => ({
    utm_source: row.utm_source,
    utm_campaign: row.utm_campaign,
    utm_content: row.utm_content,
    count: Number(row.count),
  }));
}

export async function loadMetrics(days: number) {
  const windowDays = Math.max(1, Math.min(90, days));
  const since = `now() - interval '${windowDays} days'`;
  const ordersHaveUtm = await columnExists("orders", "utm_source");
  const customerOrders = ordersHaveUtm ? `and ${CUSTOMER_UTM}` : "";

  const qualified = await sql<{ count: string }>(
    `select count(*)::text as count from orders
     where created_at >= ${since} and fit_decision in ('qualified', 'review') ${customerOrders}`,
  );
  const reservations = await sql<{ count: string }>(
    `select count(*)::text as count from orders
     where founding_slot is not null and updated_at >= ${since} ${customerOrders}`,
  );
  const paid = await sql<{ count: string }>(
    `select count(*)::text as count from orders
     where deposit_paid_at is not null and deposit_paid_at >= ${since} ${customerOrders}`,
  );
  const revenue = await sql<{ cents: string }>(
    `select coalesce(sum(
        case when deposit_paid_at >= ${since} then coalesce(deposit_cents, 0) else 0 end
        + case when balance_paid_at >= ${since} then coalesce(balance_cents, 0) else 0 end
      ), 0)::text as cents from orders
     where true ${customerOrders}`,
  );
  const revisions = await sql<{ avg: string | null }>(
    `select avg(revision_count)::text as avg from orders where created_at >= ${since} ${customerOrders}`,
  );
  const delivered = await sql<{ deposit_paid_at: string; delivered_at: string }>(
    `select deposit_paid_at, delivered_at from orders
     where delivered_at is not null and deposit_paid_at is not null and delivered_at >= ${since} ${customerOrders}`,
  );
  const minutes = await sql<{ avg: string | null }>(
    `select avg(human_minutes)::text as avg from orders where created_at >= ${since} ${customerOrders}`,
  );
  const satisfaction = await sql<{ avg: string | null; count: string }>(
    `select avg(satisfaction_rating)::text as avg, count(satisfaction_rating)::text as count
     from orders where satisfaction_rating is not null and delivered_at >= ${since} ${customerOrders}`,
  );

  const hasReadiness = await tableExists("readiness_checks");
  const hasEvents = await tableExists("page_events");
  let diagnosticCompletions = 0;
  let diagnosticSource = "readiness_checks";
  let readinessByUtm: UtmBreakdownRow[] = [];
  let qaReadinessByUtm: UtmBreakdownRow[] = [];
  let qaDiagnosticCompletions = 0;

  if (hasReadiness) {
    const created = (await columnExists("readiness_checks", "created_at")) ? `created_at >= ${since}` : "true";
    const customer = await sql<{ count: string }>(
      `select count(*)::text as count from readiness_checks where ${created} and ${CUSTOMER_UTM}`,
    );
    const qa = await sql<{ count: string }>(
      `select count(*)::text as count from readiness_checks where ${created} and ${QA_UTM}`,
    );
    diagnosticCompletions = Number(customer[0]?.count ?? 0);
    qaDiagnosticCompletions = Number(qa[0]?.count ?? 0);
    readinessByUtm = await utmBreakdown("readiness_checks", since, "true", false);
    qaReadinessByUtm = await utmBreakdown("readiness_checks", since, "true", true);
  } else if (hasEvents) {
    diagnosticSource = "page_events.diagnostic_completed";
    const customer = await sql<{ count: string }>(
      `select count(*)::text as count from page_events
       where event_type = 'diagnostic_completed' and created_at >= ${since} and ${CUSTOMER_UTM}`,
    );
    const qa = await sql<{ count: string }>(
      `select count(*)::text as count from page_events
       where event_type = 'diagnostic_completed' and created_at >= ${since} and ${QA_UTM}`,
    );
    diagnosticCompletions = Number(customer[0]?.count ?? 0);
    qaDiagnosticCompletions = Number(qa[0]?.count ?? 0);
    readinessByUtm = await utmBreakdown("page_events", since, "event_type = 'diagnostic_completed'", false);
    qaReadinessByUtm = await utmBreakdown("page_events", since, "event_type = 'diagnostic_completed'", true);
  }

  const diagnosticEventsByUtm = hasEvents
    ? await utmBreakdown("page_events", since, "event_type = 'diagnostic_completed'", false)
    : [];
  const qaDiagnosticEventsByUtm = hasEvents
    ? await utmBreakdown("page_events", since, "event_type = 'diagnostic_completed'", true)
    : [];

  const enquiriesByUtm =
    ordersHaveUtm ? await utmBreakdown("orders", since, "true", false) : [];
  const qaEnquiriesByUtm =
    ordersHaveUtm ? await utmBreakdown("orders", since, "true", true) : [];

  const traffic = hasEvents
    ? await sql<{ utm_source: string | null; views: string }>(
        `select coalesce(utm_source, '(direct)') as utm_source, count(*)::text as views
         from page_events
         where event_type = 'page_view' and created_at >= ${since} and ${CUSTOMER_UTM}
         group by 1
         order by count(*) desc`,
      )
    : [];

  const qaTraffic = hasEvents
    ? await sql<{ views: string }>(
        `select count(*)::text as views from page_events
         where event_type = 'page_view' and created_at >= ${since} and ${QA_UTM}`,
      )
    : [];

  const deliveryDays = delivered.map((row) => businessDaysBetween(row.deposit_paid_at, row.delivered_at));
  const avgDelivery =
    deliveryDays.length === 0
      ? null
      : Math.round((deliveryDays.reduce((sum, value) => sum + value, 0) / deliveryDays.length) * 10) / 10;

  return {
    days: windowDays,
    qualified_enquiries: Number(qualified[0]?.count ?? 0),
    diagnostic_completions: diagnosticCompletions,
    diagnostic_source: diagnosticSource,
    reservations: Number(reservations[0]?.count ?? 0),
    paid_conversions: Number(paid[0]?.count ?? 0),
    revenue_aud: Number(revenue[0]?.cents ?? 0) / 100,
    revisions_per_order: revisions[0]?.avg == null ? 0 : Math.round(Number(revisions[0].avg) * 100) / 100,
    delivery_time_business_days: avgDelivery,
    human_handling_minutes_per_order:
      minutes[0]?.avg == null ? 0 : Math.round(Number(minutes[0].avg) * 10) / 10,
    customer_satisfaction: {
      average: satisfaction[0]?.avg == null ? null : Math.round(Number(satisfaction[0].avg) * 10) / 10,
      responses: Number(satisfaction[0]?.count ?? 0),
    },
    traffic_by_utm_source: traffic.map((row) => ({
      utm_source: row.utm_source,
      page_views: Number(row.views),
    })),
    readiness_by_utm: readinessByUtm,
    diagnostic_completed_by_utm: diagnosticEventsByUtm,
    enquiries_by_utm: enquiriesByUtm,
    qa_live_deploy: {
      utm_source: QA_UTM_SOURCE,
      diagnostic_completions: qaDiagnosticCompletions,
      page_views: Number(qaTraffic[0]?.views ?? 0),
      readiness_by_utm: qaReadinessByUtm,
      diagnostic_completed_by_utm: qaDiagnosticEventsByUtm,
      enquiries_by_utm: qaEnquiriesByUtm,
    },
  };
}
