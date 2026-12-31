import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LivingPortfolio } from "@/components/LivingPortfolio";
import { Logo } from "@/components/Logo";
import { SiteFooter } from "@/components/SiteFooter";
import { FICTIONAL_NOTICE, listPortfolioSlugs, loadPortfolio } from "@/lib/portfolios";
import { SITE_URL, pageSocialMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const slugs = await listPortfolioSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const portfolio = await loadPortfolio(slug);
  if (!portfolio) return { title: "Living capability statement | Anaxa" };
  const title = `${portfolio.companyName} living credentials | Anaxa demo`;
  const description = `${portfolio.fictionalNotice}. Living capability statement demo for ${portfolio.companyName}.`;
  return {
    title,
    description,
    ...pageSocialMetadata({
      title,
      description,
      url: `${SITE_URL}/live/${portfolio.slug}`,
    }),
  };
}

export default async function LivePortfolioPage({ params }: PageProps) {
  const { slug } = await params;
  if (slug === "redbank-civil") notFound();
  const portfolio = await loadPortfolio(slug);
  if (!portfolio) notFound();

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
          <Link className="live-back" href={`/portfolio/${portfolio.slug}`}>
            ← Portfolio
          </Link>
        </div>
      </header>
      <main id="main">
        <p className="sr-only">{FICTIONAL_NOTICE}</p>
        <LivingPortfolio portfolio={portfolio} />
      </main>
      <SiteFooter />
    </>
  );
}
