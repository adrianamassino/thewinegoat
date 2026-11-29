# Localising the lesson reels (lessons-01 and later)

The lesson reels are **data-driven**. One language-neutral description of each visual is combined with one text file per
language, and the same build renders the reel with translated on-screen text, a translated voiceover and a translated
caption. English is the master. Do not change the visuals in a localisation; translate the words.

```
tools/social/batches/lessons-01.js            list + order of the lessons, loader (language → batch)
tools/social/lessons/defs/<id>.js             visuals per scene (diagrams, photos, timing cues). Language-neutral.
tools/social/lessons/defs/_kit.js             shared imports/helpers for defs
tools/social/lib/illus6.js                    layout kit (figure, steps, versus, bars, list, icons); all words come from text files
tools/social/lessons/text/en/<id>.json        English master text (on-screen words, voiceover, caption fields)
tools/social/lessons/text/<lang>/<id>.json    translation of the same file
tools/social/lessons/text/<lang>/meta.json    voices, speed, respellings, caption intro for that language
social/instagram/<lang>/lessons-01/           output (English: social/instagram/lessons-01/en/): reels/*.mp4 + _cover.png, captions.md, voice-check.md, preview.png, contact-sheet.png
```

## Build

```bash
export NODE_PATH=$(npm root -g)
node tools/social/build.js lessons-01                                   # English (no --lang for English)
node tools/social/build.js lessons-01 --lang=fr --reels=lesson-wine-port # one French reel
node tools/social/build.js lessons-01 --lang=fr --only=reels,preview,captions   # everything for French
node tools/social/build.js lessons-01 --lang=fr --only=preview,captions        # contact sheet, cover grid, captions only
```
Use `--covers-only` with `--only=reels,preview` to check the layout fast (no video). Reel ids are `lesson-<id>`.
Lessons whose text file does not exist yet are skipped (with a warning) unless you name them in `--reels=`.

## Add a language: step by step

1. **UI strings**: the language must exist in `tools/social/i18n/ui.js` (course and level words for the badge, `cta`
   "Practise free on thewinegoat.com", `photo` for the credit line, html `lang`). 16 languages are there already.
2. **meta.json**: create `tools/social/lessons/text/<lang>/meta.json`:
   ```json
   { "lang": "fr", "voices": ["ff_siwis"], "speed": 1.05,
     "respell": { "thewinegoat.com": "the wine goat point com" },
     "captionIntro": "One line for the top of captions.md" }
   ```
   `voices` rotates per lesson (lesson i uses voices[i % n]). Neighbouring reels should differ when you have 2+ voices.
   `respell` maps written words to how the TTS should pronounce them (whole words, case-insensitive). Captions and
   on-screen text keep the real spelling.
3. **Translate each lesson**: copy `text/en/<id>.json` to `text/<lang>/<id>.json` and translate the **values** only:
   - Do not add a CTA sentence at the end: the standard closing scene (below) does it.
   - `title`, `cover` (`head` + `sub`, or `arc` + `sub`), every scene's `kicker`, `title`, `sub`, `tag`, `lines`,
     `labels.*`, `vo`, plus `mapLabels` (Bordeaux), `hashtags`, `alt`, and `imagery` if present.
   - Keep every key and keep the inline markup (`<em>…</em>` = italic accent in titles, `<b>…</b>` in lines).
   - **Keep the same number of sentences in every `vo` as the English scene.** Diagrams appear on sentence cues
     (`s2` = when sentence 2 starts). The build refuses a scene whose sentence count differs from English. A sentence
     ends with `. ! ? …` followed by a space, or with `。！？`. Do not use abbreviations with full stops ("e.g.", "approx.").
     Decimals like "15.5" are fine.
   - The burned-in captions are the voiceover sentences, so write them as you want them read on screen. Spell out
     numbers where the TTS needs it ("dreißig" rather than "30" if the voice misreads it), or add a `respell`.
   - Facts must stay **exactly** as in English: translate, never add. No prices, no claim of WSET affiliation, never
     call questions official, no school names; Pass / Merit / Distinction stay in English.
   - The caption on Instagram = badge line + title + the full voiceover text + photo credits + hashtags + the closing CTA line. It must
     stay **≤ 2,200 characters**: the build refuses longer ones (captions.md shows the count). Keep 8–13 hashtags.
   - Labels in diagrams wrap automatically. Latin scripts wrap on spaces, while CJK and Thai wrap by character count.
     Keep labels about as short as the English ones, and check the contact sheet.
4. **Build, check, commit**: build one reel with `--covers-only`, look at `contact-sheet.png` (every scene at its fully
   shown moment). Then build the reels and check `voice-check.md` (target about −15 LUFS, true peak ≤ −1.5 dBTP,
   no silent gaps, music ≈ 16 dB under the voice). Commit MP4s ≤ 9.5 MB each (the batch caps at 9 MiB).

## Fonts (scripts covered)

With `--lang=xx` the build adds `tools/social/i18n/fonts.css` to every page, so no font setup is needed per lesson:
- **Latin Extended** (Polish, Turkish, Czech…): Fraunces / DM Sans / Roboto Condensed full builds in `tools/social/fonts/i18n/`.
- **Greek and Cyrillic**: Literata (serif) and Manrope (sans) through `unicode-range`, inside the same family names.
- **Thai**: Noto Serif Thai / Noto Sans Thai through `unicode-range`.
- **Japanese, Korean, Traditional Chinese**: the system Noto CJK fonts (Noto Sans/Serif CJK JP, KR, TC, installed
  with fonts-noto-cjk). The browser picks the right regional face from the page's `lang` (`ja`, `ko`, `zh-Hant`), and
  `ui.js` sets it.
- Diagram text uses `style="font-family:var(--sans|--serif)"`, so it follows the same stacks.
If a script shows boxes (tofu), add an OFL woff2 to `tools/social/fonts/i18n/` and a `@font-face` with a
`unicode-range` in `i18n/fonts.css` under the existing family names.

## TTS engine per language

All engines run through `tools/social/lib/voice.py`. Model files live **outside the repo** in `/home/claude/tts-models`
(or `$TWG_TTS_DIR`), and clips are cached in the OS temp dir (`twg-tts-cache`). Voice strings:
`<kokoro voice>` · `kokoro:<voice>:<espeak lang>` · `g2p:<kokoro voice>:<ja|zh>` (misaki phonemes) ·
`piper:<model dir>[:<speaker>]` (sherpa-onnx VITS: Piper, Mimic 3, MMS).

| Language | Engine | Voice(s) in meta.json | Notes |
|---|---|---|---|
| en | Kokoro | `bf_emma`, `af_heart`, `bm_george` (rotated) | English respellings built in (`SAY` in voice.py) |
| it | Kokoro | `if_sara` (also `im_nicola`) | |
| fr | Kokoro | `ff_siwis` | |
| es | Kokoro | `ef_dora`, `em_alex` | |
| es-ar | sherpa-onnx Piper | `piper:vits-piper-es_AR-daniela-high` | Rioplatense accent |
| pt-br | Kokoro | `pf_dora`, `pm_alex` | |
| ja | Kokoro + misaki G2P | `g2p:jf_alpha:ja` (also `jm_kumo`) | `pip install "misaki[ja,zh]"`; plain espeak `ja` is poor |
| zh-hant | Kokoro + misaki G2P | `g2p:zf_xiaoxiao:zh` (also `zm_yunxi`) | Mandarin reading of Traditional characters |
| de | sherpa-onnx Piper | `piper:vits-piper-de_DE-thorsten-high` | |
| nl | sherpa-onnx Piper | `piper:vits-piper-nl_NL-pim-medium` (or `…ronnie-medium`) | |
| el | sherpa-onnx Piper | `piper:vits-piper-el_GR-rapunzelina-low` | |
| tr | sherpa-onnx Piper | `piper:vits-piper-tr_TR-fahrettin-medium` | |
| pt (pt-PT) | sherpa-onnx Piper | `piper:vits-piper-pt_PT-tugao-medium` | |
| pl | sherpa-onnx Piper | `piper:vits-piper-pl_PL-gosia-medium` (or `…darkman-medium`) | |
| ru | sherpa-onnx Piper | `piper:vits-piper-ru_RU-irina-medium` (or `…dmitri-medium`) | |
| ar | sherpa-onnx Piper | `piper:vits-piper-ar_JO-kareem-medium` | right-to-left text needs a layout check |
| ko | sherpa-onnx Mimic 3 | `piper:vits-mimic3-ko_KO-kss_low` | character input, no espeak data |
| th | sherpa-onnx MMS | `piper:vits-mms-tha` | character input; SARA AM is decomposed automatically |

Kokoro: `kokoro.onnx` + `voices.bin`. Piper / Mimic 3 / MMS: the `vits-*` folders from the k2-fsa/sherpa-onnx GitHub
release "tts-models" (each holds `*.onnx`, `tokens.txt`, and `espeak-ng-data/` for Piper). sherpa-onnx 1.12 is installed
as a Python package. Listen to a few clips (or check `voice-check.md`) after changing a voice.

## Closing call-to-action scene (every reel, every language)

`build.js` appends the **same closing scene** to every voiceover reel (`tools/social/lib/closing.js`). It shows The
Wine Goat logo and wordmark (wordmark only on spirits, beer and sake reels: the logo goat holds a wine glass) and the URL in large type, and it is voiced. The Instagram caption **ends with the same CTA
line**. Do not write your own CTA in the lesson scripts: the last lesson scene ends with the recap, and the closing scene
follows it.

**`STORES_LIVE`** (one setting, in `tools/social/lib/closing.js`, default `false`; or run with `TWG_STORES_LIVE=1`):
- `false` (now: the apps are not in the stores yet): only the website. The voice and caption say e.g.
  "Try it free on thewinegoat.com".
- `true` (after the iOS/Android launch): the voice and caption add "or download the app on the App Store and Google Play",
  and generic "Download on the App Store" / "Get it on Google Play" style badges appear. Rebuild the reels after flipping it.

Words per language go in `meta.json` → `"closing"` (all keys optional except as noted):
```json
"closing": {
  "kicker": "The Wine Goat",
  "title": "Essayez <em>gratuitement</em>",
  "vo": "Essayez gratuitement sur thewinegoat.com.",
  "line": "Essayez gratuitement sur thewinegoat.com",
  "voStores": "Essayez gratuitement sur thewinegoat.com, ou téléchargez l’app sur l’App Store et Google Play.",
  "lineStores": "Essayez gratuitement sur thewinegoat.com ou téléchargez l’app sur l’App Store et Google Play",
  "url": "thewinegoat.com",
  "appStore": ["Télécharger dans l’", "App Store"],
  "googlePlay": ["DISPONIBLE SUR", "Google Play"]
}
```
`vo` is ONE sentence (it is the voice line and the burned-in caption); `line` is the caption's last line. `voStores` and
`lineStores` are required before `STORES_LIVE` is turned on (the build refuses otherwise). Without a `"closing"` block
the language's `cta` from `i18n/ui.js` is used for the website-only version. Keep "thewinegoat.com" written exactly
like this (respell it in `respell` if the voice needs it).

**3-beat ending** (owner, Nov 2026: "it is not clear what The Wine Goat is"): when the language's `"closing"` block also
has `what`, `voWhat`, `benefits` and `voBenefits`, the closing becomes three voiced scenes (`closingScenes()` in
`lib/closing.js`; the YouTube motion videos use the same words): 1. big logo + what it is, 2. the app on a phone
(`shots`, screenshots under `img/shots/`) with the benefit chips, 3. the CTA above. Without them the single CTA scene is
kept (English never leaks into another language). `lower` is the 2-second lower third shown after the hook in the
YouTube videos. English:
```json
"what": "The study app for WSET exams",
"voWhat": "The Wine Goat: the study app for WSET exams.",
"benefits": ["Lessons", "Practice questions with explanations", "Mock exams", "Tasting trainer"],
"voBenefits": "Lessons, practice questions, mock exams and a tasting trainer, in one app.",
"lower": "The Wine Goat · study app for WSET exams",
"shots": ["img/shots/home-fr.webp", "img/shots/study-fr.webp"]
```
Say "for WSET exams", never "official"; no prices.

**Trust line** (not voiced): the closing scene shows the short form under the URL ("✓ Verified · updated to the current
exam specs") and the caption carries the full line ("Content verified and regularly updated to the current exam
specifications.") just before the CTA line. Wording per language: `VERIFIED` in `lib/closing.js` (30 languages, same as
the site and the app); a language may override it with `"verified"` / `"verifiedShort"` in its `"closing"` block. Never
"official", never an affiliation claim. Existing videos are not re-rendered: it appears in the next renders.

## How the timing works (why the sentence rule matters)

`build.js` speaks every sentence separately, places them on the timeline and makes each scene last
`max(lead + voice + pad, minimum)`. Diagrams, chips and lines appear on cues written in the defs: `s2` (sentence 2
starts), `e1` (sentence 1 ends), `v` (after the voice), with offsets like `s2+1.2`. Longer translations simply make
scenes longer. Reels must stay between 45 and 90 s (the build enforces it). If a language runs over 90 s, raise `speed`
in meta.json slightly (≤ 1.15) or tighten the wording.
