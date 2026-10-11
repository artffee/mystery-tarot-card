import type { Deck } from "@/lib/cards";

export function DeckDownloads({ deck }: { deck: Deck }) {
  if (!deck.downloads?.length) return null;
  return <section className="cosmic-downloads wrap" aria-labelledby="deck-download-heading">
    {deck.back ? <figure><img src={deck.back} alt={`${deck.name} matching card back`} loading="lazy" width={140} height={240}/><figcaption>The matching back</figcaption></figure> : null}
    <div><span className="eyebrow">THE WHOLE WORLD, TO KEEP</span><h2 id="deck-download-heading">Open the full deck.</h2>
      <p>Browse every card in the PDF, or keep a copy for your own reading ritual.</p>
      <div className="cosmic-download-links">{deck.downloads.map(item => <a className="button button-outline" key={item.file} href={`/downloads/${item.file}`} download={item.file}>{item.label} ↓</a>)}</div>
      {deck.note ? <p className="cosmic-deck-note">{deck.note}</p> : null}
    </div>
  </section>;
}
