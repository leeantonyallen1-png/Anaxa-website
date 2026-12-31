import type { Metadata } from "next";
import { ReadinessCheck } from "@/components/ReadinessCheck";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { listPortfolios, portfolioForSector } from "@/lib/portfolios";
import { SITE_URL, pageSocialMetadata } from "@/lib/seo";

const title = "Capability Readiness Check | Anaxa";
const description =
  "Free 3-minute check for Australian subcontractors. See whether your capability statement would survive procurement screening, with the three weaknesses that matter most.";
const url = `${SITE_URL}/readiness-check`;

export const metadata: Metadata = {
  title,
  description,
  ...pageSocialMetadata({ title, description, url }),
};

export default async function ReadinessCheckPage() {
  const portfolios = await listPortfolios();
  const recommended = portfolioForSector("civil-earthworks", portfolios);
  const portfolioHref = recommended ? `/portfolio/${recommended.slug}` : "/portfolio";

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="section">
        <div className="wrap readiness-wrap">
          <ReadinessCheck portfolioHref={portfolioHref} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
