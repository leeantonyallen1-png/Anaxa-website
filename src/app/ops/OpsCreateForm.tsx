"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export function OpsCreateForm() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const response = await fetch("/api/ops/orders", {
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
        is_demo: data.get("is_demo") === "on",
      }),
    });
    const payload = (await response.json()) as { ok?: boolean; error?: string; order?: { id: string } };
    if (!response.ok || !payload.ok || !payload.order) {
      setError(payload.error || "Could not create the order.");
      return;
    }
    router.push(`/ops/orders/${payload.order.id}`);
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit}>
      <label>
        Contact name
        <input name="contact_name" required />
      </label>
      <label>
        Email
        <input name="email" type="email" required />
      </label>
      <label>
        Company
        <input name="company_name" />
      </label>
      <label>
        Sector
        <input name="trade_sector" placeholder="Civil & Earthmoving" />
      </label>
      <label>
        WA location
        <input name="wa_location" />
      </label>
      <label>
        Website
        <input name="website_url" />
      </label>
      <label>
        Note
        <textarea name="intake_note" />
      </label>
      <label className="check-row">
        <input name="is_demo" type="checkbox" />
        Fictional demo
      </label>
      {error ? <p className="form-error">{error}</p> : null}
      <button className="btn btn-ochre" type="submit">
        Create and score
      </button>
    </form>
  );
}
