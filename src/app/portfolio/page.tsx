import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ImageCredits } from "@/components/ImageCredits";
import { PortfolioViewer } from "@/components/PortfolioViewer";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { pageThumbSrc, splitPagePngs } from "@/lib/portfolio-pages";
import { FICTIONAL_NOTICE, listPortfolios, sectorLabel } from "@/lib/portfolios";
import { SITE_URL, pageSocialMetadata } from "@/lib/seo";

const title = "Capability statement portfolio | Anaxa";
const description =
  "Inspect fictional before-and-after capability statements and living credentials pages. Illustrative deliverables only — no real client data.";
const url = `${SITE_URL}/portfolio`;

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title,
  description,
  ...pageSocialMetadata({ title, description, url }),
};

export default async function PortfolioIndexPage() {
  const portfolios = await listPortfolios();
  const redbankRegister = await readFile(path.join(process.cwd(), "public/photos/image-register.md"), "utf8");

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
              structured. Every specimen is a fictional demonstration. No real client data, endorsements or
              tender wins are shown.
            </p>
          </div>
        </section>
        <section className="section">
          <div className="wrap editorial-gallery">
            <p className="fictional-banner">{FICTIONAL_NOTICE}</p>
            {portfolios.map((item, index) => {
              const pages = splitPagePngs(item.files.pagePngs);
              const beforeThumb = pages.before[0] ? pageThumbSrc(pages.before[0]) : "";
              const afterThumb = pages.after[0] ? pageThumbSrc(pages.after[0]) : "";
              return (
                <article key={item.slug} className="editorial-specimen">
                  <p className="eyebrow">{sectorLabel(item.sectorKey)}</p>
                  <h2>{item.companyName}</h2>
                  <p className="section-copy">{item.tagline}</p>
                  {item.taglineSub ? <p className="section-copy">{item.taglineSub}</p> : null}
                  <p className="gst-note">{item.fictionalNotice}. Fictional demonstration — no implied endorsement.</p>
                  <div className="editorial-spreads">
                    <figure>
                      <Image
                        src={beforeThumb}
                        alt={`${item.companyName} before capability statement cover`}
                        width={420}
                        height={594}
                        sizes="(min-width: 900px) 420px, 92vw"
                        loading={index === 0 ? "eager" : "lazy"}
                      />
                      <figcaption>Before · page 1</figcaption>
                    </figure>
                    <figure>
                      <Image
                        src={afterThumb}
                        alt={`${item.companyName} after capability statement cover`}
                        width={420}
                        height={594}
                        sizes="(min-width: 900px) 420px, 92vw"
                        loading={index === 0 ? "eager" : "lazy"}
                      />
                      <figcaption>After · page 1</figcaption>
                    </figure>
                  </div>
                  <div className="editorial-improvements">
                    <h3>Three procurement improvements</h3>
                    {item.improvements.map((improvement, improvementIndex) => (
                      <article key={improvement.title}>
                        <h4>
                          {improvementIndex + 1}. {improvement.title}
                        </h4>
                        <p>
                          <strong>Before.</strong> {improvement.before}
                        </p>
                        <p>
                          <strong>After.</strong> {improvement.after}
                        </p>
                        <p>
                          <strong>Why procurement cares.</strong> {improvement.whyProcurementCares}
                        </p>
                      </article>
                    ))}
                  </div>
                  <PortfolioViewer portfolio={item} />
                  <div className="hero-actions">
                    <Link className="btn btn-dark" href={`/portfolio/${item.slug}`}>
                      Open the full document page
                    </Link>
                    <Link
                      className="btn btn-ochre"
                      href={`/live/${item.slug}`}
                      data-track-event="cta_live_demo"
                      data-track-label={`Living page ${item.slug}`}
                    >
                      Open living page
                    </Link>
                  </div>
                </article>
              );
            })}
            <article className="editorial-specimen">
              <p className="eyebrow">Earlier specimen</p>
              <h2>Redbank Civil & Earthmoving</h2>
              <p className="section-copy">
                The original fictional WA civil before-and-after, kept at its existing URL. Illustrative
                composite, not a verified client case study.
              </p>
              <p className="gst-note">{FICTIONAL_NOTICE}</p>
              <div className="editorial-spreads">
                <figure>
                  <Image
                    src="/before-1.png"
                    alt="Redbank Civil before capability statement cover"
                    width={900}
                    height={1270}
                    sizes="(min-width: 900px) 420px, 92vw"
                    loading="lazy"
                  />
                  <figcaption>Before · page 1</figcaption>
                </figure>
                <figure>
                  <Image
                    src="/after-1.png"
                    alt="Redbank Civil after capability statement cover"
                    width={900}
                    height={1270}
                    sizes="(min-width: 900px) 420px, 92vw"
                    loading="lazy"
                  />
                  <figcaption>After · page 1</figcaption>
                </figure>
              </div>
              <div className="hero-actions">
                <Link className="btn btn-dark" href="/live/redbank-civil" data-track-event="cta_live_demo" data-track-label="Redbank earlier specimen">
                  Open Redbank living demo
                </Link>
              </div>
            </article>
          </div>
        </section>
        <div className="wrap image-credits-foot">
          <details className="image-credits">
            <summary>Image credits</summary>
            {portfolios.map((item) =>
              item.imageRegister ? (
                <ImageCredits key={item.slug} register={item.imageRegister} label={item.shortName || item.companyName} nested />
              ) : null,
            )}
            <ImageCredits register={redbankRegister} label="Redbank Civil" nested />
          </details>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
