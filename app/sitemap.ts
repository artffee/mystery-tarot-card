import type { MetadataRoute } from "next";
import { cards, decks } from "@/lib/cards";
import { productListings } from "@/lib/product-listings";
import { siteOrigin } from "@/lib/seo";

const publicPaths = [
  "/",
  "/pages/decks",
  "/pages/free-printable-cards",
  "/pages/reading",
  "/pages/info",
  "/collections/birthday",
  "/collections/events",
  "/collections/singles",
  "/products/birthday-story-gift",
  "/products/coloring-tarot",
  "/products/the-unwritten-card",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = new Set([
    ...publicPaths,
    ...Object.keys(productListings).map(slug => `/products/${slug}`),
    ...decks.map(deck => `/pages/deck/${deck.slug}`),
    ...cards.map(card => `/pages/card/${card.slug}`),
  ]);
  return Array.from(paths, path => ({ url: new URL(path, siteOrigin).href }));
}
