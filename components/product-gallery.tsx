import { CardArt } from "@/components/mystery";

export function ProductGallery({kind,cardCode}:{kind:"club"|"box"|"event"|"office";cardCode:string}){
  const first=kind==="office"?"/images/office/cover.webp":kind==="box"?"/images/mystery-box-mockup.webp":"/images/card-in-hand.webp";
  const firstLabel=kind==="office"?"Office deck":kind==="box"?"Five-card box":"In hand";
  const office=cardCode==="of12";
  const group=`gallery-${cardCode}`;
  return <fieldset className="product-gallery">
    <legend className="sr-only">Product views</legend>
    <input className="gallery-switch gallery-switch-setting sr-only" type="radio" name={group} id={group+"-setting"} defaultChecked/>
    <input className="gallery-switch gallery-switch-front sr-only" type="radio" name={group} id={group+"-front"}/>
    <input className="gallery-switch gallery-switch-back sr-only" type="radio" name={group} id={group+"-back"}/>
    <div className="gallery-tabs" aria-label="Product views">
      <label className="gallery-label-setting" htmlFor={group+"-setting"}>{firstLabel}</label>
      <label className="gallery-label-front" htmlFor={group+"-front"}>Card front</label>
      <label className="gallery-label-back" htmlFor={group+"-back"}>QR back</label>
    </div>
    <div className="gallery-panels">
      <div className="gallery-frame gallery-setting">
        <img className="gallery-photo" src={first} alt={kind==="office"?"Office Tarot: Coffee Break Edition deck cover":kind==="box"?"Concept mockup of an open five-card Mystery Box":"Concept mockup of The Emperor card held in a hand beside a sealed envelope"}/>
      </div>
      <div className="gallery-frame gallery-art gallery-front"><CardArt cardCode={cardCode}/></div>
      <div className="gallery-frame gallery-back-frame gallery-back">
        <div className="qr-card-back">
          <span className="qr-card-top">MYSTERY TAROT CARD</span>
          <img className="qr-back-seal" src="/brand-seal.svg" alt=""/>
          <img className="qr-code" src={office?"/images/demo-qr-of12.svg":"/images/demo-qr-bk04.svg"} alt={office?"Sample QR code opening The Meeting Hostage reading in this private preview":"Sample QR code opening The Emperor reading in this private preview"}/>
          <span className="qr-demo-label">PREVIEW QR · {office?"THE MEETING HOSTAGE":"THE EMPEROR"}</span>
          <span className="qr-card-bottom">SCAN FOR YOUR READING</span>
        </div>
      </div>
    </div>
    <p className="gallery-caption">Packaging concept · NFC tag planned under the seal · Sample QR opens this preview</p>
  </fieldset>;
}
