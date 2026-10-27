import { AnimatedCardFan } from "@/components/animated-card-fan";
import { ArrowRight, Sparkles } from "lucide-react";
import { CardArt, DeckTile, SiteShell } from "@/components/mystery";
import { RevealExperience } from "@/components/reveal-experience";
import { PowerAnimalFeature } from "@/components/power-animal-feature";
import { CoffeeFeature } from "@/components/coffee-feature";
import { everydayDecks } from "@/lib/cards";
import { cosmicDecks } from "@/lib/cosmic-decks";

export default function Home() {
  return <SiteShell>
    <section className="colani-hero" aria-labelledby="home-heading">
      <div className="wrap colani-hero-inner">
        <div className="colani-hero-copy">
          <span className="eyebrow colani-hero-eyebrow"><span aria-hidden="true"/> MYSTERY TAROT CARD · OBJECTS OF WONDER</span>
          <h1 id="home-heading">A story in<br/><em>every</em><br/>sealed card<span>.</span></h1>
          <p>Collect a card. Send a wish. Open a story made just for the moment.</p>
          <div className="hero-actions">
            <a className="button button-gold" href="/products/mystery-tarot-club">Explore the club <ArrowRight size={17}/></a>
            <a className="text-link" href="/pages/reading">Draw your reading <ArrowRight size={16}/></a>
          </div>
          <span className="hero-footnote"><Sparkles size={16} aria-hidden="true"/> A surprise in every envelope · From $7/month</span>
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

    <section className="hidden-laws-feature miami-flamingo-feature" aria-labelledby="miami-heading"><div className="wrap hidden-laws-feature-inner"><div className="hidden-laws-feature-copy"><span className="eyebrow">NEW · MIAMI ART DECO EDITION</span><h2 id="miami-heading">Miami Flamingo.</h2><p>78 luminous tarot cards. Pink flamingos, ocean light, and the golden geometry of South Beach.</p><a className="button button-outline" href="/pages/deck/miami-flamingo">Discover the full deck <ArrowRight size={16}/></a></div><a className="hidden-laws-feature-art" href="/pages/deck/miami-flamingo" aria-label="Explore all 78 Miami Flamingo tarot cards"><CardArt cardCode="mf02" compact/><CardArt cardCode="mf17" compact/><CardArt cardCode="mf19" compact/></a></div></section>
    <section className="hidden-laws-feature" aria-labelledby="hidden-laws-heading"><div className="wrap hidden-laws-feature-inner"><div className="hidden-laws-feature-copy"><span className="eyebrow">NEW · CELESTIAL COLLAGE EDITION</span><h2 id="hidden-laws-heading">The Hidden Laws.</h2><p>31 strange and beautiful worlds. A thoughtful message and one grounded action for each day.</p><a className="button button-outline" href="/pages/deck/hidden-laws">Enter the collection <ArrowRight size={16}/></a></div><a className="hidden-laws-feature-art" href="/pages/deck/hidden-laws" aria-label="Explore all 31 Hidden Laws cards"><CardArt cardCode="hl02" compact/><CardArt cardCode="hl01" compact/><CardArt cardCode="hl04" compact/></a></div></section>

    <section className="notebook-home" aria-labelledby="notebook-home-title"><div className="wrap notebook-home-inner">
      <a className="notebook-home-art" href="/products/the-unwritten-card" aria-label="Explore the Midnight Edition notebook"><img src="/images/notebooks/midnight-mockup.webp" alt="The Midnight Edition notebook and its open lined pages" width={1536} height={1024} loading="lazy" decoding="async"/></a>
      <div><span className="eyebrow">NEW · THE MIDNIGHT NOTEBOOK</span><h2 id="notebook-home-title">The Unwritten<br/><em>Card.</em></h2><p>A moonlit cover. 120 lined pages. A place for the thoughts, readings, and little discoveries that are yours alone.</p><a className="button button-gold" href="/products/the-unwritten-card">Explore the notebook <ArrowRight size={16}/></a><p className="notebook-home-meta">Full PDF available · Printed edition enquiries</p></div>
    </div></section>

    <PowerAnimalFeature/>

    <section className="offers-section ritual-offers" aria-labelledby="offers-heading">
      <div className="wrap">
        <div className="section-heading"><div><span className="eyebrow">THE COLLECTION</span><h2 id="offers-heading">Find your kind of magic.</h2></div><p>For an ordinary Tuesday, a birthday, or a new chapter.</p></div>
        <div className="offer-grid">
          <a href="/products/mystery-tarot-club" className="offer-card">
            <div className="offer-visual offer-visual-club" aria-hidden="true">
              <div className="offer-art-pair"><div className="offer-art-back"><CardArt cardCode="aa02" compact/></div><div className="offer-art-front"><CardArt cardCode="pd17" compact/></div></div>
            </div>
            <div className="offer-content">
              <span className="offer-kicker"><span>01</span> The ritual</span>
              <h3>The Mystery Club</h3><p>A fresh little surprise in your mailbox each month.</p>
              <div className="offer-bottom"><span className="offer-price"><span className="offer-price-prefix">From</span><strong>$7</strong><span>/ month</span></span><span className="offer-action" aria-hidden="true"><ArrowRight size={20}/></span></div>
            </div>
          </a>
          <a href="/products/mystery-box" className="offer-card">
            <div className="offer-visual offer-visual-box"><img src="/images/mystery-box-mockup.webp" alt="Navy and gold gift box with five tarot cards" loading="lazy" decoding="async"/></div>
            <div className="offer-content">
              <span className="offer-kicker"><span>02</span> The gift</span>
              <h3>The Mystery Box</h3><p>Five sealed cards, ready for someone you love.</p>
              <div className="offer-bottom"><span className="offer-price"><strong>$29</strong><span>/ box</span></span><span className="offer-action" aria-hidden="true"><ArrowRight size={20}/></span></div>
            </div>
          </a>
          <a href="/collections/birthday" className="offer-card">
            <div className="offer-visual offer-visual-birthday" aria-hidden="true"><div className="offer-birthday-art"><CardArt cardCode="bd01" compact/></div></div>
            <div className="offer-content">
              <span className="offer-kicker"><span>03</span> The celebration</span>
              <h3>Birthday Tarot</h3><p>A wish and a keepsake for the year ahead.</p>
              <div className="offer-bottom"><span className="offer-price offer-price-text">Explore birthdays</span><span className="offer-action" aria-hidden="true"><ArrowRight size={20}/></span></div>
            </div>
          </a>
        </div>
      </div>
    </section>

    <RevealExperience/>

    <section className="decks-section cosmic-home-section" id="cosmic-decks" aria-labelledby="cosmic-home-heading"><div className="wrap"><div className="section-heading"><div><span className="eyebrow">FOUR NEW WORLDS · 312 ORIGINAL CARDS</span><h2 id="cosmic-home-heading">Enter the cosmic collection.</h2></div><p>Four complete 78-card decks. Browse the artwork, open a reading, and keep the full deck.</p></div><div className="deck-grid">{cosmicDecks.map(deck => <DeckTile key={deck.slug} deck={deck}/>)}</div><a className="text-link cosmic-browse-all" href="/collections/singles">Explore all the cards <ArrowRight size={16}/></a></div></section>

    <section className="story-home-feature"><div className="wrap story-home-feature-inner">
      <AnimatedCardFan cards={[{image:"/images/birthday/bd01.webp",name:"The Wish"},{image:"/images/birthday/bd02.webp",name:"The Celebration"},{image:"/images/birthday/bd03.webp",name:"The New Year"}]}/>
      <div><span className="eyebrow">THE BIRTHDAY STORY GIFT</span><h2>Three cards.<br/><em>One unfolding wish.</em></h2><p>Open one chapter at a time. Tap into each reading and let the final note feel like theirs.</p><a className="button button-outline" href="/products/birthday-story-gift">Explore the story gift <ArrowRight size={16}/></a></div>
    </div></section>

    <section className="how-section wrap"><div className="how-intro"><span className="eyebrow">HOW IT WORKS</span><h2>Made for the<br/><em>moment of opening.</em></h2><p>Open the envelope, discover your card, and explore its story in our online collection.</p></div><div className="steps"><div><span>01</span><h3>Receive a sealed card</h3><p>Keep the surprise or give it to someone special.</p></div><div><span>02</span><h3>Discover the story</h3><p>Find your card in the online collection and read its message.</p></div><div><span>03</span><h3>Make it yours</h3><p>Read, reflect, and explore the collection.</p></div></div></section>

    <CoffeeFeature/>
    <section className="decks-section"><div className="wrap"><div className="section-heading"><div><span className="eyebrow">MORE WORLDS TO WANDER</span><h2>Find your everyday magic.</h2></div><a className="text-link" href="/pages/decks">View all decks <ArrowRight size={16}/></a></div><div className="deck-grid">{everydayDecks.map(deck => <DeckTile key={deck.slug} deck={deck}/>)}</div></div></section>
    <section className="sister-section wrap"><div><span className="eyebrow">FROM OUR SISTER WORLDS</span><h2>More stories to discover.</h2><p>Meet the decks living in their own worlds. Their physical cards may join this collection later.</p></div><div className="sister-cards"><a href="https://www.thecatpriestess.com/deck/17-the-stellar-path" target="_blank" rel="noopener noreferrer"><CardArt cardCode="cp17"/><span>The Cat Priestess <ArrowRight size={15}/></span></a><a href="https://alienkukers.com/" target="_blank" rel="noopener noreferrer"><CardArt cardCode="akback"/><span>Alien Kukers <ArrowRight size={15}/></span></a></div></section>
  </SiteShell>;
}
