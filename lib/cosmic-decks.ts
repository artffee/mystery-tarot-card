import type { Deck } from "@/lib/cards";

export const cosmicDecks: Deck[] = [
  {
    slug: "power-animal-divine", name: "Power Animal Divine Tarot", code: "PD",
    line: "78 animal guides. One flowing world.",
    story: "Meet 78 power animals in a world of flowing forms, luminous pearl and celestial gold. Familiar tarot archetypes become foxes, flamingos, lions and other companions, each with its own invitation to reflect.",
    tone: "Animal wisdom", symbol: "✦", color: "cosmic-animals", complete: true,
    coverCard: "pd17", back: "/images/cosmic/power-animal-divine-back.webp",
    downloads: [
      { label: "Full deck · phone PDF", file: "Power_Animal_Phone_View.pdf" },
      { label: "Print · US Letter", file: "Power_Animal_US_Letter.pdf" },
      { label: "Reading & print guide", file: "Power_Animal_Guide.pdf" },
    ],
  },
  {
    slug: "kukeri-cosmic-guardians", name: "Kukeri Cosmic Guardians", code: "KG",
    line: "Ancient guardians. A cosmic ritual.",
    story: "Bulgarian Kukeri folklore enters an organic sci-fi universe. Masks, bells, embroidered costumes and sculptural living forms carry the full tarot journey through 78 original illustrated cards.",
    tone: "Bulgarian folklore", symbol: "✳", color: "cosmic-kukeri", complete: true,
    coverCard: "kg01", back: "/images/cosmic/kukeri-cosmic-guardians-back.webp",
    note: "The gallery uses English titles. The original card artwork and print edition also carry Bulgarian titles.",
    downloads: [{ label: "Full deck & print guide · US Letter", file: "Kukeri_Cosmic_Guardians_Full_78_Card_Deck.pdf" }],
  },
  {
    slug: "angels-of-the-aether", name: "Angels of the Aether", code: "AA",
    line: "Pearl wings. Golden halos. Quiet power.",
    story: "A celestial journey through 78 luminous angels. Pearl-white wings, liquid gold and flowing architecture reimagine the Major Arcana and all four suits in an elegant organic sci-fi world.",
    tone: "The celestial edition", symbol: "✧", color: "cosmic-angels", complete: true,
    coverCard: "aa02", back: "/images/cosmic/angels-of-the-aether-back.webp",
    downloads: [
      { label: "Full 78-card deck PDF", file: "Angels_of_the_Aether_Full_78_Card_Deck.pdf" },
      { label: "Reading & print guide", file: "Angels_of_the_Aether_Reading_and_Print_Guide.pdf" },
    ],
  },
  {
    slug: "hawaiian-goddess", name: "Hawaiian Goddess Cosmic Tarot", code: "HG",
    line: "Lava, tides, clouds and living seeds.",
    story: "An island universe of black basalt, luminous pearl, ocean color and flowing cosmic forms. The full 78-card tarot journey moves through lava, tides, clouds and seeds, with a reading and reflection on every card.",
    tone: "The island edition", symbol: "✺", color: "cosmic-hawaiian", complete: true,
    coverCard: "hg01", back: "/images/cosmic/hawaiian-goddess-back.webp",
    note: "An original artistic interpretation inspired by Hawaiian goddesses, alongside invented elemental guardians. The deck PDF includes its cultural references.",
    downloads: [{ label: "Full deck & reading guide PDF", file: "Hawaiian_Goddess_Cosmic_Tarot_Full_78_Card_Deck.pdf" }],
  },
];
