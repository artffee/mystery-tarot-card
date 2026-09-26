import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/mystery";
export const metadata:Metadata={title:"Account"};
export default function Account(){return <SiteShell><section className="page-intro wrap"><div className="eyebrow">YOUR COLLECTION</div><h1>A place for your cards.</h1></section><section className="page-panel"><div className="wrap"><div className="empty-state"><span className="heading-ornament">✳</span><h2>Your collection starts here.</h2><p>When the store opens, your account will show your club plan, saved deck preferences, and cards received. You’ll be able to manage or cancel your subscription online.</p><Link className="button button-outline" href="/pages/decks">Explore the decks</Link></div></div></section></SiteShell>}
