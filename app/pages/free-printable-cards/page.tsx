import { pageMetadata } from "@/lib/seo";
import { ArrowRight } from "lucide-react";
import { DeckTile, SiteShell } from "@/components/mystery";
import { decks } from "@/lib/cards";
import pdfMetadata from "@/lib/pdf-metadata.json";

export const metadata = pageMetadata(
  "/pages/free-printable-cards",
  "Free Printable Tarot Cards & Deck PDFs",
  "Download free printable tarot and oracle decks in PDF format. Browse the artwork and choose the print format that works for you.",
);
const files = pdfMetadata as Record<string, { pages: number; bytes: number }>;
export default function FreePrintableCards() {
  return <SiteShell>
    <section className="page-intro wrap"><div className="eyebrow">FREE PDF · NO ACCOUNT NEEDED</div><h1>Your next deck,<br/>ready to explore.</h1><p>Download digital cards for free. Open a deck to see its artwork, meanings and available print formats. These PDFs are available now; physical cards are coming soon.</p><a className="text-link" href="/pages/reading">Prefer to start online? Get a reading <ArrowRight size={16}/></a></section>
    <section className="page-panel"><div className="wrap">
      <div className="download-instructions"><h2>Before you print</h2><p>Choose the PDF marked for your paper size, or follow the print-sheet page ranges inside a combined kit. Use Actual size / 100% for print sheets and test one sheet before printing the deck. Follow that PDF’s instructions for backs and double-sided printing; phone-view PDFs are for browsing.</p></div>
      <div className="printable-catalog">{decks.filter(deck => deck.downloads?.length).map(deck => { const download = deck.downloads![0]; return <article key={deck.slug}>
        <DeckTile deck={deck}/>
        <p className="printable-meta">Free PDF · No account needed{files[download.file] ? ` · ${files[download.file].pages} pages` : ""}</p>
        <a className="button button-outline" href={`/downloads/${download.file}`} download={download.file}>{download.label} ↓</a>
        <a className="featured-download text-link" href={`/pages/deck/${deck.slug}#deck-downloads`}>Preview & all download formats <ArrowRight size={16}/></a>
      </article>; })}</div>
      <p className="fine-print">Want cards in the mail instead? <a href="/products/mystery-tarot-club#club-waitlist">Join the free physical-card waitlist</a>. No payment or subscription starts when you join.</p>
    </div></section>
  </SiteShell>;
}
