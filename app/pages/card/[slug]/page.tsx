import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { CardArt, SiteShell } from "@/components/mystery";
import { EmailPreview, OraclePreview } from "@/components/experiences";
import { CardActions } from "@/components/card-actions";
import { cardImage } from "@/lib/card-art";
import { cards, getCard, getDeck } from "@/lib/cards";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ e?: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const card = getCard((await params).slug);
  if (!card) return {};
  const deckName = getDeck(card.deck)?.name;
  const title = deckName ? `${card.name} — ${deckName}` : card.name;
  const image = cardImage(card.code, card.image);
  return pageMetadata(
    `/pages/card/${card.slug}`, title, card.reading,
    image ? { url: image, alt: title } : undefined,
  );
}

export default async function CardPage({ params, searchParams }: Props) {
  const card = getCard((await params).slug);
  if (!card) notFound();
  const deck = getDeck(card.deck)!;
  const event = (await searchParams).e;
  const related = cards.filter(c => c.deck !== card.deck && (card.index !== undefined && c.index !== undefined ? c.index === card.index : c.number === card.number)).slice(0, 3);
  const deckCards = cards.filter(c => c.deck === card.deck);
  const position = deckCards.findIndex(c => c.slug === card.slug);
  const previous = deckCards[position - 1], next = deckCards[position + 1];
  return <SiteShell>
    <section className="wrap reading-layout">
      <div className="reading-art"><CardArt cardCode={card.code} priority/>
        {card.image ? <a className="text-link cosmic-reading-download" href={card.image} download={`${card.slug}.webp`}>Keep this card ↓</a> : null}
        {card.deck === "coloring" ? <a className="coloring-download coloring-reading-download" href={`/images/coloring/${card.code}.webp`} download={`${card.slug}.webp`}>Download the line art to color</a> : null}
      </div>
      <div className="reading-copy"><div className="breadcrumb"><a href="/pages/decks">Decks</a> / <a href={`/pages/deck/${deck.slug}`}>{deck.name}</a></div>
        {event ? <div className="event-stamp">A card for your celebration · {event.replace(/[^a-zA-Z0-9 -]/g, "").slice(0, 60)}</div> : null}
        <h1>{card.name}</h1><div className="reading-deck">NO. {card.number} · {card.suit || card.arcana || deck.name}</div>
        {card.subtitle ? <p className="cosmic-reading-subtitle">{card.subtitle}</p> : null}
        {deck.complete ? <span className="cosmic-reading-label">{card.shadow ? "Upright" : "The card’s invitation"}</span> : null}
        <p className="reading-short">{card.reading}</p>
        {card.full ? <p className="reading-full">{card.full}</p> : null}
        {card.ritualSteps ? <section className="ritual-instructions" aria-labelledby="ritual-heading"><h2 id="ritual-heading">Your ritual</h2><p><strong>You’ll need:</strong> {card.materials}</p><ol>{card.ritualSteps.map((step, i) => <li key={i}>{step}</li>)}</ol></section> : null}
        <div className="keyword-row">{card.keywords.map(k => <span key={k}>{k}</span>)}</div>
        {card.shadow ? <div className="cosmic-shadow"><span className="cosmic-reading-label">Shadow / Reversed</span><p>{card.shadow}</p></div> : null}
        {card.action ? <div className={deck.complete ? "cosmic-reflect" : "office-action"}><span className={deck.complete ? "cosmic-reading-label" : ""}>{card.deck === "hidden-laws" ? "Your daily action" : card.deck === "motivation" ? "Your small action" : deck.complete ? "Reflect" : "COFFEE BREAK"}</span><p>{card.action}</p></div> : null}
        <CardActions card={{code:card.code,slug:card.slug,name:card.name,deckName:deck.name,image:cardImage(card.code,card.image)||"/images/mystery-universal-back.webp",reading:card.reading}}/>
        {!deck.complete && card.deck !== "office" ? <OraclePreview cardName={card.name} reading={card.reading}/> : null}
        {deck.complete ? <nav className="cosmic-card-navigation" aria-label="Cards in this deck">
          {previous ? <a href={`/pages/card/${previous.slug}`}>← {previous.name}</a> : <span/>}
          {next ? <a href={`/pages/card/${next.slug}`}>{next.name} →</a> : <span/>}
          <a href={`/pages/deck/${deck.slug}#deck-cards`}>All {deckCards.length} cards</a>
        </nav> : null}
      </div>
    </section>
    <section className="related-section"><div className="wrap"><div className="section-heading"><div><div className="eyebrow">ANOTHER WAY TO SEE IT</div><h2>This card, other worlds.</h2></div></div><div className="related-grid">
      {related.map(c => <a href={`/pages/card/${c.slug}`} className="related-card" key={c.code}><CardArt cardCode={c.code} compact/><div><span>{getDeck(c.deck)?.name}</span><strong>{c.name}</strong><small>Read this card →</small></div></a>)}
      {card.number === "XVII" ? <a className="related-card" href="https://www.thecatpriestess.com/deck/17-the-stellar-path" target="_blank" rel="noopener noreferrer"><CardArt cardCode="cp17" compact/><div><span>The Cat Priestess</span><strong>The Stellar Path</strong><small>Visit sister site ↗</small></div></a> : null}
      {related.length === 0 && card.number !== "XVII" ? <p>More versions of this card are coming as the collection grows.</p> : null}
    </div></div></section>
    {!deck.complete ? <><EmailPreview/><section className="offer-tail wrap"><div><div className="eyebrow">KEEP THE STORY GOING</div><h2>A mystery each month.</h2><p>Let another card find its way to you.</p></div><a className="button button-gold" href="/products/mystery-tarot-club">Explore the club <ArrowRight size={16}/></a></section></> : <section className="offer-tail wrap"><div><div className="eyebrow">THE COMPLETE COLLECTION</div><h2>Keep exploring this world.</h2><p>All {deckCards.length} cards and the full deck PDF are waiting inside.</p></div><a className="button button-gold" href={`/pages/deck/${deck.slug}`}>Explore the deck <ArrowRight size={16}/></a></section>}
  </SiteShell>;
}
