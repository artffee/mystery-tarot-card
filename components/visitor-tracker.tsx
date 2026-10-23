"use client";
import {useEffect,useRef} from "react";
import {usePathname} from "next/navigation";
import {createRequestId} from "@/lib/request-id";
import {isTrackedPath} from "@/lib/visitor-metrics";
export function VisitorTracker(){
  const path=usePathname(),lastPath=useRef("");
  useEffect(()=>{
    if(lastPath.current===path)return;
    lastPath.current=path||"";
    if(!isTrackedPath(path)||navigator.doNotTrack==="1"||(navigator as Navigator & {globalPrivacyControl?:boolean}).globalPrivacyControl)return;
    // Send only a hostname, never a referring URL's query or fragment.
    let referrer="";try{if(document.referrer)referrer=new URL(document.referrer).origin;}catch{}
    void fetch("/api/visits",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:createRequestId(),path,referrer}),keepalive:true}).catch(()=>{});
  },[path]);
  return null;
}
