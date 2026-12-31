import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/portfolio",
        "/live/mardella-civil",
        "/live/banded-ridge-mining",
        "/live/vernier-mechanical",
      ],
    },
    sitemap: "https://anaxabids.com.au/sitemap.xml",
  };
}
