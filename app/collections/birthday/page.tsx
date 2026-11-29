import { pageMetadata } from "@/lib/seo";
import { ArrowRight } from "lucide-react";
import { CardArt, SiteShell } from "@/components/mystery";
import { cards } from "@/lib/cards";

export const metadata = pageMetadata(
  "/collections/birthday",
  "Birthday Tarot Cards",
  "Explore three illustrated birthday tarot cards for a wish, a celebration, and a new year. Preview personalized birthday party packs.",
);

const birthdayCards=cards.filter(card=>card.deck==="birthday");

export default function BirthdayCollection(){
  return <SiteShell>
    <section className="birthday-hero">
      <div className="wrap birthday-hero-layout">
        <div className="birthday-hero-copy">
          <div className="breadcrumb"><a href="/collections/events">Events</a> / Birthday</div>
          <div className="eyebrow">THE BIRTHDAY COLLECTION</div>
          <h1>A little wish for <em>your next chapter.</em></h1>
          <p>Beautifully unexpected birthday cards for the person at the center of the day. Choose a wish, share a moment, and open a reading to carry into the year ahead.</p>
          <div className="birthday-hero-actions">
            <a className="button button-gold" href="#birthday-cards">Meet the cards <ArrowRight size={16}/></a>
            <a className="text-link" href="/products/event-birthday">Explore party packs <ArrowRight size={16}/></a>
          </div>
          <span className="birthday-hero-note">Three original card designs · Personalization preview</span>
        </div>
        <div className="birthday-hero-art" aria-label="Birthday Tarot cards The Wish, The Celebration, and The New Year">
          <div className="birthday-orbit" aria-hidden="true"/>
          <div className="birthday-stack birthday-stack-left"><CardArt cardCode="bd02" priority/></div>
          <div className="birthday-stack birthday-stack-right"><CardArt cardCode="bd03" priority/></div>
          <div className="birthday-stack birthday-stack-front"><CardArt cardCode="bd01" priority/></div>
        </div>
      </div>
    </section>
    <section className="birthday-cards-section" id="birthday-cards">
      <div className="wrap">
        <div className="section-heading"><div><div className="eyebrow">THREE WAYS TO CELEBRATE</div><h2>Pick the message that feels like them.</h2></div></div>
        <div className="birthday-card-grid">
          {birthdayCards.map(card=><a className="birthday-card-choice" href={`/pages/card/${card.slug}`} key={card.code}>
            <div className="birthday-card-image"><CardArt cardCode={card.code}/></div>
            <span className="birthday-card-no">BIRTHDAY TAROT / {card.number}</span>
            <h3>{card.name}</h3>
            <p>{card.reading}</p>
            <span className="birthday-read">Open the reading <ArrowRight size={17}/></span>
          </a>)}
        </div>
        <p className="birthday-preview-note">Artwork and readings are ready to explore. Printed cards and final gift details are part of this design preview.</p>
      </div>
    </section>
    <section className="birthday-story-link"><div className="wrap birthday-story-link-inner"><div><div className="eyebrow">NEW GIFT IDEA</div><h2>A birthday story in three sealed chapters.</h2><p>Give all three cards together. They decide when to open each one, and the final reading follows the choices they make along the way.</p></div><a className="button button-gold" href="/products/birthday-story-gift">Try the story gift <ArrowRight size={16}/></a></div></section>
    <section className="birthday-gift-section">
      <div className="wrap birthday-gift-layout">
        <div>
          <div className="eyebrow">A PARTY FAVOR WITH A STORY</div>
          <h2>Make the day feel <em>personal.</em></h2>
          <p>Imagine a sealed card for each guest, with the celebrant’s name on the seal. A tap or a QR scan opens the card’s reading, so the little keepsake has a story beyond the party.</p>
          <a className="button button-gold" href="/products/event-birthday">Preview birthday packs <ArrowRight size={16}/></a>
        </div>
        <div className="birthday-gift-panel">
          <span>THE PLANNED PARTY PACK</span>
          <ul>
            <li><strong>01</strong><div>Choose a card design and pack size.</div></li>
            <li><strong>02</strong><div>Add a name, date, and message tone.</div></li>
            <li><strong>03</strong><div>Give guests a sealed card to open and read.</div></li>
          </ul>
          <p>Pack options begin at 10 cards. Send your choices to the studio for availability and delivery details.</p>
        </div>
      </div>
    </section>
  </SiteShell>;
}
