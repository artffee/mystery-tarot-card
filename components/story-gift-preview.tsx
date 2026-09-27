"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, RotateCcw } from "lucide-react";
import { CardArt } from "@/components/mystery";

const chapters=[
  {code:"bd01",title:"The Wish",moment:"OPEN ON YOUR BIRTHDAY",prompt:"What would you like to invite into this year?",choices:["Courage","Connection","Wonder"],reading:"Every new year begins with a wish. Choose the feeling you want to carry forward."},
  {code:"bd02",title:"The Celebration",moment:"OPEN WHEN YOU WANT TO REMEMBER THE DAY",prompt:"How will you keep this moment?",choices:["Tell a story","Save a photo","Make a toast"],reading:"The people who celebrate you become part of this chapter. Give one moment a place to stay."},
  {code:"bd03",title:"The New Year",moment:"OPEN WHEN YOU ARE READY FOR WHAT'S NEXT",prompt:"Your next chapter",choices:[],reading:"A new chapter can begin without a perfect plan. Take a little of this day with you."}
];
const endings:Record<string,string>={
  Courage:"May courage help you take the next step, even when the whole path is still a mystery.",
  Connection:"May connection remind you how many people are glad to walk beside you.",
  Wonder:"May wonder keep opening doors you did not know were there."
};

export function StoryGiftPreview(){
  const [chapter,setChapter]=useState(-1);
  const [name,setName]=useState("");
  const [wish,setWish]=useState("");
  const [ritual,setRitual]=useState("");
  const current=chapter>=0?chapters[chapter]:null;
  const next=()=>setChapter(value=>Math.min(value+1,2));
  const reset=()=>{setChapter(-1);setWish("");setRitual("");};
  const recipient=name.trim().slice(0,30);

  return <div className="story-preview">
    <div className="story-preview-top">
      <div><div className="eyebrow">TRY THE STORY</div><h2>Open one moment at a time.</h2></div>
      <nav className="story-progress" aria-label="Story chapters">
        {chapters.map((item,index)=><button type="button" className={chapter===index?"active":""} aria-current={chapter===index?"step":undefined} aria-label={`Chapter ${index+1}: ${item.title}`} onClick={()=>setChapter(index)} key={item.code}>{String(index+1).padStart(2,"0")}</button>)}
      </nav>
    </div>
    <div className="story-preview-stage" aria-live="polite">
      <div className="story-preview-visual">
        {current?<div className="story-preview-card" key={current.code}><CardArt cardCode={current.code}/></div>:<div className="story-preview-envelope"><img src="/images/sealed-envelope-logo.webp" alt="A navy envelope with the new star embossed in its gold seal"/></div>}
      </div>
      <div className="story-preview-copy">
        {current?<>
          <span className="story-chapter-label">CHAPTER {chapter+1} / 03 · {current.moment}</span>
          <h3>{current.title}{recipient?<span> for {recipient}</span>:null}</h3>
          <p>{current.reading}</p>
          {chapter<2?<div className="story-choice">
            <strong>{current.prompt}</strong>
            <div className="story-choice-buttons">
              {current.choices.map(choice=><button key={choice} type="button" className={(chapter===0?wish:ritual)===choice?"selected":""} aria-pressed={(chapter===0?wish:ritual)===choice} onClick={()=>chapter===0?setWish(choice):setRitual(choice)}>{choice}</button>)}
            </div>
          </div>:<div className="story-finale"><span>A NOTE FOR THE YEAR AHEAD</span><p>{endings[wish]||"May this year leave space for the unexpected things that feel like yours."}</p><small>{ritual? `Keep it close: ${ritual.toLowerCase()}.`:"Choose a moment in chapter 2 to add a keepsake thought."}</small></div>}
          {chapter<2?<button className="button button-gold" type="button" onClick={next} disabled={chapter===0?!wish:!ritual}>Open chapter {chapter+2} <ArrowRight size={16}/></button>:<button className="story-reset" type="button" onClick={reset}><RotateCcw size={16}/> Start again</button>}
          <Link className="story-full-reading" href={`/pages/card/birthday-${chapter===0?"the-wish":chapter===1?"the-celebration":"the-new-year"}`}>Read the full card meaning →</Link>
        </>:<>
          <span className="story-chapter-label">THE THREE-CARD PREVIEW</span>
          <h3>A birthday story they make their own.</h3>
          <p>Three cards form a small journey: make a wish, remember the celebration, then carry a thought into the new year. The recipient decides when to open each chapter.</p>
          <label className="form-field">Who is it for? <input value={name} onChange={event=>setName(event.target.value)} maxLength={30} placeholder="Their first name (optional)"/></label>
          <button className="button button-gold" type="button" onClick={next}>Open the first card <ArrowRight size={16}/></button>
        </>}
      </div>
    </div>
    <p className="story-preview-footnote">Use 01–03 to jump between chapters. Choices stay on this screen and do not change a physical card or place an order.</p>
  </div>;
}
