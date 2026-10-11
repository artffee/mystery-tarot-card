import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CardArt } from "@/components/mystery";

export function CoffeeFeature() {
  return <section className="coffee-feature wrap" aria-labelledby="coffee-feature-heading">
    <div className="coffee-feature-copy">
      <span className="coffee-edition">JUST BREWED · 1950s POP ART</span>
      <h2 id="coffee-feature-heading">A fresh cup.<br/><em>A whole new world.</em></h2>
      <p>Welcome to Coffee Tarot. A playful diner universe of bold color, familiar rituals, and 78 little revelations.</p>
      <div className="coffee-feature-stats"><span>78 illustrated cards</span><span>Readings & print PDFs</span></div>
      <Link className="button coffee-button" href="/pages/deck/coffee">Meet Coffee Tarot <ArrowRight size={17}/></Link>
    </div>
    <div className="coffee-feature-art" aria-hidden="true">
      <span className="coffee-star coffee-star-one">✦</span><span className="coffee-star coffee-star-two">✦</span>
      <div className="coffee-feature-card coffee-card-left"><CardArt cardCode="cf17" compact/></div>
      <div className="coffee-feature-card coffee-card-right"><CardArt cardCode="cf38" compact/></div>
      <div className="coffee-feature-card coffee-card-center"><CardArt cardCode="cf00" compact/></div>
      <span className="coffee-fresh-stamp">FRESH<br/>PERSPECTIVE</span>
    </div>
  </section>;
}

export function CoffeeSuitGuide() {
  return <section className="coffee-suit-guide wrap" aria-labelledby="coffee-suits-heading">
    <span className="coffee-edition">THE HOUSE BLEND</span><h2 id="coffee-suits-heading">Four suits. One familiar table.</h2>
    <p>Traditional tarot names, reimagined through the small rituals of a cafe.</p>
    <dl>
      <div><dt>Wands <span>Cinnamon stirrers</span></dt><dd>Ideas, energy, and the spark to begin.</dd></div>
      <div><dt>Cups <span>Coffee cups</span></dt><dd>Feelings, friendship, and a place to belong.</dd></div>
      <div><dt>Swords <span>Silver spoons</span></dt><dd>Clear thoughts, honest words, and choices.</dd></div>
      <div><dt>Pentacles <span>Coffee tokens</span></dt><dd>Work, resources, and what you grow with care.</dd></div>
    </dl>
  </section>;
}
