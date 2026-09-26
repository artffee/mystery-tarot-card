import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function ColoringDetails() {
  return <section className="coloring-details" aria-labelledby="coloring-how-heading">
    <div className="wrap coloring-details-layout">
      <div>
        <div className="eyebrow">MAKE THE CARD YOURS</div>
        <h2 id="coloring-how-heading">Draw. Color. Discover.</h2>
        <p>Start with a black-and-white tarot card. There is no correct palette: color the scene however it feels to you, then open its reading and see what the image brings to mind.</p>
        <ol>
          <li><span>01</span>Choose a card that catches your eye.</li>
          <li><span>02</span>Color the artwork at your own pace.</li>
          <li><span>03</span>Read its meaning, then keep or gift your one-of-a-kind card.</li>
        </ol>
      </div>
      <div className="coloring-details-card">
        <span>THE COLLECTION PREVIEW</span>
        <h3>Three beginnings to color</h3>
        <p>The Fool, The Empress, and The Star show the first direction for Coloring Tarot. Each has open line art and its own reading page. The full printed deck and packaging are still being designed.</p>
        <Link href="/pages/deck/coloring">Explore the sample cards <ArrowRight size={16}/></Link>
      </div>
    </div>
  </section>;
}
