import { json } from "@/lib/orders/http";
import { denyUnlessOps } from "@/lib/orders/ops-guard";
import { listMessages } from "@/lib/orders/store";
import { sql } from "@/lib/db";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const denied = await denyUnlessOps(request);
  if (denied) return denied;
  return json({ ok: true, messages: await listMessages() });
}

export async function POST(request: Request) {
  const denied = await denyUnlessOps(request);
  if (denied) return denied;
  let body: { id?: string; action?: string };
  try {
    body = (await request.json()) as { id?: string; action?: string };
  } catch {
    return json({ ok: false, error: "The message action could not be read." }, 400);
  }
  if (!body.id) return json({ ok: false, error: "Message id is required." }, 400);
  if (body.action === "approve") {
    await sql(`update outbound_messages set status = 'approved', approved_at = now() where id = $1`, [body.id]);
  } else if (body.action === "mark_sent") {
    await sql(
      `update outbound_messages set status = 'sent', sent_at = now(), approved_at = coalesce(approved_at, now()) where id = $1`,
      [body.id],
    );
  } else if (body.action === "cancel") {
    await sql(`update outbound_messages set status = 'cancelled', cancelled_at = now() where id = $1`, [body.id]);
  } else {
    return json({ ok: false, error: "Unknown message action." }, 400);
  }
  return json({ ok: true, messages: await listMessages() });
}
