"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Radio, RotateCcw } from "lucide-react";
import { CardArt } from "@/components/mystery";

type Stage="sealed"|"opening"|"revealed";

export function RevealExperience(){
  const [stage,setStage]=useState<Stage>("sealed");
  const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
  useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[]);
  function open(){
    if(stage!=="sealed")return;
    setStage("opening");
    timer.current=setTimeout(()=>setStage("revealed"),650);
  }
  function reset(){if(timer.current)clearTimeout(timer.current);setStage("sealed")}
  return <section id="reveal-card" className="reveal-section" aria-labelledby="reveal-heading">
    <div className="wrap reveal-layout">
      <div className="reveal-copy">
        <div className="eyebrow">A LITTLE PREVIEW OF THE RITUAL</div>
        <h2 id="reveal-heading">The moment before <em>you know.</em></h2>
        <p>The little seal can hold an NFC tag. Tap it with your phone to open the card’s story. Tap this one to try the reveal.</p>
        {stage==="revealed"
          ? <div className="reveal-actions"><button className="button button-outline" type="button" onClick={reset}><RotateCcw size={16}/> Seal it again</button><Link className="text-link" href="/pages/card/balkan-the-emperor">Read the full card <ArrowRight size={16}/></Link></div>
          : <button className="button button-gold" type="button" onClick={open} disabled={stage==="opening"}>{stage==="opening"?"Opening your card…":"Tap the seal to preview"} <ArrowRight size={16}/></button>}
        <p className="reveal-note">NFC seal concept · Sample card: The Emperor</p>
      </div>
      <div className={"reveal-stage reveal-"+stage}>
        <div className="reveal-halo" aria-hidden="true"/>
        <div className="reveal-envelope" aria-hidden={stage!=="sealed"}>
          <img src="/images/sealed-envelope.webp" alt=""/>
          <img className="envelope-seal-mark" src="/brand-seal.svg" alt=""/>
          {stage==="sealed"&&<button className="reveal-tap-seal" type="button" onClick={open} aria-label="Tap the seal to preview the card"/>}
        </div>
        {stage==="sealed"&&<div className="reveal-nfc-hint"><Radio size={17} aria-hidden="true"/> TAP THE SEAL</div>}
        <div className="reveal-card" aria-hidden={stage!=="revealed"}><CardArt cardCode="bk04"/></div>
        <div className="reveal-reading" aria-live="polite">
          {stage==="revealed"&&<><span>IV · THE EMPEROR</span><p>Stand where the mountains meet the sky. Your strength has a shape.</p></>}
        </div>
      </div>
    </div>
  </section>;
}
