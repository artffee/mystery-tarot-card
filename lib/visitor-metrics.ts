export const VISITOR_TIMEZONE = "America/New_York";
export const VISITOR_RETENTION_DAYS = 90;
export function visitorDay(time:number):string {
  return new Intl.DateTimeFormat("en-CA", {timeZone:VISITOR_TIMEZONE,year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(time));
}
export function recentVisitorDays(today:string,count:number):string[] {
  const date = new Date(`${today}T12:00:00Z`);
  return Array.from({length:count},(_,i)=>{const day=new Date(date);day.setUTCDate(day.getUTCDate()-count+1+i);return day.toISOString().slice(0,10);});
}
export function isTrackedPath(path:unknown):path is string {
  return typeof path === "string" && path.length <= 200 && (path === "/" || /^\/(?:pages|products|collections)\/[a-z0-9-]+(?:\/[a-z0-9-]+)?\/?$/.test(path));
}
export function referralHost(value:unknown,origin:string):string {
  if (typeof value !== "string" || value.length > 300) return "";
  try { const url=new URL(value);if(!["https:","http:"].includes(url.protocol))return "";const host=url.hostname.toLowerCase();return [new URL(origin).hostname,"mysterytarotcard.com","www.mysterytarotcard.com","mystery-tarot-card.captainnemo007.chatgpt.site"].includes(host)?"":host.slice(0,200); } catch{return "";}
}
export type VisitorStats = {
  generatedAt:number;
  today:{views:number;visitors:number};
  views30Days:number;
  active5Minutes:number;
  firstView:number|null;
  lastView:number|null;
  daily:{day:string;views:number;visitors:number}[];
  pages:{path:string;views:number}[];
  referrers:{referrer:string;views:number}[];
  recent:{path:string;country:string;created_at:number}[];
};
