"use client";
import {useCallback,useEffect,useState} from "react";
import {VISITOR_TIMEZONE,type VisitorStats} from "@/lib/visitor-metrics";
const number=(value:number)=>value.toLocaleString("en-US");
const timestamp=(value:number)=>new Intl.DateTimeFormat("en-US",{timeZone:VISITOR_TIMEZONE,month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}).format(new Date(value));
export function VisitorDashboard({initial}:{initial:VisitorStats}){
  const [stats,setStats]=useState(initial),[busy,setBusy]=useState(false),[error,setError]=useState(""),[range,setRange]=useState(7);
  const [needsSignIn,setNeedsSignIn]=useState(false);
  const refresh=useCallback(async(signal?:AbortSignal)=>{
    setBusy(true);
    try{const response=await fetch("/api/studio/visitors",{cache:"no-store",signal});setNeedsSignIn(response.status===403);if(!response.ok)throw new Error(response.status===403?"Your owner session has ended. Sign in to resume live updates.":"Could not refresh. The last successful counts are still shown.");const data=await response.json() as VisitorStats;setStats(data);setError("");}
    catch(failure){if(!signal?.aborted)setError((failure as Error).message);}
    finally{if(!signal?.aborted)setBusy(false);}
  },[]);
  useEffect(()=>{const controller=new AbortController();const timer=setInterval(()=>{if(document.visibilityState==="visible")void refresh(controller.signal);},60000);return()=>{clearInterval(timer);controller.abort();};},[refresh]);
  const days=stats.daily.slice(-range),peak=Math.max(1,...days.map(day=>day.views));
  return <div className="visitor-dashboard">
    <div className="visitor-status"><p><span className="visitor-live-dot" aria-hidden="true"/>Updated {timestamp(stats.generatedAt)} · Eastern time</p><button type="button" className="button button-outline" disabled={busy} onClick={()=>void refresh()}>{busy?"Refreshing…":"Refresh counts"}</button></div>
    {error&&<div role="alert"><p className="request-error">{error}</p>{needsSignIn&&<a className="button button-outline" href="/signin-with-chatgpt?return_to=%2Fstudio%2Fvisitors" target="_top">Sign in again</a>}</div>}
    <div className="visitor-metrics">
      <article><span>Estimated visitors today</span><strong>{number(stats.today.visitors)}</strong><small>Approximate unique visitors</small></article>
      <article><span>Page views today</span><strong>{number(stats.today.views)}</strong><small>Includes repeat page visits</small></article>
      <article><span>Visited in the last 5 minutes</span><strong>{number(stats.active5Minutes)}</strong><small>Recent activity, not live presence</small></article>
      <article><span>Page views · 30 days</span><strong>{number(stats.views30Days)}</strong><small>Recorded within the last 30 calendar days</small></article>
    </div>
    {!stats.lastView&&<div className="visitor-empty"><h2>Ready for your first visitor.</h2><p>Share your site and check back here. Visits from your signed-in owner account are excluded.</p></div>}
    <section className="visitor-panel"><div className="visitor-panel-heading"><div><h2>Your daily activity.</h2><p>Page views by day · Eastern time</p></div><label>Show<select value={range} onChange={event=>setRange(Number(event.target.value))}><option value={7}>Last 7 days</option><option value={30}>Last 30 days</option></select></label></div><div className="visitor-chart-scroll"><ol className={`visitor-chart visitor-chart-${range}`}>{days.map(day=><li key={day.day}><span className="visitor-chart-value">{number(day.views)}</span><div className="visitor-bar-space"><span className="visitor-bar" style={{height:`${day.views/peak*100}%`}}/></div><span className="visitor-chart-date">{new Date(`${day.day}T12:00:00Z`).toLocaleDateString("en-US",{timeZone:"UTC",month:"short",day:"numeric"})}</span><span className="sr-only"> · {day.visitors} estimated visitors</span></li>)}</ol></div></section>
    <div className="visitor-grid"><section className="visitor-panel"><h2>Popular pages.</h2><p>Last 30 days</p>{stats.pages.length?<table><thead><tr><th>Page</th><th>Views</th></tr></thead><tbody>{stats.pages.map(page=><tr key={page.path}><td><a href={page.path}>{page.path==="/"?"Home":page.path}</a></td><td>{number(page.views)}</td></tr>)}</tbody></table>:<p className="fine-print">Pages will appear after someone visits.</p>}</section><section className="visitor-panel"><h2>Where visits come from.</h2><p>Referring websites · last 30 days</p>{stats.referrers.length?<table><thead><tr><th>Source</th><th>Views</th></tr></thead><tbody>{stats.referrers.map(source=><tr key={source.referrer}><td>{source.referrer||"Direct / no referral shared"}</td><td>{number(source.views)}</td></tr>)}</tbody></table>:<p className="fine-print">Referral sources will appear as visits arrive.</p>}</section></div>
    <section className="visitor-panel"><h2>Recent visits.</h2><p>{stats.lastView?`Most recent visit: ${timestamp(stats.lastView)}`:"No visits recorded yet."}</p>{stats.recent.length>0&&<table><thead><tr><th>Time · Eastern</th><th>Page</th><th>Country</th></tr></thead><tbody>{stats.recent.map((view,index)=><tr key={`${view.created_at}-${index}`}><td>{timestamp(view.created_at)}</td><td><a href={view.path}>{view.path==="/"?"Home":view.path}</a></td><td>{view.country||"Not available"}</td></tr>)}</tbody></table>}</section>
    <p className="fine-print">Counts refresh every minute while this page is open. Visitors are daily estimates, not verified people or customers: shared networks or changing browsers can affect them. Daily visitor totals cannot be added to find unique people across several days. Test visits are not labelled separately and may be included. Common bots, signed-in owner visits, and browsers requesting Do Not Track or Global Privacy Control are excluded. No tracking cookies, names, raw IP addresses, or reading questions are stored. Page-view history rolls over after 90 days. Browsers blocking analytics may not be counted.</p>
  </div>;
}
