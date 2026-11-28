// Standard closing call-to-action scene, appended by build.js to EVERY voiceover reel (all batches, all languages).
// On screen: The Wine Goat logo + wordmark, the URL in large type and, once the apps are live, generic
// "Download on the App Store" / "Get it on Google Play" style badges. Voiced with the same words, and the Instagram
// caption ends with the same CTA line.
//
//   STORES_LIVE = false  → scene, voice and caption mention only the website ("Try it free on thewinegoat.com").
//   STORES_LIVE = true   → they add "or download the app on the App Store and Google Play" and show the two badges.
// Flip it here (or run with TWG_STORES_LIVE=1) once the iOS and Android apps are published, then rebuild the reels.
// Words per language: "closing" in tools/social/lessons/text/<lang>/meta.json (see tools/social/LOCALIZE.md); without
// it the language's ui.js "cta" line is used for the website-only version.
'use strict';

const STORES_LIVE = process.env.TWG_STORES_LIVE ? process.env.TWG_STORES_LIVE === '1' : false;

const EN = {
  kicker: 'The Wine Goat',
  title: 'Try it <em>free</em>',
  vo: 'Try it free on thewinegoat.com.',
  voStores: 'Try it free on thewinegoat.com, or download the app on the App Store and Google Play.',
  line: 'Try it free on thewinegoat.com',
  lineStores: 'Try it free on thewinegoat.com, or download the app on the App Store and Google Play',
  url: 'thewinegoat.com',
  appStore: ['Download on the', 'App Store'],
  googlePlay: ['GET IT ON', 'Google Play'],
};

// generic store badges (no store logos): black rounded pill, small line + big line, simple device/play glyph
const badge = (small, big, glyph) => `<div style="display:inline-flex;align-items:center;gap:18px;background:#111;color:#fff;border-radius:22px;padding:16px 30px 16px 22px;border:2px solid #555;min-width:300px">
  ${glyph}<div style="text-align:left;line-height:1"><div style="font:600 22px/1 var(--sans);letter-spacing:.02em;opacity:.9">${small}</div><div style="font:700 40px/1.05 var(--sans);margin-top:6px">${big}</div></div></div>`;
const PHONE = '<svg width="40" height="56" viewBox="0 0 40 56"><rect x="3" y="2" width="34" height="52" rx="8" fill="none" stroke="#fff" stroke-width="4"/><circle cx="20" cy="46" r="3" fill="#fff"/></svg>';
const PLAY = '<svg width="46" height="50" viewBox="0 0 46 50"><path d="M6 4 L42 25 L6 46 Z" fill="none" stroke="#fff" stroke-width="4.5" stroke-linejoin="round"/></svg>';

function words(lang, meta, ui) {
  const own = (meta && meta.closing) || null;
  if (lang === 'en' || !lang) return { ...EN, ...(own || {}) };
  if (own) return { ...EN, ...own };
  if (!ui || !ui.cta) throw new Error(`closing scene: add "closing" to lessons/text/${lang}/meta.json (see LOCALIZE.md)`);
  return { ...EN, kicker: 'The Wine Goat', title: '', vo: `${ui.cta}.`, line: ui.cta, voStores: null, lineStores: null };
}

// scene object for build.js (dark = burgundy/course background)
// course !== 'wine': no logo goat (it holds a wine glass), only the wordmark: no wine imagery on spirits/beer/sake reels
function closingScene(w, { dark = false, storesLive = STORES_LIVE, course = 'wine' } = {}) {
  if (storesLive && (!w.voStores || !w.lineStores)) throw new Error('STORES_LIVE is on: the closing words need voStores and lineStores');
  const wm = dark ? 'img/wordmark-light.webp' : 'img/wordmark.webp';
  const vis = `<div class="closing" style="display:flex;flex-direction:column;align-items:center;gap:30px;margin-top:20px">
    ${course === 'wine' ? '<img src="img/logo-emblem.webp" alt="" style="width:250px;height:250px;border-radius:50%;background:#fff;box-shadow:0 18px 40px rgba(0,0,0,.25)">' : ''}
    <img src="${wm}" alt="" style="height:${course === 'wine' ? 96 : 150}px;margin-top:${course === 'wine' ? 0 : 60}px">
    <div style="font:800 96px/1 var(--serif);letter-spacing:-.01em;color:${dark ? '#f3d58c' : '#6e1532'}">${w.url}</div>
    ${storesLive ? `<div style="display:flex;gap:26px;justify-content:center;flex-wrap:wrap;margin-top:10px">${badge(w.appStore[0], w.appStore[1], PHONE)}${badge(w.googlePlay[0], w.googlePlay[1], PLAY)}</div>` : ''}
  </div>`;
  return { closing: true, kicker: w.kicker, title: w.title, titleSize: 110, vis, vo: storesLive ? w.voStores : w.vo, min: 3.4, pad: 0.6,
    ctaLine: storesLive ? w.lineStores : w.line };
}

module.exports = { STORES_LIVE, EN, words, closingScene };
