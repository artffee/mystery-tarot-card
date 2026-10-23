import type {Metadata} from "next";
import Link from "next/link";
import {chatGPTSignInPath,getChatGPTUser} from "@/app/chatgpt-auth";
import {isStudioOwner} from "@/lib/studio-auth";
import {getVisitorStats} from "@/lib/visitor-stats";
import {SiteShell} from "@/components/mystery";
import {VisitorDashboard} from "@/components/visitor-dashboard";
export const dynamic="force-dynamic";
export const metadata:Metadata={title:"Visitor dashboard",robots:{index:false,follow:false}};
export default async function Visitors(){
  if(!await getChatGPTUser())return <SiteShell><section className="wrap studio-page"><div className="eyebrow">PRIVATE STUDIO</div><h1>Your visitor dashboard.</h1><p>See visits, popular pages, and recent activity. Sign in with your website owner account to continue.</p><a className="button button-gold" href={chatGPTSignInPath("/studio/visitors")} target="_top">Sign in to see visitors</a></section></SiteShell>;
  if(!await isStudioOwner())return <SiteShell><section className="wrap studio-page"><h1>Owner access only.</h1><p>Visitor statistics are private to the website owner.</p></section></SiteShell>;
  let stats;try{stats=await getVisitorStats();}catch{return <SiteShell><section className="wrap studio-page"><h1>Visitor statistics are temporarily unavailable.</h1><p>Please reload in a moment.</p></section></SiteShell>;}
  return <SiteShell><section className="wrap studio-page"><div className="eyebrow">YOUR MYSTERY, DISCOVERED</div><h1>Visitors to your world.</h1><p>A little window into how people explore your cards. Counts begin when tracking is enabled.</p><Link className="text-link" href="/studio">← Studio inbox</Link><VisitorDashboard initial={stats}/></section></SiteShell>;
}
