import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AssessmentForm } from "@/components/AssessmentForm";
import { BeforeAfter } from "@/components/BeforeAfter";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { BUYER_QUESTIONS, COMPANY, INCLUDED, PILOT_TERMS } from "@/lib/content";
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
              <h1>Your business might be ready for bigger contracts. Does your capability statement prove it?</h1>
              <p className="lede">
                Anaxa turns your existing experience, equipment and credentials into a professional capability
                statement designed for the people deciding who gets invited to quote.
              </p>
              <div className="hero-actions">
                <a className="btn btn-ochre" href="#assessment">
                  Get a Free 10-Min Check
                </a>
                <Link className="btn btn-ghost-light" href="/live/redbank-civil">
                  See Live Demo
                </Link>
              </div>
            </div>
            <aside className="hero-preview">
              <p className="live-companion-badge">Live Verification Companion</p>
              <Link href="/live/redbank-civil" className="hero-preview-link">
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
                Page 1 QR opens the live verification companion at anaxabids.com.au/live/redbank-civil
              </p>
            </aside>
          </div>
          <div className="trust-strip">
            <div className="wrap trust-inner">
              <span>Perth, WA</span>
              <span>Fixed-Price Delivery</span>
              <span>Built for WA Civil, Electrical, Earthmoving & Trade Subcontractors</span>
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
                Download Before PDF
              </a>
              <a className="btn btn-ochre" href="/Redbank-Civil-After.pdf" download="Redbank-Civil-After.pdf">
                Download After PDF
              </a>
              <Link className="btn btn-dark" href="/live/redbank-civil">
                Open Living Demo
              </Link>
            </div>
            <p className="download-meta">
              <span>
                Before · 6 pages ·{" "}
                <a className="text-link" href="/Redbank-Civil-Before.pdf" target="_blank" rel="noreferrer">
                  View
                </a>
              </span>
              <span>
                After · 5 pages with Page 1 QR ·{" "}
                <a className="text-link" href="/Redbank-Civil-After.pdf" target="_blank" rel="noreferrer">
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
                  <p>{PILOT_TERMS.hosting}</p>
                </article>
                <article>
                  <h4>Optional Always-Current Pass · $79/mo</h4>
                  <p>
                    Hosted live verification URL, quarterly CoC, ISO, safety-stat and new-project refreshes,
                    and the 1-click estimator pre-qual copy block. Cancel anytime, no lock-in, flat $79/mo.{" "}
                    {PILOT_TERMS.passCancellation} {COMPANY.gstNote}. This is Anaxa’s hosted
                    capability-statement pass — distinct from BidCheck AU’s $99/mo unlimited tender-scan
                    plan.
                  </p>
                </article>
                <article>
                  <h4>If Always-Current stops</h4>
                  <p>{PILOT_TERMS.fallback}</p>
                </article>
                <article>
                  <h4>Bonus for Pilot Clients</h4>
                  <p>
                    {PILOT_TERMS.bidcheckPilot} Use the scan on{" "}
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
              <article className="price-card">
                <p className="eyebrow">Start here</p>
                <p className="price">Free</p>
                <p className="price-sub">10-Min Check · 1-page scorecard</p>
                <p className="gst-note">No payment required</p>
                <div className="price-actions">
                  <a className="btn btn-dark btn-wide" href="#assessment">
                    Start Free 10-Min Check
                  </a>
                </div>
              </article>
              <article className="price-card featured">
                <p className="eyebrow">First 3 WA paid pilots</p>
                <p className="price">$1,500</p>
                <p className="price-sub">Flat pilot rate · 3 WA spots</p>
                <p className="gst-note">{COMPANY.gstNote}</p>
                <ul className="pass-list">
                  <li>{PILOT_TERMS.bidcheckPilot}</li>
                </ul>
                <aside className="pilot-terms" id="pilot-terms">
                  <p className="eyebrow">Pilot terms at a glance</p>
                  <ul>
                    <li>
                      <strong>Delivery.</strong> {PILOT_TERMS.delivery}
                    </li>
                    <li>
                      <strong>Payment.</strong> {PILOT_TERMS.payment}
                    </li>
                    <li>
                      <strong>Cancellation.</strong> {PILOT_TERMS.cancellation}
                    </li>
                    <li>
                      <strong>Evidence.</strong> {PILOT_TERMS.insufficientEvidence}
                    </li>
                  </ul>
                  <p className="pilot-terms-link">
                    Full wording is on the <Link href="/terms">Service &amp; Pilot Terms</Link> page.
                  </p>
                </aside>
                <div className="price-actions">
                  <a
                    className="btn btn-ochre btn-wide"
                    href={COMPANY.stripePilot}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Book Paid Pilot ($750 Deposit)
                  </a>
                  <a className="text-link" href="#assessment">
                    Or start with the free check
                  </a>
                </div>
              </article>
              <article className="price-card">
                <p className="eyebrow">Standard rate</p>
                <p className="price">$1,750</p>
                <p className="price-sub">Fixed-price capability statement</p>
                <p className="gst-note">{COMPANY.gstNote}</p>
                <ul className="pass-list">
                  <li>
                    The complimentary BidCheck AU tender scan is not bundled by default in the $1,750
                    Standard rebuild.
                  </li>
                </ul>
                <div className="price-actions">
                  <a className="btn btn-dark btn-wide" href="#assessment">
                    Enquire / Start With Free Check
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
                  <li>Hosted live verification URL</li>
                  <li>Quarterly CoC, ISO, safety and project refreshes</li>
                  <li>1-click estimator pre-qual copy block</li>
                  <li>Cancel anytime · no lock-in · flat $79/mo</li>
                  <li>{PILOT_TERMS.passCancellation}</li>
                </ul>
                <div className="price-actions">
                  <a className="btn btn-dark btn-wide" href="#assessment">
                    Enquire / Start With Free Check
                  </a>
                </div>
              </article>
            </div>

            <aside className="pass-note">
              <p className="eyebrow">Hosted page inclusion and Always-Current Pass</p>
              <p>{PILOT_TERMS.hosting}</p>
              <p>{PILOT_TERMS.passCancellation}</p>
              <p>{PILOT_TERMS.fallback}</p>
              <p>
                Anaxa’s Always-Current Pass is a flat $79/mo hosted living capability page. BidCheck AU’s
                unlimited monthly plan is $99/mo and is a separate tender-scan product at{" "}
                <a href={COMPANY.bidcheck} target="_blank" rel="noreferrer">
                  https://bidcheck.au
                </a>
                . {PILOT_TERMS.bidcheckPilot} {COMPANY.gstNote} under {COMPANY.legalName}, ABN{" "}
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
              <p className="eyebrow ochre">Free assessment</p>
              <h2>Get a Free 10-Min Check</h2>
              <p className="section-copy light">
                Send your current capability statement or website. Within 2 business days you receive a
                1-page scorecard with 3 concrete shortcomings and 1 commercial improvement.
              </p>
              <ul className="assessment-points">
                <li>Name, email, and a website URL or PDF are enough to start.</li>
                <li>No website or capability statement yet? Tick the greenfield option and add your trade and WA region.</li>
                <li>No pitch deck and no free redesign.</li>
                <li>Straight buyer-side feedback for WA procurement screening.</li>
                <li>Direct fallback: {COMPANY.email}</li>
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
