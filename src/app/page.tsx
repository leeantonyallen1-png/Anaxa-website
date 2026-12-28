import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AssessmentForm } from "@/components/AssessmentForm";
import { BeforeAfter } from "@/components/BeforeAfter";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { BUYER_QUESTIONS, COMPANY, INCLUDED, OFFER_TERMS } from "@/lib/content";
import { HOME_DESCRIPTION, HOME_TITLE, SITE_URL, pageSocialMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  ...pageSocialMetadata({
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  }),
};

const professionalServiceJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Anaxa",
  legalName: "A.C.N. 699 029 591 PTY LTD",
  url: "https://anaxabids.com.au/",
  email: "hello@anaxabids.com.au",
  taxID: "ABN 32 699 029 591",
  areaServed: "Western Australia",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Perth",
    addressRegion: "WA",
    postalCode: "6149",
    addressCountry: "AU",
  },
  founder: {
    "@type": "Person",
    name: "Vicky Allen",
    jobTitle: "Founder",
  },
};

export default function Home() {
  return (
    <>
      <link rel="canonical" href={`${SITE_URL}/`} />
      <meta property="og:url" content={`${SITE_URL}/`} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalServiceJsonLd) }}
      />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <section className="hero" id="top">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="eyebrow ochre">Perth, Western Australia</p>
              <h1>An evidence-backed capability statement, ready when the next tender lands.</h1>
              <p className="lede">
                Anaxa turns the credentials, plant and project proof you already have into an always-ready
                capability statement for WA and Australian civil, earthmoving, trade, electrical, and
                engineering contractors.
              </p>
              <div className="hero-actions">
                <a
                  className="btn btn-ochre"
                  href="#assessment"
                  data-track-event="cta_start_statement"
                  data-track-label="Start my capability statement"
                >
                  Start my capability statement
                </a>
                <a
                  className="btn btn-ghost-light"
                  href="#scope-check"
                  data-track-event="cta_free_scope_check"
                  data-track-label="Free 10-Min Scope Check"
                >
                  Free 10-Min Scope Check
                </a>
              </div>
            </div>
            <aside className="hero-preview">
              <p className="live-companion-badge">Live Verification Companion</p>
              <Link
                href="/live/redbank-civil"
                className="hero-preview-link"
                data-track-event="cta_live_demo"
                data-track-label="Redbank live demo preview"
              >
                <Image
                  src="/after-1.png"
                  alt="Redbank Civil After cover with Page 1 QR code and Key Credentials strip"
                  width={1242}
                  height={1756}
                  sizes="(min-width: 900px) 340px, 86vw"
                  priority
                />
              </Link>
              <p className="hero-preview-caption">
                Fictional Redbank demo. Page 1 QR opens the live verification companion at
                anaxabids.com.au/live/redbank-civil
              </p>
            </aside>
          </div>
          <div className="trust-strip">
            <div className="wrap trust-inner">
              <span>Perth, WA</span>
              <span>Fixed-Price Delivery</span>
              <span>Built for WA & Australian Civil, Earthmoving, Trade, Electrical & Engineering Contractors</span>
              <span>
                <Link href="/civil-earthmoving-capability-statement">
                  Civil & Earthmoving Capability Statements (WA)
                </Link>
              </span>
              <span>ABN {COMPANY.abn}</span>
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
                there and flags missing items as gaps. This is a fictional demo, not a verified client case
                study.
              </p>
            </div>

            <aside className="integrity-note">
              <p className="eyebrow">Evidence Integrity Note</p>
              <p>
                Illustrative fictional composite built from the exact same 2026 business evidence pack. Anaxa
                never manufactures credentials — we surface the proof you already have and flag missing items
                as gaps. A capability statement supports initial procurement screening and does not promise a
                tender win.
              </p>
            </aside>

            <BeforeAfter />

            <div className="download-row">
              <a
                className="btn btn-dark"
                href="/Redbank-Civil-Before.pdf"
                download="Redbank-Civil-Before.pdf"
                data-track-event="cta_pdf_download"
                data-track-label="Download Before PDF"
              >
                Download Before PDF
              </a>
              <a
                className="btn btn-ochre"
                href="/Redbank-Civil-After.pdf"
                download="Redbank-Civil-After.pdf"
                data-track-event="cta_pdf_download"
                data-track-label="Download After PDF"
              >
                Download After PDF
              </a>
              <Link
                className="btn btn-dark"
                href="/live/redbank-civil"
                data-track-event="cta_live_demo"
                data-track-label="Open Living Demo"
              >
                Open Living Demo
              </Link>
            </div>
            <p className="download-meta">
              <span>
                Before · 6 pages ·{" "}
                <a
                  className="text-link"
                  href="/Redbank-Civil-Before.pdf"
                  target="_blank"
                  rel="noreferrer"
                  data-track-event="cta_pdf_download"
                  data-track-label="View Before PDF"
                >
                  View
                </a>
              </span>
              <span>
                After · 5 pages with Page 1 QR ·{" "}
                <a
                  className="text-link"
                  href="/Redbank-Civil-After.pdf"
                  target="_blank"
                  rel="noreferrer"
                  data-track-event="cta_pdf_download"
                  data-track-label="View After PDF"
                >
                  View
                </a>
              </span>
            </p>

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
                  <h4>12 months hosted access included</h4>
                  <p>{OFFER_TERMS.hosting}</p>
                </article>
                <article>
                  <h4>Optional Always-Current Pass · $79/mo</h4>
                  <p>
                    Hosted live verification URL, quarterly CoC, ISO, safety-stat and new-project refreshes,
                    and the 1-click estimator pre-qual copy block. Cancel anytime, no lock-in, flat $79/mo.{" "}
                    {OFFER_TERMS.passCancellation} {COMPANY.gstNote}. {OFFER_TERMS.bidcheckDistinct}
                  </p>
                </article>
                <article>
                  <h4>If Always-Current stops</h4>
                  <p>{OFFER_TERMS.fallback}</p>
                </article>
                <article>
                  <h4>Founding Client Offer inclusion</h4>
                  <p>
                    {OFFER_TERMS.bidcheckFounding} Use the assessment on{" "}
                    <a href={COMPANY.bidcheck} target="_blank" rel="noreferrer">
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
              <h2>Start the capability statement, or begin with a free scope check.</h2>
            </div>

            <div className="steps">
              <article className="step-card">
                <p className="step-label">Step 1</p>
                <h3>Free 10-Min Scope Check</h3>
                <p>
                  Send your current PDF or website. You receive a 1-page scorecard with{" "}
                  <strong>3 concrete shortcomings</strong> and <strong>1 commercial improvement</strong>. This
                  is buyer-side feedback, not a free redesign.
                </p>
              </article>
              <article className="step-card">
                <p className="step-label">Step 2</p>
                <h3>Founding Client Offer rebuild</h3>
                <p>
                  A 20-minute discovery interview and credential review, then a 4–6 page written and designed
                  PDF for print and mobile, plus an editable master source, 3–4 evidence-backed case studies,
                  1 revision round, a Tender-Readiness Gap Checklist, and 12 months hosted Living Capability
                  Statement page. Delivery is 5–7 business days from complete inputs.
                </p>
              </article>
            </div>

            <div className="pricing" id="pricing">
              <article className="price-card">
                <p className="eyebrow">Low-pressure start</p>
                <p className="price">Free</p>
                <p className="price-sub">10-Min Scope Check · 1-page scorecard</p>
                <p className="gst-note">No payment required</p>
                <div className="price-actions">
                  <a
                    className="btn btn-dark btn-wide"
                    href="#assessment"
                    data-track-event="cta_free_scope_check"
                    data-track-label="Free 10-Min Scope Check"
                  >
                    Free 10-Min Scope Check
                  </a>
                </div>
              </article>
              <article className="price-card featured">
                <p className="eyebrow">First 3 clients</p>
                <p className="price">$1,500</p>
                <p className="price-sub">Founding Client Offer · $750 deposit / $750 on delivery</p>
                <p className="gst-note">{COMPANY.gstNote}</p>
                <ul className="pass-list">
                  <li>Full 4–6 page capability statement PDF plus editable master</li>
                  <li>3–4 evidence-backed case studies</li>
                  <li>1 revision round</li>
                  <li>Tender-Readiness Gap Checklist</li>
                  <li>12 months hosted Living Capability Statement page</li>
                  <li>{OFFER_TERMS.bidcheckFounding}</li>
                </ul>
                <aside className="offer-terms" id="offer-terms">
                  <p className="eyebrow">Founding Client Offer terms at a glance</p>
                  <ul>
                    <li>
                      <strong>Delivery.</strong> {OFFER_TERMS.delivery}
                    </li>
                    <li>
                      <strong>Payment.</strong> {OFFER_TERMS.payment}
                    </li>
                    <li>
                      <strong>Cancellation.</strong> {OFFER_TERMS.cancellation}
                    </li>
                    <li>
                      <strong>Evidence.</strong> {OFFER_TERMS.insufficientEvidence}
                    </li>
                  </ul>
                  <p className="offer-terms-link">
                    Full wording is on the <Link href="/terms">Service &amp; Founding Client Terms</Link> page.
                  </p>
                </aside>
                <div className="price-actions">
                  <a
                    className="btn btn-ochre btn-wide"
                    href="#assessment"
                    data-track-event="cta_start_statement"
                    data-track-label="Start my capability statement"
                  >
                    Start my capability statement
                  </a>
                  <a
                    className="text-link"
                    href={COMPANY.stripeFounding}
                    target="_blank"
                    rel="noreferrer"
                    data-track-event="cta_stripe_deposit"
                    data-track-label="Pay the $750 deposit"
                  >
                    Pay the $750 deposit
                  </a>
                </div>
              </article>
              <article className="price-card">
                <p className="eyebrow">Thereafter</p>
                <p className="price">$1,750</p>
                <p className="price-sub">Standard package · fixed price</p>
                <p className="gst-note">{COMPANY.gstNote}</p>
                <ul className="pass-list">
                  <li>
                    The same capability statement rebuild after the first 3 Founding Client Offer places.
                  </li>
                  <li>
                    The complimentary BidCheck AU assessment is not bundled by default in the $1,750
                    standard package.
                  </li>
                </ul>
                <div className="price-actions">
                  <a
                    className="btn btn-dark btn-wide"
                    href="#assessment"
                    data-track-event="cta_start_statement"
                    data-track-label="Start my capability statement"
                  >
                    Start my capability statement
                  </a>
                </div>
              </article>
              <article className="price-card">
                <p className="eyebrow">Optional hosted pass</p>
                <p className="price">$79/mo</p>
                <p className="price-sub">Always-Current Pass · cancel anytime</p>
                <p className="gst-note">{COMPANY.gstNote}</p>
                <ul className="pass-list">
                  <li>12 months hosted Living Capability Statement access included with every rebuild</li>
                  <li>No forced recurring plan</li>
                  <li>Hosted live verification URL</li>
                  <li>Quarterly CoC, ISO, safety and project refreshes</li>
                  <li>1-click estimator pre-qual copy block</li>
                  <li>Cancel anytime · no lock-in · flat $79/mo</li>
                  <li>{OFFER_TERMS.passCancellation}</li>
                </ul>
                <div className="price-actions">
                  <a className="btn btn-dark btn-wide" href="#assessment">
                    Enquire about the Always-Current Pass
                  </a>
                </div>
              </article>
            </div>

            <aside className="pass-note">
              <p className="eyebrow">Hosted page inclusion and Always-Current Pass</p>
              <p>{OFFER_TERMS.hosting}</p>
              <p>{OFFER_TERMS.passCancellation}</p>
              <p>{OFFER_TERMS.fallback}</p>
              <p>
                Anaxa’s Always-Current Pass is a flat $79/mo hosted living capability page.{" "}
                {OFFER_TERMS.bidcheckDistinct} BidCheck AU is at{" "}
                <a href={COMPANY.bidcheck} target="_blank" rel="noreferrer">
                  https://bidcheck.au
                </a>
                . {OFFER_TERMS.bidcheckFounding} {COMPANY.gstNote} under {COMPANY.legalName}, ABN{" "}
                {COMPANY.abn}, ACN {COMPANY.acn}.
              </p>
            </aside>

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
              <p className="eyebrow ochre">Kickoff</p>
              <h2>Start my capability statement</h2>
              <p className="section-copy light">
                The first 3 clients start the Founding Client Offer with a $750 deposit. Thereafter the
                standard package is $1,750. Delivery is 5–7 business days from complete inputs. Prefer a
                low-pressure first step? Use the Free 10-Min Scope Check form.
              </p>
              <ul className="assessment-points">
                <li>
                  Founding Client Offer: $1,500 AUD, $750 deposit and $750 on final delivery. {COMPANY.gstNote}.
                </li>
                <li>
                  Includes the 4–6 page PDF, editable master, 3–4 case studies, 1 revision round,
                  Tender-Readiness Gap Checklist, 12 months hosted Living page, and 1 complimentary BidCheck
                  AU assessment.
                </li>
                <li>No forced Always-Current Pass. The optional pass is $79/mo and can be cancelled anytime.</li>
                <li>Direct fallback: {COMPANY.email}</li>
              </ul>
              <div className="hero-actions">
                <a
                  className="btn btn-ochre"
                  href={COMPANY.stripeFounding}
                  target="_blank"
                  rel="noreferrer"
                  data-track-event="cta_stripe_deposit"
                  data-track-label="Pay the $750 deposit"
                >
                  Pay the $750 deposit
                </a>
                <a
                  className="btn btn-ghost-light"
                  href="#scope-check"
                  data-track-event="cta_free_scope_check"
                  data-track-label="Free 10-Min Scope Check"
                >
                  Free 10-Min Scope Check
                </a>
              </div>
            </div>
            <div id="scope-check">
              <AssessmentForm />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
