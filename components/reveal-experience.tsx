"use client";
import { responsiveImageProps } from "@/lib/responsive-art";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Sparkles, RotateCcw } from "lucide-react";
import { CardArt } from "@/components/mystery";

type Stage="sealed"|"opening"|"revealed";

export function RevealExperience(){
  const [stage,setStage]=useState<Stage>("sealed");
  const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
  useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[]);
  function open(){
    if(stage!=="sealed")return;
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){setStage("revealed");return;}
    setStage("opening");
    timer.current=setTimeout(()=>setStage("revealed"),650);
  }
  function reset(){if(timer.current)clearTimeout(timer.current);setStage("sealed")}
  return <section id="reveal-card" className="reveal-section" aria-labelledby="reveal-heading">
    <div className="wrap reveal-layout">
      <div className="reveal-copy">
        <div className="eyebrow">A LITTLE PREVIEW OF THE RITUAL</div>
        <h2 id="reveal-heading">The moment before <em>you know.</em></h2>
        <p>A sealed envelope holds a little surprise. Open this sample to discover the card and its story.</p>
        {stage==="revealed"
          ? <div className="reveal-actions"><button className="button button-outline" type="button" onClick={reset}><RotateCcw size={16}/> Seal it again</button><a className="text-link" href="/pages/card/balkan-the-emperor">Read the full card <ArrowRight size={16}/></a></div>
          : <button className="button button-gold" type="button" onClick={open} disabled={stage==="opening"}>{stage==="opening"?"Opening your card…":"Open the envelope"} <ArrowRight size={16}/></button>}
        <p className="reveal-note">Interactive card preview · Sample card: The Emperor</p>
      </div>
      <div className={"reveal-stage reveal-"+stage}>
        <div className="reveal-halo" aria-hidden="true"/>
        <div className="reveal-envelope" aria-hidden={stage!=="sealed"}>
          <img {...responsiveImageProps("/images/sealed-envelope-logo.webp", "(max-width: 760px) 90vw, 490px")} alt=""/>
          {stage==="sealed"&&<button className="reveal-tap-seal" type="button" onClick={open} aria-label="Open the envelope to preview the card"/>}
        </div>
        {stage==="sealed"&&<button type="button" className="reveal-open-hint" onClick={open}><Sparkles size={17} aria-hidden="true"/> OPEN THE ENVELOPE</button>}
        <div className="reveal-card" aria-hidden={stage!=="revealed"}><CardArt cardCode="bk04"/></div>
        <div className="reveal-reading" aria-live="polite">
          {stage==="revealed"&&<><span>IV · THE EMPEROR</span><p>Stand where the mountains meet the sky. Your strength has a shape.</p></>}
        </div>
      </div>
    </div>
  </section>;
}
