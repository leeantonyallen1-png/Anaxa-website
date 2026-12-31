import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AssessmentForm } from "@/components/AssessmentForm";
import { BeforeAfter } from "@/components/BeforeAfter";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { COMPANY, INCLUDED, OFFER_TERMS } from "@/lib/content";
import { pageThumbSrc, splitPagePngs } from "@/lib/portfolio-pages";
import { FICTIONAL_NOTICE, listPortfolios } from "@/lib/portfolios";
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

const FAQS = [
  {
    question: "Will a capability statement get us shortlisted or prequalified?",
    answer:
      "It can help a buyer screen you quickly. It is not formal prequalification, panel membership, or a promise of a tender invitation. Anaxa does not promise tender wins.",
  },
  {
    question: "How is this different from using AI to draft a statement?",
    answer:
      "AI can draft and analyse evidence, but Anaxa delivers a reviewed, branded, client-approved statement with a hosted credentials page. Anaxa works from your evidence pack and flags gaps instead of inventing proof.",
  },
  {
    question: "What does the Founding Client Offer cost?",
    answer:
      "The first 3 clients pay $995 AUD flat: $497.50 deposit and $497.50 on delivery. Thereafter the standard package is $1,250 AUD flat: $625 deposit and $625 on delivery. The optional Always-Current Pass is $79/mo. No GST is charged. Payment details are issued after a place is reserved.",
  },
  {
    question: "How long does delivery take?",
    answer: OFFER_TERMS.delivery,
  },
  {
    question: "Do I have to subscribe?",
    answer:
      "No. 12 months of hosted Living Capability Statement page access is included. The Always-Current Pass is optional.",
  },
  {
    question: "Can I see an example first?",
    answer:
      "Yes. The portfolio shows three fictional sector demonstrations — civil earthworks, mining services and industrial shutdown — plus the earlier Redbank Civil specimen. None of these are real client files.",
  },
];

export default async function Home() {
  const portfolios = await listPortfolios();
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
              <p className="eyebrow ochre">Capability statements for Australian subcontractors</p>
              <h1>Would your capability statement get you shortlisted?</h1>
              <p className="lede">
                Procurement teams screen subcontractors quickly. They look for pre-qual answers they can find
                in a minute, insurance and licence evidence with expiries, safety figures tied to hours
                worked, and specific projects with values and dates. A vague brochure or an unreviewed draft
                rarely survives that first pass.
              </p>
              <div className="hero-actions">
                <Link
                  className="btn btn-ochre"
                  href="/readiness-check"
                  data-track-event="cta_free_scope_check"
                  data-track-label="Free Capability Readiness Check"
                >
                  Free 3-minute readiness check
                </Link>
                <Link className="btn btn-ghost-light" href="/portfolio" data-track-event="cta_live_demo" data-track-label="See portfolio">
                  See the portfolio
                </Link>
                <a className="btn btn-ghost-light" href="#pricing" data-track-event="cta_start_statement" data-track-label="Founding Client Offer">
                  Founding Client Offer
                </a>
              </div>
            </div>
            <aside className="hero-preview">
              <p className="live-companion-badge">Fictional demo</p>
              <div className="hero-portfolio-grid">
                {portfolios.map((item) => {
                  const cover = splitPagePngs(item.files.pagePngs).after[0];
                  return (
                    <Link
                      key={item.slug}
                      href={`/portfolio/${item.slug}`}
                      className="hero-preview-link"
                      data-track-event="cta_live_demo"
                      data-track-label={`Portfolio ${item.slug}`}
                    >
                      <Image
                        src={cover ? pageThumbSrc(cover) : "/after-1.png"}
                        alt={`${item.companyName} after capability statement cover`}
                        width={420}
                        height={594}
                        sizes="(min-width: 900px) 140px, 30vw"
                      />
                      <span>{item.shortName || item.companyName}</span>
                    </Link>
                  );
                })}
              </div>
              <p className="hero-preview-caption">
                {FICTIONAL_NOTICE}. Three sector demonstrations. The earlier Redbank specimen remains at /live/redbank-civil.
              </p>
            </aside>
          </div>
          <div className="trust-strip">
            <div className="wrap trust-inner">
              <span>Perth, WA</span>
              <span>Fixed-price delivery</span>
              <span>Trade, civil, mining-services and industrial subcontractors</span>
              <span>
                <Link href="/civil-earthmoving-capability-statement">Civil & Earthmoving Capability Statements (WA)</Link>
              </span>
              <span>ABN {COMPANY.abn}</span>
            </div>
          </div>
        </section>

        <section className="section" id="why-it-matters">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">Why the statement matters</p>
              <h2>Buyers are checking evidence, not adjectives</h2>
              <p className="section-copy">
                A capability statement is often the first document an estimator or procurement officer opens.
                If the answers they need are buried, missing or unverifiable, the file is easy to set aside.
              </p>
            </div>
            <div className="callout-grid">
              <article className="callout-card">
                <h3>Pre-qual answers, findable fast</h3>
                <p>
                  Tenders WA, local-government panels, VendorPanel and mining portals ask the same core
                  questions: who you are, what you are insured for, what you have delivered, and who to
                  contact. Those answers need to sit where a reviewer can find them without a follow-up email.
                </p>
              </article>
              <article className="callout-card">
                <h3>Verifiable evidence, with expiries</h3>
                <p>
                  Insurance limits, licence classes and certificate dates are checked. “Available on request”
                  slows screening. A living page with a verified-as-at date lets a buyer see what is current.
                </p>
              </article>
              <article className="callout-card">
                <h3>Honest safety statistics</h3>
                <p>
                  Hours worked, LTIs and TRIFR for a defined period are more useful than a commitment to
                  safety. If a figure is not tracked, it should be flagged as a gap, not dressed up.
                </p>
              </article>
              <article className="callout-card">
                <h3>Specific projects</h3>
                <p>
                  Relevant work needs a client descriptor, location, value, dates, scope and outcome. A
                  service list does not show whether you have done this kind of package before.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section section-stone" id="reviewed-statement">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">Reviewed delivery</p>
              <h2>A draft is useful. A reviewed statement is what you send.</h2>
              <p className="section-copy">
                AI can draft and analyse evidence, but Anaxa delivers a reviewed, branded, client-approved
                statement with a hosted credentials page.
              </p>
            </div>
            <div className="why-grid">
              <article>
                <h4>Evidence is checked against your documents</h4>
                <p>Insurance certificates, licence classes and expiry dates are reviewed against the records you supply.</p>
              </article>
              <article>
                <h4>Project figures are reconciled</h4>
                <p>Values, dates and scopes are checked so the statement and the evidence pack agree.</p>
              </article>
              <article>
                <h4>Unsupported claims are flagged</h4>
                <p>Gaps are marked on the Tender-Readiness Gap Checklist instead of being written as proof.</p>
              </article>
              <article>
                <h4>The hosted page stays with the statement</h4>
                <p>A PDF goes stale. A hosted page with expiries and a verified-as-at date stays useful after the tender is lodged.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="portfolio-proof">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">Portfolio</p>
              <h2>Three fictional demonstrations, one for each sector</h2>
              <p className="section-copy">
                Inspect the rebuilt statements page by page, then open the living credentials page. These are
                fictional demonstrations for civil earthworks, mining services and industrial shutdown work.
              </p>
            </div>
            <div className="editorial-spreads">
              {portfolios.map((item) => {
                const cover = splitPagePngs(item.files.pagePngs).after[0];
                return (
                  <figure key={item.slug}>
                    <Link href={`/portfolio/${item.slug}`}>
                      <Image
                        src={cover ? pageThumbSrc(cover) : "/after-1.png"}
                        alt={`${item.companyName} after capability statement cover`}
                        width={420}
                        height={594}
                        sizes="(min-width: 900px) 320px, 92vw"
                        loading="lazy"
                      />
                    </Link>
                    <figcaption>
                      {item.companyName}. {item.fictionalNotice}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
            <div className="hero-actions">
              <Link className="btn btn-dark" href="/portfolio">
                Open the portfolio
              </Link>
            </div>
          </div>
        </section>

        <section className="section" id="before-after">
          <div className="wrap">
            <div className="section-head">
              <p className="badge">Fictional 2026 composite</p>
              <h2>Earlier specimen: Redbank Civil before and after</h2>
              <p className="section-copy">
                Same business. Same 2026 evidence pack. The After specimen surfaces proof that was already
                there and flags missing items as gaps. {FICTIONAL_NOTICE}.
              </p>
            </div>
            <BeforeAfter />
            <div className="download-row">
              <a className="btn btn-dark" href="/Redbank-Civil-Before.pdf" download data-track-event="cta_pdf_download" data-track-label="Download Before PDF">
                Download Before PDF
              </a>
              <a className="btn btn-ochre" href="/Redbank-Civil-After.pdf" download data-track-event="cta_pdf_download" data-track-label="Download After PDF">
                Download After PDF
              </a>
              <Link className="btn btn-dark" href="/live/redbank-civil" data-track-event="cta_live_demo" data-track-label="Open Living Demo">
                Open Living Demo
              </Link>
            </div>
          </div>
        </section>

        <section className="section section-stone" id="what-you-receive">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">What you receive</p>
              <h2>A fixed-price rebuild, not a writing exercise</h2>
            </div>
            <div className="included">
              <ul>
                {INCLUDED.map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}.</strong> {item.body}
                  </li>
                ))}
                <li>
                  <strong>Complimentary BidCheck AU assessment.</strong> {OFFER_TERMS.bidcheckFounding}
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section" id="how-it-works">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">How it works</p>
              <h2>Enquiry through to a hosted living page</h2>
            </div>
            <div className="steps steps-six">
              <article className="step-card">
                <p className="step-label">1</p>
                <h3>Enquiry</h3>
                <p>Start with the free readiness check, the portfolio, or the Founding Client Offer.</p>
              </article>
              <article className="step-card">
                <p className="step-label">2</p>
                <h3>Evidence</h3>
                <p>You send the credentials, project proof, insurance and safety records you already hold.</p>
              </article>
              <article className="step-card">
                <p className="step-label">3</p>
                <h3>Draft</h3>
                <p>Anaxa writes and designs the statement from that evidence. Missing items are flagged, not invented.</p>
              </article>
              <article className="step-card">
                <p className="step-label">4</p>
                <h3>You confirm facts</h3>
                <p>You check every figure, licence, insurance and project claim against your records.</p>
              </article>
              <article className="step-card">
                <p className="step-label">5</p>
                <h3>Approve</h3>
                <p>One revision round is included. Delivery is treated as final after your sign-off.</p>
              </article>
              <article className="step-card">
                <p className="step-label">6</p>
                <h3>Delivered and hosted</h3>
                <p>You receive the PDF and editable master. The living page is hosted for 12 months.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section section-stone" id="pricing">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">Pricing</p>
              <h2>Founding Client Offer, then the standard package</h2>
            </div>
            <div className="pricing">
              <article className="price-card">
                <p className="eyebrow">Low-pressure start</p>
                <p className="price">Free</p>
                <p className="price-sub">3-minute Capability Readiness Check</p>
                <p className="gst-note">No payment required. Email optional after the result.</p>
                <div className="price-actions">
                  <Link className="btn btn-dark btn-wide" href="/readiness-check" data-track-event="cta_free_scope_check" data-track-label="Free Capability Readiness Check">
                    Start the readiness check
                  </Link>
                </div>
              </article>
              <article className="price-card featured">
                <p className="eyebrow">First 3 clients</p>
                <p className="price">$995</p>
                <p className="price-sub">Founding Client Offer · $497.50 deposit / $497.50 on delivery</p>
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
                  <a className="btn btn-ochre btn-wide" href="#assessment" data-track-event="cta_start_statement" data-track-label="Start my capability statement">
                    Start my capability statement
                  </a>
                  <Link
                    className="text-link"
                    href="/order"
                    data-track-event="cta_start_statement"
                    data-track-label="Request a founding place"
                  >
                    Request a founding place
                  </Link>
                </div>
              </article>
              <article className="price-card">
                <p className="eyebrow">Thereafter</p>
                <p className="price">$1,250</p>
                <p className="price-sub">Standard package · $625 deposit / $625 on delivery</p>
                <p className="gst-note">{COMPANY.gstNote}</p>
                <ul className="pass-list">
                  <li>The same capability statement rebuild after the first 3 Founding Client Offer places.</li>
                  <li>The complimentary BidCheck AU assessment is not bundled by default in the $1,250 standard package.</li>
                </ul>
                <div className="price-actions">
                  <a className="btn btn-dark btn-wide" href="#assessment" data-track-event="cta_start_statement" data-track-label="Start my capability statement">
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
            <aside className="procurement-note">
              <p className="eyebrow">Procurement positioning</p>
              <p>
                A capability statement supports <strong>initial procurement screening</strong>. It does not
                constitute formal prequalification, Main Roads WA or WALGA panel membership, or guaranteed
                tender invitations.
              </p>
            </aside>
          </div>
        </section>

        <section className="section" id="faq">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">FAQ</p>
              <h2>Straight answers before you enquire</h2>
            </div>
            <div className="seo-faq">
              {FAQS.map((item) => (
                <article key={item.question} className="seo-faq-item">
                  <h3>{item.question}</h3>
                  <p>{item.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-dark" id="assessment">
          <div className="wrap assessment-grid">
            <div>
              <p className="eyebrow ochre">Kickoff</p>
              <h2>Start my capability statement</h2>
              <p className="section-copy light">
                Request a founding place to start an enquiry. Payment details are issued after a place is
                reserved. The first 3 clients are the Founding Client Offer at $995 AUD flat, $497.50 deposit
                and $497.50 on delivery. Thereafter the standard package is $1,250 AUD flat, $625 deposit and
                $625 on delivery. Delivery is 5–7 business days from complete inputs.
              </p>
              <ul className="assessment-points">
                <li>
                  Founding Client Offer: $995 AUD, $497.50 deposit and $497.50 on final delivery. {COMPANY.gstNote}.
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
                <Link
                  className="btn btn-ochre"
                  href="/order"
                  data-track-event="cta_start_statement"
                  data-track-label="Request a founding place"
                >
                  Request a founding place
                </Link>
                <Link className="btn btn-ghost-light" href="/readiness-check" data-track-event="cta_free_scope_check" data-track-label="Free Capability Readiness Check">
                  Free readiness check
                </Link>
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
