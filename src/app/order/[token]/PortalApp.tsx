"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { CHECKLIST_SECTIONS, FACT_SECTIONS, formatStatusHeading } from "@/lib/orders/constants";
import { emptyEvidence, emptyProject } from "@/lib/orders/evidence";
import type { EvidencePack } from "@/lib/orders/types";

function formatPortalAud(amount: number | null): string {
  if (amount == null) return "";
  const fraction = Number.isInteger(amount) ? 0 : 2;
  return `$${amount.toLocaleString("en-AU", { minimumFractionDigits: fraction, maximumFractionDigits: 2 })}`;
}

type PortalPayload = {
  ok: boolean;
  error?: string;
  order: {
    status: string;
    is_demo: boolean;
    contact_name: string;
    company_name: string | null;
    founding_slot: string | null;
    pricing_tier: string | null;
    evidence: EvidencePack;
    revision_count: number;
    revisions_included: number;
    customer_approved_at: string | null;
    live_slug: string | null;
    hosting_end_label: string | null;
    verified_as_at_label: string | null;
    satisfaction_rating: number | null;
  };
  payment: {
    visible: boolean;
    links_enabled: boolean;
    held_message: string | null;
    deposit_aud: number | null;
    balance_aud: number | null;
    total_aud: number | null;
    deposit_link: string | null;
    balance_link: string | null;
    balance_fallback: string | null;
    payment_copy: string | null;
    deposit_paid_at: string | null;
    balance_paid_at: string | null;
    gst_note: string;
  };
  checklist: { percent: number; completed: number; total: number };
  files: { id: string; section: string; kind: string; filename: string }[];
  issues: { id: string; message: string }[];
  confirmations: { section: string; confirmed_label: string }[];
  can_edit_evidence: boolean;
  can_confirm_facts: boolean;
  can_review_draft: boolean;
  can_download_delivery: boolean;
};

const FACT_LABELS: Record<string, string> = {
  company: "Company",
  people: "People",
  projects: "Projects",
  insurances: "Insurances",
  licences: "Licences",
  safety: "Safety",
};

export function PortalApp({ token }: { token: string }) {
  const [data, setData] = useState<PortalPayload | null>(null);
  const [error, setError] = useState("");
  const [step, setStep] = useState<(typeof CHECKLIST_SECTIONS)[number]["id"]>("company");
  const [evidence, setEvidence] = useState<EvidencePack>(emptyEvidence());
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState("");
  const [reviewNote, setReviewNote] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [ticks, setTicks] = useState<Record<string, boolean>>({});

  const load = useCallback(async () => {
    const response = await fetch(`/api/orders/${token}`);
    const payload = (await response.json()) as PortalPayload;
    if (!response.ok || !payload.ok) {
      setError(payload.error || "This portal link is not valid.");
      return;
    }
    setData(payload);
    setEvidence({ ...emptyEvidence(), ...payload.order.evidence });
  }, [token]);

  useEffect(() => {
    void load();
  }, [load]);

  const save = useCallback(
    async (next: EvidencePack, runChecks = false) => {
      setSaving(true);
      const response = await fetch(`/api/orders/${token}/evidence`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ evidence: next, run_checks: runChecks }),
      });
      const payload = (await response.json()) as PortalPayload;
      setSaving(false);
      if (!response.ok || !payload.ok) {
        setError(payload.error || "Could not save.");
        return;
      }
      setData(payload);
      setSavedAt(new Date().toLocaleTimeString("en-AU", { hour: "2-digit", minute: "2-digit" }));
    },
    [token],
  );

  useEffect(() => {
    if (!data?.can_edit_evidence) return;
    const handle = window.setTimeout(() => {
      void save(evidence);
    }, 900);
    return () => window.clearTimeout(handle);
  }, [evidence, data?.can_edit_evidence, save]);

  async function upload(section: string, file: File | undefined) {
    if (!file) return;
    const form = new FormData();
    form.set("section", section);
    form.set("file", file);
    const response = await fetch(`/api/orders/${token}/files`, { method: "POST", body: form });
    const payload = (await response.json()) as PortalPayload;
    if (!response.ok || !payload.ok) {
      setError(payload.error || "Upload failed.");
      return;
    }
    setData(payload);
  }

  const filesFor = useMemo(
    () => (section: string) => data?.files.filter((file) => file.section === section) ?? [],
    [data],
  );

  if (error && !data) {
    return (
      <main className="portal-main">
        <section className="portal-card">
          <h1>Portal link</h1>
          <p>{error}</p>
        </section>
      </main>
    );
  }
  if (!data) {
    return (
      <main className="portal-main">
        <p>Loading your portal…</p>
      </main>
    );
  }

  const { order, payment } = data;

  return (
    <>
      <header className="portal-top">
        <div className="portal-top-inner">
          <p className="portal-kicker">Anaxa evidence portal</p>
          <p className="portal-brand">{order.company_name || order.contact_name}</p>
        </div>
      </header>
      <main className="portal-main">
        {order.is_demo ? <p className="demo-banner">Fictional demo order — not a real client.</p> : null}
        <section className="portal-card">
          <p className="portal-kicker">Status</p>
          <h1>{formatStatusHeading(order.status)}</h1>
          <p className="muted">
            Checklist {data.checklist.completed}/{data.checklist.total} · {saving ? "Saving…" : savedAt ? `Saved ${savedAt}` : "Save as you go"}
          </p>
          <div className="progress-track" aria-hidden="true">
            <div className="progress-fill" style={{ width: `${data.checklist.percent}%` }} />
          </div>
        </section>

        {data.issues.length > 0 && order.status !== "delivered" ? (
          <section className="portal-card">
            <h2>Please confirm or upload</h2>
            <ul className="issue-list">
              {data.issues.map((issue) => (
                <li key={issue.id}>{issue.message}</li>
              ))}
            </ul>
          </section>
        ) : null}

        {payment.visible ? (
          <section className="portal-card">
            <h2>Payment</h2>
            <p>
              {payment.payment_copy} {order.pricing_tier === "founding" ? `${payment.gst_note}.` : ""}
            </p>
            {payment.held_message ? <p>{payment.held_message}</p> : null}
            {payment.links_enabled && !payment.deposit_paid_at && payment.deposit_link ? (
              <p>
                <a className="btn btn-ochre" href={payment.deposit_link} target="_blank" rel="noreferrer">
                  Pay the {formatPortalAud(payment.deposit_aud)} deposit
                </a>
              </p>
            ) : null}
            {payment.links_enabled && payment.deposit_paid_at && !payment.balance_paid_at && (order.status === "awaiting_balance" || order.customer_approved_at) ? (
              payment.balance_link ? (
                <p>
                  <a className="btn btn-ochre" href={payment.balance_link} target="_blank" rel="noreferrer">
                    Pay the {formatPortalAud(payment.balance_aud)} balance
                  </a>
                </p>
              ) : payment.balance_fallback ? (
                <p className="muted">{payment.balance_fallback}</p>
              ) : null
            ) : null}
            {payment.deposit_paid_at ? <p>Deposit recorded.</p> : null}
            {payment.balance_paid_at ? <p>Balance recorded.</p> : null}
          </section>
        ) : (
          <section className="portal-card">
            <p>Payment details are issued after a place is reserved.</p>
          </section>
        )}

        {data.can_edit_evidence ? (
          <>
            <div className="step-nav" role="tablist" aria-label="Evidence checklist">
              {CHECKLIST_SECTIONS.map((section) => (
                <button
                  key={section.id}
                  type="button"
                  className={step === section.id ? "active" : ""}
                  onClick={() => setStep(section.id)}
                >
                  {section.label}
                </button>
              ))}
            </div>
            <section className="portal-card">
              <h2>{CHECKLIST_SECTIONS.find((item) => item.id === step)?.label}</h2>
              {step === "company" ? (
                <>
                  <Field label="Legal name" value={evidence.company?.legal_name} onChange={(value) => setEvidence({ ...evidence, company: { ...evidence.company, legal_name: value } })} />
                  <Field label="Trading name" value={evidence.company?.trading_name} onChange={(value) => setEvidence({ ...evidence, company: { ...evidence.company, trading_name: value } })} />
                  <Field label="ABN" value={evidence.company?.abn} onChange={(value) => setEvidence({ ...evidence, company: { ...evidence.company, abn: value } })} />
                  <Field label="ACN" value={evidence.company?.acn} onChange={(value) => setEvidence({ ...evidence, company: { ...evidence.company, acn: value } })} />
                  <Field label="Address" value={evidence.company?.address} onChange={(value) => setEvidence({ ...evidence, company: { ...evidence.company, address: value } })} />
                  <Field label="Email" value={evidence.company?.email} onChange={(value) => setEvidence({ ...evidence, company: { ...evidence.company, email: value } })} />
                  <Field label="Phone" value={evidence.company?.phone} onChange={(value) => setEvidence({ ...evidence, company: { ...evidence.company, phone: value } })} />
                  <Field label="Website" value={evidence.company?.website} onChange={(value) => setEvidence({ ...evidence, company: { ...evidence.company, website: value } })} />
                  <Area label="About" value={evidence.company?.about} onChange={(value) => setEvidence({ ...evidence, company: { ...evidence.company, about: value } })} />
                </>
              ) : null}
              {step === "services" ? (
                <>
                  <Area label="Services summary" value={evidence.services?.summary} onChange={(value) => setEvidence({ ...evidence, services: { ...evidence.services, summary: value } })} />
                  <Area label="Service list" value={evidence.services?.items} onChange={(value) => setEvidence({ ...evidence, services: { ...evidence.services, items: value } })} />
                  <Field label="Geography" value={evidence.services?.geography} onChange={(value) => setEvidence({ ...evidence, services: { ...evidence.services, geography: value } })} />
                </>
              ) : null}
              {step === "people" ? (
                <>
                  {(evidence.people ?? []).map((person, index) => (
                    <div key={index}>
                      <Field label={`Person ${index + 1} name`} value={person.name} onChange={(value) => updateList("people", index, { ...person, name: value })} />
                      <Field label="Role" value={person.role} onChange={(value) => updateList("people", index, { ...person, role: value })} />
                      <Field label="Years" value={person.years} onChange={(value) => updateList("people", index, { ...person, years: value })} />
                      <Field label="Tickets" value={person.tickets} onChange={(value) => updateList("people", index, { ...person, tickets: value })} />
                    </div>
                  ))}
                  <button className="btn btn-ghost" type="button" onClick={() => setEvidence({ ...evidence, people: [...(evidence.people ?? []), { name: "", role: "" }] })}>
                    Add person
                  </button>
                </>
              ) : null}
              {step === "workforce" ? (
                <>
                  <Field label="Direct workforce" value={evidence.workforce?.direct} onChange={(value) => setEvidence({ ...evidence, workforce: { ...evidence.workforce, direct: value } })} />
                  <Field label="Subcontract" value={evidence.workforce?.subcontract} onChange={(value) => setEvidence({ ...evidence, workforce: { ...evidence.workforce, subcontract: value } })} />
                  <Field label="Period" value={evidence.workforce?.period} onChange={(value) => setEvidence({ ...evidence, workforce: { ...evidence.workforce, period: value } })} />
                </>
              ) : null}
              {step === "plant" ? (
                <>
                  {(evidence.plant ?? []).map((item, index) => (
                    <div key={index}>
                      <Field label={`Plant ${index + 1}`} value={item.type} onChange={(value) => updateList("plant", index, { ...item, type: value })} />
                      <Field label="Count" value={item.count} onChange={(value) => updateList("plant", index, { ...item, count: value })} />
                      <Field label="Notes" value={item.notes} onChange={(value) => updateList("plant", index, { ...item, notes: value })} />
                    </div>
                  ))}
                  <button className="btn btn-ghost" type="button" onClick={() => setEvidence({ ...evidence, plant: [...(evidence.plant ?? []), { type: "", count: "" }] })}>
                    Add plant item
                  </button>
                </>
              ) : null}
              {step === "projects" ? (
                <>
                  {(evidence.projects ?? []).map((project, index) => (
                    <div key={index}>
                      <p>
                        <strong>Project {index + 1}</strong>
                      </p>
                      <Field label="Client descriptor" value={project.client_descriptor} onChange={(value) => updateList("projects", index, { ...project, client_descriptor: value })} />
                      <Field label="Location" value={project.location} onChange={(value) => updateList("projects", index, { ...project, location: value })} />
                      <Field label="Value" value={project.value} onChange={(value) => updateList("projects", index, { ...project, value: value })} />
                      <Field label="Start date" value={project.start_date} onChange={(value) => updateList("projects", index, { ...project, start_date: value })} />
                      <Field label="End date" value={project.end_date} onChange={(value) => updateList("projects", index, { ...project, end_date: value })} />
                      <Area label="Scope" value={project.scope} onChange={(value) => updateList("projects", index, { ...project, scope: value })} />
                      <Area label="Measurable outcomes" value={project.outcomes} onChange={(value) => updateList("projects", index, { ...project, outcomes: value })} />
                      <label className="check-row">
                        <input
                          type="checkbox"
                          checked={Boolean(project.referee_consent)}
                          onChange={(event) => updateList("projects", index, { ...project, referee_consent: event.target.checked })}
                        />
                        Referee consent recorded
                      </label>
                      <Field label="Referee name (only with consent)" value={project.referee_name} onChange={(value) => updateList("projects", index, { ...project, referee_name: value })} />
                    </div>
                  ))}
                  {(evidence.projects?.length ?? 0) < 4 ? (
                    <button className="btn btn-ghost" type="button" onClick={() => setEvidence({ ...evidence, projects: [...(evidence.projects ?? []), emptyProject()] })}>
                      Add project
                    </button>
                  ) : null}
                  <Upload section="projects" onFile={upload} files={filesFor("projects")} token={token} />
                </>
              ) : null}
              {step === "insurances" ? (
                <>
                  {(evidence.insurances ?? []).map((policy, index) => (
                    <div key={index}>
                      <Field label={`Insurance ${index + 1} type`} value={policy.type} onChange={(value) => updateList("insurances", index, { ...policy, type: value })} />
                      <Field label="Amount" value={policy.amount} onChange={(value) => updateList("insurances", index, { ...policy, amount: value })} />
                      <Field label="Expiry" value={policy.expiry} onChange={(value) => updateList("insurances", index, { ...policy, expiry: value })} />
                      <Field label="Amount on certificate" value={policy.certificate_amount} onChange={(value) => updateList("insurances", index, { ...policy, certificate_amount: value })} />
                      <Field label="Expiry on certificate" value={policy.certificate_expiry} onChange={(value) => updateList("insurances", index, { ...policy, certificate_expiry: value })} />
                    </div>
                  ))}
                  <button className="btn btn-ghost" type="button" onClick={() => setEvidence({ ...evidence, insurances: [...(evidence.insurances ?? []), { type: "", amount: "", expiry: "" }] })}>
                    Add insurance
                  </button>
                  <Upload section="insurances" onFile={upload} files={filesFor("insurances")} token={token} />
                </>
              ) : null}
              {step === "licences" ? (
                <>
                  {(evidence.licences ?? []).map((licence, index) => (
                    <div key={index}>
                      <Field label={`Licence ${index + 1}`} value={licence.name} onChange={(value) => updateList("licences", index, { ...licence, name: value })} />
                      <Field label="Number" value={licence.number} onChange={(value) => updateList("licences", index, { ...licence, number: value })} />
                      <Field label="Expiry" value={licence.expiry} onChange={(value) => updateList("licences", index, { ...licence, expiry: value })} />
                    </div>
                  ))}
                  <button className="btn btn-ghost" type="button" onClick={() => setEvidence({ ...evidence, licences: [...(evidence.licences ?? []), { name: "", expiry: "" }] })}>
                    Add licence
                  </button>
                  <Upload section="licences" onFile={upload} files={filesFor("licences")} token={token} />
                </>
              ) : null}
              {step === "safety" ? (
                <>
                  <Field label="Hours worked" value={evidence.safety?.hours_worked} onChange={(value) => setEvidence({ ...evidence, safety: { ...evidence.safety, hours_worked: value } })} />
                  <Field label="Period" value={evidence.safety?.period} onChange={(value) => setEvidence({ ...evidence, safety: { ...evidence.safety, period: value } })} />
                  <Field label="LTI" value={evidence.safety?.lti} onChange={(value) => setEvidence({ ...evidence, safety: { ...evidence.safety, lti: value } })} />
                  <Field label="MTI" value={evidence.safety?.mti} onChange={(value) => setEvidence({ ...evidence, safety: { ...evidence.safety, mti: value } })} />
                  <Field label="TRI" value={evidence.safety?.tri} onChange={(value) => setEvidence({ ...evidence, safety: { ...evidence.safety, tri: value } })} />
                  <Area label="Notes" value={evidence.safety?.notes} onChange={(value) => setEvidence({ ...evidence, safety: { ...evidence.safety, notes: value } })} />
                </>
              ) : null}
              {step === "branding" ? (
                <>
                  <Area label="Brand notes" value={evidence.branding?.notes} onChange={(value) => setEvidence({ ...evidence, branding: { ...evidence.branding, notes: value } })} />
                  <Field label="Colours" value={evidence.branding?.colours} onChange={(value) => setEvidence({ ...evidence, branding: { ...evidence.branding, colours: value } })} />
                  <Upload section="branding" onFile={upload} files={filesFor("branding")} token={token} />
                </>
              ) : null}
              {step === "tenders" ? (
                <>
                  <Area label="Registers" value={evidence.tenders?.registers} onChange={(value) => setEvidence({ ...evidence, tenders: { ...evidence.tenders, registers: value } })} />
                  <Area label="Target tenders" value={evidence.tenders?.targets} onChange={(value) => setEvidence({ ...evidence, tenders: { ...evidence.tenders, targets: value } })} />
                  <Area label="Unusual requirements" value={evidence.tenders?.unusual_requirements} onChange={(value) => setEvidence({ ...evidence, tenders: { ...evidence.tenders, unusual_requirements: value } })} />
                </>
              ) : null}
              <div className="row-actions">
                <button className="btn btn-dark" type="button" onClick={() => void save(evidence, true)}>
                  Save and run checks
                </button>
              </div>
            </section>
          </>
        ) : null}

        {data.can_confirm_facts ? (
          <section className="portal-card">
            <h2>Confirm the facts</h2>
            <p className="muted">Tick each factual section. Confirmation is timestamped.</p>
            {FACT_SECTIONS.map((section) => {
              const done = data.confirmations.find((item) => item.section === section);
              return (
                <label className="check-row" key={section}>
                  <input
                    type="checkbox"
                    checked={Boolean(ticks[section] || done)}
                    disabled={Boolean(done)}
                    onChange={(event) => setTicks({ ...ticks, [section]: event.target.checked })}
                  />
                  <span>
                    {FACT_LABELS[section]}
                    {done ? ` — confirmed ${done.confirmed_label}` : ""}
                  </span>
                </label>
              );
            })}
            <button
              className="btn btn-ochre"
              type="button"
              onClick={async () => {
                const sections = FACT_SECTIONS.filter((section) => ticks[section]);
                const response = await fetch(`/api/orders/${token}/confirm`, {
                  method: "POST",
                  headers: { "content-type": "application/json" },
                  body: JSON.stringify({ sections, name: order.contact_name }),
                });
                const payload = (await response.json()) as PortalPayload;
                if (payload.ok) setData(payload);
                else setError(payload.error || "Could not confirm.");
              }}
            >
              Confirm ticked sections
            </button>
          </section>
        ) : null}

        {data.can_review_draft || order.status === "revision_requested" || data.can_download_delivery ? (
          <section className="portal-card">
            <h2>{data.can_download_delivery ? "Delivery" : "Draft review"}</h2>
            {data.files
              .filter((file) => ["draft_pdf", "draft_master", "final_pdf", "final_master"].includes(file.kind))
              .map((file) => (
                <p key={file.id}>
                  <a href={`/api/orders/${token}/files/${file.id}`}>{file.filename}</a>
                </p>
              ))}
            {data.can_review_draft ? (
              <>
                <Area label="Revision note" value={reviewNote} onChange={setReviewNote} />
                <div className="row-actions">
                  <button
                    className="btn btn-ochre"
                    type="button"
                    onClick={async () => {
                      const response = await fetch(`/api/orders/${token}/review`, {
                        method: "POST",
                        headers: { "content-type": "application/json" },
                        body: JSON.stringify({ action: "approve" }),
                      });
                      const payload = (await response.json()) as PortalPayload;
                      if (payload.ok) setData(payload);
                    }}
                  >
                    Approve draft
                  </button>
                  <button
                    className="btn btn-ghost"
                    type="button"
                    onClick={async () => {
                      const response = await fetch(`/api/orders/${token}/review`, {
                        method: "POST",
                        headers: { "content-type": "application/json" },
                        body: JSON.stringify({ action: "revise", note: reviewNote }),
                      });
                      const payload = (await response.json()) as PortalPayload;
                      if (payload.ok) setData(payload);
                      else setError(payload.error || "Could not request a revision.");
                    }}
                  >
                    Request revision ({order.revision_count}/{order.revisions_included} used)
                  </button>
                </div>
              </>
            ) : null}
            {data.can_download_delivery ? (
              <>
                {order.live_slug ? (
                  <p>
                    Live credentials page: <a href={`/live/${order.live_slug}`}>/live/{order.live_slug}</a>
                  </p>
                ) : null}
                {order.verified_as_at_label ? <p>Verified as at {order.verified_as_at_label}</p> : null}
                {order.hosting_end_label ? <p>Included hosting ends {order.hosting_end_label}</p> : null}
                {order.satisfaction_rating ? (
                  <p>Thank you for rating this delivery {order.satisfaction_rating}/5.</p>
                ) : (
                  <>
                    <label>
                      Delivery rating
                      <select value={rating} onChange={(event) => setRating(Number(event.target.value))}>
                        {[1, 2, 3, 4, 5].map((value) => (
                          <option key={value} value={value}>
                            {value}
                          </option>
                        ))}
                      </select>
                    </label>
                    <Area label="Comment" value={comment} onChange={setComment} />
                    <button
                      className="btn btn-dark"
                      type="button"
                      onClick={async () => {
                        const response = await fetch(`/api/orders/${token}/satisfaction`, {
                          method: "POST",
                          headers: { "content-type": "application/json" },
                          body: JSON.stringify({ rating, comment }),
                        });
                        const payload = (await response.json()) as PortalPayload;
                        if (payload.ok) setData(payload);
                      }}
                    >
                      Send rating
                    </button>
                  </>
                )}
              </>
            ) : null}
          </section>
        ) : null}

        {error ? <p className="form-error">{error}</p> : null}
      </main>
    </>
  );

  function updateList<K extends "people" | "plant" | "projects" | "insurances" | "licences">(
    key: K,
    index: number,
    value: NonNullable<EvidencePack[K]>[number],
  ) {
    const list = [...((evidence[key] as NonNullable<EvidencePack[K]>) ?? [])];
    list[index] = value;
    setEvidence({ ...evidence, [key]: list });
  }
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value?: string;
  onChange: (value: string) => void;
}) {
  return (
    <label>
      {label}
      <input value={value ?? ""} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

function Area({
  label,
  value,
  onChange,
}: {
  label: string;
  value?: string;
  onChange: (value: string) => void;
}) {
  return (
    <label>
      {label}
      <textarea value={value ?? ""} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

function Upload({
  section,
  onFile,
  files,
  token,
}: {
  section: string;
  onFile: (section: string, file: File | undefined) => void;
  files: { id: string; filename: string }[];
  token: string;
}) {
  return (
    <div>
      <label>
        Upload PDF, JPG, PNG or DOCX (max 10 MB)
        <input type="file" accept=".pdf,.jpg,.jpeg,.png,.docx" onChange={(event) => onFile(section, event.target.files?.[0])} />
      </label>
      <div className="file-list">
        {files.map((file) => (
          <a key={file.id} href={`/api/orders/${token}/files/${file.id}`}>
            {file.filename}
          </a>
        ))}
      </div>
    </div>
  );
}
