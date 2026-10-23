import type { Metadata } from "next";
import Link from "next/link";
import { env } from "cloudflare:workers";
import { chatGPTSignInPath, getChatGPTUser } from "@/app/chatgpt-auth";
import { isStudioOwner } from "@/lib/studio-auth";
import { SiteShell } from "@/components/mystery";
import { StudioInbox, type InboxEntry } from "@/components/studio-inbox";
export const dynamic = "force-dynamic";
export const metadata:Metadata={title:"Studio inbox",robots:{index:false,follow:false}};
export default async function Studio() {
  const user = await getChatGPTUser();
  if (!user) return <SiteShell><section className="wrap studio-page"><span className="eyebrow">OWNER ACCESS</span><h1>Studio inbox.</h1><p>Sign in with the account that owns this website to review requests.</p><div className="journal-toolbar"><a className="button button-gold" href={chatGPTSignInPath("/studio")} target="_top">Sign in to the studio</a><Link className="button button-outline" href="/studio/visitors">Visitor dashboard</Link></div></section></SiteShell>;
  if (!await isStudioOwner()) return <SiteShell><section className="wrap studio-page"><h1>Owner access only.</h1><p>This account cannot view customer requests.</p></section></SiteShell>;
  const records = env.DB ? await env.DB.prepare("SELECT id, kind, name, email, product, details, message, status, created_at FROM enquiries ORDER BY created_at DESC LIMIT 200").all<InboxEntry>() : {results:[]};
  return <SiteShell><section className="wrap studio-page"><span className="eyebrow">YOUR STUDIO</span><h1>People behind the cards.</h1><Link className="button button-outline" href="/studio/visitors">View visitor statistics →</Link><p>Latest 200 requests. These are enquiries and waitlist entries, not paid orders. Replies are sent through your own email app.</p><StudioInbox initial={records.results}/></section></SiteShell>;
}
