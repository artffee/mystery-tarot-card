"use client";
import { useState } from "react";

const views = [
  { label: "Front cover", file: "midnight-cover.webp", alt: "Midnight Edition cover: an ivory staircase climbs from a tarot card toward the moon on deep teal." },
  { label: "Writing page", file: "midnight-notes.webp", alt: "An actual notebook page with light gray writing lines, a date field, and a page number." },
  { label: "Personal index", file: "midnight-index.webp", alt: "The personal index, with columns for a note page number and a word to find it by." },
  { label: "Back cover", file: "midnight-back.webp", alt: "Deep teal back cover with the words: A small place for a limitless mind." },
];

export function NotebookGallery() {
  const [selected, setSelected] = useState(0);
  const view = views[selected];
  return <div className="notebook-gallery">
    <div className="notebook-gallery-stage" id="notebook-selected-view">
      <img src={`/images/notebooks/${view.file}`} alt={view.alt} width={778} height={1167} fetchPriority="high" decoding="async" />
    </div>
    <div className="notebook-view-buttons" role="group" aria-label="Notebook page previews">
      {views.map((item, index) => <button type="button" key={item.file} aria-pressed={selected === index} aria-controls="notebook-selected-view" onClick={() => setSelected(index)}>{item.label}</button>)}
    </div>
    <p className="notebook-gallery-caption" aria-live="polite">{view.label} · From the complete notebook PDF</p>
  </div>;
}
