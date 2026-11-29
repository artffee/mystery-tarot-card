import type { Metadata } from "next";

export const siteName = "Mystery Tarot Card";
export const siteOrigin = "https://mysterytarotcard.com";

const defaultImage = {
  url: "/images/sealed-envelope.webp",
  alt: "Mystery Tarot Card artwork and a sealed envelope",
};

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  image = defaultImage,
): Metadata {
  const url = new URL(path, siteOrigin).href;
  const socialTitle = `${title} | ${siteName}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName, url, title: socialTitle, description, images: [image] },
    twitter: { card: "summary_large_image", title: socialTitle, description, images: [image] },
  };
}
