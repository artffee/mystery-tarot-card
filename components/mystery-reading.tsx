"use client";
import { responsiveImageProps } from "@/lib/responsive-art";
import { useEffect, useRef, useState } from "react";
import { drawMysteryCards } from "@/lib/mystery-draw.mjs";
import { saveReading } from "@/lib/journal";

export type ReadingCard = { code:string; slug:string; name:string; deck:string; deckName:string; image:string; back?:string; reading:string; full?:string; action?:string };
export function MysteryReading({cards, decks}:{cards:ReadingCard[];decks:{slug:string;name:string;count:number}[]}) {
  const resultStatus=useRef<HTMLParagraphElement>(null);
  const [count,setCount]=useState<1|3>(1);
  const [deck,setDeck]=useState("all");
  const [draw,setDraw]=useState<ReadingCard[]>([]);
  const [open,setOpen]=useState<string[]>([]);
  const [question,setQuestion]=useState("");
  const [intention,setIntention]=useState("");
  const [note,setNote]=useState(""),[saved,setSaved]=useState(false),[saveMessage,setSaveMessage]=useState("");
  useEffect(()=>{
    if(!draw.length)return;
    resultStatus.current?.focus({preventScroll:true});
    resultStatus.current?.scrollIntoView({block:"start",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
  },[draw]);
  const available=deck==="all" ? cards.length : cards.filter(c=>c.deck===deck).length;
  const labels=count===1 ? ["Your message"] : ["What brought you here","What needs your attention","A possible next step"];
  function reset(){setDraw([]);setOpen([]);setIntention("");setNote("");setSaved(false);setSaveMessage("");}
  function choose(){
    setNote("");setSaved(false);setSaveMessage("");
    const pool=deck==="all" ? cards : cards.filter(c=>c.deck===deck);
    setDraw(drawMysteryCards(pool,count,deck==="all"));setOpen([]);setIntention(question.trim());
  }
  return <div className="mystery-reading">
    <section className="reading-controls" aria-label="Choose your reading">
      <div className="reading-modes" role="group" aria-label="Number of cards">
        <button type="button" aria-pressed={count===1} onClick={()=>{setCount(1);reset();}}>One card <small>A moment to reflect</small></button>
        <button type="button" aria-pressed={count===3} disabled={available<3} onClick={()=>{setCount(3);reset();}}>Three cards <small>{available<3 ? "Choose a deck with three cards" : "Your unfolding story"}</small></button>
      </div>
      <label htmlFor="reading-deck">Choose your universe</label>
      <select id="reading-deck" value={deck} onChange={e=>{const value=e.target.value;setDeck(value);if(value!=="all" && cards.filter(c=>c.deck===value).length<3)setCount(1);reset();}}>
        <option value="all">Mix all decks · Mystery universe</option>
        {decks.map(d=><option key={d.slug} value={d.slug}>{d.name} · {d.count} cards</option>)}
      </select>
      <p className="reading-hint">{deck==="all" ? "Every deck has an equal chance. Three-card mixed readings bring together three different decks." : "Your cards are drawn from this deck, without repeats."}</p>
      <label htmlFor="reading-question">Your question or intention <span>(optional)</span></label>
      <input aria-describedby="reading-privacy" id="reading-question" value={question} maxLength={200} onChange={e=>setQuestion(e.target.value)} placeholder="What would I like to understand today?"/>
      <button type="button" className="button button-gold reading-draw" onClick={choose}>{draw.length ? "Draw a new reading" : `Draw ${count===1 ? "my mystery card" : "my three cards"}`}</button>
      <p className="reading-hint" id="reading-privacy">Your question stays in this browser. You can leave it blank. The cards offer prompts, not predictions.</p>
    </section>
    <section className="reading-results" aria-label="Your mystery reading">
      <p ref={resultStatus} tabIndex={-1} className="reading-status" role="status" aria-atomic="true">{draw.length ? open.length===draw.length ? "Your reading is open. Notice what resonates. You choose what to take with you." : `${draw.length-open.length} ${draw.length-open.length===1 ? "card is" : "cards are"} waiting. Choose a card to reveal its message.` : "Take a breath. Choose one or three cards, then draw when you’re ready."}</p>
      {intention ? <p className="reading-intention">“{intention}”</p> : null}
      {draw.length===3 && open.length<3 ? <button className="text-link" type="button" onClick={()=>setOpen(draw.map(c=>c.code))}>Reveal all three cards ✧</button> : null}
      <div className={`reading-spread reading-spread-${count}`}>
        {draw.map((card,i)=>{
          const revealed=open.includes(card.code);
          return <article className="reading-result" key={card.code}>
            <p className="reading-position">{count===3 ? `${i+1} · ` : ""}{labels[i]}</p>
            <button type="button" className={`reading-card ${revealed ? "reading-card-open" : ""}`} aria-label={revealed ? `${card.name}, ${card.deckName}, revealed` : `Reveal ${labels[i].toLowerCase()}`} aria-expanded={revealed} disabled={revealed} onClick={()=>setOpen(current=>current.includes(card.code)?current:[...current,card.code])}>
              {revealed ? <img {...responsiveImageProps(card.image, "(max-width: 760px) 280px, 360px", true)} alt={`${card.name} — ${card.deckName}`}/> : <><img {...responsiveImageProps("/images/mystery-universal-back.webp", "280px", true)} alt=""/><span className="reading-tap">Reveal card ✧</span></>}
            </button>
            {revealed ? <div className="reading-message"><p className="reading-deck-name">{card.deckName}</p><h2>{card.name}</h2><p>{card.reading}</p>{card.full && card.full!==card.reading ? <p>{card.full}</p> : null}{card.action ? <p className="reading-action"><strong>A small action</strong>{card.action}</p> : null}<a className="text-link" href={`/pages/card/${card.slug}`}>Explore this card →</a></div> : null}
          </article>;
        })}
      </div>
      {draw.length===3 && open.length===3 ? <div className="reading-reflection"><h2>Weave your story.</h2><p>Read the cards in order: where you have been, what is present, and what you might try next. Notice a shared feeling or an unexpected contrast. Which message feels most useful, and what small step could you take today?</p></div> : null}
      {draw.length>0 && open.length===draw.length ? <div className="journal-save"><label htmlFor="reading-note">What would you like to remember?</label><textarea aria-describedby="journal-privacy" id="reading-note" value={note} onChange={e=>setNote(e.target.value)} maxLength={2000} rows={3} placeholder="A thought, a feeling, one small next step…" disabled={saved}/><div className="journal-toolbar"><button className="button button-gold" type="button" disabled={saved} onClick={()=>{try{saveReading(draw,intention,note);setSaved(true);setSaveMessage("Saved in this browser.");}catch{setSaveMessage("Could not save. Please allow browser storage and try again.");}}}>{saved?"Saved in this browser":"Save to my journal"}</button><a href="/account" className="text-link">Open my journal →</a></div><p role="status">{saveMessage}</p><p className="fine-print" id="journal-privacy">Your intention and notes are saved only in this browser, on this device. They do not sync. Download your journal to keep a copy.</p></div> : null}
    </section>
  </div>;
}
