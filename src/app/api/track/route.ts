import { insertPageEvent, isBotUserAgent, parsePageEvent } from "@/lib/page-events";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 2048;

function noContent() {
  return new Response(null, {
    status: 204,
    headers: { "cache-control": "no-store" },
  });
}

export async function POST(request: Request) {
  try {
    if (isBotUserAgent(request.headers.get("user-agent"))) {
      return noContent();
    }

    const raw = await request.text();
    if (!raw || raw.length > MAX_BODY_BYTES) {
      return noContent();
    }

    let body: unknown;
    try {
      body = JSON.parse(raw);
    } catch {
      return noContent();
    }

    const event = parsePageEvent(body);
    if (!event) {
      return noContent();
    }

    await insertPageEvent(event);
  } catch {
    // Tracking must never interrupt the page or surface errors to visitors.
  }

  return noContent();
}
