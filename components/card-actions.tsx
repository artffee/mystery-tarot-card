"use client";
import {useState} from "react";
import Link from "next/link";
import {saveReading,type SavedCard} from "@/lib/journal";
export function CardActions({card}:{card:SavedCard}){
  const [notice,setNotice]=useState(""),[saved,setSaved]=useState(false);
  function save(){try{saveReading([card],"","");setSaved(true);setNotice("Saved in this browser.");}catch{setNotice("Your browser could not save this card. Check browser storage settings.");}}
  async function share(){try{await navigator.clipboard.writeText(`${window.location.origin}/pages/card/${card.slug}`);setNotice("Card link copied.");}catch{setNotice("Copy the card address from your browser’s address bar.");}}
  return <div className="card-actions"><div className="journal-toolbar"><button className="button button-outline" disabled={saved} onClick={save}>{saved?"Saved to my journal":"Save this card"}</button><button className="button button-outline" onClick={share}>Copy card link</button><Link className="text-link" href="/account">My journal →</Link></div><p role="status" className="fine-print">{notice}</p></div>;
}
