import Link from "next/link";
import { COMPANY } from "@/lib/content";
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <Link className="footer-brand" href="/">
          <Logo tone="dark" />
        </Link>
        <p>
          <strong>Anaxa</strong> — Registered business name of {COMPANY.legalName}
        </p>
        <p>
          ABN {COMPANY.abn} · ACN {COMPANY.acn} · Perth, WA 6149
        </p>
        <p>
          <a href={COMPANY.site}>anaxabids.com.au</a> ·{" "}
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
        </p>
        <nav className="footer-links" aria-label="Site">
          <Link href="/readiness-check">Capability Readiness Check</Link>
          <Link href="/portfolio">Portfolio</Link>
          <Link href="/civil-earthmoving-capability-statement">
            Civil & Earthmoving Capability Statements (WA)
          </Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </nav>
      </div>
    </footer>
  );
}
