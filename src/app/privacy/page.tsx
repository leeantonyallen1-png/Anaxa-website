import type { Metadata } from "next";
import { LegalShell } from "@/components/LegalShell";
import { COMPANY } from "@/lib/content";
import { SITE_URL, pageSocialMetadata } from "@/lib/seo";

const title = "Privacy Policy | Anaxa";
const description =
  "Plain-English Australian privacy policy for Anaxa, covering assessment enquiries, private document retention, client confidentiality, and public capability pages.";
const url = `${SITE_URL}/privacy`;

export const metadata: Metadata = {
  title,
  description,
  ...pageSocialMetadata({
    title,
    description,
    url,
  }),
};

export default function PrivacyPage() {
  return (
    <LegalShell eyebrow="Legal" title="Privacy Policy" updated="Last updated: 26 December 2026">
      <p>
        This policy explains how {COMPANY.legalName}, trading as {COMPANY.tradingName} (ABN {COMPANY.abn},
        ACN {COMPANY.acn}), handles personal information. We aim to follow the Australian Privacy Principles
        published by the Office of the Australian Information Commissioner (OAIC).
      </p>

      <h2>Who we are</h2>
      <p>
        Anaxa prepares evidence-backed capability statements and related tender-readiness materials for
        Western Australian and Australian civil, earthmoving, trade, electrical, and engineering
        contractors. Paid work is offered as the Founding Client Offer for the first 3 clients, then as
        the standard package. Contact: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
      </p>

      <h2>What we collect</h2>
      <p>We collect personal information you choose to send us, including:</p>
      <ul>
        <li>Your name and email address</li>
        <li>Optional company, trade, WA location and phone details</li>
        <li>
          A website URL and/or capability statement PDF you upload for a Free 10-Min Scope Check, Founding
          Client Offer, or standard package
        </li>
        <li>
          If you do not yet have a website or capability statement, a short note of your trade and WA
          region
        </li>
        <li>Project, insurance, licence and HSEQ documents you later supply for a rebuild</li>
      </ul>
      <p>
        We do not ask for sensitive information unless it is needed for the work, such as licence or
        insurance details you want shown on a capability statement.
      </p>
      <p>
        anaxabids.com.au records cookieless, aggregate page-view and button-click counts (plus campaign
        UTM parameters) directly on its own server with no cookies, no IP address storage, and no
        third-party ad trackers.
      </p>

      <h2>How we use it</h2>
      <ul>
        <li>To complete a Free 10-Min Scope Check and reply to you</li>
        <li>
          To deliver a Founding Client Offer or standard-package capability statement, living page, or
          optional Always-Current Pass
        </li>
        <li>To keep records of the engagement, invoices and client sign-off</li>
        <li>To meet legal obligations</li>
      </ul>
      <p>We do not sell personal information. We do not use enquiry details for unrelated marketing lists.</p>

      <h2>AI-assisted drafting</h2>
      <p>
        Anaxa may use AI tools to help draft, structure or check wording. A person remains responsible for
        the delivered work. By sending source documents for a free check or paid rebuild, you consent to
        those documents being processed with AI assistance for that engagement. We do not use your private
        tender documents to train public models, and we do not publish private tender files. BidCheck AU
        assessments, including any complimentary Founding Client Offer assessment, are a separate product
        at bidcheck.au and are not Anaxa’s hosted capability-statement service.
      </p>

      <h2>Client confidentiality</h2>
      <p>
        Private tender documents, insurance schedules, referee contacts and unpublished project figures stay
        confidential. We use them only to deliver the agreed work, unless you ask us in writing to share
        them, or the law requires disclosure.
      </p>

      <h2>Private document retention and deletion</h2>
      <p>
        Private client uploads — including capability statement PDFs, website source files, insurance
        Certificates of Currency, licences, and project evidence — are used solely to complete your
        assessment or capability statement. They are stored privately, never published on this website, and
        never shared publicly.
      </p>
      <p>
        If you do not proceed after a free check or enquiry, we permanently delete those private uploads
        within 30 days. You may also ask us to delete them immediately by emailing{" "}
        <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>. We keep only the minimum records needed
        for a paid engagement, invoice, or legal obligation.
      </p>

      <h2>Public capability pages</h2>
      <p>
        A hosted living capability page, if you approve one, is a public verification page. It is kept
        separate from private tender documents. Only claims you have signed off may appear there. The
        Redbank Civil page on this website is an illustrative fictional composite, not a real client file.
      </p>

      <h2>Storage and overseas disclosure</h2>
      <p>
        Enquiry records are stored with our hosting and database providers. Some service providers may
        process data outside Australia. Where that happens, we take reasonable steps to use reputable
        providers and to limit the information to what the service needs.
      </p>

      <h2>Access, correction and complaints</h2>
      <p>
        You may ask to access or correct personal information we hold about you by emailing{" "}
        <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>. If you are not satisfied with our response,
        you may contact the OAIC at{" "}
        <a href="https://www.oaic.gov.au" target="_blank" rel="noreferrer">
          oaic.gov.au
        </a>
        .
      </p>

      <h2>Contact</h2>
      <p>
        {COMPANY.legalName}
        <br />
        ABN {COMPANY.abn} · ACN {COMPANY.acn}
        <br />
        <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
      </p>
    </LegalShell>
  );
}
