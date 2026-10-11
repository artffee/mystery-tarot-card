import { getDeck, type Card } from "@/lib/cards";
import { cardImage } from "@/lib/card-art";
import type { GalleryCard } from "@/lib/gallery-filters";

export function galleryCards(items: Card[]): GalleryCard[] {
  return items.map(c => ({
    slug: c.slug, code: c.code, name: c.name, number: c.number, deck: c.deck,
    deckName: getDeck(c.deck)?.name || c.deck, suit: c.suit || "Special Cards",
    subtitle: c.subtitle, image: cardImage(c.code, c.image), thumbnail: c.thumbnail,
    keywords: c.keywords,
  }));
}
