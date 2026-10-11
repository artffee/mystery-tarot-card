"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { filterGalleryCards, type GalleryCard } from "@/lib/gallery-filters";

const SUIT_ORDER = ["Major Arcana", "Wands", "Cups", "Swords", "Pentacles", "Special Cards"];
const PAGE_SIZE = 24;

export function CardGallery({ items, showDeckFilter = false }: { items: GalleryCard[]; showDeckFilter?: boolean }) {
  const id = useId();
  const [query, setQuery] = useState("");
  const [deck, setDeck] = useState("all");
  const [suit, setSuit] = useState("all");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const filtered = filterGalleryCards(items, query, deck, suit);
  const suits = SUIT_ORDER.filter(s => items.some(c => c.suit === s));
  const deckOptions = Array.from(new Map(items.map(c => [c.deck, c.deckName])).entries());

  function reset() { setQuery(""); setDeck("all"); setSuit("all"); setLimit(PAGE_SIZE); }

  return <div className="cosmic-gallery">
    <div className="cosmic-gallery-controls">
      <div className="cosmic-search">
        <label htmlFor={`${id}-search`}>Find a card</label>
        <input id={`${id}-search`} type="search" value={query} placeholder="Try The Star, flamingo, or hope…"
          onChange={e => { setQuery(e.target.value); setLimit(PAGE_SIZE); }}/>
      </div>
      {showDeckFilter ? <div className="cosmic-deck-select">
        <label htmlFor={`${id}-deck`}>Choose a deck</label>
        <select id={`${id}-deck`} value={deck} onChange={e => { setDeck(e.target.value); setLimit(PAGE_SIZE); }}>
          <option value="all">All decks</option>
          {deckOptions.map(([value, name]) => <option value={value} key={value}>{name}</option>)}
        </select>
      </div> : null}
    </div>
    {suits.length > 1 ? <div className="cosmic-suit-filters" role="group" aria-label="Filter by suit">
      <button type="button" aria-pressed={suit === "all"} onClick={() => { setSuit("all"); setLimit(PAGE_SIZE); }}>All cards</button>
      {suits.map(value => <button type="button" key={value} aria-pressed={suit === value}
        onClick={() => { setSuit(value); setLimit(PAGE_SIZE); }}>{value}</button>)}
    </div> : null}
    <p className="cosmic-results" aria-live="polite" aria-atomic="true">
      {filtered.length} {filtered.length === 1 ? "card" : "cards"}{query || deck !== "all" || suit !== "all" ? " found" : " to explore"}
      {query || deck !== "all" || suit !== "all" ? <button type="button" onClick={reset}>Clear filters</button> : null}
    </p>
    {filtered.length ? <div className="card-list cosmic-card-list">
      {filtered.slice(0, limit).map(card => <article className="card-list-item" key={card.code}>
        <Link className="cosmic-card-art-link" href={`/pages/card/${card.slug}`} aria-label={`Read ${card.name} from ${card.deckName}`}>
          <div className={`tarot-art ${card.image ? "tarot-cosmic" : ""}`}>
            {card.image ? <img src={card.thumbnail || card.image} alt={`${card.name} — ${card.deckName}`} loading="lazy" decoding="async" width={280} height={480}/> :
              <div className="type-card"><div className="type-card-top">MYSTERY TAROT CARD</div><div className="type-card-symbol" aria-hidden="true">{card.code === "cf00" ? "☕" : "✦"}</div><span>{card.name}</span></div>}
          </div>
        </Link>
        <p className="cosmic-card-suit">{showDeckFilter ? card.deckName : card.suit} · {card.number}</p>
        <h3><Link href={`/pages/card/${card.slug}`}>{card.name}</Link></h3>
        {card.subtitle ? <p className="cosmic-card-subtitle">{card.subtitle}</p> : null}
        <Link className="cosmic-read-link" href={`/pages/card/${card.slug}`}>Read this card →</Link>
        {card.deck === "coloring" ? <a className="coloring-download" href={`/images/coloring/${card.code}.webp`} download={`${card.slug}.webp`}>Download line art</a> : null}
      </article>)}
    </div> : <div className="cosmic-empty"><h3>No cards found.</h3><p>Try another name, animal, or keyword.</p><button className="button button-outline" type="button" onClick={reset}>Show all cards</button></div>}
    {limit < filtered.length ? <div className="cosmic-load-more">
      <p>Showing {Math.min(limit, filtered.length)} of {filtered.length} cards</p>
      <button type="button" className="button button-outline" onClick={() => setLimit(value => value + PAGE_SIZE)}>Show more cards</button>
    </div> : null}
  </div>;
}
