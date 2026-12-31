"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { orderSectorFromReadiness } from "@/lib/attribution";
import { COMPANY } from "@/lib/content";
import {
  READINESS_QUESTIONS,
  REGISTER_OPTIONS,
  parseReadinessAnswers,
  readinessBandMeaning,
  recommendedPortfolioPath,
  scoreReadiness,
  type ReadinessAnswers,
  type ReadinessResult,
} from "@/lib/readiness";
import { captureSessionUtms, trackEvent } from "@/lib/analytics-client";

type Step = "intro" | "questions" | "optional" | "results";

function orderHref(sector: string, readinessId: string | null): string {
  const params = new URLSearchParams();
  if (sector) params.set("sector", sector);
  if (readinessId) params.set("readiness_id", readinessId);
  if (typeof window !== "undefined") {
    const utm = captureSessionUtms(window.location.search);
    if (utm.utm_source) params.set("utm_source", utm.utm_source);
    if (utm.utm_medium) params.set("utm_medium", utm.utm_medium);
    if (utm.utm_campaign) params.set("utm_campaign", utm.utm_campaign);
    if (utm.utm_content) params.set("utm_content", utm.utm_content);
  }
  const query = params.toString();
  return query ? `/order?${query}` : "/order";
}

const EMPTY: ReadinessAnswers = {
  sector: "",
  currentStatement: "",
  projects: "",
  insurances: "",
  licences: "",
  safety: "",
  plant: "",
  people: "",
  registers: [],
  tailoring: "",
  statementUrl: "",
};

export function ReadinessCheck() {
  const [step, setStep] = useState<Step>("intro");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<ReadinessAnswers>(EMPTY);
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<ReadinessResult | null>(null);
  const [submissionId, setSubmissionId] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [emailStatus, setEmailStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [enquiryName, setEnquiryName] = useState("");
  const [enquiryEmail, setEnquiryEmail] = useState("");
  const [enquiryCompany, setEnquiryCompany] = useState("");
  const [enquiryStatus, setEnquiryStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [enquiryMessage, setEnquiryMessage] = useState("");
  const [error, setError] = useState("");
  const [started, setStarted] = useState(false);

  const totalQuestions = READINESS_QUESTIONS.length + 1;
  const questionNumber = index + 1;

  const current = READINESS_QUESTIONS[index];

  function markStarted() {
    if (started) return;
    setStarted(true);
    trackEvent("diagnostic_started", { cta_label: "Capability Readiness Check" });
  }

  function choose(id: string, value: string) {
    markStarted();
    setAnswers((currentAnswers) => ({ ...currentAnswers, [id]: value }));
  }

  function toggleRegister(id: string) {
    markStarted();
    setAnswers((currentAnswers) => {
      const has = currentAnswers.registers.includes(id);
      let next = has ? currentAnswers.registers.filter((item) => item !== id) : [...currentAnswers.registers, id];
      if (id === "none" && !has) next = ["none"];
      if (id !== "none") next = next.filter((item) => item !== "none");
      return { ...currentAnswers, registers: next };
    });
  }

  function canAdvance() {
    if (index < READINESS_QUESTIONS.length) {
      const key = READINESS_QUESTIONS[index].id;
      return Boolean(answers[key as keyof ReadinessAnswers]);
    }
    return answers.registers.length > 0;
  }

  async function finish(event?: FormEvent) {
    event?.preventDefault();
    const parsed = parseReadinessAnswers(answers);
    if (!parsed) {
      setError("Please complete each question.");
      return;
    }
    const scored = scoreReadiness(parsed);
    setResult(scored);
    setStep("results");
    trackEvent("diagnostic_completed", { cta_label: `Score ${scored.score}` });

    const utm = captureSessionUtms(window.location.search);
    const form = new FormData();
    form.set("answers", JSON.stringify(parsed));
    if (file) form.set("pdf", file);
    if (utm.utm_source) form.set("utm_source", utm.utm_source);
    if (utm.utm_medium) form.set("utm_medium", utm.utm_medium);
    if (utm.utm_campaign) form.set("utm_campaign", utm.utm_campaign);
    if (utm.utm_content) form.set("utm_content", utm.utm_content);

    try {
      const response = await fetch("/api/readiness-check", { method: "POST", body: form });
      const payload = (await response.json()) as { ok?: boolean; id?: string | null };
      if (payload.id) {
        setSubmissionId(payload.id);
        try {
          sessionStorage.setItem("anaxa_readiness_id", payload.id);
        } catch {
          // The result stays usable if session storage is unavailable.
        }
      }
    } catch {
      // Results stay on screen even if storage is unavailable.
    }
  }

  async function saveEmail(event: FormEvent) {
    event.preventDefault();
    if (!submissionId) {
      setEmailStatus("error");
      return;
    }
    setEmailStatus("saving");
    try {
      const response = await fetch("/api/readiness-check", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ id: submissionId, email }),
      });
      const payload = (await response.json()) as { ok?: boolean };
      setEmailStatus(payload.ok ? "saved" : "error");
    } catch {
      setEmailStatus("error");
    }
  }

  async function startStatement(event: FormEvent) {
    event.preventDefault();
    setEnquiryStatus("saving");
    setEnquiryMessage("");
    try {
      const utm = captureSessionUtms(window.location.search);
      const response = await fetch("/api/orders/enquiry", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          contact_name: enquiryName,
          email: enquiryEmail,
          company_name: enquiryCompany,
          trade_sector: orderSectorFromReadiness(answers.sector) || answers.sector,
          source: "readiness",
          utm_source: utm.utm_source || null,
          utm_medium: utm.utm_medium || null,
          utm_campaign: utm.utm_campaign || null,
          utm_content: utm.utm_content || null,
          readiness_check_id: submissionId,
          intake_note: JSON.stringify({
            readiness_id: submissionId,
            score: result?.score,
            band: result?.band,
            answers,
            weaknesses: result?.weaknesses.map((item) => item.id),
          }),
        }),
      });
      const payload = (await response.json()) as { ok?: boolean; error?: string; message?: string };
      if (!response.ok || !payload.ok) {
        setEnquiryStatus("error");
        setEnquiryMessage(payload.error || "The enquiry could not be stored.");
        return;
      }
      setEnquiryStatus("saved");
      setEnquiryMessage(payload.message || "Thank you. Anaxa will review the enquiry.");
    } catch {
      setEnquiryStatus("error");
      setEnquiryMessage("The enquiry could not be sent. Please email hello@anaxabids.com.au.");
    }
  }

  const progressLabel = useMemo(() => {
    if (step === "optional") return "Optional extras";
    if (step === "results") return "Your result";
    return `Question ${Math.min(questionNumber, totalQuestions)} of ${totalQuestions}`;
  }, [questionNumber, step, totalQuestions]);

  if (step === "intro") {
    return (
      <div className="readiness-card">
        <p className="eyebrow">Free · about 3 minutes</p>
        <h1>Capability Readiness Check</h1>
        <p className="section-copy">
          Answer a short set of questions about the statement you send with tenders. You will get a readiness
          score, the three weaknesses that matter most for your answers, and a specific improvement for each.
          Email is optional and only asked after the result.
        </p>
        <button
          className="btn btn-ochre"
          type="button"
          onClick={() => {
            markStarted();
            setStep("questions");
          }}
        >
          Start the check
        </button>
      </div>
    );
  }

  if (step === "results" && result) {
    return (
      <div className="readiness-results">
        <p className="eyebrow">Your readiness score</p>
        <p className="readiness-score">
          {result.score} <span>/ 100</span>
        </p>
        <p className="readiness-band">{result.band}</p>
        <p className="section-copy">{readinessBandMeaning(result.band)}</p>
        <p className="section-copy">
          This score is a screening check, not a tender prediction. The three items below are the gaps most
          likely to slow a buyer who is comparing subcontractors.
        </p>
        <div className="readiness-weaknesses">
          {result.weaknesses.map((item, weaknessIndex) => (
            <article key={item.id} className="readiness-weakness">
              <p className="callout-number">0{weaknessIndex + 1}</p>
              <h2>{item.title}</h2>
              <p>{item.finding}</p>
              <p>
                <strong>Recommended improvement.</strong> {item.improvement}
              </p>
            </article>
          ))}
        </div>
        <div className="hero-actions">
          <Link
            className="btn btn-dark"
            href={recommendedPortfolioPath(answers.sector)}
            data-track-event="cta_live_demo"
            data-track-label="View portfolio from readiness result"
          >
            View a related demo document
          </Link>
          <Link
            className="btn btn-ochre"
            href={orderHref(answers.sector, submissionId)}
            data-track-event="cta_start_statement"
            data-track-label="Request a founding place from readiness result"
          >
            Request a founding place
          </Link>
        </div>
        <p className="gst-note">{COMPANY.gstNote}. First 3 clients $995 AUD flat, $497.50 deposit / $497.50 on delivery. Payment details are issued after a place is reserved.</p>

        <form className="readiness-email" onSubmit={startStatement}>
          <h2>Start my capability statement</h2>
          <p className="section-copy">
            Optional. This creates an enquiry with your readiness answers attached. Payment details are issued
            after a place is reserved.
          </p>
          <label>
            Your name
            <input type="text" value={enquiryName} onChange={(event) => setEnquiryName(event.target.value)} maxLength={120} autoComplete="name" required />
          </label>
          <label>
            Email
            <input type="email" value={enquiryEmail} onChange={(event) => setEnquiryEmail(event.target.value)} maxLength={160} autoComplete="email" required />
          </label>
          <label>
            Company
            <input type="text" value={enquiryCompany} onChange={(event) => setEnquiryCompany(event.target.value)} maxLength={160} autoComplete="organization" />
          </label>
          <button className="btn btn-ochre" type="submit" disabled={enquiryStatus === "saving" || enquiryStatus === "saved"}>
            {enquiryStatus === "saved" ? "Enquiry received" : enquiryStatus === "saving" ? "Sending…" : "Start my capability statement"}
          </button>
          {enquiryMessage ? <p className={enquiryStatus === "error" ? "form-error" : "section-copy"}>{enquiryMessage}</p> : null}
        </form>

        <form className="readiness-email" onSubmit={saveEmail}>
          <h2>Optional: email me this result</h2>
          <p className="section-copy">The result is already on this page. Leave your email only if you want a copy kept with the check.</p>
          <label>
            Email
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} maxLength={160} autoComplete="email" />
          </label>
          <button className="btn btn-dark" type="submit" disabled={emailStatus === "saving" || emailStatus === "saved"}>
            {emailStatus === "saved" ? "Email saved" : emailStatus === "saving" ? "Saving…" : "Save email with this result"}
          </button>
          {emailStatus === "error" ? (
            <p className="form-error" role="alert">
              The email could not be saved. Your result is still shown above.
            </p>
          ) : null}
        </form>
      </div>
    );
  }

  if (step === "optional") {
    return (
      <form className="readiness-card" onSubmit={finish}>
        <p className="eyebrow">{progressLabel}</p>
        <h1>Optional: add your current statement</h1>
        <p className="section-copy">This is not required. You can skip it and still see your score.</p>
        <label>
          Statement URL
          <input
            type="text"
            inputMode="url"
            value={answers.statementUrl ?? ""}
            onChange={(event) => setAnswers((currentAnswers) => ({ ...currentAnswers, statementUrl: event.target.value }))}
            placeholder="https://"
            maxLength={300}
          />
        </label>
        <label className="file-field">
          PDF upload
          <input type="file" accept="application/pdf,.pdf" onChange={(event) => setFile(event.target.files?.[0] ?? null)} />
        </label>
        {error ? (
          <p className="form-error" role="alert">
            {error}
          </p>
        ) : null}
        <div className="hero-actions">
          <button className="btn btn-ghost" type="button" onClick={() => setStep("questions")}>
            Back
          </button>
          <button className="btn btn-ochre" type="submit">
            See my result
          </button>
        </div>
      </form>
    );
  }

  const showingRegisters = index >= READINESS_QUESTIONS.length;

  return (
    <div className="readiness-card">
      <p className="eyebrow">{progressLabel}</p>
      <div className="readiness-progress" aria-hidden="true">
        <span style={{ width: `${(questionNumber / totalQuestions) * 100}%` }} />
      </div>
      {showingRegisters ? (
        <>
          <h1>Which prequalification registers or portals do you target?</h1>
          <div className="readiness-options">
            {REGISTER_OPTIONS.map((option) => (
              <label key={option.id} className={answers.registers.includes(option.id) ? "is-selected" : ""}>
                <input
                  type="checkbox"
                  checked={answers.registers.includes(option.id)}
                  onChange={() => toggleRegister(option.id)}
                />
                {option.label}
              </label>
            ))}
          </div>
        </>
      ) : (
        <>
          <h1>{current.prompt}</h1>
          <div className="readiness-options">
            {current.options.map((option) => (
              <button
                key={option.id}
                type="button"
                className={answers[current.id as keyof ReadinessAnswers] === option.id ? "is-selected" : ""}
                onClick={() => choose(current.id, option.id)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </>
      )}
      <div className="hero-actions">
        <button
          className="btn btn-ghost"
          type="button"
          onClick={() => {
            if (index === 0) setStep("intro");
            else setIndex((value) => value - 1);
          }}
        >
          Back
        </button>
        <button
          className="btn btn-ochre"
          type="button"
          disabled={!canAdvance()}
          onClick={() => {
            if (index + 1 < totalQuestions) setIndex((value) => value + 1);
            else setStep("optional");
          }}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
