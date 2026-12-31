"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Logo } from "@/components/Logo";
import { COMPANY } from "@/lib/content";
import {
  CASE_STUDIES,
  CREDENTIALS,
  FILTERS,
  PREQUAL_TEXT,
  PROJECTS,
  formatMoney,
  type EvidenceStatus,
  type SectorFilter,
} from "@/lib/redbank";

function EvidenceBadge({ status }: { status: EvidenceStatus }) {
  return (
    <span className={status === "Document-Reviewed" ? "evidence-badge reviewed" : "evidence-badge supplied"}>
      {status}
    </span>
  );
}

export function LiveCompanion() {
  const [copied, setCopied] = useState(false);
  const [filter, setFilter] = useState<SectorFilter>("all");
  const [cocOpen, setCocOpen] = useState(false);

  const projects = useMemo(
    () => (filter === "all" ? PROJECTS : PROJECTS.filter((project) => project.sector === filter)),
    [filter],
  );
  const cases = useMemo(
    () => (filter === "all" ? CASE_STUDIES : CASE_STUDIES.filter((item) => item.sector === filter)),
    [filter],
  );
  let total = 0;
  for (const project of projects) total += project.value;

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  useEffect(() => {
    if (!cocOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCocOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cocOpen]);

  async function copyPrequal() {
    try {
      await navigator.clipboard.writeText(PREQUAL_TEXT);
      setCopied(true);
    } catch {
      const area = document.createElement("textarea");
      area.value = PREQUAL_TEXT;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
      setCopied(true);
    }
  }

  return (
    <>
      <section className="live-hero">
        <Image
          src="/photos/cover-earthworks.png"
          alt="Bulk earthworks pad in Western Australia with excavators and a grader"
          fill
          priority
          sizes="100vw"
          className="live-hero-photo"
        />
        <div className="live-hero-overlay" />
        <div className="wrap live-hero-copy">
          <p className="eyebrow ochre">Welshpool, Western Australia</p>
          <h1>Redbank Civil & Earthmoving Pty Ltd</h1>
          <p className="live-positioning">
            Bulk Earthworks, Subdivision & Civil Infrastructure Across Perth Metro & Regional WA
          </p>
          <p className="live-pill">Last Checked: 24 Dec 2026 (Illustrative)</p>
          <div className="hero-actions">
            <button
              className="btn btn-ochre"
              type="button"
              onClick={copyPrequal}
              data-track-event="cta_copy_prequal"
              data-track-label="Copy Pre-Qual Data"
            >
              Copy Pre-Qual Data
            </button>
            <a
              className="btn btn-ghost-light"
              href="/Redbank-Civil-After.pdf"
              download="Redbank-Civil-After.pdf"
              data-track-event="cta_pdf_download"
              data-track-label="Download 5-Page PDF"
            >
              Download 5-Page PDF
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Live compliance</p>
            <h2>Insurance and credential verification</h2>
            <p className="section-copy">
              Each item below is drawn from the same 2026 evidence pack as the PDF. Dates and badges are
              illustrative for this fictional composite.
            </p>
            <p className="evidence-legend">
              <EvidenceBadge status="Document-Reviewed" /> certificate or register checked.{" "}
              <EvidenceBadge status="Client-Supplied" /> shown as provided by the business.
            </p>
          </div>
          <div className="cred-grid">
            {CREDENTIALS.map((item) => (
              <article key={item.title} className="cred-card">
                <div className="cred-top">
                  <h3>{item.title}</h3>
                  <EvidenceBadge status={item.evidence} />
                </div>
                <p className="cred-detail">{item.detail}</p>
                <p>{item.scope}</p>
                <p className="cred-dates">
                  <span>Expires: {item.expiry}</span>
                  <span>Last Checked: {item.lastChecked}</span>
                </p>
              </article>
            ))}
          </div>
          <button className="btn btn-dark" type="button" onClick={() => setCocOpen(true)}>
            View Sample Certificate of Currency Pack
          </button>
        </div>
      </section>

      <section className="section section-stone">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">2024–2026 track record</p>
            <h2>Sector-filterable project proof</h2>
            <p className="section-copy">
              Six completed commercial and council civil contracts reconciled to $6.54M. Filter by client
              type to see the matching projects and case studies.
            </p>
            <p className="evidence-legend">
              <EvidenceBadge status="Document-Reviewed" /> certificate or register checked.{" "}
              <EvidenceBadge status="Client-Supplied" /> shown as provided by the business.
            </p>
          </div>
          <div className="filter-tabs" role="tablist" aria-label="Filter projects by client sector">
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={filter === item.id}
                className={filter === item.id ? "is-active" : ""}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <p className="filter-summary">
            Showing {projects.length} project{projects.length === 1 ? "" : "s"} · {formatMoney(total)}
          </p>
          <div className="project-list">
            {projects.map((project) => (
              <article key={project.id} className="project-card">
                <div>
                  <h3>{project.name}</h3>
                  <p>{project.scope}</p>
                  <p className="project-meta">
                    {project.client} · {project.location} · {project.completed}
                  </p>
                  <EvidenceBadge status={project.evidence} />
                </div>
                <p className="value-badge">{project.valueLabel}</p>
              </article>
            ))}
          </div>

          <div className="case-list">
            {cases.map((item) => (
              <article key={item.id} className="case-card">
                <div className="case-photo">
                  <Image src={item.photo} alt={item.photoAlt} width={1280} height={720} sizes="(min-width: 900px) 520px, 100vw" />
                </div>
                <div className="case-body">
                  <div className="case-head">
                    <h3>{item.title}</h3>
                    <p className="value-badge">{item.value}</p>
                  </div>
                  <EvidenceBadge status={item.evidence} />
                  <p className="project-meta">
                    {item.meta} · {item.period}
                  </p>
                  <p>
                    <strong>Challenge.</strong> {item.challenge}
                  </p>
                  <p>
                    <strong>Action.</strong> {item.action}
                  </p>
                  <p>
                    <strong>Substantiated Result.</strong> {item.result}
                  </p>
                  <p className="referee">Client referee available on request (prior consent required)</p>
                  <p className="project-meta">{item.referee}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap fleet-grid">
          <div className="fleet-photo">
            <Image
              src="/photos/fleet-welshpool.png"
              alt="Redbank Civil owned fleet at the Welshpool depot"
              width={1280}
              height={720}
              sizes="(min-width: 900px) 540px, 100vw"
            />
          </div>
          <div>
            <p className="eyebrow">Owned capacity</p>
            <h2>21-unit owned 3D-GPS fleet</h2>
            <p className="section-copy">
              Excavators, loaders, a 140M grader, rollers, water carts, tippers and skid steers, maintained
              on OEM schedules at the Welshpool workshop. Trimble 3D-GPS machine control supports
              subdivision and roadwork final trim across Perth Metro and Regional WA.
            </p>
            <p className="section-copy">
              100% Western Australian owned and operated from Welshpool, supporting WAIPS and Local
              Government Buy Local objectives through WA suppliers, 3 WA civil apprentices, and local
              subcontract partners.
            </p>
            <aside className="procurement-note">
              <p className="eyebrow">Portal registration</p>
              <p>
                Registered on Tenders WA, VendorPanel and ICN Gateway for RFQ and tender access. That
                registration is not formal prequalification or panel membership, including Main Roads WA or
                WALGA preferred-supplier status.
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section className="live-desk">
        <div className="wrap live-desk-inner">
          <div>
            <p className="eyebrow ochre">Estimating & Tender Desk</p>
            <h2>Ready to price the next WA civil package</h2>
            <p>
              <a href="mailto:tenders@redbankcivil.example.com.au">tenders@redbankcivil.example.com.au</a>
              {" · "}
              <a href="tel:0890000100">(08) 9000 0100</a>
              {" · "}
              Welshpool WA
            </p>
          </div>
          <aside className="offer-card">
            <Logo tone="light" />
            <p>
              Want a Living Capability Statement like this for your WA business? Built by Anaxa —
              Founding Client Offer $995 for the first 3 clients. This Redbank page is a fictional
              demo, not a verified client case study.
            </p>
            <p className="gst-note">{COMPANY.gstNote}</p>
            <Link
              className="btn btn-ochre"
              href="/order"
              data-track-event="cta_start_statement"
              data-track-label="Start my capability statement"
            >
              Start my capability statement
            </Link>
            <Link
              className="btn btn-dark"
              href="/readiness-check"
              data-track-event="cta_free_scope_check"
              data-track-label="Free Capability Readiness Check"
            >
              Free readiness check
            </Link>
          </aside>
        </div>
      </section>

      {copied ? (
        <div className="toast" role="status">
          Copied!
        </div>
      ) : null}

      {cocOpen ? (
        <div className="modal-backdrop" onClick={() => setCocOpen(false)}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="coc-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-head">
              <h2 id="coc-title">Sample Certificate of Currency Pack</h2>
              <button className="btn btn-ghost" type="button" onClick={() => setCocOpen(false)}>
                Close
              </button>
            </div>
            <p>
              Illustrative only. On a live client page, estimators download the current Certificate of
              Currency PDFs in one click. This fictional pack shows the layout, not real insurer documents.
            </p>
            <ul className="coc-list">
              <li>
                <strong>Public & Products Liability</strong>
                <span>$20,000,000 · Expires: 30 Sep 2027 · Last Checked: 24 Dec 2026 (Illustrative)</span>
              </li>
              <li>
                <strong>WA Workers Compensation</strong>
                <span>Statutory (WorkCover WA) · Expires: 30 Jun 2027 · Last Checked: 24 Dec 2026 (Illustrative)</span>
              </li>
              <li>
                <strong>Plant & Equipment</strong>
                <span>$8,000,000 · Expires: 30 Sep 2027 · Last Checked: 24 Dec 2026 (Illustrative)</span>
              </li>
              <li>
                <strong>Contract Works</strong>
                <span>$5,000,000 · Expires: 30 Sep 2027 · Last Checked: 24 Dec 2026 (Illustrative)</span>
              </li>
            </ul>
          </div>
        </div>
      ) : null}
    </>
  );
}
