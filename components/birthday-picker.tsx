"use client";
import { useState } from "react";
import { EnquiryForm } from "@/components/enquiry-form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Input } from "@/components/ui/input";

const prices:Record<string,number>={"10":45,"25":95,"50":170,"100":300};
const designs=[["bd01","The Wish"],["bd02","The Celebration"],["bd03","The New Year"]];

export function BirthdayPicker(){
  const [size,setSize]=useState("10"),[design,setDesign]=useState("bd01"),[name,setName]=useState(""),[date,setDate]=useState(""),[tone,setTone]=useState("warm");
  const earliest=new Date();earliest.setUTCDate(earliest.getUTCDate()+10);const minDate=earliest.toISOString().slice(0,10);
  return <div className="birthday-picker">
    <div className="choice-label" id="birthday-design-label">Choose a card</div>
    <RadioGroup value={design} onValueChange={setDesign} aria-labelledby="birthday-design-label" className="choice-grid">
      {designs.map(([code,title])=><label className="choice" data-selected={design===code} key={code}><RadioGroupItem value={code} className="sr-only"/>{title}</label>)}
    </RadioGroup>
    <div className="choice-label" id="birthday-size-label">Cards in the pack</div>
    <RadioGroup value={size} onValueChange={setSize} aria-labelledby="birthday-size-label" className="choice-grid">
      {Object.keys(prices).map(n=><label className="choice" data-selected={size===n} key={n}><RadioGroupItem value={n} className="sr-only"/><strong>{n} cards</strong><small>${prices[n]}</small></label>)}
    </RadioGroup>
    <div className="birthday-fields">
      <label className="form-field">Name on the seal<Input value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Maya’s birthday" maxLength={80}/></label>
      <label className="form-field">Celebration date<Input type="date" min={minDate} value={date} onChange={e=>setDate(e.target.value)}/></label>
    </div>
    <label className="form-field">Message tone<select value={tone} onChange={e=>setTone(e.target.value)}><option value="warm">Warm and heartfelt</option><option value="playful">Playful</option><option value="dreamy">Dreamy and poetic</option></select></label>
    <p className="plan-summary">{size} × {designs.find(([code])=>code===design)?.[1]} · ${prices[size]}{name?` · ${name}`:""}{date?` · ${date}`:""}</p>
    <p className="fine-print">Indicative pricing. Final print, availability and delivery details will be confirmed by the studio.</p>
    <EnquiryForm kind="event" product="Birthday Cards" details={{cards:size,design,sealName:name,eventDate:date,tone}} blocked={!date||date<minDate?"Choose a celebration date at least 10 days away.":undefined}/>
  </div>;
}
