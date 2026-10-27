import { AnimatedCardFan } from "@/components/animated-card-fan";
import { ArrowRight, Sparkles } from "lucide-react";
import { CardArt, DeckTile, SiteShell } from "@/components/mystery";
import { RevealExperience } from "@/components/reveal-experience";
import { PowerAnimalFeature } from "@/components/power-animal-feature";
import { decks } from "@/lib/cards";
const featuredDecks = decks.filter(deck => ["miami-flamingo", "coffee"].includes(deck.slug));

export default function Home() {
  return <SiteShell>
    <section className="colani-hero" aria-labelledby="home-heading">
      <div className="wrap colani-hero-inner">
        <div className="colani-hero-copy">
          <span className="eyebrow colani-hero-eyebrow"><span aria-hidden="true"/> MYSTERY TAROT CARD · OBJECTS OF WONDER</span>
          <h1 id="home-heading">A story in<br/><em>every</em><br/>sealed card<span>.</span></h1>
          <p>Get a free reading, print your favorite cards, or join the waitlist for a little wonder in the mail.</p>
          <div className="hero-actions home-paths" aria-label="Choose your next step">
            <a className="button button-gold" href="/pages/reading">Get a Reading <ArrowRight size={17}/></a>
            <a className="button button-outline" href="/pages/free-printable-cards">Free Printable Cards <ArrowRight size={16}/></a>
            <a className="text-link" href="/products/mystery-tarot-club#club-waitlist">Join the Physical Card Waitlist <ArrowRight size={16}/></a>
          </div>
          <span className="hero-footnote"><Sparkles size={16} aria-hidden="true"/> Physical club: coming soon · Planned from $7/month</span>
        </div>
        <div className="colani-stage">
          <div className="colani-shell" aria-hidden="true"/>
          <div className="colani-plinth" aria-hidden="true"/>
          <span className="colani-pearl colani-pearl-one" aria-hidden="true"/>
          <span className="colani-pearl colani-pearl-two" aria-hidden="true"/>
          <div className="colani-back-card"><CardArt cardCode="pd00" priority sizes="(max-width: 460px) 185px, (max-width: 760px) 230px, 300px"/></div>
          <div className="colani-front-card"><CardArt cardCode="pd17" priority sizes="(max-width: 460px) 185px, (max-width: 760px) 230px, 300px"/></div>
          <a href="/pages/deck/power-animal-divine" className="colani-stage-caption"><span><span className="colani-caption-label">POWER ANIMAL DIVINE TAROT</span><strong>78 animal guides. One flowing world.</strong></span><span className="colani-caption-arrow" aria-hidden="true"><ArrowRight size={18}/></span></a>
        </div>
      </div>
    </section>

    <PowerAnimalFeature/>

    <RevealExperience/>

    <section className="decks-section" aria-labelledby="featured-decks-heading"><div className="wrap"><div className="section-heading"><div><span className="eyebrow">TWO MORE WORLDS TO EXPLORE</span><h2 id="featured-decks-heading">Find your kind of magic.</h2></div><a className="button button-outline" href="/pages/decks">Browse all decks <ArrowRight size={16}/></a></div><div className="deck-grid home-featured-decks">{featuredDecks.map(deck => <div key={deck.slug}><DeckTile deck={deck}/><a className="text-link featured-download" href={`/pages/deck/${deck.slug}#deck-downloads`}>Free PDF · No account needed <ArrowRight size={16}/></a></div>)}</div></div></section>

    <section className="story-home-feature"><div className="wrap story-home-feature-inner">
      <AnimatedCardFan cards={[{image:"/images/birthday/bd01.webp",name:"The Wish"},{image:"/images/birthday/bd02.webp",name:"The Celebration"},{image:"/images/birthday/bd03.webp",name:"The New Year"}]}/>
      <div><span className="eyebrow">THE BIRTHDAY STORY GIFT</span><h2>Three cards.<br/><em>One unfolding wish.</em></h2><p>Open one chapter at a time. Tap into each reading and let the final note feel like theirs.</p><a className="button button-outline" href="/products/birthday-story-gift">Explore the story gift <ArrowRight size={16}/></a></div>
    </div></section>

    <section className="how-section wrap" aria-labelledby="physical-heading"><div className="how-intro"><span className="eyebrow">PHYSICAL CARDS · COMING SOON</span><h2 id="physical-heading">A little wonder,<br/><em>in your mailbox.</em></h2><p>The Mystery Club is a planned physical-card subscription. Join the free waitlist for launch news; no payment or subscription starts today.</p></div><div><p className="price-line">Coming soon · Planned from $7 / month</p><a className="button button-gold" href="/products/mystery-tarot-club#club-waitlist">Join the physical card waitlist <ArrowRight size={16}/></a><p className="fine-print">Pricing is indicative. Physical gifts and personalized cards are available for enquiries only.</p></div></section>
  </SiteShell>;
}
