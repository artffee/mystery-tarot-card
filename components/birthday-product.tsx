import Link from "next/link";
import { ArrowRight, Radio } from "lucide-react";
import { CardArt, SiteShell } from "@/components/mystery";
import { BirthdayPicker } from "@/components/birthday-picker";

export function BirthdayProduct(){
  return <SiteShell>
    <section className="wrap product-layout birthday-product-layout">
      <div className="birthday-product-art" aria-label="Three Birthday Tarot card designs">
        <CardArt cardCode="bd02"/><CardArt cardCode="bd01"/><CardArt cardCode="bd03"/>
        <span>THE WISH · THE CELEBRATION · THE NEW YEAR</span>
      </div>
      <div className="product-detail">
        <div className="breadcrumb"><Link href="/collections/birthday">Birthday collection</Link> / Party pack</div>
        <div className="eyebrow" style={{marginTop:28}}>A SMALL SURPRISE FOR EVERY GUEST</div>
        <h1>Birthday Tarot Cards</h1>
        <p className="product-lede">Give the celebration its own little ritual. Pick one of three birthday card designs, choose a pack size, and imagine a name on every sealed keepsake.</p>
        <Link className="text-link" href="/collections/birthday#birthday-cards">Explore all three readings <ArrowRight size={16}/></Link>
        <div className="nfc-product-note"><Radio size={22} aria-hidden="true"/><span><strong>Tap the seal to reveal</strong><br/>Planned NFC seal, with a printed QR code as a fallback. Each opens the chosen card’s reading.</span></div>
        <p className="price-line">From $45 / pack</p>
        <BirthdayPicker/>
      </div>
    </section>
    <section className="birthday-includes"><div className="wrap"><div className="eyebrow">INSIDE THE IDEA</div><h2>One birthday, three lovely directions.</h2><p>Choose The Wish for hope, The Celebration for joy, or The New Year for a fresh chapter. Each card has its own illustrated front and reading page. Sealed packaging and personalization are planned for the physical pack.</p></div></section>
  </SiteShell>;
}
