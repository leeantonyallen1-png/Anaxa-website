import Link from "next/link";
import { COMPANY } from "@/lib/content";
import { FICTIONAL_NOTICE, type PortfolioContent } from "@/lib/portfolios";

function fontStack(name: string, fallback: string) {
  if (name === "Barlow Condensed") return `var(--font-barlow), ${fallback}`;
  if (name === "Plus Jakarta Sans") return `var(--font-jakarta), ${fallback}`;
  if (name === "Space Grotesk") return `var(--font-grotesk), ${fallback}`;
  if (name === "IBM Plex Sans") return `var(--font-plex), ${fallback}`;
  return `"${name}", ${fallback}`;
}

export function LivingPortfolio({ portfolio }: { portfolio: PortfolioContent }) {
  const { brand } = portfolio;
  return (
      <div
        className="living-portfolio"
        style={{
          ["--live-primary" as string]: brand.primary,
          ["--live-secondary" as string]: brand.secondary,
          ["--live-accent" as string]: brand.accent,
          ["--live-background" as string]: brand.background,
          ["--live-heading" as string]: fontStack(brand.headingFont, "Georgia, serif"),
          ["--live-body" as string]: fontStack(brand.bodyFont, '"Segoe UI", sans-serif'),
        }}
      >
        <div className="live-banner living-banner">
          <div className="wrap live-banner-inner">
            <p>{portfolio.fictionalNotice || FICTIONAL_NOTICE}</p>
            <p>Verified as at {portfolio.verifiedAsAt}</p>
          </div>
        </div>
        <section className="living-hero">
          <div className="wrap">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="living-logo" src={brand.logoSvgPath} alt="" />
            <p className="eyebrow">{brand.tone}</p>
            <h1>{portfolio.companyName}</h1>
            <p className="living-tagline">{portfolio.tagline}</p>
            <p>{portfolio.overview}</p>
          </div>
        </section>

        <section className="living-section">
          <div className="wrap">
            <h2>Capabilities</h2>
            <ul>
              {portfolio.capabilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="living-section living-alt">
          <div className="wrap">
            <h2>Insurance and evidence</h2>
            <div className="cred-grid">
              {portfolio.insurances.map((item) => (
                <article key={item.type} className="cred-card">
                  <h3>{item.type}</h3>
                  <p>
                    {item.amount} · {item.insurerDescriptor}
                  </p>
                  <p>Expires: {item.expiry}</p>
                  <p>{item.status}</p>
                </article>
              ))}
            </div>
            <div className="cred-grid">
              {portfolio.evidence.map((item) => (
                <article key={item.reference} className="cred-card">
                  <h3>{item.item}</h3>
                  <p>
                    {item.type} · {item.status}
                  </p>
                  <p>Expires: {item.expiry}</p>
                  <p>Reference: {item.reference}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="living-section">
          <div className="wrap">
            <h2>Safety</h2>
            <p>
              {portfolio.safety.period}: {portfolio.safety.hoursWorked} hours worked · {portfolio.safety.LTI} LTI · TRIFR{" "}
              {portfolio.safety.TRIFR}
            </p>
          </div>
        </section>

        <section className="living-section living-alt">
          <div className="wrap">
            <h2>Projects</h2>
            <div className="project-list">
              {portfolio.projects.map((project) => (
                <article key={project.title} className="project-card">
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.scope}</p>
                    <p className="project-meta">
                      {project.clientDescriptor} · {project.location} · {project.dates}
                    </p>
                    <ul>
                      {project.outcomes.map((outcome) => (
                        <li key={outcome}>{outcome}</li>
                      ))}
                    </ul>
                  </div>
                  <p className="value-badge">{project.value}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="living-section">
          <div className="wrap living-split">
            <div>
              <h2>People and workforce</h2>
              <p>
                {portfolio.workforce.total} people · {portfolio.workforce.breakdown}
              </p>
              <ul>
                {portfolio.people.map((person) => (
                  <li key={person.name}>
                    <strong>{person.name}</strong> · {person.role}
                    {person.note ? ` — ${person.note}` : ""}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2>Plant and competencies</h2>
              <ul>
                {portfolio.plant.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <ul>
                {portfolio.competencies.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="living-desk">
          <div className="wrap">
            {portfolio.contact.desk ? <p className="eyebrow">{portfolio.contact.desk}</p> : null}
            <h2>Estimating contact</h2>
            <p>
              {portfolio.contact.email} · {portfolio.contact.phone} · {portfolio.contact.location}
            </p>
            {portfolio.photos && portfolio.photos.length > 0 ? (
              <div className="living-photos">
                {portfolio.photos.slice(0, 4).map((src) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={src} src={src} alt="" />
                ))}
              </div>
            ) : null}
            {portfolio.photoCredits ? (
              <details className="photo-credits">
                <summary>Photo credits</summary>
                <pre>{portfolio.photoCredits}</pre>
              </details>
            ) : null}
            <p className="fictional-line">{FICTIONAL_NOTICE}</p>
            <p>
              Want a living capability page like this for your business? Founding Client Offer $1,500 for the first 3
              clients. {COMPANY.gstNote}.
            </p>
            <Link className="btn btn-ochre" href="/#pricing">
              See the Founding Client Offer
            </Link>
          </div>
        </section>
      </div>
  );
}
