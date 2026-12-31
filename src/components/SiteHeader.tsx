"use client";

import { useState } from "react";
import { Logo } from "./Logo";
import { UtmLink } from "./UtmLink";

const LINKS = [
  { href: "/readiness-check", label: "Readiness Check" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#pricing", label: "Pricing" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <UtmLink className="logo-link" href="/" onClick={() => setOpen(false)}>
          <Logo tone="dark" />
          <span className="sr-only">Anaxa home</span>
        </UtmLink>
        <nav className="nav-desktop" aria-label="Primary">
          {LINKS.map((link) => (
            <UtmLink key={link.href} href={link.href}>
              {link.label}
            </UtmLink>
          ))}
        </nav>
        <UtmLink
          className="btn btn-ochre header-cta"
          href="/#assessment"
          data-track-event="cta_start_statement"
          data-track-label="Start my capability statement"
        >
          Start my capability statement
        </UtmLink>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span />
          <span />
        </button>
      </div>
      {open ? (
        <nav id="mobile-nav" className="nav-mobile" aria-label="Mobile">
          {LINKS.map((link) => (
            <UtmLink key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </UtmLink>
          ))}
          <UtmLink
            className="btn btn-ochre"
            href="/#assessment"
            onClick={() => setOpen(false)}
            data-track-event="cta_start_statement"
            data-track-label="Start my capability statement"
          >
            Start my capability statement
          </UtmLink>
          <UtmLink
            href="/readiness-check"
            onClick={() => setOpen(false)}
            data-track-event="cta_free_scope_check"
            data-track-label="Free Capability Readiness Check"
          >
            Free readiness check
          </UtmLink>
        </nav>
      ) : null}
    </header>
  );
}
