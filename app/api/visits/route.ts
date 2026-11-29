import {env} from "cloudflare:workers";
import {isStudioOwner} from "@/lib/studio-auth";
import {isTrackedPath,referralHost,visitorDay,VISITOR_RETENTION_DAYS} from "@/lib/visitor-metrics";
import { getDailyVisitorCount } from "@/lib/visitor-stats";

export const dynamic="force-dynamic";

export async function GET() {
  if (!env.ANALYTICS_SALT) return empty(503);
  try {
    const visitorsToday = await getDailyVisitorCount();
    return Response.json({ visitorsToday }, { headers: { "Cache-Control": "public, max-age=30" } });
  } catch {
    return empty(503);
  }
}

const empty=(status=204)=>new Response(null,{status,headers:{"Cache-Control":"no-store"}});
export async function POST(request:Request){
  if(request.headers.get("origin")!==new URL(request.url).origin)return empty(403);
  if(request.headers.get("dnt")==="1"||request.headers.get("sec-gpc")==="1")return empty();
  if(!request.headers.get("content-type")?.startsWith("application/json"))return empty(415);
  const agent=request.headers.get("user-agent")||"";
  if(/bot|crawler|spider|headless|preview|slurp|facebookexternalhit/i.test(agent)||await isStudioOwner())return empty();
  if(!env.DB||!env.ANALYTICS_SALT)return empty(503);
  const address=request.headers.get("cf-connecting-ip");
  if(!address)return empty();
  let input:{id?:unknown;path?:unknown;referrer?:unknown};
  try{
    const reader=request.body?.getReader();if(!reader)return empty(400);
    const chunks:Uint8Array[]=[];let size=0;
    while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>2048){await reader.cancel();return empty(413);}chunks.push(value);}
    const bytes=new Uint8Array(size);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length;}
    input=JSON.parse(new TextDecoder().decode(bytes));
  }catch{return empty(400);}
  if(!input||!isTrackedPath(input.path)||typeof input.id!=="string"||!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(input.id))return empty(400);
  const now=Date.now(),day=visitorDay(now);
  try{
    const key=await crypto.subtle.importKey("raw",new TextEncoder().encode(env.ANALYTICS_SALT),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
    const digest=await crypto.subtle.sign("HMAC",key,new TextEncoder().encode(`${day}\n${address}\n${agent.slice(0,500)}`));
    const visitorKey=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,"0")).join("");
    const cf=(request as Request & {cf?:{country?:string}}).cf;
    const edgeCountry=cf?.country||request.headers.get("cf-ipcountry")||"";
    const country=/^[A-Z]{2}$/.test(edgeCountry)&&edgeCountry!=="XX"?edgeCountry:"";
    await env.DB.batch([
      env.DB.prepare("DELETE FROM page_views WHERE created_at < ?").bind(now-VISITOR_RETENTION_DAYS*86400000),
      env.DB.prepare(`INSERT OR IGNORE INTO page_views (id, day, visitor_key, path, referrer, country, created_at)
        SELECT ?, ?, ?, ?, ?, ?, ? WHERE (SELECT count(*) FROM page_views WHERE visitor_key = ? AND created_at > ?) < 120`).bind(input.id,day,visitorKey,input.path,referralHost(input.referrer,new URL(request.url).origin),country,now,visitorKey,now-600000),
    ]);
    return empty();
  }catch{return empty(503);}
}
