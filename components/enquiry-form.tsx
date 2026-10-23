"use client";
import {createRequestId} from "@/lib/request-id";
import { useId, useRef, useState, type FormEvent } from "react";
type Props = {kind:"club"|"product"|"event"|"contact"|"updates"; product?:string; details?:Record<string,string>; label?:string; blocked?:string};
export function EnquiryForm({kind, product = "", details = {}, label, blocked}:Props) {
  const id = useId(), requestId = useRef("");
  const [busy, setBusy] = useState(false), [error, setError] = useState(""), [reference, setReference] = useState("");
  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (busy) return; if (blocked) { setError(blocked); return; }
    const values = new FormData(event.currentTarget); setBusy(true); setError("");
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      requestId.current ||= createRequestId();
      const response = await fetch("/api/enquiries", {method:"POST", signal:controller.signal, headers:{"Content-Type":"application/json"}, body:JSON.stringify({requestId:requestId.current,kind,product,details,name:values.get("name"),email:values.get("email"),message:values.get("message") || "",consent:values.get("consent") === "on",website:values.get("website")})});
      const data = await response.json() as {ok?:boolean;error?:string;reference?:string}; if (!response.ok || !data.ok) throw new Error(data.error || "Your request could not be saved."); if(!data.reference)throw new Error("Missing confirmation. Please try again."); setReference(data.reference);
    } catch (failure) { setError(controller.signal.aborted ? "The connection is taking too long. Please try again; the same request will not be saved twice." : failure instanceof Error ? failure.message : "Connection interrupted. Please try again."); }
    finally { clearTimeout(timeout); setBusy(false); }
  }
  if (reference) return <div className="request-success" role="status"><span aria-hidden="true">✓</span><h3>{kind === "contact" ? "Your message is in our inbox." : kind === "updates" || kind === "club" ? "You’re on the list." : "Your enquiry is in our inbox."}</h3><p>Reference <strong>{reference}</strong>. {kind === "contact" ? "We’ll review your message and reply to the email you provided." : "We’ll contact you when we can confirm availability and the next steps."}</p><p>No payment has been taken. This is not an order or a subscription. No automatic confirmation email is sent.</p><a className="text-link" href="/pages/reading">Enjoy a free reading →</a></div>;
  return <form className="request-form" onSubmit={submit} aria-label={`${product || kind} enquiry`}>
    <p className="request-intro">{kind === "contact" ? "Questions, collaborations, or a request about your data? Send a note." : kind === "updates" ? "Leave your details for news about the physical card launch." : kind === "club" ? "Your choices are saved with your waitlist entry. We’ll contact you about the club launch." : "Send your choices to the studio. We’ll confirm availability, final pricing and delivery before you decide."}</p>
    <div className="request-fields"><label htmlFor={`${id}-name`}>Your name (required)<input id={`${id}-name`} name="name" autoComplete="name" required minLength={2} maxLength={100}/></label><label htmlFor={`${id}-email`}>Email address (required)<input id={`${id}-email`} name="email" type="email" autoComplete="email" required maxLength={254}/></label></div>
    <label htmlFor={`${id}-message`}>Message {kind !== "contact" && <span>(optional)</span>}<textarea id={`${id}-message`} name="message" rows={3} required={kind === "contact"} minLength={kind === "contact" ? 10 : undefined} maxLength={2000} placeholder={kind === "contact" ? "How can we help?" : "Anything you’d like us to know?"}/></label>
    <div className="request-trap" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
    <label className="request-consent"><input name="consent" type="checkbox" required/><span>I agree to my details being saved and to being contacted {kind === "updates" || kind === "club" ? "about the card launch" : "about this request"}. <a href="/pages/info#privacy">Privacy details</a>.</span></label>
    {blocked && <p className="request-error">{blocked}</p>}{error && <p className="request-error" role="alert">{error}</p>}
    <button className="button button-gold" disabled={busy || !!blocked} type="submit">{busy ? "Saving…" : label || (kind === "contact" ? "Send message" : kind === "club" ? "Join the club waitlist" : kind === "updates" ? "Keep me posted" : "Send my enquiry")}</button>
    {kind !== "contact" && <p className="fine-print">An enquiry only. No payment, order, or recurring charge.</p>}
  </form>;
}
