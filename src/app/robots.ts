import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/live/mardella-civil",
        "/live/banded-ridge-mining",
        "/live/vernier-mechanical",
        "/live/redbank-civil",
      ],
    },
    sitemap: "https://anaxabids.com.au/sitemap.xml",
  };
}
