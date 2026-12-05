# Nirmaanco Motion Studio — Prompt Pack

## Asset checklist
- [ ] No logo in the brand kit — add one in step 1, or the output ships without a logo.
- [ ] Put product photos or renders in the project's assets/ folder — the film's hero frames must show your real product.
- [ ] Fonts need no files: Archivo and Manrope are Google Fonts, named in the prompt.

## Main prompt — paste into Claude Code (HyperFrames project)

NIRMAANCO MOTION STUDIO — PROMPT FOR CLAUDE CODE + HYPERFRAMES

BRAND KIT — Nirmaanco (this kit overrides everything below it)
Colours: primary #FF3300 · accent #FFB020 · background #FFFFFF · text #111111
Fonts: headings in Archivo, body in Manrope (both Google Fonts).
Voice and tone: Confident and plain-spoken. Short sentences, real numbers, no hype. Hinglish warmth for Indian audiences.
Words to avoid, never use them: revolutionary, game-changer, unlock, supercharge
Image direction: Bold flat colour fields, real product shots over stock, no gradients

TEMPLATE — Launch Film (Video)
Timing for a 30-second film (900 frames at 30fps). The beat order and proportions are fixed; these times are already scaled to the chosen duration, so hit them exactly:
· 0–3s — darkness, a single light sweep reveals the product
· 3–11s — evidence beat 1, one idea
· 11–18s — evidence beat 2, one idea
· 18–25s — evidence beat 3, one idea
· 25–30s — one hero frame, product name in large type, held
Slow, confident camera moves; no stock transitions.

BUILDING BLOCKS: none — run the template exactly as structured.

BRIEF
Topic / product: Nirmaanco Motion Studio — prompt packs that let Claude make your launch videos
Idea / angle: A launch film for the studio, made by Claude from one of the studio's own prompt packs — the film is the proof, so it never has to claim anything it can't show.
Exact on-screen words (use verbatim, do not rewrite or translate — they stay in the language they are written in, whatever the language rule below says):
Nobody filmed this.
Claude made it.
Script: none supplied — write it from the idea above, in the brand kit's voice, matched to the template's timing.
Real data (the only numbers and claims allowed anywhere in the output):
12 templates in the studio · 4 design styles · 1080×1920 at 30fps
Call to action (use verbatim, do not rewrite, shorten or translate): Follow @nirmaanco for one AI tool every day
Format: 9:16 vertical · duration 30 seconds
Language: Hinglish, written in Roman (Latin) script, the way Indian creators actually type it, e.g. "Yeh tool kamaal hai". Do not use Devanagari anywhere. English technical terms and product names stay in English.
Captions break at phrase boundaries only — never split a word across lines, maximum two lines and seven words per caption card. These limits are for caption cards only: the exact on-screen words and the call to action are shown in full, as written.
No invented content: if a number, claim or product name is not in this brief, it does not appear. A rendered film cannot carry placeholders: leave anything missing out of the film, and list what you left out when you report back.

BUILD INSTRUCTIONS — HyperFrames:
1. Build this as a HyperFrames composition in HTML/CSS/JS, one scene per beat:
   Scene 1: frames 0–89 (0–3s) — darkness, a single light sweep reveals the product
   Scene 2: frames 90–329 (3–11s) — evidence beat 1, one idea
   Scene 3: frames 330–539 (11–18s) — evidence beat 2, one idea
   Scene 4: frames 540–749 (18–25s) — evidence beat 3, one idea
   Scene 5: frames 750–899 (25–30s) — one hero frame, product name in large type, held
2. Canvas: 1080×1920 at 30fps. Total duration 30 seconds = 900 frames; the scene frame ranges above add up to exactly that.
3. Word-by-word captions synced to the scene timing; leave the audio track empty — trending audio is added in-app after render.
4. Frame: keep every word and the key visual inside the safe zone that `npx hyperframes check` warns about (the band Reels, Shorts and TikTok all leave clear), and fill that zone: type as large as it fits, read easily on a phone, not a small block in one corner. Outside the zone, carry the scene's brand colour, shapes or texture to the frame edges so the film never looks half empty.
5. Images: use only the files the user put in the project's assets/ folder (logo, product photos, screenshots). If one is missing, leave that visual out: no stock images, no generated images, no redrawn logo, no on-screen placeholder.
6. Render to MP4 (H.264) with the HyperFrames render command and report the output file path when done.
Order of authority: brand kit first, template beats (keep the beat times above; do not add, drop or reorder beats) second.

## Fix prompts

**Text overflows or gets cut off**
"The on-screen text overflows its frame. Reduce the headline to the exact words in the brief, drop the font size one step, and keep a 5% safe margin on all sides. Do not change the layout or colours."

**Motion feels too slow**
"The motion feels too slow. Keep every beat at its exact time (0–3s, 3–11s, 11–18s, 18–25s, 25–30s) — do not add, drop, reorder or retime any beat. Inside each beat, make element entrances and transitions up to 30% faster, so they finish sooner and the frame holds longer. Keep the slow, confident camera moves the template asks for — speed up element entrances and transitions only, never the camera. Do not add new effects."

**Colours or fonts drifted off-brand**
"You drifted from the brand kit. Reset all colours to primary #FF3300, accent #FFB020, background #FFFFFF, text #111111, and all type to Archivo / Manrope. The brand kit overrides the design style — reapply it exactly."

**Captions break mid-word**
"Captions are breaking in the wrong places. Re-break them at phrase boundaries only, maximum two lines and seven words per card. Keep all Hinglish in Roman script — no Devanagari."

---
Credits — Template: Launch Film · Design style: none · Animation: none · Motion graphics: none · 3D: none · Library style: none · Built for: Claude Code + HyperFrames · Assembled by Nirmaanco Motion Studio (code-assembled prompt pack — no AI was called to write this prompt).