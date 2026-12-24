import Link from "next/link";
import { AssessmentForm } from "@/components/AssessmentForm";
import { BeforeAfter } from "@/components/BeforeAfter";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { BUYER_QUESTIONS, INCLUDED } from "@/lib/content";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <section className="hero" id="top">
          <div className="wrap hero-grid">
            <div>
              <p className="eyebrow ochre">Perth, Western Australia</p>
              <h1>Your business might be ready for bigger contracts. Does your capability statement prove it?</h1>
              <p className="lede">
                Anaxa turns your existing experience, equipment and credentials into a professional capability
                statement designed for the people deciding who gets invited to quote.
              </p>
              <div className="hero-actions">
                <a className="btn btn-ochre" href="#assessment">
                  Get a Free 10-Minute Check
                </a>
                <a className="btn btn-ghost-light" href="#before-after">
                  See the Before & After
                </a>
              </div>
            </div>
            <aside className="hero-panel">
              <p className="eyebrow">What buyers screen for</p>
              <ol>
                <li>Are you qualified?</li>
                <li>Can you do our work?</li>
                <li>Have you done it before?</li>
                <li>Can we trust your claims?</li>
                <li>Can you deliver?</li>
                <li>How do we engage you?</li>
              </ol>
            </aside>
          </div>
          <div className="trust-strip">
            <div className="wrap trust-inner">
              <span>Perth, WA</span>
              <span>Fixed-Price Delivery</span>
              <span>Built for WA Civil, Electrical, Earthmoving & Trade Subcontractors</span>
              <span>ABN 32 699 029 591</span>
            </div>
          </div>
        </section>

        <section className="section" id="before-after">
          <div className="wrap">
            <div className="section-head">
              <p className="badge">Fictional 2026 composite</p>
              <h2>Redbank Civil & Earthmoving — Before & After</h2>
              <p className="section-copy">
                Same business. Same 2026 evidence pack. The After specimen surfaces proof that was already
                there and flags missing items as gaps.
              </p>
            </div>

            <aside className="integrity-note">
              <p className="eyebrow">Evidence Integrity Note</p>
              <p>
                Illustrative fictional composite built from the exact same 2026 business evidence pack. Anaxa
                never manufactures credentials — we surface the proof you already have and flag missing items
                as gaps.
              </p>
            </aside>

            <BeforeAfter />

            <div className="download-row">
              <a className="btn btn-dark" href="/Redbank-Civil-Before.pdf" download="Redbank-Civil-Before.pdf">
                Download Before PDF · 6 pages
              </a>
              <a className="btn btn-ochre" href="/Redbank-Civil-After.pdf" download="Redbank-Civil-After.pdf">
                Download After PDF · 5 pages
              </a>
              <a className="text-link" href="/Redbank-Civil-Before.pdf" target="_blank" rel="noreferrer">
                View Before
              </a>
              <a className="text-link" href="/Redbank-Civil-After.pdf" target="_blank" rel="noreferrer">
                View After
              </a>
              <Link className="btn btn-dark" href="/live/redbank-civil">
                Open Living Capability Statement Demo →
              </Link>
            </div>

            <aside className="why-strip">
              <p className="eyebrow">Living Capability Statement</p>
              <h3>Why Anaxa isn’t just another static PDF</h3>
              <div className="why-grid">
                <article>
                  <h4>Living Verification Companion</h4>
                  <p>
                    A QR code on Page 1 opens a live compliance and Certificate of Currency verification
                    page, so the capability statement stays current after the PDF is sent.
                  </p>
                </article>
                <article>
                  <h4>1-Click Estimator Pre-Qual Copy</h4>
                  <p>
                    Estimators copy ABN, licences, insurances and safety stats straight into VendorPanel,
                    Felix or Excel.
                  </p>
                </article>
                <article>
                  <h4>Optional Always-Current Pass</h4>
                  <p>
                    $79/month — flat, no GST charged while unregistered. Quarterly CoC, ISO, safety-stat and
                    new-project refreshes, so an expired PDF is not the document a buyer still holds.
                  </p>
                </article>
                <article>
                  <h4>Bonus for Pilot Clients</h4>
                  <p>
                    Includes 1 free tender scan on{" "}
                    <a href="https://bidcheck-au.apps.grok.bot" target="_blank" rel="noreferrer">
                      BidCheck AU
                    </a>{" "}
                    to check the next WA RFT before pricing it.
                  </p>
                </article>
              </div>
            </aside>

            <div className="callouts">
              <div className="section-head compact">
                <p className="eyebrow">Six buyer questions</p>
                <h3>What a WA estimator is actually checking</h3>
              </div>
              <div className="callout-grid">
                {BUYER_QUESTIONS.map((item) => (
                  <article key={item.number} className="callout-card">
                    <p className="callout-number">{item.number}</p>
                    <h4>{item.question}</h4>
                    <p>
                      <strong>Before.</strong> {item.before}
                    </p>
                    <p>
                      <strong>After.</strong> {item.after}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section section-stone" id="how-it-works">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">How it works</p>
              <h2>A free screening check, then a fixed-price rebuild.</h2>
            </div>

            <div className="steps">
              <article className="step-card">
                <p className="step-label">Step 1</p>
                <h3>Free 10-Minute Capability Statement Assessment</h3>
                <p>
                  Send your current PDF or website. You receive a 1-page scorecard with{" "}
                  <strong>3 concrete shortcomings</strong> and <strong>1 commercial improvement</strong>. This
                  is buyer-side feedback, not a free redesign.
                </p>
              </article>
              <article className="step-card">
                <p className="step-label">Step 2</p>
                <h3>Paid pilot rebuild</h3>
                <p>
                  A 20-minute discovery interview and credential review, then a 4–6 page written and designed
                  PDF for print and mobile, plus an editable master source, 3–4 evidence-backed case studies,
                  1 revision round, and a brief Tender-Readiness Gap Checklist.
                </p>
              </article>
            </div>

            <div className="pricing" id="pricing">
              <article className="price-card featured">
                <p className="eyebrow">First 3 WA paid pilots</p>
                <p className="price">$1,500</p>
                <p className="price-sub">Flat pilot rate · 3 WA spots</p>
                <p className="gst-note">No GST charged — not currently registered for GST</p>
              </article>
              <article className="price-card">
                <p className="eyebrow">Standard rate</p>
                <p className="price">$1,750</p>
                <p className="price-sub">Fixed-price capability statement</p>
                <p className="gst-note">No GST charged — not currently registered for GST</p>
              </article>
            </div>

            <div className="included">
              <h3>What’s included in the rebuild</h3>
              <ul>
                {INCLUDED.map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}.</strong> {item.body}
                  </li>
                ))}
              </ul>
            </div>

            <aside className="procurement-note">
              <p className="eyebrow">Procurement positioning</p>
              <p>
                A capability statement supports <strong>initial procurement screening</strong>. It does not
                constitute formal prequalification, Main Roads WA or WALGA panel membership, or guaranteed
                tender invitations. Deeper tender-readiness consulting is priced separately.
              </p>
            </aside>
          </div>
        </section>

        <section className="section section-dark" id="assessment">
          <div className="wrap assessment-grid">
            <div>
              <p className="eyebrow ochre">Free assessment</p>
              <h2>Get a Free 10-Minute Check</h2>
              <p className="section-copy light">
                Send your current capability statement or website. Within 2 business days you receive a
                1-page scorecard with 3 concrete shortcomings and 1 commercial improvement.
              </p>
              <ul className="assessment-points">
                <li>No pitch deck and no free redesign.</li>
                <li>Straight buyer-side feedback for WA procurement screening.</li>
                <li>Direct fallback: hello@anaxabids.com.au</li>
              </ul>
            </div>
            <AssessmentForm />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
