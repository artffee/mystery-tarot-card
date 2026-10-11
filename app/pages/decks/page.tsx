import type { Metadata } from "next";
import { CardArt, DeckTile, SiteShell } from "@/components/mystery";
import { decks, everydayDecks } from "@/lib/cards";

export const metadata: Metadata = { title: "The Decks", description: "Explore four complete 78-card cosmic tarot decks: Power Animal, Kukeri, Angels and Hawaiian Goddess, alongside our original collections." };

export default function Decks() {
  return <SiteShell>
    <section className="page-intro wrap"><div className="eyebrow">THE COLLECTION</div><h1>Many worlds.<br/>One little mystery.</h1><p>Discover four complete cosmic decks and our original collections. Open a world, explore its artwork, and find the reading behind every card.</p></section>
    <section className="page-panel"><div className="wrap">
      <div className="section-heading"><div><div className="eyebrow">NEW · FOUR COMPLETE DECKS</div><h2>The cosmic collection.</h2></div></div>
      <div className="deck-grid">{decks.filter(d => d.complete).map(d => <DeckTile deck={d} key={d.slug}/>)}</div>
      <p className="preview-note">Each cosmic deck includes all 78 illustrated cards, individual readings and a matching back. Full deck PDFs are available inside each collection.</p>
      <div className="section-heading" style={{ marginTop: 65 }}><div><div className="eyebrow">THE EVERYDAY COLLECTION</div><h2>A little everyday magic.</h2></div></div>
      <div className="deck-grid">{everydayDecks.map(d => <DeckTile deck={d} key={d.slug}/>)}</div>
      <div className="sister-block"><div><div className="eyebrow">MORE WORLDS TO DISCOVER</div><h2>Sister worlds</h2><p>Explore their original online decks.</p></div><div className="sister-cards"><a href="https://www.thecatpriestess.com/deck" target="_blank" rel="noopener noreferrer"><CardArt cardCode="cp17"/><span>The Cat Priestess ↗</span></a><a href="https://alienkukers.com/" target="_blank" rel="noopener noreferrer"><CardArt cardCode="akback"/><span>Alien Kukers ↗</span></a></div></div>
    </div></section>
  </SiteShell>;
}
