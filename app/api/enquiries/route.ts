import { env } from "cloudflare:workers";
import { validateEnquiry } from "@/lib/enquiry-validation.mjs";
export const dynamic = "force-dynamic";
const reply = (body: object, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
export async function POST(request: Request) {
  if (request.headers.get("origin") !== new URL(request.url).origin) return reply({ error: "Please use the form on this website." }, 403);
  if (!request.headers.get("content-type")?.startsWith("application/json")) return reply({ error: "Unsupported form format." }, 415);
  let input;
  try {
    const reader = request.body?.getReader(); if (!reader) throw new Error("Empty request");
    const chunks: Uint8Array[] = []; let size = 0;
    while (true) { const { done, value } = await reader.read(); if (done) break; size += value.length; if (size > 12000) { await reader.cancel(); return reply({ error: "Your message is too long." }, 413); } chunks.push(value); }
    const bytes = new Uint8Array(size); let offset = 0; for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
    input = JSON.parse(new TextDecoder().decode(bytes));
  } catch { return reply({ error: "We could not read the form. Please try again." }, 400); }
  if (input?.website) return reply({ error: "Please leave the website field empty." }, 400);
  let data; try { data = validateEnquiry(input); } catch (error) { return reply({ error: (error as Error).message }, 400); }
  if (!env.DB) return reply({ error: "The inbox is temporarily unavailable. Please try again shortly." }, 503);
  try {
    const now = Date.now(), ip = request.headers.get("cf-connecting-ip") || "unknown";
    const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${ip}:${new Date(now).toISOString().slice(0, 10)}`));
    const sourceKey = Array.from(new Uint8Array(hash), b => b.toString(16).padStart(2, "0")).join("");
    const existing = await env.DB.prepare("SELECT id FROM enquiries WHERE id = ? AND email = ?").bind(data.id, data.email).first();
    if (existing) return reply({ ok: true, reference: data.id.slice(0, 8).toUpperCase() });
    const result = await env.DB.prepare(`INSERT INTO enquiries (id, kind, name, email, product, details, message, consent, status, source_key, created_at)
      SELECT ?, ?, ?, ?, ?, ?, ?, 1, 'new', ?, ?
      WHERE (SELECT COUNT(*) FROM enquiries WHERE source_key = ? AND created_at > ?) < 5`).bind(data.id, data.kind, data.name, data.email, data.product, JSON.stringify(data.details), data.message, sourceKey, now, sourceKey, now - 600000).run();
    if (!result.meta.changes) return reply({ error: "Please wait ten minutes before sending another request." }, 429);
    return reply({ ok: true, reference: data.id.slice(0, 8).toUpperCase() }, 201);
  } catch { return reply({ error: "Your request was not saved. Please try again in a moment." }, 503); }
}
