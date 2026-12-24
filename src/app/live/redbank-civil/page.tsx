import type { Metadata } from "next";
import Link from "next/link";
import { LiveCompanion } from "@/components/LiveCompanion";
import { Logo } from "@/components/Logo";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Redbank Civil Living Capability Statement | Anaxa Demo",
  description:
    "Illustrative fictional composite live companion for Redbank Civil & Earthmoving, built by Anaxa from the same 2026 evidence pack.",
};

export default function RedbankLivePage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header live-header">
        <div className="wrap header-inner">
          <Link className="logo-link" href="/">
            <Logo tone="dark" />
            <span className="sr-only">Anaxa home</span>
          </Link>
          <Link className="live-back" href="/">
            ← Back to Anaxa
          </Link>
        </div>
      </header>
      <div className="live-banner">
        <div className="wrap live-banner-inner">
          <p>Illustrative Fictional Composite — Live Companion Demo built by Anaxa (same 2026 evidence pack)</p>
        </div>
      </div>
      <main id="main">
        <LiveCompanion />
      </main>
      <SiteFooter />
    </>
  );
}
