# Nirmaanco Motion Studio

One brand kit. On-brand prompts for your website, reels and ads.

A prompt generator (not a video renderer) that turns a saved brand kit into
ready-to-paste production prompts for your favourite build tool.

**Live:** https://nirmaanco-motion-studio-8wspihpi6-jatin-uhire.vercel.app

## How it works

1. **Save a brand kit once** — name, colours, fonts, voice, words to avoid,
   image direction, languages. Import it from a URL, a `.md` / `.txt` file,
   or paste it in. The kit is saved in the browser (localStorage), so it is
   there on the next visit on the same device.
2. **Pick an output** — Website UI, video, or creative.
3. **Pick 1 of 12 templates** (4 per output).
4. **Add building blocks** — design styles, animations, motion graphics and
   3D components, compatibility-checked. Includes a library of **124 styles**:
   40 TurboClip styles, 76 Shaan Johari animation styles, and 8 Lemo-Opuscar
   film styles, each with its full verbatim prompt. One library style per
   pack, so full style prompts never fight each other.
5. **Fill the brief** — script, idea, reference, topic.
6. **Pick a build tool** — Claude Design, Claude Code + HyperFrames, or
   Lovable.
7. **Copy or download the prompt pack** — main prompt per tool adapter,
   asset checklist, 2–4 fix prompts, credits line.
8. **Did it work?** — after copying, the app asks whether the prompt worked,
   and asks again on the next visit if it wasn't answered.

No LLM call, no API keys, no rendering. The brand kit never leaves the
browser.

## Usage events

The app sends anonymous events to a Supabase edge function:
`https://wpbwmwvveprzkzwcawdd.supabase.co/functions/v1/events`
(project `nirmaanco-motion-studio`, Mumbai region, free plan). The endpoint is
set in `EVENTS_ENDPOINT` near the top of the script in `index.html`; empty it
to switch events off.

Events: `visit`, `kit_saved`, `kit_loaded`, `kit_forgotten`,
`pack_generated`, `prompt_copied`, `pack_downloaded`, `fix_copied`,
`did_it_work`. Each carries a random per-browser id, the visit number,
template, tool, output and language. Never the brand kit, brief or prompt
text. The function enforces that: it keeps only whitelisted fields, drops
everything else, and caps sizes. The page tells users what is recorded.

Who can see the data: only the project owner. `public.events` has row level
security on with no policies, so the public API key can neither read nor
write it; the function writes with the service role. Source:
`supabase/functions/events/index.ts` and `supabase/migrations/`.

Read the results in the Supabase SQL editor:

```sql
select * from analytics.kit_returns;      -- kits saved vs kits loaded on a return visit
select * from analytics.did_it_work;      -- worked / partly / no, per template and tool
select * from analytics.failure_reasons;  -- why prompts failed
select * from analytics.funnel;           -- generated -> copied -> fix copied -> answered
```

The `origin` column holds the host that sent each event. Filter out
`localhost` and `null` (a local file) to drop test traffic.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Deploy to Vercel

`deploy/vercel-deploy.py` deploys this folder straight to Vercel through the
Vercel REST API (no CLI login needed). It uploads the files, creates a
production deployment, and switches Vercel Authentication off so the app
opens without a login. Needs a Vercel API token via the `custom.vercel`
connector setup on the machine that runs it.

```bash
python3 deploy/vercel-deploy.py
```

## Credits

- TurboClip prompt packs (40 styles) — turboclip.ai guides
- Shaan Johari — "Animation styles you can build with Claude (or Codex)"
  (76 styles)
- Lemo-Opuscar — 8 film styles (lemomo-ai/lemo-opuscar)

Style prompts are reproduced verbatim from their sources; demo images in
`assets/` are AI-generated illustrations of each look, not outputs of the
prompts and not the originals. Every library card says so.

## Demos

Template cards and the gallery show only real outputs. A template with no
real demo says so. The rule for adding one:

1. Open the app fresh (no saved kit), pick the template, leave the default
   kit, sample brief, language and duration, and pick the tool the pack is
   written for.
2. Download the pack and save it as `assets/demos/<id>.pack.md`.
3. Paste the main prompt, unedited, into that tool. No fix prompts.
4. Save the result under `assets/demos/` and set `demo:{ src, poster, pack,
   tool, note }` on the template in `index.html`. The `note` says how it
   was made and anything that was missing (for example, no product photos).

5. Re-make the demo whenever a change to the app changes that template's
   default pack. `assets/demos/<id>.pack.md` must match what the app
   produces today, byte for byte.

The four video demos (Launch Film, Explainer Reel, Product Demo Video,
Faceless Reel) were made this way on 5 Dec 2026: Claude Code with
HyperFrames 0.10.15, a fresh `hyperframes init` project per film, an empty
assets/ folder, the HyperFrames agent skills not installed (Claude used
`npx hyperframes docs` instead), rendered at 1080×1920 and stored here as
720×1280 web copies. The Hinglish captions are Claude's and have not yet
been checked by a native speaker.

Website and creative packs are written for Claude Design and Lovable, so
their demos have to be made in those tools.
