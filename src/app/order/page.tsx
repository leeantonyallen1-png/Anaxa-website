"use client";

import { FormEvent, useEffect, useState } from "react";
import { orderSectorFromReadiness } from "@/lib/attribution";
import { captureSessionUtms } from "@/lib/analytics-client";
import { TRADE_SECTORS } from "@/lib/content";

const READINESS_STORAGE_KEY = "anaxa_readiness_id";

export default function OrderStartPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [sector, setSector] = useState("");
  const [readinessId, setReadinessId] = useState("");
  const [utm, setUtm] = useState<Record<string, string>>({});

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const mapped = orderSectorFromReadiness(params.get("sector"));
    if (mapped) setSector(mapped);
    const fromQuery = params.get("readiness_id") || params.get("readiness_check_id") || "";
    let stored = "";
    try {
      stored = sessionStorage.getItem(READINESS_STORAGE_KEY) || "";
    } catch {
      stored = "";
    }
    const id = fromQuery || stored;
    if (id) {
      setReadinessId(id);
      try {
        sessionStorage.setItem(READINESS_STORAGE_KEY, id);
      } catch {
        // Attribution is best-effort if storage is unavailable.
      }
    }
    const captured = captureSessionUtms(window.location.search);
    setUtm({
      utm_source: captured.utm_source || params.get("utm_source") || "",
      utm_medium: captured.utm_medium || params.get("utm_medium") || "",
      utm_campaign: captured.utm_campaign || params.get("utm_campaign") || "",
      utm_content: captured.utm_content || params.get("utm_content") || "",
    });
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setError("");
    const data = new FormData(event.currentTarget);
    const response = await fetch("/api/orders/enquiry", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        contact_name: data.get("contact_name"),
        email: data.get("email"),
        company_name: data.get("company_name"),
        trade_sector: data.get("trade_sector"),
        wa_location: data.get("wa_location"),
        website_url: data.get("website_url"),
        intake_note: data.get("intake_note"),
        phone: data.get("phone"),
        utm_source: utm.utm_source || null,
        utm_medium: utm.utm_medium || null,
        utm_campaign: utm.utm_campaign || null,
        utm_content: utm.utm_content || null,
        readiness_check_id: readinessId || null,
        source: readinessId ? "readiness" : "direct",
      }),
    });
    const payload = (await response.json()) as { ok?: boolean; error?: string };
    if (!response.ok || !payload.ok) {
      setStatus("error");
      setError(payload.error || "The enquiry could not be sent.");
      return;
    }
    setStatus("done");
  }

  return (
    <>
      <header className="portal-top">
        <div className="portal-top-inner">
          <p className="portal-kicker">Anaxa</p>
          <p className="portal-brand">Capability statement enquiry</p>
        </div>
      </header>
      <main className="portal-main">
        <section className="portal-card">
          <h1>Start an enquiry</h1>
          <p className="muted">
            Request a founding place here. Payment details are issued after a place is reserved. We never invent credentials.
          </p>
          {status === "done" ? (
            <p>Thank you. Anaxa will review the enquiry and contact you at the email supplied.</p>
          ) : (
            <form onSubmit={onSubmit}>
              <label>
                Your name
                <input name="contact_name" required maxLength={120} />
              </label>
              <label>
                Email
                <input name="email" type="email" required maxLength={160} />
              </label>
              <label>
                Company
                <input name="company_name" maxLength={160} />
              </label>
              <label>
                Trade / sector
                <select name="trade_sector" value={sector} onChange={(event) => setSector(event.target.value)}>
                  <option value="">Select a sector</option>
                  {TRADE_SECTORS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                WA location
                <input name="wa_location" maxLength={80} />
              </label>
              <label>
                Website
                <input name="website_url" maxLength={300} />
              </label>
              <label>
                Phone
                <input name="phone" maxLength={40} />
              </label>
              <label>
                Note
                <textarea name="intake_note" maxLength={400} />
              </label>
              <input type="hidden" name="readiness_check_id" value={readinessId} />
              <input type="hidden" name="utm_source" value={utm.utm_source || ""} />
              <input type="hidden" name="utm_campaign" value={utm.utm_campaign || ""} />
              <input type="hidden" name="utm_content" value={utm.utm_content || ""} />
              {status === "error" ? <p className="form-error">{error}</p> : null}
              <button className="btn btn-ochre" type="submit" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Send enquiry"}
              </button>
            </form>
          )}
        </section>
      </main>
    </>
  );
}
