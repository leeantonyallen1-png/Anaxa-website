"use client";

import { FormEvent, useState } from "react";
import { TRADE_SECTORS } from "@/lib/content";

export default function OrderStartPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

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
                <select name="trade_sector" defaultValue="">
                  <option value="">Select a sector</option>
                  {TRADE_SECTORS.map((sector) => (
                    <option key={sector} value={sector}>
                      {sector}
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
