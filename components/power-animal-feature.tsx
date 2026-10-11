import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { CardArt } from "@/components/mystery";
import { cards, getCardByCode, getDeck, type Card } from "@/lib/cards";

const previewCodes = ["pd00", "pd08", "pd17"];

export function PowerAnimalFeature() {
  const deck = getDeck("power-animal-divine");
  if (!deck) return null;
  const count = cards.filter(card => card.deck === deck.slug).length;
  const previews = previewCodes.map(getCardByCode).filter((card): card is Card => Boolean(card));
  const pdf = deck.downloads?.[0];

  return <section className="power-animal-section" id="power-animal-tarot" aria-labelledby="power-animal-heading">
    <div className="wrap power-animal-panel">
      <div className="power-animal-copy">
        <span className="eyebrow">THE FEATURED DECK · ANIMAL WISDOM</span>
        <h2 id="power-animal-heading">{deck.name}</h2>
        <p>{deck.story}</p>
        <div className="power-animal-facts"><span>{count} illustrated cards</span><span>22 Major · 56 Minor Arcana</span></div>
        <div className="power-animal-actions">
          <Link className="button button-gold" href={`/pages/deck/${deck.slug}`}>Explore all {count} cards <ArrowRight size={17} aria-hidden="true"/></Link>
          {pdf ? <a className="text-link" href={`/downloads/${pdf.file}`} download={pdf.file}>Download the deck <Download size={16} aria-hidden="true"/></a> : null}
        </div>
      </div>
      <div className="power-animal-guides">
        <div className="power-animal-preview" role="region" aria-label="Preview three animal guide cards" tabIndex={0}>
          {previews.map(card => <Link className="power-animal-guide" key={card.code} href={`/pages/card/${card.slug}`}>
            <div className="power-animal-guide-art" aria-hidden="true"><CardArt cardCode={card.code} compact/></div>
            <div className="power-animal-guide-caption"><span>{card.subtitle}</span><h3>{card.name}</h3><ArrowRight size={16} aria-hidden="true"/></div>
          </Link>)}
        </div>
        <p className="power-animal-swipe">Swipe through the animal guides · Tap a card for its reading</p>
      </div>
    </div>
  </section>;
}
