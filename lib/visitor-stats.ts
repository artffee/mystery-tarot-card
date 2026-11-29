import {env} from "cloudflare:workers";
import {recentVisitorDays,visitorDay,type VisitorStats} from "@/lib/visitor-metrics";
const dailyTotalsQuery = "SELECT count(*) views, count(DISTINCT visitor_key) visitors FROM page_views WHERE day = ?";

export async function getDailyVisitorCount(): Promise<number> {
  if (!env.DB) throw new Error("Visitor database unavailable");
  const totals = await env.DB.prepare(dailyTotalsQuery)
    .bind(visitorDay(Date.now()))
    .first<{ visitors: number }>();
  if (!totals) throw new Error("Visitor count unavailable");
  return totals.visitors;
}

export async function getVisitorStats():Promise<VisitorStats>{
  if(!env.DB)throw new Error("Visitor database unavailable");
  const now=Date.now(),today=visitorDay(now),firstDay=recentVisitorDays(today,30)[0];
  const results=await env.DB.batch<Record<string,unknown>>([
    env.DB.prepare(dailyTotalsQuery).bind(today),
    env.DB.prepare("SELECT count(*) views FROM page_views WHERE day >= ?").bind(firstDay),
    env.DB.prepare("SELECT count(DISTINCT visitor_key) visitors FROM page_views WHERE created_at >= ?").bind(now-300000),
    env.DB.prepare("SELECT min(created_at) first_view, max(created_at) last_view FROM page_views"),
    env.DB.prepare("SELECT day, count(*) views, count(DISTINCT visitor_key) visitors FROM page_views WHERE day >= ? GROUP BY day ORDER BY day").bind(firstDay),
    env.DB.prepare("SELECT path, count(*) views FROM page_views WHERE day >= ? GROUP BY path ORDER BY views DESC, path LIMIT 10").bind(firstDay),
    env.DB.prepare("SELECT referrer, count(*) views FROM page_views WHERE day >= ? GROUP BY referrer ORDER BY views DESC, referrer LIMIT 10").bind(firstDay),
    env.DB.prepare("SELECT path, country, created_at FROM page_views ORDER BY created_at DESC LIMIT 20"),
  ]);
  const daily=results[4].results as VisitorStats["daily"];
  return {
    generatedAt:now,today:results[0].results[0] as VisitorStats["today"],views30Days:Number(results[1].results[0].views),active5Minutes:Number(results[2].results[0].visitors),
    firstView:results[3].results[0].first_view as number|null,lastView:results[3].results[0].last_view as number|null,
    daily:recentVisitorDays(today,30).map(day=>daily.find(row=>row.day===day)||{day,views:0,visitors:0}),
    pages:results[5].results as VisitorStats["pages"],referrers:results[6].results as VisitorStats["referrers"],recent:results[7].results as VisitorStats["recent"],
  };
}
