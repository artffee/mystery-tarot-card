import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { CardArt, DeckTile, SiteShell } from "@/components/mystery";
import { RevealExperience } from "@/components/reveal-experience";
import { decks } from "@/lib/cards";

export default function Home() {
  return <SiteShell>
    <section className="home-hero wrap">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-line"/> THE ART OF THE UNEXPECTED <span className="eyebrow-line"/></div>
        <h1>A little mystery,<br/><em>delivered to your door.</em></h1>
        <p>Sealed tarot cards to collect, gift, and discover. Tap the seal, open the envelope, and find the story waiting for you.</p>
        <div className="hero-actions"><Link className="button button-gold" href="/products/mystery-tarot-club">Explore the club <ArrowRight size={16}/></Link><Link className="text-link" href="#reveal-card">Reveal a card <ArrowRight size={15}/></Link></div>
        <div className="hero-footnote"><Sparkles size={15}/> A surprise in every envelope · From $7/month</div>
      </div>
      <div className="hero-art" aria-label="Balkan Mountain Tarot card artwork"><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/><div className="hero-card-back back-left"><span>✦</span></div><div className="hero-card-back back-right"><span>✧</span></div><div className="hero-card-front"><CardArt cardCode="bk04"/></div><span className="hero-art-label">THE BALKAN MOUNTAIN COLLECTION · NO. 04</span></div>
    </section>
    <RevealExperience/>
    <section className="offers-section" aria-labelledby="offers-heading"><div className="wrap"><div className="section-heading"><div><div className="eyebrow">CHOOSE YOUR KIND OF MAGIC</div><h2 id="offers-heading">A card for every occasion.</h2></div><img className="heading-seal" src="/brand-seal.svg" alt=""/></div><div className="offer-grid">
      <Link href="/products/mystery-tarot-club" className="offer-card"><span className="offer-number">01 / THE RITUAL</span><span className="offer-symbol">✧</span><h3>The Mystery Club</h3><p>Fresh cards, hand picked and mailed each month. Choose one, three, or five.</p><span className="offer-bottom">From $7 / month <ArrowRight size={18}/></span></Link>
      <Link href="/products/mystery-box" className="offer-card"><span className="offer-number">02 / THE GIFT</span><span className="offer-symbol">✦</span><h3>The Mystery Box</h3><p>Five sealed surprises in one beautiful gift. A little wonder to open at once.</p><span className="offer-bottom">$29 / box <ArrowRight size={18}/></span></Link>
      <Link href="/collections/birthday" className="offer-card"><span className="offer-number">03 / THE CELEBRATION</span><span className="offer-symbol">✧</span><h3>Birthday Tarot</h3><p>Three illustrated birthday wishes, ready to become a special keepsake for the party.</p><span className="offer-bottom">Explore the collection <ArrowRight size={18}/></span></Link>
    </div></div></section>
    <section className="story-home-feature"><div className="wrap story-home-feature-inner"><div><div className="eyebrow">A NEW WAY TO GIVE A CARD</div><h2>Let the birthday story unfold.</h2><p>Three sealed cards make one small journey. Open them at your own pace, tap into each reading, and shape the last note with your choices.</p><Link className="text-link" href="/products/birthday-story-gift">Try the story gift <ArrowRight size={16}/></Link></div><div className="story-home-mini-cards" aria-hidden="true"><CardArt cardCode="bd01" compact/><CardArt cardCode="bd02" compact/><CardArt cardCode="bd03" compact/></div></div></section>
    <section className="how-section wrap"><div className="how-intro"><div className="eyebrow">THE SIMPLE RITUAL</div><h2>Tap. Open.<br/><em>Discover.</em></h2><p>The seal is designed to hold an NFC tag. Tap it with your phone to open your card’s reading, or scan the QR code on the card back.</p></div><div className="steps"><div><span>01</span><h3>Receive your card</h3><p>Every card arrives sealed, ready to reveal or give away.</p></div><div><span>02</span><h3>Tap the seal</h3><p>Hold your phone near the seal to meet your card’s story. You can also use the QR on the back.</p></div><div><span>03</span><h3>Follow the thread</h3><p>Explore the same card through another deck’s eyes.</p></div></div></section>
    <section className="decks-section"><div className="wrap"><div className="section-heading"><div><div className="eyebrow">SEVEN WORLDS TO WANDER</div><h2>Find a deck that finds you.</h2></div><Link className="text-link" href="/pages/decks">All decks <ArrowRight size={16}/></Link></div><div className="deck-grid">{decks.map(deck => <DeckTile key={deck.slug} deck={deck}/>)}</div></div></section>
    <section className="sister-section wrap"><div><div className="eyebrow">FROM OUR SISTER WORLDS</div><h2>Other doors to open.</h2><p>Meet the decks living in their own worlds. Their physical cards can join the collection here later.</p></div><div className="sister-cards"><a href="https://www.thecatpriestess.com/deck/17-the-stellar-path" target="_blank" rel="noopener noreferrer"><CardArt cardCode="cp17"/><span>The Cat Priestess <ArrowRight size={15}/></span></a><a href="https://alienkukers.com/" target="_blank" rel="noopener noreferrer"><CardArt cardCode="akback"/><span>Alien Kukers <ArrowRight size={15}/></span></a></div></section>
  </SiteShell>;
}
