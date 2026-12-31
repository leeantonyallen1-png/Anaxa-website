import { safeFilename, validateUpload } from "@/lib/orders/evidence";
import { json } from "@/lib/orders/http";
import { loadPortal } from "@/lib/orders/portal";
import { getOrderByToken, insertEvent, insertFile } from "@/lib/orders/store";

export const runtime = "nodejs";

export async function POST(request: Request, context: { params: Promise<{ token: string }> }) {
  const { token } = await context.params;
  const order = await getOrderByToken(token);
  if (!order) return json({ ok: false, error: "This portal link is not valid." }, 404);
  if (
    !["collecting_evidence", "evidence_checks", "deposit_paid", "revision_requested"].includes(order.status)
  ) {
    return json({ ok: false, error: "Files can be uploaded while the evidence pack is open." }, 400);
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ ok: false, error: "The upload could not be read." }, 400);
  }
  const section = String(form.get("section") || "general").slice(0, 40);
  const entry = form.get("file");
  if (!(entry instanceof File) || entry.size <= 0) {
    return json({ ok: false, error: "Please choose a file to upload." }, 400);
  }
  const bytes = Buffer.from(await entry.arrayBuffer());
  const checked = validateUpload({ name: entry.name, type: entry.type, size: entry.size, bytes });
  if (!checked.ok) return json({ ok: false, error: checked.error }, 400);

  const file = await insertFile({
    orderId: order.id,
    section,
    kind: "evidence",
    filename: safeFilename(entry.name),
    contentType: checked.contentType,
    bytes,
  });
  await insertEvent(order.id, "customer", "file_uploaded", `Uploaded ${file.filename} to ${section}.`, {
    file_id: file.id,
  });
  const portal = await loadPortal(token);
  return json({ ok: true, file, ...portal });
}
