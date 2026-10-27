"use client";
import { useRef, type ReactNode } from "react";

/** Buttons supplement native scrolling; swiping is never required. */
export function GuidePreview({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  function move(direction: number) {
    const node = track.current;
    if (!node) return;
    const card = node.querySelector<HTMLElement>(".power-animal-guide");
    const distance = card ? card.getBoundingClientRect().width + 12 : node.clientWidth;
    node.scrollBy({ left: direction * distance, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }
  return <>
    <div ref={track} id="animal-guide-preview" className="power-animal-preview" role="region" aria-label="Preview three animal guide cards" tabIndex={0}>{children}</div>
    <div className="guide-preview-controls" role="group" aria-label="Browse animal guides">
      <button type="button" aria-controls="animal-guide-preview" onClick={() => move(-1)}>← Previous</button>
      <button type="button" aria-controls="animal-guide-preview" onClick={() => move(1)}>Next →</button>
    </div>
    <p className="power-animal-swipe">Use Previous and Next, or swipe · Tap a card for its reading</p>
  </>;
}
