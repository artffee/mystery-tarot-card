import {createRequestId} from "@/lib/request-id";
export type SavedCard={code:string;slug:string;name:string;deckName:string;image:string;reading:string};
export type JournalEntry={id:string;createdAt:string;intention:string;note:string;cards:SavedCard[]};
const key="mystery-tarot-journal-v1";
export function readJournal():JournalEntry[]{
  const raw=localStorage.getItem(key); if(!raw)return [];
  const values:unknown=JSON.parse(raw);
  if(!Array.isArray(values))throw new Error("Your saved journal could not be read.");
  return values.filter((v):v is JournalEntry=>!!v&&typeof v.id==="string"&&typeof v.createdAt==="string"&&typeof v.intention==="string"&&typeof v.note==="string"&&Array.isArray(v.cards)&&v.cards.every((c:SavedCard)=>typeof c.slug==="string"&&/^[a-z0-9-]+$/.test(c.slug)&&typeof c.name==="string"&&typeof c.reading==="string"&&typeof c.image==="string"&&c.image.startsWith("/images/"))).slice(0,100);
}
export function writeJournal(entries:JournalEntry[]){localStorage.setItem(key,JSON.stringify(entries.slice(0,100)));}
export function saveReading(cards:SavedCard[],intention:string,note:string){const entries=readJournal();const entry={id:createRequestId(),createdAt:new Date().toISOString(),intention,note,cards};writeJournal([entry,...entries]);return entry.id;}
