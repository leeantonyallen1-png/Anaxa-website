import Link from "next/link";
import { AfterPageViewer } from "@/components/AfterPageViewer";
import { ImageCredits } from "@/components/ImageCredits";
import { COMPANY } from "@/lib/content";
import { FICTIONAL_NOTICE, portfolioFontStack, type PortfolioContent } from "@/lib/portfolios";

function Wordmark({ portfolio }: { portfolio: PortfolioContent }) {
  const { brand } = portfolio;
  if (brand.logoMode === "svg") {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img className="living-logo" src={brand.logoSvgPath} alt={portfolio.companyName} />
    );
  }
  const showMark = Boolean(brand.logoSvgPath) && portfolio.identity !== "banded";
  return (
    <div className="living-wordmark">
      {showMark ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="living-mark" src={brand.logoSvgPath} alt="" />
      ) : null}
      <div>
        <p className="living-wordmark-name">{brand.wordmark || portfolio.shortName || portfolio.companyName}</p>
        {brand.wordmarkSub ? <p className="living-wordmark-sub">{brand.wordmarkSub}</p> : null}
      </div>
    </div>
  );
}

export function LivingPortfolio({ portfolio }: { portfolio: PortfolioContent }) {
  const { brand } = portfolio;
  const identity = portfolio.identity || portfolio.slug;
  return (
    <div
      className={`living-portfolio living-${identity}`}
      style={{
        ["--live-primary" as string]: brand.primary,
        ["--live-secondary" as string]: brand.secondary,
        ["--live-accent" as string]: brand.accent,
        ["--live-background" as string]: brand.background,
        ["--live-heading" as string]: portfolioFontStack(brand.headingFont, "Georgia, serif"),
        ["--live-body" as string]: portfolioFontStack(brand.bodyFont, '"Segoe UI", sans-serif'),
        ["--live-data" as string]: portfolioFontStack(brand.dataFont || brand.bodyFont, "ui-monospace, monospace"),
      }}
    >
      <div className="live-banner living-banner">
        <div className="wrap live-banner-inner">
          <p>{portfolio.fictionalNotice || FICTIONAL_NOTICE}</p>
          <p>Fictional demo — example of how a verified-as-at date appears: {portfolio.verifiedAsAt}</p>
        </div>
      </div>

      <section className="living-hero">
        <div className={`wrap${identity === "banded" ? " living-hero-split" : ""}`}>
          <div>
            <Wordmark portfolio={portfolio} />
            <p className="living-kicker">Fictional demonstration · {portfolio.companyName}</p>
            <h1>{portfolio.tagline}</h1>
            {portfolio.taglineSub ? <p className="living-subline">{portfolio.taglineSub}</p> : null}
            <p className="living-overview">{portfolio.overview}</p>
            {portfolio.abn || portfolio.acn ? (
              <p className="living-ids">
                {portfolio.abn}
                {portfolio.abn && portfolio.acn ? " · " : ""}
                {portfolio.acn}
              </p>
            ) : null}
          </div>
          {identity === "banded" ? (
            <figure className="living-hero-cover">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/portfolios/banded-ridge-mining/photos/cover-wa-openpit.jpg"
                alt="Illustrative WA open-pit photography used on the Banded Ridge cover"
              />
              <figcaption>
                Illustrative WA open-pit photography (Wikimedia Commons,{" "}
                <a href="https://creativecommons.org/licenses/by-sa/4.0/" rel="noreferrer">
                  CC BY-SA 4.0
                </a>
                , Alexey V. Kurochkin) — no real client site depicted.
              </figcaption>
            </figure>
          ) : null}
        </div>
      </section>

      <section className="living-section">
        <div className="wrap">
          <h2>Insurance</h2>
          <dl className="living-ledger">
            {portfolio.insurances.map((item) => (
              <div key={item.type} className="living-ledger-row">
                <dt>{item.type}</dt>
                <dd>
                  {item.amount} · {item.insurerDescriptor}
                  <span>
                    Expires {item.expiry} · {item.status}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="living-section living-alt">
        <div className="wrap">
          <h2>Safety</h2>
          <p className="living-safety">
            {portfolio.safety.period}: {portfolio.safety.hoursWorked} hours worked, {portfolio.safety.LTI} LTI
            {portfolio.safety.MTI ? `, ${portfolio.safety.MTI} MTI` : ""}
            {portfolio.safety.RWI ? `, ${portfolio.safety.RWI} RWI` : ""}, TRIFR {portfolio.safety.TRIFR}.
          </p>
          {portfolio.safety.note ? <p>{portfolio.safety.note}</p> : null}
        </div>
      </section>

      <section className="living-section">
        <div className="wrap">
          <h2>Projects</h2>
          <div className="living-projects">
            {portfolio.projects.map((project) => (
              <article key={project.title} className="living-project">
                <h3>{project.title}</h3>
                <p className="living-project-meta">
                  {project.value} · {project.dates} · {project.location}
                </p>
                <p>{project.clientDescriptor}</p>
                <p>{project.scope}</p>
                <ul>
                  {project.outcomes.map((outcome) => (
                    <li key={outcome}>{outcome}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="living-section living-alt">
        <div className="wrap living-split">
          <div>
            <h2>People and workforce</h2>
            <p>
              {portfolio.workforce.total} people. {portfolio.workforce.breakdown}.
            </p>
            {portfolio.workforce.note ? <p>{portfolio.workforce.note}</p> : null}
            <ul className="living-plain-list">
              {portfolio.people.map((person) => (
                <li key={person.name}>
                  <strong>{person.name}</strong> · {person.role}
                  {person.note ? ` — ${person.note}` : ""}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Plant</h2>
            <ul className="living-plain-list">
              {portfolio.plant.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h2>Competencies</h2>
            <ul className="living-plain-list">
              {portfolio.competencies.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="living-section">
        <div className="wrap">
          <h2>Evidence register</h2>
          <dl className="living-ledger">
            {portfolio.evidence.map((item) => (
              <div key={item.reference} className="living-ledger-row">
                <dt>{item.item}</dt>
                <dd>
                  {item.type} · {item.status}
                  <span>
                    Expires {item.expiry} · {item.reference}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="living-section living-alt">
        <div className="wrap">
          <h2>The six-page statement</h2>
          <p>Page through the rebuilt after document. On a phone, each page is sized to stay readable.</p>
          <AfterPageViewer portfolio={portfolio} />
          <div className="download-row">
            <a className="btn btn-dark" href={portfolio.files.afterPdf} download data-track-event="cta_pdf_download" data-track-label={`Download after PDF ${portfolio.slug}`}>
              Download after PDF
            </a>
            <a className="btn btn-ochre" href={portfolio.files.masterZip} download>
              Download editable master
            </a>
          </div>
        </div>
      </section>

      <section className="living-desk">
        <div className="wrap">
          {portfolio.contact.desk ? <p>{portfolio.contact.desk}</p> : null}
          <h2>Contact</h2>
          <p>
            {portfolio.contact.email} · {portfolio.contact.phone}
          </p>
          <p>{portfolio.contact.location}</p>
          <p className="fictional-line">{FICTIONAL_NOTICE}</p>
          <p>
            Want a living capability page like this for your business? Founding Client Offer $995 for the first 3
            clients. Payment details are issued after a place is reserved. {COMPANY.gstNote}.
          </p>
          <Link className="btn btn-ochre" href="/#pricing">
            See the Founding Client Offer
          </Link>
        </div>
      </section>
      {portfolio.imageRegister ? (
        <div className="wrap image-credits-foot">
          <ImageCredits register={portfolio.imageRegister} />
        </div>
      ) : null}
    </div>
  );
}
