import Link from "next/link";
import { ArrowRight, RotateCcw } from "lucide-react";
import { CardArt } from "@/components/mystery";

const chapters=[
  {code:"bd01",slug:"birthday-the-wish",title:"The Wish",moment:"OPEN ON YOUR BIRTHDAY",reading:"Every new year begins with a wish. Choose the feeling you want to carry forward."},
  {code:"bd02",slug:"birthday-the-celebration",title:"The Celebration",moment:"OPEN WHEN YOU WANT TO REMEMBER THE DAY",reading:"The people who celebrate you become part of this chapter. Give one moment a place to stay."},
  {code:"bd03",slug:"birthday-the-new-year",title:"The New Year",moment:"OPEN WHEN YOU ARE READY FOR WHAT'S NEXT",reading:"A new chapter can begin without a perfect plan. Take a little of this day with you."}
];

export function StoryGiftPreview(){
  return <div className="story-preview" id="story-preview">
    <div className="story-preview-top">
      <div><div className="eyebrow">TRY THE STORY</div><h2>Open one moment at a time.</h2></div>
      <nav className="story-progress" aria-label="Story chapters">
        {chapters.map((item,index)=><a className={`story-tab-${index+1}`} href={`#story-chapter-${index+1}`} aria-label={`Chapter ${index+1}: ${item.title}`} key={item.code}>{String(index+1).padStart(2,"0")}</a>)}
      </nav>
    </div>
    <div className="story-preview-stage">
      <article className="story-panel story-panel-intro" id="story-start">
        <div className="story-preview-visual"><div className="story-preview-envelope"><img src="/images/sealed-envelope-logo.webp" alt="A navy envelope with a star embossed in its gold seal"/></div></div>
        <div className="story-preview-copy">
          <span className="story-chapter-label">THE THREE-CARD PREVIEW</span>
          <h3>A birthday story they make their own.</h3>
          <p>Three cards form a small journey: make a wish, remember the celebration, then carry a thought into the new year. The recipient decides when to open each chapter.</p>
          <a className="button button-gold" href="#story-chapter-1">Open the first card <ArrowRight size={16}/></a>
        </div>
      </article>
      <article className="story-panel" id="story-chapter-1">
        <div className="story-preview-visual"><div className="story-preview-card"><CardArt cardCode="bd01"/></div></div>
        <div className="story-preview-copy">
          <span className="story-chapter-label">CHAPTER 1 / 03 · {chapters[0].moment}</span>
          <h3>{chapters[0].title}</h3><p>{chapters[0].reading}</p>
          <fieldset className="story-choice"><legend>What would you like to invite into this year?</legend><div className="story-choice-buttons">
            {[["courage","Courage"],["connection","Connection"],["wonder","Wonder"]].map(([value,label])=><label className="story-option" key={value}><input className={`sr-only story-wish-${value}`} type="radio" name="story-wish" value={value}/><span>{label}</span></label>)}
          </div></fieldset>
          <a className="button button-gold" href="#story-chapter-2">Open chapter 2 <ArrowRight size={16}/></a>
          <Link className="story-full-reading" href={`/pages/card/${chapters[0].slug}`}>Read the full card meaning →</Link>
        </div>
      </article>
      <article className="story-panel" id="story-chapter-2">
        <div className="story-preview-visual"><div className="story-preview-card"><CardArt cardCode="bd02"/></div></div>
        <div className="story-preview-copy">
          <span className="story-chapter-label">CHAPTER 2 / 03 · {chapters[1].moment}</span>
          <h3>{chapters[1].title}</h3><p>{chapters[1].reading}</p>
          <fieldset className="story-choice"><legend>How will you keep this moment?</legend><div className="story-choice-buttons">
            {[["story","Tell a story"],["photo","Save a photo"],["toast","Make a toast"]].map(([value,label])=><label className="story-option" key={value}><input className={`sr-only story-ritual-choice-${value}`} type="radio" name="story-ritual" value={value}/><span>{label}</span></label>)}
          </div></fieldset>
          <a className="button button-gold" href="#story-chapter-3">Open chapter 3 <ArrowRight size={16}/></a>
          <Link className="story-full-reading" href={`/pages/card/${chapters[1].slug}`}>Read the full card meaning →</Link>
        </div>
      </article>
      <article className="story-panel" id="story-chapter-3">
        <div className="story-preview-visual"><div className="story-preview-card"><CardArt cardCode="bd03"/></div></div>
        <div className="story-preview-copy">
          <span className="story-chapter-label">CHAPTER 3 / 03 · {chapters[2].moment}</span>
          <h3>{chapters[2].title}</h3><p>{chapters[2].reading}</p>
          <div className="story-finale"><span>A NOTE FOR THE YEAR AHEAD</span>
            <p className="story-finale-message story-finale-generic">May this year leave space for the unexpected things that feel like yours.</p>
            <p className="story-finale-message story-finale-courage">May courage help you take the next step, even when the whole path is still a mystery.</p>
            <p className="story-finale-message story-finale-connection">May connection remind you how many people are glad to walk beside you.</p>
            <p className="story-finale-message story-finale-wonder">May wonder keep opening doors you did not know were there.</p>
            <small className="story-ritual-message story-ritual-generic">Choose a moment in chapter 2 to add a keepsake thought.</small>
            <small className="story-ritual-message story-ritual-story">Keep it close: tell a story.</small>
            <small className="story-ritual-message story-ritual-photo">Keep it close: save a photo.</small>
            <small className="story-ritual-message story-ritual-toast">Keep it close: make a toast.</small>
          </div>
          <a className="story-reset" href="#story-start"><RotateCcw size={16}/> Back to the start</a>
          <Link className="story-full-reading" href={`/pages/card/${chapters[2].slug}`}>Read the full card meaning →</Link>
        </div>
      </article>
    </div>
    <p className="story-preview-footnote">Use 01–03 to jump between chapters. Choices stay on this page and do not change a physical card or place an order.</p>
  </div>;
}
