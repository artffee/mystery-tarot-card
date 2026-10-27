import type { Deck } from "@/lib/cards";
import { CardArt } from "@/components/mystery";
import { responsiveImageProps } from "@/lib/responsive-art";
import pdfMetadata from "@/lib/pdf-metadata.json";

const pdfs = pdfMetadata as Record<string, { pages: number; bytes: number }>;

export function DeckDownloads({ deck }: { deck: Deck }) {
  if (!deck.downloads?.length) return null;
  return <section id="deck-downloads" className="cosmic-downloads wrap" aria-labelledby="deck-download-heading">
    <figure>
      {deck.coverCard ? <CardArt cardCode={deck.coverCard} compact sizes="(max-width: 760px) 85px, 140px"/> : deck.back ? <img {...responsiveImageProps(deck.back, "(max-width: 760px) 85px, 140px")} alt={`${deck.name} matching card back`}/> : null}
      <figcaption>{deck.coverCard ? "Artwork preview · Browse the cards above" : "The matching back"}</figcaption>
    </figure>
    <div><span className="eyebrow">FREE PDF · NO ACCOUNT NEEDED</span><h2 id="deck-download-heading">Download this deck.</h2>
      <p>Open a PDF now or save it for later. These are digital files; downloading does not order physical cards.</p>
      <div className="cosmic-download-links">{deck.downloads.map(item => <a className="button button-outline pdf-download-button" key={item.file} href={`/downloads/${item.file}`} download={item.file}>
        <span>{item.label} ↓</span>
        <span className="pdf-download-meta">Free PDF · No account needed{pdfs[item.file] ? ` · ${pdfs[item.file].pages} pages` : ""}</span>
      </a>)}</div>
      <p><strong>Printing:</strong> Choose the print file or page range that matches your paper. Follow the PDF’s instructions, use Actual size / 100% for print sheets, and test one front/back pair on plain paper before printing the whole deck. Use only paper supported by your printer.</p>
      {deck.note ? <p className="cosmic-deck-note">{deck.note}</p> : null}
    </div>
  </section>;
}
