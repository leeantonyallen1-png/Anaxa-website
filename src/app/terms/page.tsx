import type { Metadata } from "next";
import { LegalShell } from "@/components/LegalShell";
import { COMPANY, OFFER_TERMS } from "@/lib/content";
import { SITE_URL, pageSocialMetadata } from "@/lib/seo";

const title = "Service & Founding Client Terms | Anaxa";
const description =
  "Plain-English Anaxa service and Founding Client Offer terms covering fixed-price scope, deposits, delivery, cancellation, hosting, and the Always-Current Pass.";
const url = `${SITE_URL}/terms`;

export const metadata: Metadata = {
  title,
  description,
  ...pageSocialMetadata({
    title,
    description,
    url,
  }),
};

export default function TermsPage() {
  return (
    <LegalShell
      eyebrow="Legal"
      title="Service & Founding Client Terms"
      updated="Last updated: 26 December 2026"
    >
      <p>
        These terms apply to Anaxa capability-statement work supplied by {COMPANY.legalName} (ABN{" "}
        {COMPANY.abn}, ACN {COMPANY.acn}). By booking the Founding Client Offer, the standard package, or
        the Always-Current Pass, you agree to them.
      </p>

      <h2>Fixed-price scope</h2>
      <p>
        Paid work is a fixed-price capability statement rebuild unless we agree otherwise in writing. The
        current rates are $995 AUD for the Founding Client Offer (first 3 clients) and $1,250 AUD for the
        standard package thereafter. {OFFER_TERMS.bidcheckFounding} {COMPANY.gstNote}. The free
        readiness check scores the statement you send with tenders. It is not a free redesign.
      </p>
      <p>
        The Founding Client Offer includes a full 4–6 page capability statement PDF plus editable master,
        3–4 evidence-backed case studies, 1 revision round, a Tender-Readiness Gap Checklist, 12 months
        hosted Living Capability Statement page, and 1 complimentary BidCheck AU assessment at{" "}
        <a href={COMPANY.bidcheck} target="_blank" rel="noreferrer">
          https://bidcheck.au
        </a>
        . The standard package includes the same rebuild deliverables. The complimentary BidCheck AU
        assessment is not bundled by default in the $1,250 standard package.
      </p>

      <h2>Payment split</h2>
      <p>{OFFER_TERMS.payment}</p>
      <p>
        Payment details are issued after a place is reserved. The Founding Client Offer deposit is
        $497.50 and the balance is $497.50, due on final delivery before handover of the final files and
        hosting, unless we agree a different written schedule. {OFFER_TERMS.standardPayment}
      </p>

      <h2>Delivery timeframe</h2>
      <p>{OFFER_TERMS.delivery}</p>
      <p>
        The delivery clock starts when we have complete inputs: the discovery interview, current capability
        materials, and the credential, insurance, project and HSEQ evidence needed for the agreed pages.
        Incomplete packs pause the clock until the missing items arrive.
      </p>

      <h2>Cancellation and refund</h2>
      <p>{OFFER_TERMS.cancellation}</p>

      <h2>Insufficient evidence</h2>
      <p>{OFFER_TERMS.insufficientEvidence}</p>

      <h2>Revisions</h2>
      <p>
        Each rebuild includes 1 consolidated revision round. Extra rounds, new pages, or a change of scope
        are quoted separately.
      </p>

      <h2>Client sign-off</h2>
      <p>
        You must review and sign off every factual, licence, insurance, project and HSEQ claim before
        delivery is treated as final. Anaxa will not invent credentials. If a supporting document is
        missing, the item is flagged as a gap or shown as client-supplied until evidence is provided.
      </p>

      <h2>Procurement screening disclaimer</h2>
      <p>
        A capability statement supports initial procurement screening. It is not formal prequalification,
        Main Roads WA or WALGA panel membership, or a guarantee of tender invitations. Portal registration
        is not panel membership. Anaxa does not promise tender wins.
      </p>

      <h2>Initial hosted page inclusion</h2>
      <p>{OFFER_TERMS.hosting}</p>
      <p>
        The included hosted Living Capability Statement page is the live verification URL opened by the QR
        code on the delivered statement. The optional Always-Current Pass is a separate monthly service if
        you want ongoing refreshes after, or during, that included period. There is no forced recurring
        plan. {OFFER_TERMS.passCancellation}
      </p>

      <h2>Always-Current Pass</h2>
      <p>The optional Always-Current Pass is a monthly hosted service that includes:</p>
      <ul>
        <li>A hosted live verification URL</li>
        <li>Quarterly Certificate of Currency, ISO, safety-stat and project refreshes</li>
        <li>A 1-click estimator pre-qual copy block</li>
      </ul>
      <p>
        The pass is a flat $79/mo. {COMPANY.gstNote}. There is no lock-in. You may cancel
        anytime; cancellation takes effect at the end of the current monthly period.{" "}
        {OFFER_TERMS.passCancellation} {OFFER_TERMS.bidcheckDistinct} {OFFER_TERMS.bidcheckFounding}
      </p>

      <h2>If Always-Current stops</h2>
      <p>{OFFER_TERMS.fallback}</p>

      <h2>Intellectual property</h2>
      <p>
        After full payment, you own the delivered capability statement PDF and editable master for your
        business use. Anaxa may show anonymised process examples only with your written consent. The Redbank
        Civil specimen on this site is a fictional demo, not a verified client case study.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
      </p>
    </LegalShell>
  );
}
