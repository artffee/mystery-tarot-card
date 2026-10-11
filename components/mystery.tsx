import Link from "next/link";
import { ArrowRight, Menu } from "lucide-react";
import type { ReactNode } from "react";
import { getCardByCode, type Deck } from "@/lib/cards";
import { cardImage } from "@/lib/card-art";

export function SiteShell({children}:{children:ReactNode}) {
  return <><header className="site-header"><div className="wrap header-inner"><Link className="brand" href="/" aria-label="Mystery Tarot Card home"><span className="brand-logo-clip" aria-hidden="true"><img src="/mystery-tarot-logo.png" alt=""/></span><span>MYSTERY<span className="brand-small">TAROT CARD</span></span></Link><nav className="main-nav" aria-label="Main navigation"><Link href="/products/mystery-tarot-club">The Club</Link><Link href="/pages/decks">The Decks</Link><Link href="/collections/birthday">Birthday</Link><Link href="/collections/events">Events</Link><Link href="/collections/singles">Singles</Link></nav><Link className="header-cta" href="/products/mystery-tarot-club">Join the club <ArrowRight size={15}/></Link><details className="mobile-nav"><summary aria-label="Open menu"><Menu size={22}/></summary><nav><Link href="/products/mystery-tarot-club">The Club</Link><Link href="/pages/decks">The Decks</Link><Link href="/collections/birthday">Birthday</Link><Link href="/products/birthday-story-gift">Story Gift</Link><Link href="/collections/events">Events</Link><Link href="/collections/singles">Singles</Link><Link href="/account">Account</Link></nav></details></div></header><main>{children}</main><footer className="site-footer"><div className="wrap footer-top"><div><Link className="brand footer-brand" href="/"><span className="brand-logo-clip" aria-hidden="true"><img src="/mystery-tarot-logo.png" alt=""/></span><span>MYSTERY<span className="brand-small">TAROT CARD</span></span></Link><p>A little wonder, wherever you are.</p></div><div className="footer-columns"><div><strong>EXPLORE</strong><Link href="/products/mystery-tarot-club">The Club</Link><Link href="/products/mystery-box">Mystery Box</Link><Link href="/pages/decks">Decks</Link><Link href="/collections/birthday">Birthday</Link><Link href="/products/birthday-story-gift">Story Gift</Link><Link href="/collections/events">Events</Link></div><div><strong>HELP</strong><Link href="/pages/info#faq">FAQ & shipping</Link><Link href="/pages/info#terms">Club terms</Link><Link href="/pages/info#privacy">Privacy</Link><Link href="/pages/info#contact">Contact</Link></div></div></div><div className="wrap footer-bottom"><span>© 2026 Mystery Tarot Card · Iron Arcana Press LLC</span><span>Readings are for reflection and fun, not advice.</span></div></footer></>;
}
export function CardArt({cardCode,compact=false}:{cardCode:string;compact?:boolean}) {
  const card = getCardByCode(cardCode);
  const office=/^of(0\d|1\d|2[01])$/.test(cardCode);
  const coloring=/^cl(00|03|17)$/.test(cardCode);
  const birthday=/^bd0[123]$/.test(cardCode);
  const image = cardImage(cardCode, card?.image);
  const title = cardCode === "pa05" ? "DOLPHIN" : "THE NEXT STEP";
  return <div className={`tarot-art tarot-${cardCode} ${card?.image?"tarot-cosmic":""} ${office?"tarot-office":""} ${coloring?"tarot-coloring":""} ${birthday?"tarot-birthday":""} ${compact?"tarot-compact":""}`}>
    {image ? <img src={image} loading={compact?"lazy":undefined} decoding="async" alt={card?.image ? `${card.name} — ${card.subtitle}` : office ? `${card?.name} from Office Tarot` : coloring ? `${card?.name} black-and-white coloring artwork` : birthday ? `${card?.name} from Birthday Tarot` : cardCode === "bk04" ? "The Emperor, a mountain elder on a stone throne" : cardCode === "bk17" ? "The Star above a Balkan mountain lake" : cardCode === "cp17" ? "The Stellar Path from The Cat Priestess" : "Alien Kukers tarot artwork"}/> : <div className="type-card"><div className="type-card-top">MYSTERY TAROT CARD</div><div className="type-card-symbol" aria-hidden="true">{cardCode === "pa05" ? "✦" : cardCode === "cf00" ? "☕" : "↗"}</div><span>{cardCode === "cf00" ? "THE FIRST SIP" : title}</span></div>}
  </div>;
}
export function DeckTile({deck}:{deck:Deck}) {
  const sample=deck.coverCard || (deck.slug==="balkan"?"bk04":deck.slug==="coffee"?"cf00":deck.slug==="power-animals"?"pa05":deck.slug==="office"?"of12":deck.slug==="coloring"?"cl00":deck.slug==="birthday"?"bd01":"mt17");
  return <Link href={`/pages/deck/${deck.slug}`} className={`deck-tile deck-${deck.color} ${deck.complete?"deck-complete":""}`}><div className="deck-tile-art"><CardArt cardCode={sample} compact/><span className="deck-index">{deck.complete?"78 CARDS / COMPLETE DECK":`${deck.code} / COLLECTION`}</span></div><div className="deck-tile-copy"><span>{deck.tone}</span><h3>{deck.name}</h3><p>{deck.line}</p><ArrowRight size={19}/></div></Link>;
}
