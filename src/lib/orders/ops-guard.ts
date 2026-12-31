import { json } from "./http";
import { requireOpsRequest } from "./ops-auth";

export async function denyUnlessOps(request: Request): Promise<Response | null> {
  if (await requireOpsRequest(request)) return null;
  return json({ ok: false, error: "Ops authentication required." }, 401);
}

export function requestOrigin(request: Request): string {
  const url = new URL(request.url);
  return `${url.protocol}//${url.host}`;
}
