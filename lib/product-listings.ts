type ProductListing = { title: string; description: string };

export const productListings: Partial<Record<string, ProductListing>> = {
  "mystery-tarot-club": {
    title: "The Mystery Club",
    description: "Join the free waitlist for a monthly delivery of sealed tarot cards, illustrated stories, and readings you can open online.",
  },
  "mystery-box": {
    title: "The Mystery Box",
    description: "Explore a gift box of five sealed tarot cards from a mix of illustrated decks, each with its own reading online.",
  },
  "event-birthday": {
    title: "Birthday Cards",
    description: "Preview personalized birthday tarot party packs with three illustrated cards, a wish, and a reading for the year ahead.",
  },
  "event-wedding": {
    title: "Wedding Cards",
    description: "Explore personalized wedding tarot cards. Give guests a sealed keepsake with an illustrated story they can open and read.",
  },
  "event-bachelorette": {
    title: "Bachelorette & Bachelor Cards",
    description: "Explore sealed, illustrated tarot favors and playful online readings for a bachelorette or bachelor celebration.",
  },
  "event-coffee-office": {
    title: "Coffee Office Cards",
    description: "Explore Coffee Office Tarot cards for teams and gatherings, with funny fortunes drawn from 22 illustrated office legends.",
  },
};
