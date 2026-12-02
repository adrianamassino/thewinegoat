// Still "did you know?" posts (1080x1350) from the lesson texts: node cards.js <outdir> [lang ...]
// One fact per card, four looks, so a profile grid alternates videos and pictures. Writes <topic>-<lang>.jpg and .txt (post text).
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const D = __dirname, R = path.join(D, '..', '..', '..'), out = process.argv[2];
const T = JSON.parse(fs.readFileSync(D + '/shorts.texts.json', 'utf8'));
const LANGS = process.argv.length > 3 ? process.argv.slice(3) : ['it', 'en', 'fr', 'es', 'es-ar', 'de', 'pt-br', 'pl', 'pt', 'nl', 'tr', 'el', 'ru'];
const CARDS = [
  { topic: 'rose', f: 'f4', bg: 'linear-gradient(160deg,#fdf8f3,#fbe9ee)', ink: '#3e0f22', accent: '#8c1d40', goat: 'goat-think.webp', light: true },
  { topic: 'swirl', f: 'f3', bg: 'radial-gradient(circle at 30% 20%,#2f7a5c,#0d2a1e)', ink: '#fbf7f1', accent: '#f3d58c', goat: 'goat-cheers.webp' },
  { topic: 'tears', f: 'f2', bg: 'radial-gradient(circle at 70% 15%,#3f55b4,#0b0f2e)', ink: '#fbf7f1', accent: '#f3d58c', goat: 'goat-hero.webp' },
  { topic: 'lying', f: 'f1', bg: 'linear-gradient(170deg,#fbf6ea,#f1e0bd)', ink: '#2b1a20', accent: '#8a5a1a', goat: 'goat-cheers.webp', light: true },
];
const b64 = (f) => fs.readFileSync(f).toString('base64');
const face = (fam, w, f) => `@font-face{font-family:"${fam}";font-weight:${w};src:url(data:font/woff2;base64,${b64(f)}) format("woff2")}`;
const F = R + '/fonts/', P = D + '/fonts/';
const css = [face('Fr', 800, F + 'fraunces-800.woff2'), face('FrX', 800, F + 'fraunces-ext-800.woff2'), face('FrG', 800, P + 'serif-greek-800.woff2'), face('FrC', 800, P + 'serif-cyrillic-800.woff2'),
  face('Fr', 600, F + 'fraunces-600.woff2'), face('FrX', 600, F + 'fraunces-ext-600.woff2'), face('FrG', 600, P + 'serif-greek-600.woff2'), face('FrC', 600, P + 'serif-cyrillic-600.woff2'),
  face('Dm', 700, F + 'dmsans-700.woff2'), face('DmX', 700, F + 'dmsans-ext-700.woff2'), face('DmG', 700, P + 'sans-greek-700.woff2'), face('DmC', 700, P + 'sans-cyrillic-700.woff2')].join('');
const img = (f) => `data:image/webp;base64,${b64(R + '/img/' + f)}`;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  for (const lang of LANGS) {
    const lab = JSON.parse(fs.readFileSync(`${D}/labels.${lang}.json`, 'utf8'));
    const bf = fs.existsSync(`${D}/champagne.${lang}.json`) ? `${D}/champagne.${lang}.json` : `${D}/base.${lang}.json`, base = JSON.parse(fs.readFileSync(bf, 'utf8'));
    const asks = base.lines.filter((l) => l.scene === 'ask').map((l) => l.text), kick = asks[0];
    const ask = base.lines.filter((l) => l.scene === 'ask').map((l) => l.text).join(' '), end = base.lines.filter((l) => l.scene === 'end').map((l) => l.text).join(' ');
    for (const c of CARDS) {
      const x = T[c.topic][lang]; if (!x || !x[c.f]) continue; const fact = x[c.f], size = fact.length > 120 ? 66 : fact.length > 95 ? 74 : fact.length > 70 ? 84 : 96;
      await p.setContent(`<style>${css}*{margin:0;box-sizing:border-box}body{width:1080px;height:1350px;background:${c.bg};color:${c.ink};font-family:DmX,Dm,DmG,DmC,sans-serif;position:relative;overflow:hidden}
 .top{position:absolute;left:70px;right:70px;top:60px;display:flex;justify-content:space-between;align-items:center}.top img{height:92px}
 .lv{font-weight:700;font-size:28px;letter-spacing:.06em;padding:12px 26px;border-radius:99px;border:2px solid ${c.accent};color:${c.accent}}
 .k{position:absolute;left:70px;top:230px;font:600 64px FrX,Fr,FrG,FrC,serif;font-style:italic;color:${c.accent}}
 .f{position:absolute;left:70px;right:70px;top:340px;font:800 ${size}px/1.13 FrX,Fr,FrG,FrC,serif;letter-spacing:-.01em;text-wrap:balance}
 .g{position:absolute;right:30px;bottom:110px;height:430px;filter:drop-shadow(0 18px 26px rgba(0,0,0,.28))}
 .u{position:absolute;left:70px;bottom:64px;font-weight:700;font-size:34px;color:${c.accent}}
 .bar{position:absolute;left:70px;bottom:126px;width:150px;height:8px;border-radius:9px;background:linear-gradient(90deg,#8c1d40,#d4a23a)}</style>
 <div class="top"><img src="${img(c.light ? 'wordmark.webp' : 'wordmark-light.webp')}"><span class="lv">${esc(x.level || '')}</span></div>
 <div class="k">${esc(kick)}</div><div class="f">${esc(fact)}</div><img class="g" src="${img(c.goat)}"><div class="bar"></div><div class="u">${esc(lab.url)}</div>`);
      await p.evaluate(async () => { await document.fonts.ready; const f = document.querySelector('.f'); let s = parseFloat(getComputedStyle(f).fontSize); while (f.getBoundingClientRect().bottom > 830 && s > 44) { s -= 2; f.style.fontSize = s + 'px'; } });
      await p.screenshot({ path: `${out}/card-${c.topic}-${lang}.jpg`, type: 'jpeg', quality: 92 });
      fs.writeFileSync(`${out}/card-${c.topic}-${lang}.txt`, `${kick} ${fact}\n\n${ask}\n\n${end}\n👉 ${lab.url}\n\n#wine #winetips #winelovers #sommelier #wset #thewinegoat\n`);
    }
  }
  await b.close();
})();
