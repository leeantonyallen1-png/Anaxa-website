import type { Metadata } from "next";
import { LegalShell } from "@/components/LegalShell";
import { COMPANY, PILOT_TERMS } from "@/lib/content";
import { SITE_URL, pageSocialMetadata } from "@/lib/seo";

const title = "Service & Pilot Terms | Anaxa";
const description =
  "Plain-English Anaxa service and pilot terms covering fixed-price scope, deposits, delivery, cancellation, hosting, and the Always-Current Pass.";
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
    <LegalShell eyebrow="Legal" title="Service & Pilot Terms" updated="Last updated: 24 December 2026">
      <p>
        These terms apply to Anaxa capability-statement work supplied by {COMPANY.legalName} (ABN{" "}
        {COMPANY.abn}, ACN {COMPANY.acn}). By booking a paid pilot, standard rebuild, or Always-Current
        Pass, you agree to them.
      </p>

      <h2>Fixed-price scope</h2>
      <p>
        Paid work is a fixed-price capability statement rebuild unless we agree otherwise in writing. The
        current rates are $1,500 for a paid pilot (first 3 WA spots) and $1,750 for the standard rebuild.{" "}
        {PILOT_TERMS.bidcheckPilot} {COMPANY.gstNote}. The free 10-minute check is buyer-side feedback,
        not a free redesign.
      </p>

      <h2>Payment split</h2>
      <p>{PILOT_TERMS.payment}</p>
      <p>
        Paid engagements are 50% deposit to start and 50% on delivery. The paid pilot deposit is $750 and
        the balance is $750, due on final delivery, unless we agree a different written schedule. Standard
        rebuilds follow the same 50/50 split on the agreed fixed price.
      </p>

      <h2>Delivery timeframe</h2>
      <p>{PILOT_TERMS.delivery}</p>
      <p>
        The delivery clock starts when we have complete inputs: the discovery interview, current capability
        materials, and the credential, insurance, project and HSEQ evidence needed for the agreed pages.
        Incomplete packs pause the clock until the missing items arrive.
      </p>

      <h2>Cancellation and refund</h2>
      <p>{PILOT_TERMS.cancellation}</p>

      <h2>Insufficient evidence</h2>
      <p>{PILOT_TERMS.insufficientEvidence}</p>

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
        is not panel membership.
      </p>

      <h2>Initial hosted page inclusion</h2>
      <p>{PILOT_TERMS.hosting}</p>
      <p>
        The included hosted Living Capability Statement page is the live verification URL opened by the QR
        code on the delivered statement. The optional Always-Current Pass is a separate monthly service if
        you want ongoing refreshes after, or during, that included period. {PILOT_TERMS.passCancellation}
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
        {PILOT_TERMS.passCancellation} This $79/mo Anaxa pass is separate from BidCheck AU’s $99/mo
        unlimited tender-scan plan. {PILOT_TERMS.bidcheckPilot}
      </p>

      <h2>If Always-Current stops</h2>
      <p>{PILOT_TERMS.fallback}</p>

      <h2>Intellectual property</h2>
      <p>
        After full payment, you own the delivered capability statement PDF and editable master for your
        business use. Anaxa may show anonymised process examples only with your written consent. The Redbank
        Civil specimen on this site is fictional.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
      </p>
    </LegalShell>
  );
}
