import type {Metadata} from "next";
import {SiteShell} from "@/components/mystery";
import {ReadingJournal} from "@/components/reading-journal";
export const metadata:Metadata={title:"My reading journal",robots:{index:false}};
export default function Journal(){return <SiteShell><section className="page-intro wrap"><div className="eyebrow">YOUR OWN LITTLE UNIVERSE</div><h1>My reading journal.</h1><p>Return to the cards that found you, and the thoughts they inspired.</p></section><section className="wrap journal-page"><ReadingJournal/></section></SiteShell>;}
