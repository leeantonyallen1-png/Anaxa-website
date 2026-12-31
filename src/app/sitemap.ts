import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://anaxabids.com.au/" },
    { url: "https://anaxabids.com.au/readiness-check" },
    { url: "https://anaxabids.com.au/portfolio" },
    { url: "https://anaxabids.com.au/portfolio/mardella-civil" },
    { url: "https://anaxabids.com.au/portfolio/banded-ridge-mining" },
    { url: "https://anaxabids.com.au/portfolio/vernier-mechanical" },
    { url: "https://anaxabids.com.au/civil-earthmoving-capability-statement" },
    { url: "https://anaxabids.com.au/live/redbank-civil" },
    { url: "https://anaxabids.com.au/terms" },
    { url: "https://anaxabids.com.au/privacy" },
  ];
}
