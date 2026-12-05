# Nirmaanco Motion Studio

One brand kit. On-brand prompts for your website, reels and ads.

A prompt generator (not a video renderer) that turns a saved brand kit into
ready-to-paste production prompts for your favourite build tool.

**Live:** https://nirmaanco-motion-studio-8wspihpi6-jatin-uhire.vercel.app

## How it works

1. **Save a brand kit once** — name, colours, fonts, voice, words to avoid,
   image direction, languages. Import it from a URL, a `.md` / `.txt` file,
   or paste it in.
2. **Pick an output** — Website UI, video, or creative.
3. **Pick 1 of 12 templates** (4 per output).
4. **Add building blocks** — design styles, animations, motion graphics and
   3D components, compatibility-checked. Includes a library of **124 styles**:
   40 TurboClip styles, 76 Shaan Johari animation styles, and 8 Lemo-Opuscar
   film styles, each with its full verbatim prompt.
5. **Fill the brief** — script, idea, reference, topic.
6. **Pick a build tool** — Claude Design, Claude Code + HyperFrames, or
   Lovable.
7. **Copy or download the prompt pack** — main prompt per tool adapter,
   asset checklist, 2–4 fix prompts, credits line.

No LLM call, no API keys, no rendering. Your brand kit and any LLM key you
connect stay in your browser tab.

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

Template card previews are schematic CSS sketches, not real outputs. To swap
one for a real render, paste that template's default pack into its build
tool, save the result (image or `.mp4`) under `assets/demos/`, and set
`demo:{ src:"assets/demos/<id>.mp4", tool:"Claude Code + HyperFrames" }` on
the template in `index.html`. The card then shows it, labelled as a real
output.
