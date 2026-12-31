import { json } from "@/lib/orders/http";
import { denyUnlessOps } from "@/lib/orders/ops-guard";
import { getOrder, listFiles } from "@/lib/orders/store";

export const runtime = "nodejs";

export async function GET(request: Request, context: { params: Promise<{ id: string }> }) {
  const denied = await denyUnlessOps(request);
  if (denied) return denied;
  const { id } = await context.params;
  const order = await getOrder(id);
  if (!order) return json({ ok: false, error: "Order not found" }, 404);
  const files = await listFiles(id);
  return json({
    ok: true,
    evidence: order.evidence,
    evidence_text: JSON.stringify(order.evidence, null, 2),
    files: files.map((file) => ({
      id: file.id,
      section: file.section,
      kind: file.kind,
      filename: file.filename,
      content_type: file.content_type,
      byte_size: file.byte_size,
      created_at: file.created_at,
    })),
  });
}
