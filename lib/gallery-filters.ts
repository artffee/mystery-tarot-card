export type GalleryCard = {
  slug: string; code: string; name: string; number: string; deck: string; deckName: string;
  suit: string; subtitle?: string; image?: string; thumbnail?: string; keywords: string[];
};

export function filterGalleryCards(items: GalleryCard[], query: string, deck: string, suit: string) {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return items.filter(card => {
    if (deck !== "all" && card.deck !== deck) return false;
    if (suit !== "all" && card.suit !== suit) return false;
    const text = `${card.name} ${card.number} ${card.deckName} ${card.suit} ${card.subtitle || ""} ${card.keywords.join(" ")}`.toLowerCase();
    return words.every(word => text.includes(word));
  });
}
