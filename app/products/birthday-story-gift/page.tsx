import { pageMetadata } from "@/lib/seo";
import { ArrowRight, BookOpen } from "lucide-react";
import { CardArt, SiteShell } from "@/components/mystery";
import { EnquiryForm } from "@/components/enquiry-form";
import { StoryGiftPreview } from "@/components/story-gift-preview";

export const metadata = pageMetadata(
  "/products/birthday-story-gift",
  "Birthday Story Gift",
  "Preview an illustrated three-card birthday story with choices and a reading to open at your own pace.",
);

export default function BirthdayStoryGift(){
  return <SiteShell>
    <section className="story-gift-hero">
      <div className="wrap story-gift-hero-layout">
        <div>
          <div className="breadcrumb"><a href="/collections/birthday">Birthday collection</a> / Story Gift</div>
          <div className="eyebrow">A GIFT THAT UNFOLDS</div>
          <h1>One birthday.<br/><em>Three moments to keep.</em></h1>
          <p>A small story told through three illustrated tarot cards. Give them together, then let the birthday person choose when to open each sealed chapter and shape the final reflection.</p>
          <a className="button button-gold" href="#story-preview">Try the three-card story <ArrowRight size={16}/></a>
          <span className="story-gift-hero-note">Gift concept preview · No checkout yet</span>
        </div>
        <div className="story-gift-art" aria-label="Three Birthday Tarot cards forming a story">
          <div className="story-gift-art-card"><CardArt cardCode="bd01" priority/><span>01 · WISH</span></div>
          <div className="story-gift-art-card"><CardArt cardCode="bd02" priority/><span>02 · CELEBRATE</span></div>
          <div className="story-gift-art-card"><CardArt cardCode="bd03" priority/><span>03 · BEGIN</span></div>
        </div>
      </div>
    </section>
    <section className="story-gift-explainer"><div className="wrap story-gift-explainer-grid">
      <div><span>01</span><h2>Give the whole story</h2><p>The planned gift holds three sealed birthday cards, so there is something beautiful to open now and two more moments waiting.</p></div>
      <div><span>02</span><h2>Let them set the pace</h2><p>They can open a card on the birthday, revisit the day later, and begin the next chapter whenever it feels right.</p></div>
      <div><span>03</span><h2>Open the reading</h2><p>Explore each card’s story online. In this preview, a simple choice gives the final note a personal direction.</p></div>
    </div></section>
    <section className="story-gift-preview-section" id="story-preview"><div className="wrap"><StoryGiftPreview/></div></section>
    <section className="wrap enquiry-section"><h2>Make a birthday story.</h2><EnquiryForm kind="product" product="Birthday Story Gift"/></section>
    <section className="story-gift-includes"><div className="wrap story-gift-includes-layout"><div><div className="eyebrow">WHAT THE GIFT COULD INCLUDE</div><h2>Paper to hold. A story to revisit.</h2><p>Three illustrated birthday cards and individual readings are ready in the preview. The physical concept adds three sealed envelopes together, a name on the gift, and printed QR links to the readings. Ask the studio about availability, packaging and personalization.</p></div><div className="story-gift-includes-note"><BookOpen size={25} aria-hidden="true"/><strong>A story to open now</strong><p>Try the three-card story online. Contact the studio about physical cards, personalization, and delivery.</p><a href="/collections/birthday">Explore the birthday cards <ArrowRight size={16}/></a></div></div></section>
  </SiteShell>;
}
