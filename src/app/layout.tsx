import type { Metadata } from "next";
import { Barlow, Barlow_Condensed, DM_Mono, IBM_Plex_Sans, Newsreader, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { AnalyticsTracker } from "@/components/AnalyticsTracker";
import { LegacyAssessmentRedirect } from "@/components/LegacyAssessmentRedirect";
import { HOME_DESCRIPTION, HOME_TITLE, SITE_URL, pageSocialMetadata } from "@/lib/seo";
import "./globals.css";

const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-plex",
});

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
  variable: "--font-barlow",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-jakarta",
});

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-grotesk",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
  variable: "--font-newsreader",
});

const barlowText = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-barlow-text",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-dm-mono",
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
  verification: {
    google: "GDYMt3uOiIvB71nrfjfzs4WmXjDlrn7lzZiDhyLa5hw",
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
      <body className={`${plex.variable} ${barlow.variable} ${jakarta.variable} ${grotesk.variable} ${newsreader.variable} ${barlowText.variable} ${dmMono.variable}`}>
        {children}
        <LegacyAssessmentRedirect />
        <AnalyticsTracker />
      </body>
    </html>
  );
}
