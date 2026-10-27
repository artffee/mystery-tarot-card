"use client";
import { responsiveImageProps } from "@/lib/responsive-art";

import { useEffect, useRef, useState } from "react";

type PreviewCard = { image: string; name: string };
export function AnimatedCardFan({ cards }: { cards: PreviewCard[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(true);
  const [documentVisible, setDocumentVisible] = useState(true);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReduceMotion(media.matches);
    const updateVisibility = () => setDocumentVisible(!document.hidden);
    updateMotion(); updateVisibility();
    media.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.15 });
    if (root.current) observer.observe(root.current);
    return () => { observer.disconnect(); media.removeEventListener("change", updateMotion); document.removeEventListener("visibilitychange", updateVisibility); };
  }, []);
  useEffect(() => {
    if (paused || interacting || reduceMotion || !visible || !documentVisible || cards.length < 2) return;
    const timer = window.setInterval(() => setStep(value => (value + 1) % cards.length), 4500);
    return () => window.clearInterval(timer);
  }, [paused, interacting, reduceMotion, visible, documentVisible, cards.length]);
  if (!cards.length) return null;
  const move = (direction: number) => { setPaused(true); setStep(value => (value + direction + cards.length) % cards.length); };
  return <div ref={root} className="animated-card-preview" onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)} onFocusCapture={() => setInteracting(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false); }}>
    <div className="story-home-mini-cards" role="group" aria-label="Birthday card preview">
      {[0, 1, 2].map(slot => <div key={slot} className="tarot-art tarot-birthday tarot-compact animated-fan-slot">
        {cards.map((card, index) => <img key={card.image} className={`animated-fan-face${index === (step + slot) % cards.length ? " is-visible" : ""}`} {...responsiveImageProps(card.image, "(max-width: 760px) 160px, 220px")} alt={index === (step + slot) % cards.length ? card.name : ""} aria-hidden={index !== (step + slot) % cards.length}/>)}
      </div>)}
    </div>
    <div className="animated-fan-controls">
      <button type="button" onClick={() => move(-1)} aria-label="Show previous card">← Previous</button>
      {!reduceMotion && <button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused}>{paused ? "Play cards" : "Pause cards"}</button>}
      <button type="button" onClick={() => move(1)} aria-label="Show next card">Next →</button>
    </div>
  </div>;
}
