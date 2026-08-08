import type { Metadata } from "next";

import { getSiteSettings } from "@/sanity/lib/content";
import { urlForImage } from "@/sanity/lib/image";
import "../globals.css";

// The Studio lives under app/(studio) with its own root layout, so the
// marketing stylesheet below never reaches it.
export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  const ogImage = urlForImage(settings.ogImage)?.width(1200).height(630).fit("crop").url();

  return {
    metadataBase: siteUrl ? new URL(siteUrl) : undefined,
    title: settings.seoTitle,
    description: settings.seoDescription,
    alternates: siteUrl ? { canonical: "/" } : undefined,
    openGraph: {
      title: settings.seoTitle,
      description: settings.seoDescription,
      type: "website",
      url: siteUrl,
      images: ogImage
        ? [{ url: ogImage, width: 1200, height: 630, alt: settings.ogImage?.alt ?? settings.seoTitle }]
        : undefined,
    },
    twitter: {
      card: ogImage ? "summary_large_image" : "summary",
      title: settings.seoTitle,
      description: settings.seoDescription,
      images: ogImage ? [ogImage] : undefined,
    },
  };
}

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
