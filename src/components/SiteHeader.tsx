"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "./Logo";

const LINKS = [
  { href: "/#before-after", label: "Before & After" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#pricing", label: "Pricing" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link className="logo-link" href="/" onClick={() => setOpen(false)}>
          <Logo tone="dark" />
          <span className="sr-only">Anaxa home</span>
        </Link>
        <nav className="nav-desktop" aria-label="Primary">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          className="btn btn-ochre header-cta"
          href="/#assessment"
          data-track-event="cta_start_statement"
          data-track-label="Start my capability statement"
        >
          Start my capability statement
        </Link>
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
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
          <Link
            className="btn btn-ochre"
            href="/#assessment"
            onClick={() => setOpen(false)}
            data-track-event="cta_start_statement"
            data-track-label="Start my capability statement"
          >
            Start my capability statement
          </Link>
          <Link
            href="/#scope-check"
            onClick={() => setOpen(false)}
            data-track-event="cta_free_scope_check"
            data-track-label="Free 10-Min Scope Check"
          >
            Free 10-Min Scope Check
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
