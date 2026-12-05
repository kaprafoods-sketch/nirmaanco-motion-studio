// GET /api/fetch-url?url=<encoded-url>
// Server-side reader for the brand-kit import: fetches a URL from Vercel
// (no browser CORS wall) and returns its text so the app can parse a brand
// kit out of it. This is also the v1 of the Motion Studio scraper:
// paste a website, get its text back.
//
// Guards: http(s) only, 8s timeout, 500 KB cap. No key needed — the
// endpoint only fetches public pages and returns their text.
export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  if (req.method === "OPTIONS") return res.status(200).end();

  var raw = "";
  try {
    var u = new URL(req.query.url || "");
    raw = u.toString();
  } catch (e) {
    return res.status(400).json({ ok: false, error: "Pass a full http(s) URL as ?url=" });
  }
  if (u.protocol !== "http:" && u.protocol !== "https:") {
    return res.status(400).json({ ok: false, error: "Only http(s) URLs can be read." });
  }

  var ctrl = new AbortController();
  var timer = setTimeout(function () { ctrl.abort(); }, 8000);
  try {
    var r = await fetch(raw, {
      signal: ctrl.signal,
      headers: {
        "User-Agent": "Nirmaanco-Motion-Studio/1.0 (+https://nirmaanco-motion-studio.vercel.app)",
        Accept: "text/html, text/plain, text/markdown, */*",
      },
    });
    clearTimeout(timer);
    if (!r.ok) return res.status(502).json({ ok: false, error: "That site answered " + r.status + "." });
    var text = await r.text();
    if (text.length > 500000) text = text.slice(0, 500000);
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    return res.status(200).send(text);
  } catch (e) {
    clearTimeout(timer);
    return res.status(502).json({ ok: false, error: "Could not reach that URL (" + (e && e.name === "AbortError" ? "timed out" : "fetch failed") + ")." });
  }
}
