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
   { "lang": "fr", "voices": ["azure:fr-FR-DeniseNeural", "azure:fr-FR-HenriNeural"],
     "respell": { "thewinegoat.com": "the wine goat point com" },
     "captionIntro": "One line for the top of captions.md" }
   ```
   `voices` rotates per lesson (lesson i uses voices[i % n]). Neighbouring reels should differ when you have 2+ voices.
   **Only Azure voices** (`azure:<voice>`, see "Voices" below): the build refuses anything else outside English. Leave
   `voices` out to use the language's list in `tools/tts/defaults.json`. `speed` is ignored by Azure voices.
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

## Voices: Azure for every language except English

**Owner's decision (December 2026): every voice-over in every language except English is recorded with Microsoft Azure
neural voices. Never use the local engines (Kokoro, Piper, Mimic 3, MMS) for a non-English video again: they were
judged fake and mechanical. `build.js` and `i18n/voice.py` refuse them.** English keeps Kokoro (`bf_emma`, `af_heart`,
`bm_george`, rotated; models in `/home/claude/tts-models` or `$TWG_TTS_DIR`, never committed).

Voice string: `azure:<voice>` or `azure:<voice>:<rate>` (rate like `+5%` or `-8%`), e.g. `azure:it-IT-IsabellaNeural`.
The voices of each language are in **`tools/tts/defaults.json`**, and the videos of a language rotate through them, one
voice per video, so each sentence is paid once:

| Language | Azure voices (rotated per video) |
|---|---|
| it | it-IT Isabella (F), Giuseppe Multilingual (M), Elsa (F), Diego (M) |
| fr | fr-FR Denise (F), Henri (M), Vivienne Multilingual (F), Remy Multilingual (M) |
| es | es-ES Elvira (F), Alvaro (M), Ximena (F), Tristan Multilingual (M) |
| es-ar | es-AR Elena (F), Tomas (M): Argentine voices only |
| de | de-DE Katja (F), Conrad (M), Seraphina Multilingual (F), Florian Multilingual (M) |
| pt | pt-PT Raquel (F), Duarte (M), Fernanda (F): European Portuguese only |
| pt-br | pt-BR Francisca (F), Antonio (M), Thalita Multilingual (F), Macerio Multilingual (M) |
| nl | nl-NL Fenna (F), Maarten (M), Colette (F) |
| pl | pl-PL Zofia (F), Marek (M), Agnieszka (F) |
| ru | ru-RU Svetlana (F), Dmitry (M), Dariya (F) |
| el | el-GR Athina (F), Nestoras (M) |
| tr | tr-TR Emel (F), Ahmet (M) |
| ja | ja-JP Nanami (F), Keita (M), Mayu (F), Naoki (M) |
| ko | ko-KR SunHi (F), InJoon (M), JiMin (F), Hyunsu Multilingual (M) |
| zh-hant | zh-TW HsiaoChen (F), YunJhe (M), HsiaoYu (F) |
| th | th-TH Premwadee (F), Niwat (M), Achara (F) |

Other voices of a locale are listed in `tools/tts/out/voices.json` (refreshed on every recording run). Use the standard
`…Neural` and `…MultilingualNeural` voices; the HD and preview voices (a colon in the name) are not on the free tier.

### How a recording is made (the key never leaves GitHub)

The Azure key is a GitHub secret. Nothing on this machine can call Azure. Recordings are made by the workflow
`.github/workflows/tts.yml` (`tools/tts/azure_tts.py`) whenever a file under `tools/tts/requests/` is pushed, and they
are committed back to `tools/tts/out/clips/<voice>/<clip id>.mp3` (clip id = hash of voice + rate + sentence: the same
sentence in the same voice is recorded once, whichever video uses it).

```bash
export NODE_PATH=$(npm root -g)
# 1. ask: checks every sentence of the reel(s); writes tools/tts/requests/social-lessons-01-fr.json if some are missing (exit 3)
node tools/social/build.js lessons-01 --lang=fr --reels=lesson-wine-port --voices-only
python3 tools/tts/clips.py status          # characters used this month and what the pending requests will cost
# 2. push the request, wait for the recordings (about 3 s per sentence), pull
git add tools/tts/requests/social-lessons-01-fr.json && git commit -m "Voices: request social-lessons-01-fr"
git pull --rebase origin main && git push origin HEAD:main
#    ... until `git fetch origin main && git log origin/main -1` shows "Voices: new recordings", then:
git pull --rebase origin main
python3 tools/tts/clips.py check social-lessons-01-fr    # every clip: duration, characters per second, peak
# 3. build as usual (the same command without --voices-only renders; it stops again if a sentence changed)
node tools/social/build.js lessons-01 --lang=fr --reels=lesson-wine-port --only=reels,preview,captions
```
Scene lengths come from the recordings, so all the sentences must be recorded before rendering (the build checks).
Changing one word of a sentence means a new recording of that sentence only.

**Budget.** Azure's free tier gives about 500,000 characters a month; the recorder stops at 450,000 and the owner's
budget is 400,000 (`tools/tts/out/usage.json`, per UTC month; markup counts, and Chinese, Japanese and Korean characters
count twice). A lesson is about 1,100 characters. `clips.py status` and the "PENDING" message show the cost before you push.
The free tier allows 20 recordings a minute: the recorder paces itself (a 19-sentence lesson takes about a minute).

**Pronunciation.** `respell` in meta.json maps a written word to what the voice should read (captions keep the real
spelling). A respelling may carry SSML for a foreign word, e.g. `"Chablis": "<lang xml:lang=\"fr-FR\">Chablis</lang>"`
(`<lang>` works with the Multilingual voices only; also allowed: `break`, `phoneme`, `sub`, `say-as`). Nobody can
listen on the build machine: after a new language or voice, `clips.py check` flags clips that are empty, too fast or
too slow for their text, or clipped, and the owner listens to the first video.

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

**Trust line** (not voiced): the closing scene shows the short form under the URL ("✓ Verified · updated to the current
exam specs") and the caption carries the full line ("Content verified and regularly updated to the current exam
specifications.") just before the CTA line. Wording per language: `VERIFIED` in `lib/closing.js` (30 languages, same as
the site and the app); a language may override it with `"verified"` / `"verifiedShort"` in its `"closing"` block. Never
"official", never an affiliation claim. Existing videos are not re-rendered: it appears in the next renders.

## How the timing works (why the sentence rule matters)

`build.js` takes every sentence as its own recording, places them on the timeline and makes each scene last
`max(lead + voice + pad, minimum)`. Diagrams, chips and lines appear on cues written in the defs: `s2` (sentence 2
starts), `e1` (sentence 1 ends), `v` (after the voice), with offsets like `s2+1.2`. Longer translations simply make
scenes longer. Reels must stay between 45 and 90 s (the build enforces it). If a language runs over 90 s, raise `speed`
with a rate in the voice string (`azure:<voice>:+5%`, at most `+12%`) or tighten the wording.
