import type { Metadata } from "next";
import { SiteShell } from "@/components/mystery";
import { MysteryReading, type ReadingCard } from "@/components/mystery-reading";
import { cards, decks } from "@/lib/cards";
import { cardImage } from "@/lib/card-art";
import "./reading.css";
export const metadata:Metadata={title:"Your Mystery Tarot Reading",description:"Draw one card or explore a three-card story. Choose a favorite deck or mix the entire Mystery Tarot universe."};
export default function ReadingPage(){
  const pool:ReadingCard[]=cards.flatMap(c=>{
    const image=cardImage(c.code,c.image), deck=decks.find(d=>d.slug===c.deck);
    return image && deck ? [{code:c.code,slug:c.slug,name:c.name,deck:c.deck,deckName:deck.name,image,back:deck.back,reading:c.reading,full:c.full,action:c.action}] : [];
  });
  const choices=decks.map(d=>({slug:d.slug,name:d.name,count:pool.filter(c=>c.deck===d.slug).length})).filter(d=>d.count>0);
  return <SiteShell><div className="reading-world"><div className="wrap"><header className="reading-heading"><span className="eyebrow">A LITTLE RITUAL, JUST FOR YOU</span><h1>Your mystery reading.</h1><p>One card for a quiet invitation. Three cards for a deeper story. Let different worlds speak together.</p></header><MysteryReading cards={pool} decks={choices}/></div></div></SiteShell>;
}
