import type { Metadata } from "next";
import Link from "next/link";
import { LiveCompanion } from "@/components/LiveCompanion";
import { Logo } from "@/components/Logo";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE_URL, pageSocialMetadata } from "@/lib/seo";

const title = "Redbank Civil Living Capability Statement | Anaxa Demo";
const description =
  "Illustrative fictional composite live companion for Redbank Civil & Earthmoving, built by Anaxa from the same 2026 evidence pack.";
const ogTitle = "Redbank Civil before and after | Anaxa demo";
const ogDescription =
  "Fictional WA civil example. Same evidence pack, before and after, plus the live verification page.";
const url = `${SITE_URL}/live/redbank-civil`;

export const metadata: Metadata = {
  title,
  description,
  ...pageSocialMetadata({
    title: ogTitle,
    description: ogDescription,
    url,
  }),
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
            ← Anaxa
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
