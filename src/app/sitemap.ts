import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://anaxabids.com.au/" },
    { url: "https://anaxabids.com.au/readiness-check" },
    { url: "https://anaxabids.com.au/civil-earthmoving-capability-statement" },
    { url: "https://anaxabids.com.au/live/redbank-civil" },
    { url: "https://anaxabids.com.au/terms" },
    { url: "https://anaxabids.com.au/privacy" },
  ];
}
