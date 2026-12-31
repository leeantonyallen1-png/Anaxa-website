import type { MetadataRoute } from "next";
import { listPortfolioSlugs } from "@/lib/portfolios";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await listPortfolioSlugs();
  return [
    { url: "https://anaxabids.com.au/" },
    { url: "https://anaxabids.com.au/readiness-check" },
    { url: "https://anaxabids.com.au/portfolio" },
    ...slugs.map((slug) => ({ url: `https://anaxabids.com.au/portfolio/${slug}` })),
    { url: "https://anaxabids.com.au/civil-earthmoving-capability-statement" },
    { url: "https://anaxabids.com.au/live/redbank-civil" },
    ...slugs.map((slug) => ({ url: `https://anaxabids.com.au/live/${slug}` })),
    { url: "https://anaxabids.com.au/terms" },
    { url: "https://anaxabids.com.au/privacy" },
  ];
}
