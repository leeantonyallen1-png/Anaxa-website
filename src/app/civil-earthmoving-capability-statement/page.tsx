import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { BeforeAfter } from "@/components/BeforeAfter";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  CIVIL_DESCRIPTION,
  CIVIL_FAQS,
  CIVIL_OG_DESCRIPTION,
  CIVIL_OG_IMAGE_ALT,
  CIVIL_SCREENING_ROWS,
  CIVIL_TITLE,
  CIVIL_URL,
  civilEarthmovingJsonLd,
} from "@/lib/civil-earthmoving";
import { COMPANY, OFFER_TERMS } from "@/lib/content";

export const metadata: Metadata = {
  title: CIVIL_TITLE,
  description: CIVIL_DESCRIPTION,
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: CIVIL_URL,
  },
  openGraph: {
    type: "website",
    siteName: "Anaxa",
    locale: "en_AU",
    title: CIVIL_TITLE,
    description: CIVIL_OG_DESCRIPTION,
    url: CIVIL_URL,
    images: [
      {
        url: "https://anaxabids.com.au/og.jpg",
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: CIVIL_OG_IMAGE_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: CIVIL_TITLE,
    description: CIVIL_OG_DESCRIPTION,
    images: [
      {
        url: "https://anaxabids.com.au/og.jpg",
        alt: CIVIL_OG_IMAGE_ALT,
      },
    ],
  },
};

export default function CivilEarthmovingCapabilityStatementPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(civilEarthmovingJsonLd) }}
      />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="seo-page">
        <section className="hero seo-hero" id="top">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <nav className="breadcrumb" aria-label="Breadcrumb">
                <Link href="/">Anaxa</Link>
                <span aria-hidden="true"> › </span>
                <span>Civil & earthmoving capability statement</span>
              </nav>
              <p className="eyebrow ochre">Perth, Western Australia</p>
              <h1>Civil & earthmoving capability statement for WA subcontractors</h1>
              <p className="lede">
                If you run a civil or earthmoving business in Perth or regional WA, your capability
                statement is often the first thing an estimator reads before deciding whether to invite
                you to quote, or to look at your price at all.
              </p>
              <p className="lede">
                Anaxa rebuilds that document from the evidence your business already has: your ABN,
                licences, insurance limits, plant and fleet, project values, referees and safety
                systems. The result is an evidence-backed, always-ready capability statement a buyer
                can check quickly. We don&apos;t invent credentials, and where proof is missing we flag
                it as a gap.
              </p>
              <div className="hero-actions">
                <Link
                  className="btn btn-ochre"
                  href="/#assessment"
                  data-track-event="cta_start_statement"
                  data-track-label="Start my capability statement"
                >
                  Start my capability statement
                </Link>
                <Link
                  className="btn btn-ghost-light"
                  href="/#scope-check"
                  data-track-event="cta_free_scope_check"
                  data-track-label="Free 10-Min Scope Check"
                >
                  Free 10-Min Scope Check
                </Link>
              </div>
              <p className="seo-hero-note">
                <Link
                  className="text-link seo-hero-link"
                  href="/live/redbank-civil"
                  data-track-event="cta_live_demo"
                  data-track-label="See the fictional before-and-after demo"
                >
                  See the fictional before-and-after demo
                </Link>
              </p>
              <p className="seo-hero-note">
                Fixed-price civil capability statements for WA subcontractors, built in Perth. Founding
                Client Offer $995 for the first 3 clients. No GST charged.
              </p>
            </div>
            <aside className="hero-preview">
              <p className="live-companion-badge">Fictional 2026 composite</p>
              <Link
                href="/live/redbank-civil"
                className="hero-preview-link"
                data-track-event="cta_live_demo"
                data-track-label="Redbank live demo preview"
              >
                <Image
                  src="/after-1.png"
                  alt="After cover of the fictional Redbank Civil & Earthmoving capability statement, built from the same 2026 evidence pack."
                  width={1242}
                  height={1756}
                  sizes="(min-width: 900px) 340px, 86vw"
                  priority
                />
              </Link>
              <p className="hero-preview-caption">
                Illustrative fictional composite. Page 1 QR opens the live verification companion at
                anaxabids.com.au/live/redbank-civil
              </p>
            </aside>
          </div>
        </section>

        <section className="section" id="estimator-screening">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">60-second screening</p>
              <h2>What WA estimators check in the first 60 seconds</h2>
            </div>
            <p className="seo-copy">
              Whether the reader is a Tier-1 or Tier-2 head contractor&apos;s estimator, a council
              procurement officer, or a mining or civil principal&apos;s contracts team, the first
              look at a capability statement tends to answer the same few questions. Can we confirm
              who you are? Are you insured for our work? Can you do this scope, with this plant, in
              this part of WA? Have you done something comparable, and will someone vouch for it? Are
              your safety systems real?
            </p>
            <p className="seo-copy">Here is what they are usually looking for, and what to have ready.</p>

            <div className="seo-table-wrap">
              <table className="seo-table">
                <caption className="sr-only">
                  What WA estimators check in a civil or earthmoving capability statement
                </caption>
                <thead>
                  <tr>
                    <th scope="col">What they check</th>
                    <th scope="col">What a clear capability statement shows</th>
                    <th scope="col">Have ready</th>
                  </tr>
                </thead>
                <tbody>
                  {CIVIL_SCREENING_ROWS.map((row) => (
                    <tr key={row.check}>
                      <th scope="row">{row.check}</th>
                      <td data-label="What a clear capability statement shows">{row.shows}</td>
                      <td data-label="Have ready">{row.ready}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="seo-copy">
              Two more things buyers notice quickly: whether the document leads with the work you
              actually want (bulk earthworks, subdivision, road and drainage packages) rather than a
              list of every job you have ever done, and whether there is a clear estimating contact
              who can be reached without hunting to the last page.
            </p>
          </div>
        </section>

        <section className="section section-stone" id="undersell">
          <div className="wrap">
            <div className="section-head">
              <h2>Why civil and earthmoving statements often undersell the business</h2>
            </div>
            <p className="seo-copy">
              Most civil contractors are not short on capability. The problem is usually how it is
              presented. Whether it is an earthmoving capability statement for a Perth contractor or
              a WA civil subcontractor capability statement for regional work, the job is the same:
              put the proof an estimator needs where they can see it.
            </p>
            <ul className="seo-list">
              <li>
                The ABN is missing from the cover, or the contact details are a personal email
                address and an old fax number.
              </li>
              <li>
                Insurance is mentioned but no limits are given, so the estimator has to ask or move
                on.
              </li>
              <li>
                Projects sit in a cramped table with no contract values, vague client names or date
                errors.
              </li>
              <li>
                Residential odd jobs are mixed in with commercial civil work, which blurs what you
                are actually set up to deliver.
              </li>
              <li>
                The plant list is a bare list of machines, with no fleet size, machine control or
                maintenance detail.
              </li>
              <li>Safety claims are made without figures, or testimonials appear with no attribution.</li>
            </ul>
            <p className="seo-copy">
              None of this means the business can&apos;t do the work. It means the buyer has to dig
              for the proof, and some won&apos;t.
            </p>
          </div>
        </section>

        <section className="section" id="rebuild">
          <div className="wrap">
            <div className="section-head">
              <h2>What an Anaxa rebuild includes</h2>
            </div>
            <ul className="seo-list">
              <li>
                <strong>Discovery interview and credential review.</strong> A structured intake so
                every claim is checked against your actual projects, insurances, licences, plant and
                HSEQ systems.
              </li>
              <li>
                <strong>4–6 page written and designed capability statement.</strong> An A4 layout
                built for procurement screening and easy to read on a phone.
              </li>
              <li>
                <strong>3–4 evidence-backed case studies.</strong> Set out as Challenge, Action and
                Substantiated Result, with referees shown as available on request where the client
                has consented.
              </li>
              <li>
                <strong>One consolidated revision round.</strong>
              </li>
              <li>
                <strong>Editable master plus print and digital PDF.</strong> Yours to own and update.
              </li>
              <li>
                <strong>Tender-Readiness Gap Checklist.</strong> Plain-English notes on missing
                evidence or compliance gaps found in review.
              </li>
              <li>
                <strong>12 months hosted Living Capability Statement page.</strong> A QR code on page
                1 opens a live verification page showing credentials and insurance details with a
                last-checked date. Included with every rebuild, no forced subscription.{" "}
                {OFFER_TERMS.passCancellation}
              </li>
              <li>
                <strong>Founding Client Offer BidCheck AU assessment.</strong>{" "}
                {OFFER_TERMS.bidcheckFounding}
              </li>
            </ul>
            <aside className="pass-note">
              <p>
                <strong>Optional Always-Current Pass, $79/mo.</strong> Hosted live verification URL,
                quarterly certificate of currency, ISO, safety-stat and project refreshes, and a
                1-click estimator pre-qual copy block. Cancel anytime, no lock-in.{" "}
                {OFFER_TERMS.passCancellation} After those 12 months, or if the pass is not renewed
                after that included period, the QR code and URL stay live as a Verified-As-At Contact
                Snapshot, and live &quot;current&quot; ticks on time-sensitive items such as insurance
                certificates are paused so nothing out of date is shown as current.
              </p>
            </aside>
          </div>
        </section>

        <section className="section section-stone" id="before-after">
          <div className="wrap">
            <div className="section-head">
              <p className="badge">Fictional 2026 composite</p>
              <h2>See a before and after: Redbank Civil & Earthmoving</h2>
            </div>
            <aside className="integrity-note">
              <p className="eyebrow">Evidence Integrity Note</p>
              <p>
                Redbank Civil & Earthmoving is an <strong>illustrative fictional composite</strong>
                , not a client. It was built by Anaxa as a before and after from the same 2026
                evidence pack, so you can see what changes when existing proof is surfaced rather
                than added.
              </p>
            </aside>
            <ul className="seo-list">
              <li>
                <strong>Before:</strong> no ABN on the cover, a Hotmail address, insurance
                &quot;available on request&quot; with no dollar limits, and projects buried in a
                misaligned table.
              </li>
              <li>
                <strong>After:</strong> page 1 shows ABN/ACN, public liability, WA workers
                compensation, plant and contract works limits, and ISO 9001 scope. The work and
                region lead the page. Six 2024–2026 projects are listed with values, and a QR code
                opens the live verification page.
              </li>
            </ul>
            <BeforeAfter />
            <div className="hero-actions">
              <Link
                className="btn btn-ochre"
                href="/live/redbank-civil"
                data-track-event="cta_live_demo"
                data-track-label="Open the live demo"
              >
                Open the live demo
              </Link>
            </div>
            <p className="seo-copy seo-download-links">
              <a
                className="text-link"
                href="/Redbank-Civil-Before.pdf"
                data-track-event="cta_pdf_download"
                data-track-label="Download the Before PDF"
              >
                Download the Before PDF
              </a>
              <a
                className="text-link"
                href="/Redbank-Civil-After.pdf"
                data-track-event="cta_pdf_download"
                data-track-label="Download the After PDF"
              >
                Download the After PDF
              </a>
            </p>
          </div>
        </section>

        <section className="section" id="prequalification">
          <div className="wrap">
            <div className="section-head">
              <h2>Registration, capability statements and prequalification: what each one does</h2>
            </div>
            <p className="seo-copy">It is worth being plain about this, because the terms get mixed up.</p>
            <ul className="seo-list">
              <li>
                <strong>Tenders WA, VendorPanel and ICN Gateway registration</strong> gives you
                access to opportunities, RFQs and tender listings. It is not formal prequalification
                or panel membership.
              </li>
              <li>
                <strong>A capability statement</strong> supports initial procurement screening. It
                helps a buyer see quickly who you are, what you are insured for, what you have
                delivered and who to call.
              </li>
              <li>
                <strong>Formal prequalification</strong>, such as Main Roads WA prequalification or
                WALGA preferred-supplier status, is granted by the relevant body through its own
                process. A capability statement and portal registration do not grant it, and neither
                does Anaxa.
              </li>
            </ul>
            <aside className="procurement-note">
              <p className="eyebrow">Procurement positioning</p>
              <p>
                A capability statement does not guarantee tender invitations. What it can do is stop
                a buyer dismissing you early because the basics are missing or hard to find.
              </p>
            </aside>
          </div>
        </section>

        <section className="section section-stone" id="pricing">
          <div className="wrap">
            <div className="section-head">
              <h2>Pricing for WA civil and earthmoving capability statements</h2>
            </div>
            <div className="seo-table-wrap">
              <table className="seo-table seo-price-table">
                <caption className="sr-only">Anaxa pricing for WA civil capability statements</caption>
                <thead>
                  <tr>
                    <th scope="col">Option</th>
                    <th scope="col">Price</th>
                    <th scope="col">What&apos;s included</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Founding Client Offer (first 3 clients)</th>
                    <td data-label="Price">$995</td>
                    <td data-label="What's included">
                      Payment details are issued after a place is reserved. $497.50 deposit and $497.50 on final delivery. 20-minute discovery interview
                      and credential review, full 4–6 page capability statement PDF, editable
                      master, 3–4 evidence-backed case studies, 1 revision round, Tender-Readiness
                      Gap Checklist, 12 months hosted Living Capability Statement page.{" "}
                      {OFFER_TERMS.bidcheckFounding} Delivery 5–7 business days from complete inputs.
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Standard package</th>
                    <td data-label="Price">$1,250</td>
                    <td data-label="What's included">
                      The same fixed-price rebuild after the first 3 Founding Client Offer places.
                      $625 deposit and $625 on final delivery. The complimentary BidCheck AU assessment is not bundled by default in the
                      $1,250 standard package.
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Always-Current Pass (optional)</th>
                    <td data-label="Price">$79/mo</td>
                    <td data-label="What's included">
                      Quarterly refreshes and the live verification page kept current. No forced
                      recurring plan. Cancel anytime. {OFFER_TERMS.passCancellation}{" "}
                      {OFFER_TERMS.bidcheckDistinct}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Free 10-Min Scope Check</th>
                    <td data-label="Price">Free</td>
                    <td data-label="What's included">
                      Send your current PDF or website. Within 2 business days you get a 1-page
                      scorecard with 3 concrete shortcomings and 1 commercial improvement.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="seo-copy">{COMPANY.gstNote}.</p>
            <p className="seo-copy">
              {COMPANY.legalName} · ABN {COMPANY.abn} · ACN {COMPANY.acn} · {COMPANY.email}
            </p>
            <p className="seo-copy">
              Cancellation: full deposit refund if cancelled before discovery begins. If cancelled
              after discovery or drafting starts, work completed to date is retained and any unused
              portion is handled fairly in writing. Full wording is on the{" "}
              <Link className="text-link" href="/terms">
                Service & Founding Client Terms
              </Link>
              .
            </p>
            <div className="hero-actions">
              <Link
                className="btn btn-ochre"
                href="/#assessment"
                data-track-event="cta_start_statement"
                data-track-label="Start my capability statement"
              >
                Start my capability statement
              </Link>
              <Link
                className="btn btn-dark"
                href="/#scope-check"
                data-track-event="cta_free_scope_check"
                data-track-label="Free 10-Min Scope Check"
              >
                Free 10-Min Scope Check
              </Link>
            </div>
          </div>
        </section>

        <section className="section" id="faq">
          <div className="wrap">
            <div className="section-head">
              <h2>Frequently asked questions</h2>
            </div>
            <div className="seo-faq">
              {CIVIL_FAQS.map((item) => (
                <article key={item.question} className="seo-faq-item">
                  <h3>{item.question}</h3>
                  <p>{item.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-dark" id="assessment">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow ochre">Kickoff</p>
              <h2>Start my capability statement</h2>
            </div>
            <p className="section-copy light">
              Request a founding place to start an enquiry. Payment details are issued after a place is reserved. Prefer a
              low-pressure first step? Send your current capability statement or website for a Free
              10-Min Scope Check. Within 2 business days you&apos;ll get a 1-page scorecard with 3
              concrete shortcomings and 1 commercial improvement, written from the buyer&apos;s side.
              No pitch deck and no free redesign.
            </p>
            <div className="hero-actions">
              <Link
                className="btn btn-ochre"
                href="/#assessment"
                data-track-event="cta_start_statement"
                data-track-label="Start my capability statement"
              >
                Start my capability statement
              </Link>
              <Link
                className="btn btn-ghost-light"
                href="/#scope-check"
                data-track-event="cta_free_scope_check"
                data-track-label="Free 10-Min Scope Check"
              >
                Free 10-Min Scope Check
              </Link>
            </div>
            <p className="seo-email">
              Prefer email? <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            </p>
          </div>
        </section>

        <section className="section seo-positioning">
          <div className="wrap">
            <p>
              A capability statement supports initial procurement screening. It does not constitute
              formal prequalification, Main Roads WA or WALGA panel membership, or guaranteed tender
              invitations.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
