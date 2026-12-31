import { safeFilename, validateUpload } from "@/lib/orders/evidence";
import { json } from "@/lib/orders/http";
import { denyUnlessOps } from "@/lib/orders/ops-guard";
import { verifyOpsBearer } from "@/lib/orders/ops-auth";
import { attachDraft, orderDetail, WorkflowError } from "@/lib/orders/workflow";

export const runtime = "nodejs";

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const denied = await denyUnlessOps(request);
  if (denied) return denied;
  const { id } = await context.params;
  const actor = verifyOpsBearer(request.headers.get("authorization")) ? "agent" : "ops";
  const contentType = request.headers.get("content-type") || "";

  try {
    if (contentType.includes("application/json")) {
      const body = (await request.json()) as {
        kind?: string;
        filename?: string;
        content_type?: string;
        base64?: string;
      };
      const kind = body.kind === "draft_master" ? "draft_master" : "draft_pdf";
      const bytes = Buffer.from(String(body.base64 ?? ""), "base64");
      const filename = safeFilename(body.filename || (kind === "draft_pdf" ? "draft.pdf" : "master.docx"));
      if (kind === "draft_pdf") {
        const checked = validateUpload({
          name: filename.endsWith(".pdf") ? filename : `${filename}.pdf`,
          type: "application/pdf",
          size: bytes.length,
          bytes,
        });
        if (!checked.ok) return json({ ok: false, error: checked.error }, 400);
      } else if (bytes.length === 0 || bytes.length > 10 * 1024 * 1024) {
        return json({ ok: false, error: "Master file must be between 1 byte and 10 MB." }, 400);
      }
      await attachDraft(id, actor, {
        kind,
        filename,
        contentType: body.content_type || (kind === "draft_pdf" ? "application/pdf" : "application/octet-stream"),
        bytes,
      });
    } else {
      const form = await request.formData();
      const kind = String(form.get("kind") || "draft_pdf") === "draft_master" ? "draft_master" : "draft_pdf";
      const entry = form.get("file");
      if (!(entry instanceof File)) return json({ ok: false, error: "A file is required." }, 400);
      const bytes = Buffer.from(await entry.arrayBuffer());
      if (kind === "draft_pdf") {
        const checked = validateUpload({ name: entry.name, type: entry.type, size: entry.size, bytes });
        if (!checked.ok) return json({ ok: false, error: checked.error }, 400);
      } else if (bytes.length === 0 || bytes.length > 10 * 1024 * 1024) {
        return json({ ok: false, error: "Master file must be between 1 byte and 10 MB." }, 400);
      }
      await attachDraft(id, actor, {
        kind,
        filename: safeFilename(entry.name),
        contentType: entry.type || "application/octet-stream",
        bytes,
      });
    }
    const detail = await orderDetail(id);
    return json({ ok: true, ...detail, order: { ...detail.order, portal_token_hash: undefined } });
  } catch (error) {
    if (error instanceof WorkflowError) return json({ ok: false, error: error.message }, error.status);
    return json({ ok: false, error: "The draft could not be attached." }, 500);
  }
}
