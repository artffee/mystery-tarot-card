"use client";
import { useState } from "react";
import { CardArt } from "@/components/mystery";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export function ProductGallery({kind,cardCode}:{kind:"club"|"box"|"event"|"office";cardCode:string}){
  const [view,setView]=useState("setting");
  const first=kind==="office"?"/images/office/cover.webp":kind==="box"?"/images/mystery-box-mockup.webp":"/images/card-in-hand.webp";
  const firstLabel=kind==="office"?"Office deck":kind==="box"?"Five-card box":"In hand";
  const office=cardCode==="of12";
  return <Tabs value={view} onValueChange={setView} className="product-gallery">
    <TabsContent value="setting" className="gallery-frame">
      <img className="gallery-photo" src={first} alt={kind==="office"?"Office Tarot: Coffee Break Edition deck cover":kind==="box"?"Concept mockup of an open five-card Mystery Box":"Concept mockup of The Emperor card held in a hand beside a sealed envelope"}/>
    </TabsContent>
    <TabsContent value="front" className="gallery-frame gallery-art"><CardArt cardCode={cardCode}/></TabsContent>
    <TabsContent value="back" className="gallery-frame gallery-back-frame">
      <div className="qr-card-back">
        <span className="qr-card-top">MYSTERY TAROT CARD</span>
        <img className="qr-back-seal" src="/brand-seal.svg" alt=""/>
        <img className="qr-code" src={office?"/images/demo-qr-of12.svg":"/images/demo-qr-bk04.svg"} alt={office?"Sample QR code opening The Meeting Hostage reading in this private preview":"Sample QR code opening The Emperor reading in this private preview"}/>
        <span className="qr-demo-label">PREVIEW QR · {office?"THE MEETING HOSTAGE":"THE EMPEROR"}</span>
        <span className="qr-card-bottom">SCAN FOR YOUR READING</span>
      </div>
    </TabsContent>
    <TabsList variant="line" aria-label="Product views" className="gallery-tabs">
      <TabsTrigger value="setting">{firstLabel}</TabsTrigger>
      <TabsTrigger value="front">Card front</TabsTrigger>
      <TabsTrigger value="back">QR back</TabsTrigger>
    </TabsList>
    <p className="gallery-caption">Packaging concept · NFC tag planned under the seal · Sample QR opens this preview</p>
  </Tabs>;
}
