import type {Metadata} from "next";
import {chatGPTSignInPath,chatGPTSignOutPath,getChatGPTUser} from "@/app/chatgpt-auth";
import {isStudioOwner} from "@/lib/studio-auth";
import {getVisitorStats} from "@/lib/visitor-stats";
import {SiteShell} from "@/components/mystery";
import {VisitorDashboard} from "@/components/visitor-dashboard";
export const dynamic="force-dynamic";
export const metadata:Metadata={title:"Visitor dashboard",robots:{index:false,follow:false}};
export default async function Visitors(){
  const user=await getChatGPTUser();
  if(!user)return <SiteShell><section className="wrap studio-page"><div className="eyebrow">PRIVATE STUDIO</div><h1>Your visitor dashboard.</h1><p>See recorded page views, estimated daily visitors, and popular pages. Use the same ChatGPT account that owns this website.</p><a className="button button-gold" href={chatGPTSignInPath("/studio/visitors")} target="_top">Sign in with ChatGPT</a><p className="fine-print" style={{marginTop:20}}>Only the owner signs in here. Visitors can explore your website without an account. Tracking continues while this dashboard is closed.</p></section></SiteShell>;
  if(!await isStudioOwner())return <SiteShell><section className="wrap studio-page"><h1>Use your owner account.</h1><p>You’re signed in as {user.email}. This account cannot access the private visitor statistics.</p><a className="button button-gold" href={chatGPTSignOutPath("/studio/visitors")} target="_top">Sign out and switch account</a></section></SiteShell>;
  let stats;try{stats=await getVisitorStats();}catch{return <SiteShell><section className="wrap studio-page"><h1>Visitor statistics are temporarily unavailable.</h1><p>Please reload in a moment.</p></section></SiteShell>;}
  return <SiteShell><section className="wrap studio-page"><div className="eyebrow">YOUR MYSTERY, DISCOVERED</div><h1>Visitors to your world.</h1><p>A little window into recorded visits to your cards. These counts can include testing and do not establish customer traffic.</p><div className="journal-toolbar"><a className="text-link" href="/studio">← Studio inbox</a><a className="text-link" href={chatGPTSignOutPath("/studio/visitors")} target="_top">Sign out</a></div><VisitorDashboard initial={stats}/></section></SiteShell>;
}
