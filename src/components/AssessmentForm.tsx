"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { trackEvent } from "@/lib/analytics-client";
import { PRIVACY_RETENTION_NOTE, TRADE_SECTORS } from "@/lib/content";

type Status = "idle" | "submitting" | "success" | "error";

export function AssessmentForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [fileName, setFileName] = useState("");
  const [greenfield, setGreenfield] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setError("");

    const form = event.currentTarget;
    const data = new FormData(form);
    if (greenfield) {
      data.set("no_existing_materials", "true");
    } else {
      data.delete("no_existing_materials");
    }

    try {
      const response = await fetch("/api/assessment", {
        method: "POST",
        body: data,
      });
      const payload = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !payload.ok) {
        setStatus("error");
        setError(payload.error || "Something went wrong. Please email hello@anaxabids.com.au.");
        return;
      }
      setStatus("success");
      form.reset();
      setFileName("");
      setGreenfield(false);
      trackEvent("assessment_submitted", { cta_label: "Request Free 10-Min Scope Check" });
    } catch {
      setStatus("error");
      setError("The request could not be sent. Please email hello@anaxabids.com.au.");
    }
  }

  if (status === "success") {
    return (
      <div className="form-success" role="status">
        <p className="eyebrow">Request received</p>
        <h3>Your Free 10-Min Scope Check is in the queue.</h3>
        <p>
          We will return a 1-page scorecard within 2 business days: 3 concrete shortcomings holding the
          current statement back in procurement screening, and 1 commercial improvement. This is buyer-side
          feedback, not a free redesign.
        </p>
        <p>
          If you need to add a file or correct a detail, email{" "}
          <a href="mailto:hello@anaxabids.com.au">hello@anaxabids.com.au</a>.
        </p>
        <p className="privacy-retention">{PRIVACY_RETENTION_NOTE}</p>
        <button className="btn btn-ghost" type="button" onClick={() => setStatus("idle")}>
          Send another request
        </button>
      </div>
    );
  }

  return (
    <div className="assessment-form-wrap">
      <form className="assessment-form" onSubmit={onSubmit} noValidate>
        <div className="form-grid">
          <label>
            Your Name
            <input name="name" type="text" autoComplete="name" required maxLength={120} />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required maxLength={160} />
          </label>
          <label className="span-2 checkbox-row">
            <input
              name="no_existing_materials"
              type="checkbox"
              value="true"
              checked={greenfield}
              onChange={(event) => {
                setGreenfield(event.target.checked);
                if (event.target.checked) setFileName("");
              }}
            />
            <span>I don’t have a website or capability statement yet</span>
          </label>
          {greenfield ? (
            <label className="span-2">
              What trade and WA region are you in?
              <input
                name="intake_note"
                type="text"
                required
                maxLength={200}
                placeholder="e.g. Civil earthmoving, Welshpool / Perth Metro"
              />
            </label>
          ) : (
            <>
              <label className="span-2">
                Website URL or PDF Upload
                <input
                  name="website_url"
                  type="text"
                  inputMode="url"
                  autoComplete="url"
                  maxLength={300}
                  placeholder="https://your-site.com.au"
                />
              </label>
              <label className="span-2 file-field">
                <span className="sr-only">Capability Statement PDF</span>
                <span className="file-drop">
                  <input
                    name="pdf"
                    type="file"
                    accept="application/pdf,.pdf"
                    onChange={(event) => setFileName(event.target.files?.[0]?.name ?? "")}
                  />
                  <strong>{fileName || "Or upload a PDF, up to 8 MB"}</strong>
                  <span>Provide a website URL, a PDF, or both.</span>
                </span>
              </label>
            </>
          )}
        </div>

        <details className="optional-fields">
          <summary>Optional details — company, trade, location, phone</summary>
          <div className="form-grid">
            <label>
              <span>
                Company Name <span className="optional">optional</span>
              </span>
              <input name="company_name" type="text" autoComplete="organization" maxLength={160} />
            </label>
            <label>
              <span>
                Trade / Sector <span className="optional">optional</span>
              </span>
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
              <span>
                WA Location <span className="optional">optional</span>
              </span>
              <input name="wa_location" type="text" maxLength={80} placeholder="e.g. Welshpool, WA" />
            </label>
            <label>
              <span>
                Phone <span className="optional">optional</span>
              </span>
              <input name="phone" type="tel" autoComplete="tel" maxLength={40} />
            </label>
          </div>
        </details>

        <div className="hp" aria-hidden="true">
          <label>
            Fax
            <input name="fax_number" type="text" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        {status === "error" ? (
          <p className="form-error" role="alert">
            {error} You can also email <a href="mailto:hello@anaxabids.com.au">hello@anaxabids.com.au</a>.
          </p>
        ) : null}

        <button className="btn btn-ochre btn-wide" type="submit" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending…" : "Request Free 10-Min Scope Check"}
        </button>
        <p className="form-note">
          We use these details only to complete your assessment. See our{" "}
          <Link href="/privacy">Privacy Policy</Link>. Direct fallback:{" "}
          <a href="mailto:hello@anaxabids.com.au">hello@anaxabids.com.au</a>.
        </p>
      </form>
      <p className="privacy-retention">{PRIVACY_RETENTION_NOTE}</p>
    </div>
  );
}
