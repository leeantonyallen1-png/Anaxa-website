import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { FICTIONAL_NOTICE, listPortfolios, sectorLabel } from "@/lib/portfolios";
import { SITE_URL, pageSocialMetadata } from "@/lib/seo";

const title = "Capability statement portfolio | Anaxa";
const description =
  "Inspect fictional before-and-after capability statements and living credentials pages. Illustrative deliverables only — no real client data.";
const url = `${SITE_URL}/portfolio`;

export const metadata: Metadata = {
  title,
  description,
  ...pageSocialMetadata({ title, description, url }),
};

export default async function PortfolioIndexPage() {
  const portfolios = await listPortfolios();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <section className="hero seo-hero">
          <div className="wrap hero-copy">
            <p className="eyebrow ochre">Portfolio</p>
            <h1>See the work before you enquire.</h1>
            <p className="lede">
              These pages show how an evidence-backed capability statement and living credentials page are
              structured. Every specimen is fictional.
            </p>
          </div>
        </section>
        <section className="section">
          <div className="wrap">
            <p className="fictional-banner">{FICTIONAL_NOTICE}</p>
            <div className="portfolio-grid">
              {portfolios.map((item) => (
                <article key={item.slug} className="callout-card">
                  <p className="badge">{item.slug === "placeholder-demo" ? "Placeholder fixture" : sectorLabel(item.sectorKey)}</p>
                  <h2>{item.companyName}</h2>
                  <p>{item.tagline}</p>
                  <p className="gst-note">{item.fictionalNotice}</p>
                  <div className="hero-actions">
                    <Link className="btn btn-dark" href={`/portfolio/${item.slug}`}>
                      Inspect the documents
                    </Link>
                    <Link className="btn btn-ochre" href={`/live/${item.slug}`} data-track-event="cta_live_demo" data-track-label={`Living page ${item.slug}`}>
                      Open living page
                    </Link>
                  </div>
                </article>
              ))}
              <article className="callout-card">
                <p className="badge">Earlier specimen</p>
                <h2>Redbank Civil & Earthmoving</h2>
                <p>
                  The original fictional WA civil before-and-after, kept at its existing URL. Illustrative
                  composite, not a verified client case study.
                </p>
                <p className="gst-note">{FICTIONAL_NOTICE}</p>
                <div className="hero-actions">
                  <Link className="btn btn-dark" href="/live/redbank-civil" data-track-event="cta_live_demo" data-track-label="Redbank earlier specimen">
                    Open Redbank living demo
                  </Link>
                  <Link className="btn btn-ochre" href="/#before-after">
                    See the homepage before and after
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
