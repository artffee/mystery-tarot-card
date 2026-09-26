"use client";
import { CardArt } from "@/components/mystery";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export function ProductGallery({kind,cardCode}:{kind:"club"|"box"|"event";cardCode:string}){
  const first=kind==="box"?"/images/mystery-box-mockup.webp":"/images/card-in-hand.webp";
  const firstLabel=kind==="box"?"Five-card box":"In hand";
  return <Tabs defaultValue="setting" className="product-gallery">
    <TabsContent value="setting" className="gallery-frame">
      <img className="gallery-photo" src={first} alt={kind==="box"?"Concept mockup of an open five-card Mystery Box":"Concept mockup of The Emperor card held in a hand beside a sealed envelope"}/>
    </TabsContent>
    <TabsContent value="front" className="gallery-frame gallery-art"><CardArt cardCode={cardCode}/></TabsContent>
    <TabsContent value="back" className="gallery-frame gallery-back-frame">
      <div className="qr-card-back">
        <span className="qr-card-top">MYSTERY TAROT CARD</span>
        <img className="qr-back-seal" src="/brand-seal.svg" alt=""/>
        <img className="qr-code" src="/images/demo-qr-bk04.svg" alt="Sample QR code opening The Emperor reading in this private preview"/>
        <span className="qr-demo-label">PREVIEW QR · THE EMPEROR</span>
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
