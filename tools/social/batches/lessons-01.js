// Lessons 01 — explainer voice reels ("mini course lessons"), data-driven for localisation.
//   node tools/social/build.js lessons-01 [--lang=fr] [--reels=lesson-id,...] [--only=reels,preview,captions]
// Visual structure (language-neutral): tools/social/lessons/defs/<id>.js
// Words (on-screen text + voiceover + caption fields): tools/social/lessons/text/<lang>/<id>.json, plus meta.json
// (voices, speed, respellings). English is the master. See tools/social/LOCALIZE.md.
// Output: English social/instagram/lessons-01/en/, other languages social/instagram/<lang>/lessons-01/ (reels/, captions.md, voice-check.md, preview.png, contact-sheet.png).
'use strict';
const fs = require('fs');
const path = require('path');
const R = require('../lib/render');
const CL = require('../lib/closing');

const LESSONS = [
  'wine-skins-colour-tannin', 'wine-malolactic', 'wine-oak-new-old', 'wine-climate', 'wine-sparkling-methods',
  'spirits-four-stages', 'wine-systematic-tasting', 'wine-chablis-vs-california', 'wine-port', 'wine-sherry-flor',
  'beer-brewing', 'wine-bordeaux-banks', 'wine-riesling-acidity', 'wine-spanish-ageing',
];
const TEXT = path.join(__dirname, '..', 'lessons', 'text');
const splitS = (t) => String(t).replace(/\s+/g, ' ').trim().split(/(?<=[.!?…])\s+|(?<=[。！？])\s*/).filter(Boolean);

module.exports = function lessons(lang) {
  const metaFile = path.join(TEXT, lang, 'meta.json');
  if (!fs.existsSync(metaFile)) throw new Error(`no ${metaFile}: see tools/social/LOCALIZE.md`);
  const meta = JSON.parse(fs.readFileSync(metaFile, 'utf8'));
  // every language except English: Azure voices (tools/tts/defaults.json unless meta.json names its own azure: voices)
  if (lang !== 'en' && !(meta.voices || []).length) meta.voices = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'tts', 'defaults.json'), 'utf8'))[lang];
  if (!meta.voices || !meta.voices.length) throw new Error(`no voices for ${lang}: add them to tools/tts/defaults.json`);
  const U = lang === 'en' ? null : require('../i18n/ui')(lang);
  const pick = (process.argv.find((a) => a.startsWith('--reels=')) || '').slice(8).split(',').filter(Boolean);
  const reels = LESSONS.map((id, i) => {
    if (pick.length && !pick.includes(`lesson-${id}`)) return null; // --reels=lesson-<id>: build only those
    const file = path.join(TEXT, lang, `${id}.json`);
    if (!fs.existsSync(file)) { if (pick.length) throw new Error(`missing ${file}`); console.warn(`lessons-01/${lang}: ${id} not written yet, skipped`); return null; }
    const t = JSON.parse(fs.readFileSync(file, 'utf8'));
    const def = require(`../lessons/defs/${id}.js`);
    if (lang !== 'en') { // cue safety: diagrams are timed on sentence numbers, so every scene keeps the English sentence count
      const en = JSON.parse(fs.readFileSync(path.join(TEXT, 'en', `${id}.json`), 'utf8'));
      en.scenes.forEach((s, j) => {
        const a = splitS(s.vo).length, b = splitS((t.scenes[j] || {}).vo || '').length;
        if (a !== b) throw new Error(`${lang}/${id} scene ${j + 1}: ${b} sentences, English has ${a} (keep the same sentence split)`);
      });
    }
    const vis = def.scenes(t);
    if (vis.length !== t.scenes.length) throw new Error(`${id}: def has ${vis.length} scenes, text has ${t.scenes.length}`);
    const scenes = vis.map((v, j) => {
      const x = t.scenes[j];
      const lines = (x.lines || []).map((html, k) => ({ html, at: (v.lineAt || [])[k] ?? `s${k + 1}` }));
      return { ...v, kicker: x.kicker, title: x.title, sub: x.sub, tag: x.tag, lines, vo: x.vo, hook: j === 0 };
    });
    const badge = lang === 'en' ? `${({ wine: 'Wine', spirits: 'Spirits', sake: 'Sake', beer: 'Beer' })[def.course]} · ${def.level === 4 ? 'Diploma' : `Level ${def.level}`}`
      : (U.badge ? U.badge(def.course, def.level) : `${U.course[def.course]} · ${U.level} ${def.level}`);
    return {
      id: `lesson-${id}`, lang, title: t.title, course: def.course, level: def.level, badge, bg: def.bg || 'cream',
      music: def.music, voice: def.voice?.[lang] || meta.voices[i % meta.voices.length], speed: meta.speed,
      respell: meta.respell || {}, photos: def.photos || [], imagery: t.imagery || def.imagery || '',
      hashtags: t.hashtags, alt: t.alt, cta: U ? U.cta : 'Practise free on thewinegoat.com',
      tile: def.tile(t), scenes, closingWords: CL.words(lang, meta, U),
    };
  }).filter(Boolean);
  return {
    id: 'lessons-01', lang: lang === 'en' ? '' : lang, out: lang === 'en' ? 'social/instagram/lessons-01/en' : `social/instagram/${lang}/lessons-01`, v2: true, reelTemplate: 'reel-viral.html',
    maxMB: 9.0, preset: 'veryfast', voiceover: true, explainer: true, minDur: 45, maxDur: 90, loudness: -15, duckDb: 16, bedLufs: -23,
    uniqueMusic: false, coverGrid: true, coverCols: 4, photoWord: U ? U.photo : 'Photo',
    coverNote: `Lessons 01 · ${lang} · ${reels.length} explainer reels in posting order (2–3 per day).`,
    captionIntro: meta.captionIntro || '', posts: [], stories: [], reels,
  };
};
module.exports.LESSONS = LESSONS;
