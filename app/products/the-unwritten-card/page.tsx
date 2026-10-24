import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight, BookOpen, Download, PenLine } from "lucide-react";
import { SiteShell } from "@/components/mystery";
import { NotebookGallery } from "@/components/notebook-gallery";
import { EnquiryForm } from "@/components/enquiry-form";

const pdf = "/downloads/The_Unwritten_Card_Midnight_Edition.pdf";
const url = "https://mysterytarotcard.com/products/the-unwritten-card";
const description = "The Unwritten Card, Midnight Edition: a celestial notebook with 120 lined writing pages, a personal index and illustrated covers. Explore the pages and download the complete PDF.";

export const metadata: Metadata = {
  title: "The Unwritten Card · Midnight Edition Notebook", description,
  alternates: { canonical: url },
  openGraph: { title: "The Unwritten Card · Midnight Edition", description, url,
    images: [{ url: "/images/notebooks/midnight-mockup.webp", width: 1536, height: 1024, alt: "The Midnight Edition notebook beside its open lined pages" }] },
  twitter: { card: "summary_large_image", title: "The Unwritten Card · Midnight Edition", description, images: ["/images/notebooks/midnight-mockup.webp"] },
};

export default function NotebookPage() {
  return <SiteShell>
    <section className="wrap notebook-hero" aria-labelledby="notebook-title">
      <NotebookGallery />
      <div className="notebook-copy">
        <div className="breadcrumb"><a href="/">Home</a> / Notebook</div>
        <span className="eyebrow">A PLACE FOR WHAT COMES NEXT</span>
        <h1 id="notebook-title">The Unwritten<br/><em>Card.</em></h1>
        <span className="notebook-edition">Midnight Edition</span>
        <p className="notebook-lede">Some thoughts arrive before their meaning. Give them a page.</p>
        <p>A moonlit staircase, a little mystery, and room for your own words. Keep daily notes, record a reading, or follow an idea wherever it takes you.</p>
        <dl className="notebook-specs">
          <div><dt>Writing space</dt><dd>120 lined pages</dd></div><div><dt>Complete PDF</dt><dd>126 pages</dd></div>
          <div><dt>Page size</dt><dd>6 × 9 inches</dd></div><div><dt>Your own pace</dt><dd>Undated</dd></div>
        </dl>
        <a className="button button-gold notebook-download" href={pdf} download="The_Unwritten_Card_Midnight_Edition.pdf"><Download size={18} aria-hidden="true"/>Download notebook PDF</a>
        <p className="notebook-file-note">Complete PDF · 4.8 MB · Includes front and back covers</p>
        <div className="notebook-secondary-links"><a href={pdf} target="_blank" rel="noopener noreferrer">Open PDF in a new tab <ArrowUpRight size={15} aria-hidden="true"/></a><a href="#printed-notebook">Ask about a printed copy <ArrowDown size={15} aria-hidden="true"/></a></div>
      </div>
    </section>
    <section className="notebook-inside" aria-labelledby="notebook-inside-title">
      <div className="wrap notebook-inside-grid">
        <div><span className="eyebrow">ROOM FOR YOUR OWN STORY</span><h2 id="notebook-inside-title">Quiet pages.<br/><em>Limitless possibilities.</em></h2><p>The artwork stays on the cover. Inside, fine rules and generous margins leave space for the things only you can write.</p></div>
        <div className="notebook-includes">
          <article><PenLine size={24} aria-hidden="true"/><div><h3>Write freely</h3><p>120 numbered, lined pages with a date field. Begin whenever a thought arrives.</p></div></article>
          <article><BookOpen size={24} aria-hidden="true"/><div><h3>Find your way back</h3><p>A personal index, an ownership page, and a quiet opening before the first note.</p></div></article>
          <article><Download size={24} aria-hidden="true"/><div><h3>Keep the complete design</h3><p>One PDF with both covers and every interior page. View it, save it, or print the notes pages for personal writing.</p></div></article>
        </div>
      </div>
      <figure className="wrap notebook-lifestyle"><img src="/images/notebooks/midnight-mockup.webp" alt="Concept mockup of the Midnight Edition notebook and open cream writing pages beside a brass pen" width={1536} height={1024} loading="lazy" decoding="async"/><figcaption>Printed notebook concept · The PDF page previews above show the actual design.</figcaption></figure>
    </section>
    <section className="wrap notebook-print-note" aria-labelledby="notebook-print-title"><h2 id="notebook-print-title">A note on printing</h2><p>The PDF is designed at 6 × 9 inches. For the writing interior, print PDF pages 2–125 at actual size on matching paper, or choose “Fit” for your paper size. Duplex printing uses the long-edge setting. The covers are separate design pages; a professionally bound copy needs a printer-specific cover setup.</p></section>
    <section className="wrap notebook-enquiry" id="printed-notebook" aria-labelledby="printed-notebook-title">
      <div><span className="eyebrow">PAPER TO HOLD</span><h2 id="printed-notebook-title">Want it in<br/><em>your hands?</em></h2><p>Ask the studio about a printed notebook. We’ll confirm availability, price, and delivery with you before any order.</p><p className="notebook-file-note">Printed edition enquiries are open. Price and availability are not yet confirmed; online checkout is not available.</p></div>
      <EnquiryForm kind="product" product="The Unwritten Card - Midnight Edition notebook" details={{design:"Midnight Edition - printed notebook"}} label="Ask about a printed notebook"/>
    </section>
  </SiteShell>;
}
