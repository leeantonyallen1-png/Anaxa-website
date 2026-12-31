"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { formatStatusHeading } from "@/lib/orders/constants";

export function OpsOrderActions({
  orderId,
  status,
  reviewItems,
}: {
  orderId: string;
  status: string;
  reviewItems: { id: string; label: string }[];
}) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [portalPath, setPortalPath] = useState("");
  const [minutes, setMinutes] = useState("5");
  const [stripeRef, setStripeRef] = useState("");
  const [slot, setSlot] = useState("FC-01");
  const [slug, setSlug] = useState("");
  const [notes, setNotes] = useState("");

  async function act(body: Record<string, unknown>) {
    setError("");
    const response = await fetch(`/api/ops/orders/${orderId}/action`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    const payload = (await response.json()) as { ok?: boolean; error?: string; portal_path?: string };
    if (!response.ok || !payload.ok) {
      setError(payload.error || "Action failed.");
      return;
    }
    if (payload.portal_path) setPortalPath(payload.portal_path);
    router.refresh();
  }

  async function attach(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const response = await fetch(`/api/ops/orders/${orderId}/drafts`, { method: "POST", body: form });
    const payload = (await response.json()) as { ok?: boolean; error?: string };
    if (!response.ok || !payload.ok) {
      setError(payload.error || "Could not attach the draft.");
      return;
    }
    router.refresh();
  }

  return (
    <section className="portal-card">
      <h2>Operator actions</h2>
      <p className="muted">Current stage: {formatStatusHeading(status)}</p>
      <div className="row-actions">
        <button className="btn btn-dark" type="button" onClick={() => void act({ action: "qualify" })}>
          Re-score fit
        </button>
        <button className="btn btn-dark" type="button" onClick={() => void act({ action: "run_checks" })}>
          Run evidence checks
        </button>
        <button className="btn btn-dark" type="button" onClick={() => void act({ action: "rotate_token" })}>
          New portal link
        </button>
      </div>
      <label>
        Founding slot
        <select value={slot} onChange={(event) => setSlot(event.target.value)}>
          <option value="FC-01">FC-01</option>
          <option value="FC-02">FC-02</option>
          <option value="FC-03">FC-03</option>
          <option value="">Standard (after 3 founding)</option>
        </select>
      </label>
      <button className="btn btn-ochre" type="button" onClick={() => void act({ action: "reserve", slot })}>
        Reserve place
      </button>
      {portalPath ? (
        <p>
          Portal: <a href={portalPath}>{portalPath}</a>
        </p>
      ) : null}
      <label>
        Stripe reference
        <input value={stripeRef} onChange={(event) => setStripeRef(event.target.value)} />
      </label>
      <div className="row-actions">
        <button className="btn btn-dark" type="button" onClick={() => void act({ action: "mark_deposit", stripe_ref: stripeRef })}>
          Mark deposit paid
        </button>
        <button className="btn btn-dark" type="button" onClick={() => void act({ action: "mark_balance", stripe_ref: stripeRef })}>
          Mark balance paid
        </button>
      </div>
      <div className="row-actions">
        <button className="btn btn-ghost" type="button" onClick={() => void act({ action: "advance", status: "drafting" })}>
          Move to drafting
        </button>
        <button className="btn btn-ghost" type="button" onClick={() => void act({ action: "advance", status: "design" })}>
          Move to design
        </button>
        <button
          className="btn btn-ghost"
          type="button"
          onClick={() => void act({ action: "advance", status: "awaiting_fact_confirmation" })}
        >
          Request fact confirmation
        </button>
      </div>
      <form onSubmit={attach}>
        <label>
          Attach draft
          <select name="kind" defaultValue="draft_pdf">
            <option value="draft_pdf">Draft PDF</option>
            <option value="draft_master">Editable master</option>
          </select>
        </label>
        <input name="file" type="file" required />
        <button className="btn btn-dark" type="submit">
          Attach
        </button>
      </form>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const checklist = Object.fromEntries(
            reviewItems.map((item) => [item.id, Boolean((event.currentTarget.elements.namedItem(item.id) as HTMLInputElement)?.checked)]),
          );
          void act({ action: "human_review", checklist });
        }}
      >
        <h3>Human quality review</h3>
        {reviewItems.map((item) => (
          <label className="check-row" key={item.id}>
            <input name={item.id} type="checkbox" />
            {item.label}
          </label>
        ))}
        <button className="btn btn-ochre" type="submit">
          Sign off review
        </button>
      </form>
      <label>
        Live slug
        <input value={slug} onChange={(event) => setSlug(event.target.value)} placeholder="harbourline-civil-demo" />
      </label>
      <button className="btn btn-ochre" type="button" onClick={() => void act({ action: "deliver", live_slug: slug })}>
        Deliver
      </button>
      <label>
        Log human minutes
        <input value={minutes} onChange={(event) => setMinutes(event.target.value)} />
      </label>
      <button className="btn btn-dark" type="button" onClick={() => void act({ action: "minutes", minutes: Number(minutes) })}>
        Log minutes
      </button>
      <label>
        Agent notes
        <textarea value={notes} onChange={(event) => setNotes(event.target.value)} />
      </label>
      <button className="btn btn-ghost" type="button" onClick={() => void act({ action: "notes", notes })}>
        Save notes
      </button>
      {error ? <p className="form-error">{error}</p> : null}
    </section>
  );
}
