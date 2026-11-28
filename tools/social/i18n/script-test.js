// Test render: one reel frame per script (Greek, Japanese, Traditional Chinese, Korean, Thai, Turkish, European Portuguese)
// with the localised fonts. Usage: NODE_PATH=$(npm root -g) node tools/social/i18n/script-test.js <outdir>
'use strict';
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const R = require('../lib/render');
const ui = require('./ui');
const T = {
  el: ['Οξύτητα', 'Η οξύτητα <em>δίνει φρεσκάδα</em>', 'Δροσερό κλίμα: υψηλή <b>οξύτητα</b>', 'Στο δροσερό κλίμα τα σταφύλια κρατούν περισσότερη οξύτητα.'],
  ja: ['酸味', '酸味がワインに<em>フレッシュさ</em>を与える', '冷涼な気候：<b>酸味</b>が高い', '冷涼な産地のブドウは酸を多く保ちます。'],
  'zh-hant': ['酸度', '酸度讓葡萄酒<em>更清爽</em>', '涼爽氣候：<b>酸度</b>較高', '涼爽產區的葡萄能保留更多酸度。'],
  ko: ['산도', '산도는 와인에 <em>신선함</em>을 줍니다', '서늘한 기후: <b>산도</b>가 높음', '서늘한 산지의 포도는 산을 더 많이 지닙니다.'],
  th: ['ความเป็นกรด', 'ความเป็นกรด<em>ให้ความสดชื่น</em>', 'อากาศเย็น: <b>กรดสูง</b>', 'องุ่นจากแหล่งปลูกที่อากาศเย็นจะเก็บกรดไว้ได้มากกว่า'],
  tr: ['Asitlik', 'Asitlik şaraba <em>tazelik</em> verir', 'Serin iklim: yüksek <b>asitlik</b>', 'Serin bölgelerde üzümler daha fazla asit korur.'],
  pt: ['Acidez', 'A acidez dá <em>frescura</em> ao vinho', 'Clima fresco: <b>acidez</b> alta', 'Nas regiões frescas, as uvas guardam mais acidez.'],
};
(async () => {
  const out = process.argv[2];
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const tpl = fs.readFileSync(path.join(__dirname, '..', 'templates', 'reel-viral.html'), 'utf8');
  for (const [lang, [k, t, l, c]] of Object.entries(T)) {
    const U = ui(lang); R.setLang(U);
    const reel = { id: 't', course: 'wine', level: 2, bg: 'cream', scenes: [{ start: 0, end: 3, hook: true, kicker: k, title: t, titleSize: 100, lines: [l], caption: c }] };
    const data = { ...reel, badge: R.badgeText(reel), bgc: R.bgClass(reel) };
    const html = tpl.replace('<html lang="en">', `<html lang="${U.lang}">`).replace('<!--BASE-->', `<base href="file://${R.ROOT}/">${U.head}<script>window.REEL=${JSON.stringify(data)};</script>`);
    const f = path.join(out, `${lang}.html`); fs.writeFileSync(f, html);
    const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
    await page.goto('file://' + f, { waitUntil: 'load' });
    await page.evaluate(async () => { await document.fonts.ready; await window.reelReady; });
    await page.evaluate(() => window.render(2));
    const fonts = await page.evaluate(() => [...document.fonts].filter((x) => x.status === 'loaded').map((x) => x.family).filter((v, i, a) => a.indexOf(v) === i).join(', '));
    await page.screenshot({ path: path.join(out, `${lang}.png`) });
    console.log(lang, 'fonts loaded:', fonts);
    await page.close();
  }
  await browser.close();
})();
