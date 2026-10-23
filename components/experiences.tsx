"use client";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { EnquiryForm } from "@/components/enquiry-form";
import { decks } from "@/lib/cards";
const availableDeckCodes = decks.map(deck => deck.code);

export function ClubPicker() {
  const [count,setCount]=useState("1"),[mode,setMode]=useState("mix"),[chosen,setChosen]=useState<string[]>([]);
  const price:Record<string,number>={"1":7,"3":15,"5":22};
  useEffect(()=>{
    const context=(document as Document & {modelContext?:{registerTool:(tool:object,options:{signal:AbortSignal})=>void|Promise<void>}}).modelContext;
    if(!context?.registerTool)return;
    const lifecycle=new AbortController();
    try{void Promise.resolve(context.registerTool({
      name:"configure_club_preview",title:"Configure Mystery Club preview",
      description:"Stage a card count and deck preference in the visible club selector. This is a design preview and does not place an order.",
      inputSchema:{type:"object",properties:{cards:{type:"integer",enum:[1,3,5]},deckMode:{type:"string",enum:["mix","pick"]},deckCodes:{type:"array",items:{type:"string",enum:availableDeckCodes},uniqueItems:true}},required:["cards","deckMode"],additionalProperties:false},
      annotations:{readOnlyHint:false,untrustedContentHint:false},
      async execute(input:unknown){
        const value=input as {cards?:number;deckMode?:string;deckCodes?:string[]};
        if(![1,3,5].includes(value?.cards||0)||!["mix","pick"].includes(value?.deckMode||"")||value.deckCodes?.some(c=>!availableDeckCodes.includes(c)))throw new Error("Choose 1, 3, or 5 cards and a valid deck mode.");
        const codes=value.deckMode==="pick"?(value.deckCodes||[]):[];
        if(value.deckMode==="pick"&&!codes.length)throw new Error("Pick at least one deck.");
        setCount(String(value.cards));setMode(value.deckMode||"mix");setChosen(codes);
        await new Promise(resolve=>requestAnimationFrame(resolve));
        return {cards:value.cards,deckMode:value.deckMode,deckCodes:codes,pricePerMonth:price[String(value.cards)],status:"preview staged"};
      }
    },{signal:lifecycle.signal})).catch(()=>{});}catch{}
    return ()=>lifecycle.abort();
  },[]);
  return <section id="club-waitlist" className="club-waitlist" aria-labelledby="club-waitlist-heading" tabIndex={-1}>
    <h2 id="club-waitlist-heading">Join the Club waitlist.</h2>
    <p>Choose your cards, leave your name and email, then submit below. Joining is free.</p>
    <div className="choice-label" id="cards-label">Cards in each envelope</div>
    <RadioGroup value={count} onValueChange={setCount} aria-labelledby="cards-label" className="choice-grid">
      {["1","3","5"].map(n=><label className="choice" data-selected={count===n} key={n}><RadioGroupItem value={n} className="sr-only"/><strong>{n} {n==="1"?"card":"cards"}</strong><small>{"$"+price[n]}/month</small></label>)}
    </RadioGroup>
    <div className="choice-label" id="deck-label">Choose your decks</div>
    <RadioGroup value={mode} onValueChange={setMode} aria-labelledby="deck-label" className="choice-grid">
      <label className="choice" data-selected={mode==="mix"}><RadioGroupItem value="mix" className="sr-only"/>Surprise mix</label>
      <label className="choice" data-selected={mode==="pick"}><RadioGroupItem value="pick" className="sr-only"/>Pick my decks</label>
    </RadioGroup>
    {mode==="pick" && <div className="check-list" style={{marginTop:14}}>{decks.map(d=><label key={d.code}><Checkbox checked={chosen.includes(d.code)} onCheckedChange={checked=>setChosen(checked?[...chosen,d.code]:chosen.filter(c=>c!==d.code))}/>{d.name}</label>)}</div>}
    <p className="plan-summary">{count} {count==="1"?"card":"cards"} each month · {"$"+price[count]}/month · {mode==="pick"&&chosen.length?chosen.join(", "):"surprise mix"}</p>
    <p className="fine-print">Planned pricing. Join the waitlist to hear when physical cards are available.</p>
    <EnquiryForm kind="club" product="Mystery Tarot Club" details={{cards:count,deckMode:mode,decks:mode==="pick"?chosen.join(", "):"Surprise mix"}} blocked={mode==="pick"&&!chosen.length?"Choose at least one deck above.":undefined}/>
  </section>;
}

export function EventPicker({type}:{type:string}) {
  const [size,setSize]=useState("10"),[name,setName]=useState(""),[date,setDate]=useState(""),[tone,setTone]=useState("warm");
  const prices:Record<string,number>={"10":45,"25":95,"50":170,"100":300};
  const earliest=new Date();earliest.setDate(earliest.getDate()+10);
  const minDate=earliest.toISOString().slice(0,10);
  return <>
    <div className="choice-label" id="size-label">Pack size</div>
    <RadioGroup value={size} onValueChange={setSize} aria-labelledby="size-label" className="choice-grid">{Object.keys(prices).map(n=><label className="choice" data-selected={size===n} key={n}><RadioGroupItem value={n} className="sr-only"/><strong>{n} cards</strong><small>{"$"+prices[n]}</small></label>)}</RadioGroup>
    <label className="form-field">Name on the seal <Input value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Maya's 8th Birthday" maxLength={80}/></label>
    <label className="form-field">Event date <Input type="date" min={minDate} value={date} onChange={e=>setDate(e.target.value)}/></label>
    <label className="form-field">Message tone <select value={tone} onChange={e=>setTone(e.target.value)}><option value="warm">Warm and heartfelt</option><option value="playful">Playful</option><option value="mysterious">A little mysterious</option></select></label>
    <p className="plan-summary">{size} {type.toLowerCase()} cards · {"$"+prices[size]} {name && "· "+name} {date && "· "+date}</p>
    <p className="fine-print">Indicative pricing. Choose an event at least 10 days away; delivery will be confirmed by the studio.</p>
    <EnquiryForm kind="event" product={type} details={{cards:size,sealName:name,eventDate:date,tone}} blocked={!date||date<minDate?"Choose an event date at least 10 days away.":undefined}/>
  </>;
}

export function OraclePreview({cardName,reading}:{cardName:string;reading:string}) {
  const [question,setQuestion]=useState(""),[answer,setAnswer]=useState(false);
  return <div className="oracle-box"><div className="eyebrow">ONE QUESTION, ONE MOMENT</div><h2>A moment of reflection</h2><p>What does {cardName} bring to mind for you? Use your question and the card’s meaning as a writing prompt.</p><Textarea maxLength={500} aria-label="Your question for the oracle" placeholder="What should I reflect on today?" value={question} onChange={e=>{setQuestion(e.target.value);setAnswer(false)}}/><button className="button button-outline" type="button" disabled={!question.trim()} onClick={()=>setAnswer(true)}>Open my reflection <ArrowRight size={16}/></button>{answer && <div className="oracle-result" role="status"><strong>Your reflection prompt</strong><p>{reading} What part of this feels most relevant to your question? Write down one small step that belongs to you today.</p><small>This guided prompt uses the card’s meaning; it is not an AI-generated answer.</small></div>}<p className="fine-print">Readings are for reflection and fun, not advice.</p></div>;
}

export function EmailPreview() {
  return <section className="email-band"><div className="wrap launch-signup"><div className="eyebrow">FROM THE MYSTERY STUDIO</div><h2>Be part of the next chapter.</h2><p>Hear when our physical card collection is ready.</p><EnquiryForm kind="updates" product="Physical card launch"/></div></section>;
}
