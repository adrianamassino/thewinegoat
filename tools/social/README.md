# tools/social: Instagram content for @the.winegoat

Build: `NODE_PATH=$(npm root -g) node tools/social/build.js <batch> [--lang=xx] [--only=posts,stories,reels,preview,captions] [--reels=id,…] [--covers-only]`
(Playwright/Chromium + ffmpeg). Older batches (carousels, stories, music-only reels): `batches/batch-0*.js`, localised via
`i18n/` (see `i18n/README.md`). The current format is the **voiceover lesson reel**: `batches/lessons-01.js`
(data-driven, see `LOCALIZE.md`) and `batches/batch-04b.js`.

## Rules for every voice reel (owner, Nov 2026). The build enforces the starred ones (`explainer: true`, the default for voice batches)

1. **Explanatory mini-lesson.** The voice teaches how something works: processes, causes, steps.
   ★ No multiple choice, no A/B/C options, no guess / rank / match quizzes, no countdown timers. Quizzes live in the app.
2. ★ **A matching visual for every step**, on screen at the moment it is said: a real photo of exactly that subject, a
   detailed illustration, a diagram, map or label. Diagrams animate with the narration (`data-at="s2"`,
   `data-draw="s1"`, see `lib/illus5.js` / `lib/illus6.js`). Clean typography with on-screen key terms (chips, tags).
3. **Mostly wine** (Levels 1–3 and Diploma). Spirits, beer and sake only occasionally.
4. ★ **Every reel ends with the standard closing CTA scene** (`lib/closing.js`, appended by the build): logo, URL in
   large type, voiced "Try it free on thewinegoat.com". The App Store / Google Play line and badges appear only when
   `STORES_LIVE` is true (default false until the apps are published). Lesson scripts do not add their own CTA.
5. ★ **The caption = the full voiceover text** (SEO), then photo credits and 8–13 hashtags, and it **ends with the same
   CTA line** as the closing scene; ≤ 2,200 characters. `captions.md` is written by the build (`--only=captions`).
6. ★ Length 45–90 s (`minDur` / `maxDur`). One voice per reel. Voices rotate across a batch: en bf_emma, af_heart,
   bm_george (Kokoro, English only). ★ **Every other language: Microsoft Azure neural voices only** (`azure:<voice>`,
   lists in `tools/tts/defaults.json`, recorded through `tools/tts`; see `LOCALIZE.md` "Voices"). The build refuses a
   local voice outside English. ★ Music: original styles from `lib/music.py` (`python3 tools/social/lib/music.py --list`), soft under
   the voice. Neighbouring reels use different styles (`uniqueMusic` refuses repeats inside a batch,
   `avoidMusic` excludes styles).
7. Mix (`lib/voice.py mix`): voice −16 LUFS, music ducked ≈ 16 dB under the voice (`duckDb`), music bed −23 LUFS
   (`bedLufs`), final ≈ −15 LUFS, true peak ≤ −1.5 dBTP, AAC. Measured in `voice-check.md`.
8. ★ Imagery rules: course + level badge on every frame and cover. No wine imagery on spirits, beer or sake reels.
   White-wine topics show only pale or golden wine and white grapes. Goats only on red-wine topics and sparingly; the
   logo goat appears only as the logo. Photo captions and credits describe exactly what is shown.
9. Content rules: every fact from the app content (`app/l1`, `app/l2`, `app/index.html` for Level 3, `app/l4/*`,
   `app/spirits/*`, `app/beer/b1`, `app/sake/k1`) or the private course books (never quote them, never commit them). No prices
   of The Wine Goat, never claim WSET affiliation or call questions official, never name schools, Pass/Merit/Distinction
   in English.
10. Output: 1080×1920, 30 fps, H.264 (`preset: 'veryfast'`), MP4 ≤ 9.5 MB (batch cap `maxMB: 9.0` MiB), plus
    `_cover.png`, `preview.png` (cover grid), `contact-sheet.png` (one frame per scene), `captions.md`, `voice-check.md`.

## Making a new lesson

1. Pick a topic and verify every fact in the app content.
2. `lessons/defs/<id>.js`: course, level, bg (`cream` / `burgundy` / `course`), music style, `tile(t)` for the cover,
   and `scenes(t)` returning one visual per scene (`K.figure`, `K.steps`, `K.versus`, `K.bars`, `K.list`, maps, photos via
   `PH(stem, caption)`), with cues on sentence numbers.
3. `lessons/text/en/<id>.json`: kicker/title/labels/lines/vo per scene, cover words, hashtags, alt text.
4. Add the id to `LESSONS` in `batches/lessons-01.js` (posting order). Build with `--covers-only`, check the contact
   sheet, then render (`--reels=lesson-<id>`). Translators then add `lessons/text/<lang>/<id>.json` (`LOCALIZE.md`).

Voices: see `LOCALIZE.md`. English: Kokoro, model files never committed (`/home/claude/tts-models`). Every other
language: Azure recordings requested with `--voices-only` + a push of `tools/tts/requests/`, kept in `tools/tts/out/clips/`.
