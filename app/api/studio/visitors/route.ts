import {isStudioOwner} from "@/lib/studio-auth";
import {getVisitorStats} from "@/lib/visitor-stats";
export const dynamic="force-dynamic";
export async function GET(){
  const headers={"Cache-Control":"private, no-store","Vary":"Cookie"};
  if(!await isStudioOwner())return Response.json({error:"Owner access required."},{status:403,headers});
  try{return Response.json(await getVisitorStats(),{headers});}catch{return Response.json({error:"Visitor statistics are temporarily unavailable."},{status:503,headers});}
}
