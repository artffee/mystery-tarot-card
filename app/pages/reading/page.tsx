import { pageMetadata } from "@/lib/seo";
import { SiteShell } from "@/components/mystery";
import { MysteryReading, type ReadingCard } from "@/components/mystery-reading";
import { cards, decks } from "@/lib/cards";
import { cardImage } from "@/lib/card-art";
import "./reading.css";
export const metadata = pageMetadata(
  "/pages/reading",
  "Free Online Tarot Reading",
  "Draw one tarot card or reveal a three-card reading online. Pick an illustrated deck or mix several decks for a free moment of reflection.",
);
export default function ReadingPage(){
  const pool:ReadingCard[]=cards.flatMap(c=>{
    const image=cardImage(c.code,c.image), deck=decks.find(d=>d.slug===c.deck);
    return image && deck ? [{code:c.code,slug:c.slug,name:c.name,deck:c.deck,deckName:deck.name,image,back:deck.back,reading:c.reading,full:c.full,action:c.action}] : [];
  });
  const choices=decks.map(d=>({slug:d.slug,name:d.name,count:pool.filter(c=>c.deck===d.slug).length})).filter(d=>d.count>0);
  return <SiteShell><div className="reading-world"><div className="wrap"><header className="reading-heading"><span className="eyebrow">A LITTLE RITUAL, JUST FOR YOU</span><h1>Your mystery reading.</h1><p>One card to pause with. Three cards to explore a story. Notice what resonates, and choose your own next step.</p><p className="reading-promise">Free to explore · No account needed · For reflection, not prediction</p><ol className="reading-steps" aria-label="How your reading works"><li><span>1</span> Choose your cards</li><li><span>2</span> Draw &amp; reveal</li><li><span>3</span> Reflect in your journal</li></ol></header><MysteryReading cards={pool} decks={choices}/></div></div></SiteShell>;
}
