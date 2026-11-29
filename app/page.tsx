import { AnimatedCardFan } from "@/components/animated-card-fan";
import { ArrowRight, Sparkles } from "lucide-react";
import { CardArt, DeckTile, SiteShell } from "@/components/mystery";
import { RevealExperience } from "@/components/reveal-experience";
import { PowerAnimalFeature } from "@/components/power-animal-feature";
import { decks } from "@/lib/cards";
import { pageMetadata, siteName, siteOrigin } from "@/lib/seo";

export const metadata = pageMetadata(
  "/",
  "Free Tarot Readings & Printable Cards",
  "Draw one or three tarot cards for free, explore original illustrated decks, and download printable tarot and oracle PDFs. No account needed.",
);
const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteName,
  url: `${siteOrigin}/`,
};
const homeFaqs = [["What is free today?", "Read one or three cards and download the available deck PDFs and card artwork. No account or payment is required."], ["Can I order physical cards now?", "The physical club is coming soon. The waitlist is free and does not start a paid subscription. Physical gifts and personalized cards are available for enquiries only."], ["Are readings predictions?", "Readings are creative prompts for reflection and fun, not predictions or professional advice."], ["Where is my reading journal saved?", "Your journal stays in the browser where you saved it. It does not sync across devices; you can download a text copy or remove saved readings."]];
const featuredDecks = decks.filter(deck => ["miami-flamingo", "coffee"].includes(deck.slug));

export default function Home() {
  return <SiteShell>
    <script type="application/ld+json">{JSON.stringify(websiteJsonLd)}</script>
    <section className="colani-hero" aria-labelledby="home-heading">
      <div className="wrap colani-hero-inner">
        <div className="colani-hero-copy">
          <span className="eyebrow colani-hero-eyebrow"><span aria-hidden="true"/> MYSTERY TAROT CARD · OBJECTS OF WONDER</span>
          <h1 id="home-heading">A story in<br/><em>every</em><br/>sealed card<span>.</span></h1>
          <p>Draw a free reading for a fresh perspective. Print a card that speaks to you. Or join the waitlist for a little wonder in the mail.</p>
          <div className="hero-actions home-paths" aria-label="Choose your next step">
            <a className="button button-gold" href="/pages/reading">Get a Reading <ArrowRight size={17}/></a>
            <a className="button button-outline" href="/pages/free-printable-cards">Free Printable Cards <ArrowRight size={16}/></a>
            <a className="text-link" href="/products/mystery-tarot-club#club-waitlist">Join the Physical Card Waitlist <ArrowRight size={16}/></a>
          </div>
          <p className="fine-print">Free readings &amp; PDFs · No account needed · For reflection, not prediction</p>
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
    <section className="wrap how-section" aria-labelledby="home-faq-title"><div><span className="eyebrow">BEFORE YOU EXPLORE</span><h2 id="home-faq-title">A little clarity.</h2></div><div className="home-discovery-faq">{homeFaqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}<a className="text-link" href="/pages/info">All questions & contact →</a></div></section>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"FAQPage",inLanguage:"en",mainEntity:homeFaqs.map(([q,a])=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))}).replace(/</g,"\\u003c")}}/>
  </SiteShell>;
}
