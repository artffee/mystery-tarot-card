import type { Metadata } from "next";
import { ArrowRight, QrCode } from "lucide-react";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/mystery";
import { EnquiryForm } from "@/components/enquiry-form";
import { ProductGallery } from "@/components/product-gallery";
import { OfficeDetails } from "@/components/office-details";
import { BirthdayProduct } from "@/components/birthday-product";
import { ClubPicker, EventPicker } from "@/components/experiences";
import { productListings } from "@/lib/product-listings";
import { pageMetadata } from "@/lib/seo";

type Props={params:Promise<{slug:string}>};
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!Object.hasOwn(productListings, slug)) return {};
  const listing = productListings[slug]!;
  return pageMetadata(`/products/${slug}`, listing.title, listing.description);
}
export default async function ProductPage({params}:Props){const slug=(await params).slug;if(slug==="event-birthday")return <BirthdayProduct/>;if(!Object.hasOwn(productListings,slug))notFound();const title=productListings[slug]!.title;const club=slug==="mystery-tarot-club",box=slug==="mystery-box",office=slug==="event-coffee-office";return <SiteShell><section className="wrap product-layout"><ProductGallery kind={club?"club":box?"box":office?"office":"event"} cardCode={club?"bk04":box?"bk17":office?"of12":"bk04"}/><div className="product-detail"><div className="breadcrumb"><a href="/">Home</a> / {!club&&!box?<a href="/collections/events">Events</a>:"The collection"}</div><div className="eyebrow" style={{marginTop:28}}>{club?"A MONTHLY SURPRISE":box?"FIVE SEALED SURPRISES":"MAKE THE MOMENT YOURS"}</div><h1>{title}</h1><p className="product-lede">{club?"A hand picked card or a little collection arrives each month. Open yours when the moment feels right, then explore its reading online.":box?"Five mystery cards, sealed together and ready to gift. A whole handful of stories for one curious person.":office?"Funny fortunes and tiny coffee break actions from the 22-card Office Tarot deck. A playful idea for teams and gatherings.":"Personalized mystery cards your guests can take home, read, and remember."}</p>{office&&<a className="text-link" href="/pages/deck/office">See all 22 Office Tarot cards <ArrowRight size={16}/></a>}<div className="reading-product-note"><QrCode size={22} aria-hidden="true"/><span><strong>A story with every card</strong><br/>Explore the reading online, or try the sample QR on the card back.</span></div><p className="price-line">{club?"Coming soon · Planned price":"Enquiries only · Planned price"} · {club?"From $7 / month":box?"$29":"From $45"}</p>{club?<ClubPicker/>:box?<><div className="choice-label">Inside the box</div><p>Five sealed cards · a mix of decks · a reading for each card.</p><EnquiryForm kind="product" product="Mystery Box" details={{cards:"5",deckMode:"mix"}}/></>:<EventPicker type={title}/>}<hr className="divider"/><p className="fine-print">Readings are for reflection and fun, not advice.</p></div></section>{office&&<OfficeDetails/>}</SiteShell>}
