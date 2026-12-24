"use client";

import { useState } from "react";
import { Logo } from "./Logo";

const LINKS = [
  { href: "#before-after", label: "Before & After" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#pricing", label: "Pricing" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="logo-link" href="#top" onClick={() => setOpen(false)}>
          <Logo tone="dark" />
          <span className="sr-only">Anaxa home</span>
        </a>
        <nav className="nav-desktop" aria-label="Primary">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="btn btn-ochre header-cta" href="#assessment">
          Free 10-Min Check
        </a>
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
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a className="btn btn-ochre" href="#assessment" onClick={() => setOpen(false)}>
            Free 10-Min Check
          </a>
        </nav>
      ) : null}
    </header>
  );
}
