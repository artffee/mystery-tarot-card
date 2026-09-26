"use client";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Input } from "@/components/ui/input";

const prices:Record<string,number>={"10":45,"25":95,"50":170,"100":300};
const designs=[["bd01","The Wish"],["bd02","The Celebration"],["bd03","The New Year"]];

export function BirthdayPicker(){
  const [size,setSize]=useState("10"),[design,setDesign]=useState("bd01"),[name,setName]=useState(""),[date,setDate]=useState(""),[tone,setTone]=useState("warm");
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
      <label className="form-field">Celebration date<Input type="date" value={date} onChange={e=>setDate(e.target.value)}/></label>
    </div>
    <label className="form-field">Message tone<select value={tone} onChange={e=>setTone(e.target.value)}><option value="warm">Warm and heartfelt</option><option value="playful">Playful</option><option value="dreamy">Dreamy and poetic</option></select></label>
    <p className="plan-summary">{size} × {designs.find(([code])=>code===design)?.[1]} · ${prices[size]}{name?` · ${name}`:""}{date?` · ${date}`:""}</p>
    <button className="button button-gold" type="button" disabled>Ordering opens with Shopify <ArrowRight size={16}/></button>
    <p className="fine-print">Design preview. Your choices are only shown on this page and are not saved. Final print and delivery details will be confirmed before launch.</p>
  </div>;
}
