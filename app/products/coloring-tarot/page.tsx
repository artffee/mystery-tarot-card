import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CardArt, SiteShell } from "@/components/mystery";
import { ColoringDetails } from "@/components/coloring-details";

export const metadata: Metadata = {title:"Coloring Tarot",description:"Color a tarot card in your own way, then discover its reading. Preview The Fool, The Empress, and The Star."};

export default function ColoringTarotProduct() {
  return <SiteShell>
    <section className="wrap product-layout">
      <div className="coloring-product-gallery" aria-label="Three black-and-white Coloring Tarot sample cards">
        <CardArt cardCode="cl00"/><CardArt cardCode="cl03"/><CardArt cardCode="cl17"/>
      </div>
      <div className="product-detail">
        <div className="breadcrumb"><Link href="/">Home</Link> / <Link href="/pages/decks">The decks</Link></div>
        <div className="eyebrow" style={{marginTop:28}}>A CARD ONLY YOU CAN FINISH</div>
        <h1>Coloring Tarot</h1>
        <p className="product-lede">Tarot line art to color your way. Choose a card, slow down with the details, and then open its reading. Every finished card becomes a little piece of your own story.</p>
        <Link className="text-link" href="/pages/deck/coloring">See the three sample cards <ArrowRight size={16}/></Link>
        <p className="coloring-preview-note">Design preview: three cards are ready to explore. The full printed deck, packaging, and price will be decided before Shopify checkout opens.</p>
      </div>
    </section>
    <ColoringDetails/>
  </SiteShell>;
}
