"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function OpsLoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const password = String(new FormData(event.currentTarget).get("password") || "");
    const response = await fetch("/api/ops/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const payload = (await response.json()) as { ok?: boolean; error?: string };
    if (!response.ok || !payload.ok) {
      setError(payload.error || "Login failed.");
      return;
    }
    router.push("/ops");
    router.refresh();
  }

  return (
    <main className="ops-login portal-card">
      <p className="portal-kicker">Anaxa ops</p>
      <h1>Operator sign in</h1>
      <form onSubmit={onSubmit}>
        <label>
          Password
          <input name="password" type="password" autoComplete="current-password" required />
        </label>
        {error ? <p className="form-error">{error}</p> : null}
        <button className="btn btn-ochre" type="submit">
          Sign in
        </button>
      </form>
    </main>
  );
}
