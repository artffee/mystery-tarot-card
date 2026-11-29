import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/mystery";
import { CardGallery } from "@/components/card-gallery";
import { cards } from "@/lib/cards";
import { galleryCards } from "@/lib/gallery";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (slug === "events") return pageMetadata(
    "/collections/events", "Tarot Cards for Events",
    "Explore personalized sealed tarot keepsakes for birthdays, weddings, and gatherings, with a story each guest can open and read.",
  );
  if (slug === "singles") return pageMetadata(
    "/collections/singles", "Browse Individual Tarot Cards",
    "Search the illustrated tarot card gallery by name, deck, or keyword and open each card’s reading.",
  );
  return {};
}
const events = [["Birthday", "/collections/birthday", "Three special cards for a year worth celebrating.", "✦"], ["Wedding", "/products/event-wedding", "A keepsake for a day full of promises.", "∞"], ["Bachelorette & Bachelor", "/products/event-bachelorette", "A playful reveal for your favorite people.", "☽"], ["Coffee Office", "/products/event-coffee-office", "A curious break around the table.", "☕"]];

export default async function CollectionPage({ params }: Props) {
  const slug = (await params).slug;
  if (slug !== "events" && slug !== "singles") notFound();
  return <SiteShell><section className="page-intro wrap"><div className="eyebrow">{slug === "events" ? "MAKE AN OCCASION" : "BUILD YOUR COLLECTION"}</div><h1>{slug === "events" ? "A celebration with a story." : "Find the card that calls."}</h1><p>{slug === "events" ? "Personalized cards for gatherings of ten to a hundred. Give each guest a sealed little story to open and scan." : "Explore 390 cards from five complete decks, including 1950s Coffee Tarot, alongside our original collections. Search a name, animal or keyword, choose a deck, and open its reading."}</p></section>
    <section className="page-panel"><div className="wrap">
      {slug === "events" ? <div className="events-grid">{events.map(([name, href, line, symbol]) => <a className="event-tile" href={href} key={href}><span>{symbol}</span><h2>{name}</h2><p>{line}</p><small>Explore packs from $45 →</small></a>)}</div> : <CardGallery items={galleryCards(cards)} showDeckFilter/>}
      <p className="preview-note">{slug === "events" ? "Event packs are design previews. Ordering details will be announced before launch." : "Browse the digital cards and readings now. Printed editions and ordering details will be announced separately."}</p>
    </div></section>
  </SiteShell>;
}
