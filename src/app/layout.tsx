import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import { HOME_DESCRIPTION, HOME_TITLE, SITE_URL, pageSocialMetadata } from "@/lib/seo";
import "./globals.css";

const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-plex",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "32x32" },
    ],
    apple: "/apple-touch-icon.png",
  },
  ...pageSocialMetadata({
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  }),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AU">
      <body className={plex.variable}>{children}</body>
    </html>
  );
}
