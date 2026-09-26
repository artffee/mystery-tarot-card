import Link from "next/link";
import { ArrowRight, Menu } from "lucide-react";
import type { ReactNode } from "react";
import { getCardByCode, type Deck } from "@/lib/cards";

export function SiteShell({children}:{children:ReactNode}) {
  return <><header className="site-header"><div className="wrap header-inner"><Link className="brand" href="/" aria-label="Mystery Tarot Card home"><img className="brand-seal" src="/brand-seal.svg" alt=""/><span>MYSTERY<span className="brand-small">TAROT CARD</span></span></Link><nav className="main-nav" aria-label="Main navigation"><Link href="/products/mystery-tarot-club">The Club</Link><Link href="/pages/decks">The Decks</Link><Link href="/collections/events">Events</Link><Link href="/collections/singles">Singles</Link></nav><Link className="header-cta" href="/products/mystery-tarot-club">Join the club <ArrowRight size={15}/></Link><details className="mobile-nav"><summary aria-label="Open menu"><Menu size={22}/></summary><nav><Link href="/products/mystery-tarot-club">The Club</Link><Link href="/pages/decks">The Decks</Link><Link href="/collections/events">Events</Link><Link href="/collections/singles">Singles</Link><Link href="/account">Account</Link></nav></details></div></header><main>{children}</main><footer className="site-footer"><div className="wrap footer-top"><div><Link className="brand footer-brand" href="/"><img className="brand-seal" src="/brand-seal.svg" alt=""/><span>MYSTERY<span className="brand-small">TAROT CARD</span></span></Link><p>A little wonder, wherever you are.</p></div><div className="footer-columns"><div><strong>EXPLORE</strong><Link href="/products/mystery-tarot-club">The Club</Link><Link href="/products/mystery-box">Mystery Box</Link><Link href="/pages/decks">Decks</Link><Link href="/collections/events">Events</Link></div><div><strong>HELP</strong><Link href="/pages/info#faq">FAQ & shipping</Link><Link href="/pages/info#terms">Club terms</Link><Link href="/pages/info#privacy">Privacy</Link><Link href="/pages/info#contact">Contact</Link></div></div></div><div className="wrap footer-bottom"><span>© 2026 Mystery Tarot Card · Iron Arcana Press LLC</span><span>Readings are for reflection and fun, not advice.</span></div></footer></>;
}
export function CardArt({cardCode,compact=false}:{cardCode:string;compact?:boolean}) {
  const office=/^of(0\d|1\d|2[01])$/.test(cardCode);
  const image = office ? `/images/office/${cardCode}.webp` : cardCode === "bk17" ? "/images/the-star.webp" : cardCode === "bk04" ? "/images/the-emperor.jpg" : cardCode === "cp17" ? "/images/cat-stellar.webp" : cardCode === "akback" ? "/images/alien-back.jpg" : null;
  const title = cardCode === "pa05" ? "DOLPHIN" : "THE NEXT STEP";
  return <div className={`tarot-art tarot-${cardCode} ${office?"tarot-office":""} ${compact?"tarot-compact":""}`}>
    {image ? <img src={image} alt={office ? `${getCardByCode(cardCode)?.name} from Office Tarot` : cardCode === "bk04" ? "The Emperor, a mountain elder on a stone throne" : cardCode === "bk17" ? "The Star above a Balkan mountain lake" : cardCode === "cp17" ? "The Stellar Path from The Cat Priestess" : "Alien Kukers tarot artwork"}/> : <div className="type-card"><div className="type-card-top">MYSTERY TAROT CARD</div><div className="type-card-symbol" aria-hidden="true">{cardCode === "pa05" ? "✦" : cardCode === "cf00" ? "☕" : "↗"}</div><span>{cardCode === "cf00" ? "THE FIRST SIP" : title}</span></div>}
  </div>;
}
export function DeckTile({deck}:{deck:Deck}) {
  const sample=deck.slug==="balkan"?"bk04":deck.slug==="coffee"?"cf00":deck.slug==="power-animals"?"pa05":deck.slug==="office"?"of12":"mt17";
  return <Link href={`/pages/deck/${deck.slug}`} className={`deck-tile deck-${deck.color}`}><div className="deck-tile-art"><CardArt cardCode={sample} compact/><span className="deck-index">{deck.code} / COLLECTION</span></div><div className="deck-tile-copy"><span>{deck.tone}</span><h3>{deck.name}</h3><p>{deck.line}</p><ArrowRight size={19}/></div></Link>;
}
