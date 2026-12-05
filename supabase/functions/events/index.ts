// Public, write-only beacon for Nirmaanco Motion Studio usage events.
// Deployed to Supabase project nirmaanco-motion-studio (ref wpbwmwvveprzkzwcawdd) with verify_jwt = false:
// browsers send it with navigator.sendBeacon, which cannot set headers.
// Every field is whitelisted and size-capped here, so nothing but the known
// anonymous fields can reach the table, whatever a client sends.

const EVENTS = new Set(["visit","kit_saved","kit_loaded","kit_forgotten","pack_generated","prompt_copied","pack_downloaded","fix_copied","did_it_work"]);
const STR_KEYS = new Set(["output","template","template_name","tool","lang","kind","fix","answer"]);
const NUM_KEYS = new Set(["duration","blocks","visit","days_since_first_visit","days_since_saved","days_since_first_saved","hours_after_copy"]);
const BOOL_KEYS = new Set(["has_style","has_library","has_saved_kit","returning","has_logo","asked_on_return"]);
const REASONS = new Set(["motion","brand","overflow","lang","brief","tool","other"]);

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "content-type",
};

function cleanProps(raw: unknown): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (STR_KEYS.has(k) && typeof v === "string") out[k] = v.slice(0, 60);
    else if (NUM_KEYS.has(k) && typeof v === "number" && Number.isFinite(v)) out[k] = Math.max(-1, Math.min(100000, Math.round(v)));
    else if (NUM_KEYS.has(k) && v === null) out[k] = null;
    else if (BOOL_KEYS.has(k) && typeof v === "boolean") out[k] = v;
    else if (k === "reasons" && Array.isArray(v)) out[k] = v.filter((r) => typeof r === "string" && REASONS.has(r)).slice(0, 7);
  }
  return out;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (req.method !== "POST") return new Response("method not allowed", { status: 405, headers: cors });
  const text = await req.text();
  if (text.length > 4096) return new Response("too large", { status: 413, headers: cors });
  let body: Record<string, unknown>;
  try { body = JSON.parse(text); } catch { return new Response("bad json", { status: 400, headers: cors }); }
  const event = body.event, anon = body.anon;
  if (typeof event !== "string" || !EVENTS.has(event)) return new Response("unknown event", { status: 400, headers: cors });
  if (typeof anon !== "string" || !/^[a-z0-9]{6,64}$/.test(anon)) return new Response("bad id", { status: 400, headers: cors });
  const visit = typeof body.visit === "number" && Number.isFinite(body.visit) ? Math.max(0, Math.min(100000, Math.round(body.visit))) : null;
  const ts = typeof body.ts === "string" && !Number.isNaN(Date.parse(body.ts)) ? new Date(body.ts).toISOString() : null;
  const app = typeof body.app === "string" ? body.app.slice(0, 40) : null;
  let origin: string | null = req.headers.get("origin");
  try { if (origin && origin !== "null") origin = new URL(origin).host; } catch { origin = null; }
  if (origin) origin = origin.slice(0, 120);

  const url = Deno.env.get("SUPABASE_URL");
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) return new Response("not configured", { status: 500, headers: cors });
  const r = await fetch(url + "/rest/v1/events", {
    method: "POST",
    headers: { apikey: key, Authorization: "Bearer " + key, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify({ event, anon, visit, client_ts: ts, app, origin, props: cleanProps(body.props) }),
  });
  if (!r.ok) return new Response("insert failed", { status: 502, headers: cors });
  return new Response(null, { status: 204, headers: cors });
});
