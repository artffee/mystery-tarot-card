import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { CardArt, SiteShell } from "@/components/mystery";
import { cards, getDeck } from "@/lib/cards";
type Props={params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{const d=getDeck((await params).slug);return {title:d?.name||"Deck"}}
export default async function DeckPage({params}:Props){const deck=getDeck((await params).slug);if(!deck)notFound();const items=cards.filter(c=>c.deck===deck.slug);return <SiteShell><section className="page-intro wrap deck-detail-head"><div><div className="breadcrumb"><Link href="/pages/decks">The decks</Link> / {deck.name}</div><h1>{deck.name}</h1><p>{deck.story}</p><Link className="text-link" href="/products/mystery-tarot-club">Get cards in the club <ArrowRight size={16}/></Link></div><div className="deck-symbol-big" aria-hidden="true">{deck.symbol}</div></section><section className="page-panel"><div className="wrap"><div className="section-heading"><div><div className="eyebrow">A LOOK INSIDE</div><h2>Cards from this deck</h2></div></div><div className="card-list">{items.map(c=><article className="card-list-item" key={c.code}><Link href={"/pages/card/"+c.slug}><CardArt cardCode={c.code}/></Link><h3>{c.name}</h3><p>No. {c.number} · {c.keywords.join(" / ")}</p><Link href={"/pages/card/"+c.slug}>Read this card →</Link></article>)}</div><p className="preview-note">Sample cards for the design preview. More artwork and readings will be added before launch.</p></div></section></SiteShell>}
