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
  vo: 'Try it free at thewinegoat.com.',
  voStores: 'Try it free at thewinegoat.com, or download the app on the App Store and Google Play.',
  // 3-beat ending (owner, Nov 2026: "it is not clear what The Wine Goat is"): 1 what it is, 2 the product, 3 the CTA.
  // Never "official", no affiliation claim, no prices.
  what: 'The study app for WSET exams',
  voWhat: 'The Wine Goat: the study app for WSET exams.',
  benefits: ['Lessons', 'Practice questions with explanations', 'Mock exams', 'Tasting trainer'],
  voBenefits: 'Lessons, practice questions, mock exams and a tasting trainer, in one app.',
  lower: 'The Wine Goat · study app for WSET exams',
  shots: ['img/shots/home-en.webp', 'img/shots/study-en.webp'],
  line: 'Try it free on thewinegoat.com',
  lineStores: 'Try it free on thewinegoat.com, or download the app on the App Store and Google Play',
  url: 'thewinegoat.com',
  appStore: ['Download on the', 'App Store'],
  googlePlay: ['GET IT ON', 'Google Play'],
};

// Trust line (owner rule, Nov 2026): the short form on the closing scene, the full line in the caption just before
// the CTA line (the caption still ENDS with the CTA). Never "official", never an affiliation claim. Same wording as the
// site (tools/geo/sitewide.py VERIFIED) and the app. meta.json "closing" may override with "verified" / "verifiedShort".
const VERIFIED = {
  en: ['Content verified and regularly updated to the current exam specifications.', 'Verified · updated to the current exam specs'],
  it: ["Contenuti verificati e aggiornati regolarmente secondo le specifiche d'esame in vigore.", "Verificato · aggiornato alle specifiche d'esame attuali"],
  fr: ["Contenu vérifié et mis à jour régulièrement selon les spécifications d'examen en vigueur.", "Vérifié · à jour des spécifications d'examen actuelles"],
  es: ['Contenido verificado y actualizado periódicamente según las especificaciones vigentes del examen.', 'Verificado · actualizado a las especificaciones vigentes del examen'],
  'es-ar': ['Contenido verificado y actualizado periódicamente según las especificaciones vigentes del examen.', 'Verificado · actualizado a las especificaciones vigentes del examen'],
  de: ['Inhalte geprüft und regelmäßig an die aktuellen Prüfungsspezifikationen angepasst.', 'Geprüft · aktuell nach den Prüfungsspezifikationen'],
  nl: ['Inhoud gecontroleerd en regelmatig bijgewerkt volgens de actuele examenspecificaties.', 'Gecontroleerd · bijgewerkt volgens de actuele examenspecificaties'],
  pl: ['Treści zweryfikowane i regularnie aktualizowane zgodnie z aktualną specyfikacją egzaminu.', 'Zweryfikowane · zgodne z aktualną specyfikacją egzaminu'],
  pt: ['Conteúdo verificado e atualizado regularmente de acordo com as especificações de exame em vigor.', 'Verificado · atualizado às especificações de exame atuais'],
  'pt-br': ['Conteúdo verificado e atualizado regularmente conforme as especificações atuais do exame.', 'Verificado · atualizado conforme as especificações atuais do exame'],
  ru: ['Материалы проверены и регулярно обновляются в соответствии с актуальной спецификацией экзамена.', 'Проверено · по актуальной спецификации экзамена'],
  el: ['Περιεχόμενο ελεγμένο και τακτικά ενημερωμένο σύμφωνα με τις ισχύουσες προδιαγραφές της εξέτασης.', 'Ελεγμένο · ενημερωμένο στις ισχύουσες προδιαγραφές'],
  tr: ['İçerikler doğrulanmış olup güncel sınav spesifikasyonlarına göre düzenli olarak güncellenir.', 'Doğrulandı · güncel sınav spesifikasyonlarına göre'],
  ar: ['محتوى تم التحقق منه ويُحدَّث بانتظام وفق مواصفات الامتحان الحالية.', 'موثّق · محدَّث وفق مواصفات الامتحان الحالية'],
  ja: ['内容は検証済みで、最新の試験仕様に合わせて定期的に更新しています。', '検証済み · 最新の試験仕様に対応'],
  ko: ['최신 시험 사양에 맞춰 검증하고 정기적으로 업데이트하는 콘텐츠예요.', '검증 완료 · 최신 시험 사양 반영'],
  'zh-hans': ['内容经过核实，并根据最新考试大纲定期更新。', '已核实 · 依据最新考试大纲更新'],
  'zh-hant': ['內容經過核實，並依最新考試大綱定期更新。', '已核實 · 依最新考試大綱更新'],
  th: ['เนื้อหาผ่านการตรวจสอบและอัปเดตอย่างสม่ำเสมอตามข้อกำหนดการสอบฉบับปัจจุบัน', 'ตรวจสอบแล้ว · อัปเดตตามข้อกำหนดการสอบล่าสุด'],
  sv: ['Innehållet är granskat och uppdateras regelbundet enligt de aktuella provspecifikationerna.', 'Granskat · uppdaterat enligt aktuella provspecifikationer'],
  da: ['Indholdet er kontrolleret og opdateres løbende efter de gældende eksamensspecifikationer.', 'Kontrolleret · opdateret efter gældende eksamensspecifikationer'],
  no: ['Innholdet er kontrollert og oppdateres jevnlig etter gjeldende eksamensspesifikasjoner.', 'Kontrollert · oppdatert etter gjeldende eksamensspesifikasjoner'],
  fi: ['Sisältö on tarkistettu, ja sitä päivitetään säännöllisesti ajantasaisten koevaatimusten mukaan.', 'Tarkistettu · ajantasaiset koevaatimukset'],
  ro: ['Conținut verificat și actualizat periodic conform specificațiilor actuale ale examenului.', 'Verificat · actualizat conform specificațiilor actuale'],
  hu: ['Ellenőrzött tartalom, amelyet rendszeresen frissítünk az aktuális vizsgakövetelmények szerint.', 'Ellenőrzött · az aktuális vizsgakövetelmények szerint'],
  is: ['Efnið er yfirfarið og uppfært reglulega í samræmi við gildandi prófkröfur.', 'Yfirfarið · uppfært að gildandi prófkröfum'],
  cs: ['Obsah je ověřený a pravidelně aktualizovaný podle platných specifikací zkoušky.', 'Ověřeno · podle platných specifikací zkoušky'],
  sk: ['Obsah je overený a pravidelne aktualizovaný podľa platných špecifikácií skúšky.', 'Overené · podľa platných špecifikácií skúšky'],
  hr: ['Sadržaj je provjeren i redovito se ažurira prema važećim specifikacijama ispita.', 'Provjereno · prema važećim specifikacijama ispita'],
  sl: ['Vsebina je preverjena in redno posodobljena v skladu z veljavnimi specifikacijami izpita.', 'Preverjeno · po veljavnih specifikacijah izpita'],
};
const verified = (lang) => VERIFIED[lang] || VERIFIED[String(lang || '').split('-')[0]] || VERIFIED.en;

// generic store badges (no store logos): black rounded pill, small line + big line, simple device/play glyph
const badge = (small, big, glyph) => `<div style="display:inline-flex;align-items:center;gap:18px;background:#111;color:#fff;border-radius:22px;padding:16px 30px 16px 22px;border:2px solid #555;min-width:300px">
  ${glyph}<div style="text-align:left;line-height:1"><div style="font:600 22px/1 var(--sans);letter-spacing:.02em;opacity:.9">${small}</div><div style="font:700 40px/1.05 var(--sans);margin-top:6px">${big}</div></div></div>`;
const PHONE = '<svg width="40" height="56" viewBox="0 0 40 56"><rect x="3" y="2" width="34" height="52" rx="8" fill="none" stroke="#fff" stroke-width="4"/><circle cx="20" cy="46" r="3" fill="#fff"/></svg>';
const PLAY = '<svg width="46" height="50" viewBox="0 0 46 50"><path d="M6 4 L42 25 L6 46 Z" fill="none" stroke="#fff" stroke-width="4.5" stroke-linejoin="round"/></svg>';

// words of the 3-beat ending that must never fall back to English in another language
const BEATS = ['what', 'voWhat', 'benefits', 'voBenefits', 'lower', 'shots'];
function words(lang, meta, ui) {
  const own = (meta && meta.closing) || null;
  const [verifiedLine, verifiedShort] = verified(lang || 'en');
  const v = { verified: verifiedLine, verifiedShort };
  if (lang === 'en' || !lang) return { ...EN, ...v, ...(own || {}) };
  const local = Object.fromEntries(BEATS.map((k) => [k, own && own[k] != null ? own[k] : null]));
  if (own) return { ...EN, ...v, ...own, ...local };
  if (!ui || !ui.cta) throw new Error(`closing scene: add "closing" to lessons/text/${lang}/meta.json (see LOCALIZE.md)`);
  return { ...EN, ...v, ...Object.fromEntries(BEATS.map((k) => [k, null])), kicker: 'The Wine Goat', title: '', vo: `${ui.cta}.`, line: ui.cta, voStores: null, lineStores: null };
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
    ${w.verifiedShort ? `<div class="verified" style="max-width:880px;text-align:center;font:600 30px/1.3 var(--sans);color:${dark ? '#f6e9ec' : '#3d4a3f'};opacity:.9"><span style="color:${dark ? '#9fd8ae' : '#2f7d4c'};font-weight:800">✓</span> ${w.verifiedShort}</div>` : ''}
  </div>`;
  return { closing: true, kicker: w.kicker, title: w.title, titleSize: 110, vis, vo: storesLive ? w.voStores : w.vo, min: 3.4, pad: 0.6,
    ctaLine: storesLive ? w.lineStores : w.line, verifiedLine: w.verified || '' };
}

// The full ending as reel scenes: [what it is, the product, the CTA]. Languages without the beat words ("what",
// "voWhat", "benefits", "voBenefits" in meta.json "closing") keep the single CTA scene.
function closingScenes(w, opts = {}) {
  const cta = closingScene(w, opts);
  if (!w.what || !w.voWhat || !w.benefits || !w.voBenefits) return [cta];
  const dark = !!opts.dark;
  const ink = dark ? '#f6e9ec' : '#3e0f22';
  const keep = { closing: true, ctaLine: cta.ctaLine, verifiedLine: cta.verifiedLine };
  const wm = dark ? 'img/wordmark-light.webp' : 'img/wordmark.webp';
  const what = { ...keep, kicker: '', title: '', min: 2.6, pad: 0.4, vo: w.voWhat,
    vis: `<div class="closing" style="display:flex;flex-direction:column;align-items:center;gap:34px;margin-top:40px">
      <img src="img/logo-emblem.webp" alt="" style="width:420px;height:420px;border-radius:50%;background:#fff;box-shadow:0 18px 40px rgba(0,0,0,.25)">
      <img src="${wm}" alt="" style="height:130px">
      <div style="font:800 76px/1.1 var(--serif);text-align:center;color:${ink};max-width:900px">${w.what}</div></div>` };
  const chips = w.benefits.map((b) => `<div style="font:700 44px/1.15 var(--sans);background:#f3d58c;color:#3e0f22;border-radius:999px;padding:18px 34px">✓ ${b}</div>`).join('');
  const product = { ...keep, kicker: '', title: '', min: 4, pad: 0.4, vo: w.voBenefits,
    vis: `<div class="closing" style="display:flex;flex-direction:column;align-items:center;gap:36px;margin-top:20px">
      <img src="${(w.shots || [])[0] || ''}" alt="" style="width:470px;border-radius:56px;border:14px solid #111;box-shadow:0 30px 60px rgba(0,0,0,.35)">
      <div style="display:flex;flex-direction:column;gap:18px;align-items:center">${chips}</div></div>` };
  return [what, product, cta];
}

module.exports = { STORES_LIVE, EN, VERIFIED, verified, words, closingScene, closingScenes };
