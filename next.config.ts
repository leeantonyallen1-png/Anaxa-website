import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@electric-sql/pglite", "pg"],
  async redirects() {
    return [
      {
        source: "/",
        has: [{ type: "host", value: "www.anaxabids.com.au" }],
        destination: "https://anaxabids.com.au/",
        statusCode: 301,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.anaxabids.com.au" }],
        destination: "https://anaxabids.com.au/:path*",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
