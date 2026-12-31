import type { Metadata } from "next";

export const SITE_URL = "https://anaxabids.com.au";
export const OG_IMAGE_URL = "https://anaxabids.com.au/og.jpg";

export const HOME_TITLE = "Would your capability statement get you shortlisted? | Anaxa";
export const HOME_DESCRIPTION =
  "Evidence-backed capability statements for Australian trade, civil, mining-services and industrial subcontractors. Free readiness check, demo portfolios, Founding Client Offer.";

export const OG_IMAGE = {
  url: OG_IMAGE_URL,
  width: 1200,
  height: 630,
  alt: "Anaxa capability statements for WA subcontractors",
  type: "image/jpeg",
} as const;

export function pageSocialMetadata({
  title,
  description,
  url,
}: {
  title: string;
  description: string;
  url?: string;
}): Pick<Metadata, "alternates" | "openGraph" | "twitter"> {
  return {
    ...(url
      ? {
          alternates: {
            canonical: url,
          },
        }
      : {}),
    openGraph: {
      title,
      description,
      ...(url ? { url } : {}),
      type: "website",
      siteName: "Anaxa",
      locale: "en_AU",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE_URL],
    },
  };
}
