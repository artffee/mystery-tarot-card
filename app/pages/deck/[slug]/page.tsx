import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { CardArt, SiteShell } from "@/components/mystery";
import { OfficeDetails } from "@/components/office-details";
import { ColoringDetails } from "@/components/coloring-details";
import { CardGallery } from "@/components/card-gallery";
import { DeckDownloads } from "@/components/deck-downloads";
import { CoffeeSuitGuide } from "@/components/coffee-feature";
import { cardImage } from "@/lib/card-art";
import { pageMetadata } from "@/lib/seo";
import { cards, getCardByCode, getDeck } from "@/lib/cards";
import { galleryCards } from "@/lib/gallery";

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const deck = getDeck(slug === "power-animals" ? "power-animal-divine" : slug);
  if (!deck) return {};
  const cover = deck.coverCard ? getCardByCode(deck.coverCard) : undefined;
  const image = cover ? cardImage(cover.code, cover.image) : undefined;
  const description = deck.complete ? `${deck.line} Browse the artwork and read each card’s meaning.` : deck.story;
  return pageMetadata(
    `/pages/deck/${deck.slug}`, deck.name, description,
    image && cover ? { url: image, alt: `${cover.name} from ${deck.name}` } : undefined,
  );
}

export default async function DeckPage({ params }: Props) {
  const slug = (await params).slug;
  if (slug === "power-animals") redirect("/pages/deck/power-animal-divine");
  const deck = getDeck(slug);
  if (!deck) notFound();
  const items = cards.filter(c => c.deck === deck.slug);
  const office = deck.slug === "office", coloring = deck.slug === "coloring", birthday = deck.slug === "birthday";
  const miami = deck.slug === "miami-flamingo";
  const hidden = deck.slug === "hidden-laws";
  const abundance = deck.slug === "motivation";
  const ritual = deck.slug === "moonlit-rituals";
  const coffee = deck.slug === "coffee";
  return <SiteShell><div className={miami ? "miami-world" : hidden ? "hidden-laws-world" : (ritual || abundance) ? "moonlit-world" : coffee ? "coffee-world" : undefined}>
    <section className="page-intro wrap deck-detail-head">
      <div><div className="breadcrumb"><a href="/pages/decks">The decks</a> / {deck.name}</div>{coffee ? <span className="coffee-edition">1950s POP ART EDITION</span> : null}<h1>{deck.name}</h1><p>{deck.story}</p>
        {deck.complete ? <><div className="cosmic-deck-stats"><span>{items.length} illustrated cards</span>{hidden ? <><span>31 daily actions</span><span>Celestial collage art</span></> : abundance ? <><span>31 daily actions</span><span>Luxury fairy-tale art</span></> : ritual ? <><span>22 English rituals</span><span>Reflection questions</span></> : <><span>22 Major Arcana</span><span>56 Minor Arcana</span></>}</div><a className="text-link" href="#deck-cards">Explore every card <ArrowRight size={16}/></a></> :
          <a className="text-link" href={office ? "/products/event-coffee-office" : coloring ? "/products/coloring-tarot" : birthday ? "/collections/birthday" : "/products/mystery-tarot-club"}>{office ? "Explore Coffee Office cards" : coloring ? "Explore Coloring Tarot" : birthday ? "Explore the birthday collection" : "Join the physical card waitlist"} <ArrowRight size={16}/></a>}
        {deck.downloads?.length ? <p><a className="button button-outline" href="#deck-downloads">Free PDF · No account needed ↓</a></p> : null}
      </div>
      {deck.complete && deck.coverCard ? <div className="cosmic-deck-cover"><CardArt cardCode={deck.coverCard} priority/></div> : <div className="deck-symbol-big" aria-hidden="true">{deck.symbol}</div>}
    </section>
    {office ? <OfficeDetails/> : null}{coloring ? <ColoringDetails/> : null}
    {coffee ? <CoffeeSuitGuide/> : null}
    <section className="page-panel" id="deck-cards"><div className="wrap">
      <div className="section-heading"><div><div className="eyebrow">{deck.complete ? `THE COMPLETE ${items.length}-CARD ${hidden ? "HIDDEN LAWS COLLECTION" : abundance ? "ABUNDANCE COLLECTION" : ritual ? "RITUAL COLLECTION" : "JOURNEY"}` : office ? "ALL 22 OFFICE LEGENDS" : coloring ? "THREE CARDS TO COLOR" : birthday ? "THREE BIRTHDAY WISHES" : "A LOOK INSIDE"}</div><h2>{deck.complete ? "Find the card that calls." : "Cards from this deck"}</h2></div></div>
      <CardGallery items={galleryCards(items)}/>
      {!deck.complete ? <p className="preview-note">{office ? "The 22 illustrated cards from your Office Tarot PDF are shown here. Five write-your-own cards remain part of the print concept." : coloring ? "Three original line-art cards begin the Coloring Tarot collection. Download a sample to color." : birthday ? "These three birthday cards are design previews. Printed cards and personalization will be finalized before ordering opens." : "Sample cards for the design preview. More artwork and readings will be added as the collection grows."}</p> : null}
    </div></section>
    <DeckDownloads deck={deck}/>
  </div></SiteShell>;
}
