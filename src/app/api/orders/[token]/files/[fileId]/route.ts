import { getFile, getOrderByToken } from "@/lib/orders/store";

export const runtime = "nodejs";

export async function GET(
  _request: Request,
  context: { params: Promise<{ token: string; fileId: string }> },
) {
  const { token, fileId } = await context.params;
  const order = await getOrderByToken(token);
  if (!order) return new Response("Not found", { status: 404 });
  const file = await getFile(fileId);
  if (!file || file.order_id !== order.id) return new Response("Not found", { status: 404 });
  const draftKinds = new Set(["draft_pdf", "draft_master", "final_pdf", "final_master"]);
  if (draftKinds.has(file.kind) && !["customer_review", "revision_requested", "approved", "awaiting_balance", "delivered"].includes(order.status)) {
    return new Response("Not found", { status: 404 });
  }
  return new Response(new Uint8Array(file.bytes), {
    headers: {
      "content-type": file.content_type,
      "content-disposition": `attachment; filename="${file.filename.replace(/"/g, "")}"`,
      "cache-control": "no-store",
    },
  });
}
