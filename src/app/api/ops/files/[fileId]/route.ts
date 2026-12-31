import { denyUnlessOps } from "@/lib/orders/ops-guard";
import { getFile } from "@/lib/orders/store";

export const runtime = "nodejs";

export async function GET(request: Request, context: { params: Promise<{ fileId: string }> }) {
  const denied = await denyUnlessOps(request);
  if (denied) return denied;
  const { fileId } = await context.params;
  const file = await getFile(fileId);
  if (!file) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(file.bytes), {
    headers: {
      "content-type": file.content_type,
      "content-disposition": `attachment; filename="${file.filename.replace(/"/g, "")}"`,
      "cache-control": "no-store",
    },
  });
}
