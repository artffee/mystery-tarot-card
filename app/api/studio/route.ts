import { env } from "cloudflare:workers";
import { isStudioOwner } from "@/lib/studio-auth";
export const dynamic="force-dynamic";
export async function PATCH(request:Request) {
  if (request.headers.get("origin") !== new URL(request.url).origin || !await isStudioOwner()) return Response.json({error:"Owner access required."},{status:403,headers:{"Cache-Control":"no-store"}});
  if (Number(request.headers.get("content-length") || 0) > 1024) return new Response(null,{status:413});
  let input; try {input = await request.json() as {id?:unknown;status?:unknown};} catch {return Response.json({error:"Invalid request."},{status:400});}
  if (!input || typeof input.id !== "string" || input.id.length !== 36 || typeof input.status !== "string" || !["new","resolved"].includes(input.status)) return Response.json({error:"Invalid update."},{status:400});
  if (!env.DB) return Response.json({error:"Inbox unavailable."},{status:503});
  const result=await env.DB.prepare("UPDATE enquiries SET status = ? WHERE id = ?").bind(input.status,input.id).run();
  return Response.json({ok:!!result.meta.changes},{headers:{"Cache-Control":"no-store"}});
}
