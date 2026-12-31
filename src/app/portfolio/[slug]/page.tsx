import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ImageCredits } from "@/components/ImageCredits";
import { PortfolioViewer } from "@/components/PortfolioViewer";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { FICTIONAL_NOTICE, loadPortfolio, sectorLabel } from "@/lib/portfolios";
import { SITE_URL, pageSocialMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const portfolio = await loadPortfolio(slug);
  if (!portfolio) return { title: "Portfolio | Anaxa" };
  const title = `${portfolio.companyName} capability statement | Anaxa portfolio`;
  const description = `${portfolio.fictionalNotice}. ${portfolio.tagline}${portfolio.taglineSub ? ` ${portfolio.taglineSub}` : ""}`;
  return {
    title,
    description,
    ...pageSocialMetadata({
      title,
      description,
      url: `${SITE_URL}/portfolio/${portfolio.slug}`,
    }),
  };
}

export default async function PortfolioDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const portfolio = await loadPortfolio(slug);
  if (!portfolio) notFound();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <section className="section">
          <div className="wrap">
            <p className="fictional-banner">{portfolio.fictionalNotice || FICTIONAL_NOTICE}</p>
            <p className="eyebrow">{sectorLabel(portfolio.sectorKey)}</p>
            <h1>{portfolio.companyName}</h1>
            <p className="section-copy">{portfolio.overview}</p>
            <p className="gst-note">Fictional demonstration — no real client data, endorsements or tender wins.</p>
            <div className="hero-actions">
              <Link className="btn btn-ochre" href={`/live/${portfolio.slug}`} data-track-event="cta_live_demo" data-track-label={`Living page ${portfolio.slug}`}>
                Open living credentials page
              </Link>
              <Link className="btn btn-dark" href="/readiness-check">
                Take the readiness check
              </Link>
            </div>
          </div>
        </section>

        <section className="section section-stone">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">Full documents</p>
              <h2>Inspect every page, before and after</h2>
              <p className="section-copy">
                Page through the before and after documents, compare them side by side, zoom on a phone, or download
                the files.
              </p>
            </div>
            <PortfolioViewer portfolio={portfolio} />
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">Three improvements</p>
              <h2>What changed, and why procurement cares</h2>
            </div>
            <div className="editorial-improvements">
              {portfolio.improvements.map((item, index) => (
                <article key={item.title}>
                  <h3>
                    {index + 1}. {item.title}
                  </h3>
                  <p>
                    <strong>Before.</strong> {item.before}
                  </p>
                  <p>
                    <strong>After.</strong> {item.after}
                  </p>
                  <p>
                    <strong>Why procurement cares.</strong> {item.whyProcurementCares}
                  </p>
                </article>
              ))}
            </div>
            <p className="fictional-banner">{FICTIONAL_NOTICE}</p>
          </div>
        </section>
        {portfolio.imageRegister ? (
          <div className="wrap image-credits-foot">
            <ImageCredits register={portfolio.imageRegister} />
          </div>
        ) : null}
      </main>
      <SiteFooter />
    </>
  );
}
