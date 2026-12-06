/* Daily informative grape-profile posts (no quiz) — 3-slide carousel (1080x1350) + story (1080x1920) per account language.
   Content comes from the Goat Play grape game (app/goatplay.js) and its translations (app/gp-i18n/*.js), so every
   account gets the same, already-checked text. Usage: node build.js <day-index> <outdir>   (day-index picks the grape) */
const fs = require('fs'), path = require('path'), vm = require('vm');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '../../..');
const src = fs.readFileSync(path.join(ROOT, 'app/goatplay.js'), 'utf8');
const GR = vm.runInNewContext('(' + src.slice(src.indexOf('const GR=[') + 9, src.indexOf('];', src.indexOf('const GR=[')) + 1) + ')');
const dict = l => { const f = path.join(ROOT, 'app/gp-i18n', l + '.js'); if (!fs.existsSync(f)) return {}; const s = fs.readFileSync(f, 'utf8'); return JSON.parse(s.slice(s.indexOf('=', s.indexOf('GPX[')) + 1, s.lastIndexOf('};') + 1)); };
const ORDER = ['Malbec', 'Riesling', 'Sauvignon Blanc', 'Pinot Noir', 'Nebbiolo', 'Tempranillo', 'Chardonnay', 'Syrah', 'Sangiovese', 'Cabernet Sauvignon', 'Merlot', 'Gewurztraminer', 'Chenin Blanc', 'Glera', 'Grenache'];
/* account -> [language for texts, link, dictionary file] */
const ACC = { main: ['en', 'thewinegoat.com', null], it: ['it', 'thewinegoat.com/it', null], fr: ['fr', 'thewinegoat.com/fr', null], es: ['es', 'thewinegoat.com/es', 'es'],
  ar: ['es-ar', 'thewinegoat.com/ar', 'es-ar'], pl: ['pl', 'thewinegoat.com/pl', 'pl'], br: ['pt-br', 'thewinegoat.com/pt-br', 'pt'], de: ['de', 'thewinegoat.com/de', 'de'] };
const G = require('./grapes.js'), { TH, hero } = require('./theme.js'); let THCSS = '';
/* labels per language. Informative only (owner, Dec 2026): no quiz, no guessing. Level badge on every post. */
const L = {
 en: { k: 'Wine · Level 2 · Grape profile', b: 'Black grape', w: 'White grape', gl: 'In the glass', ar: 'Aromas', wh: 'Where it grows', fo: 'With food', nt: 'Good to know', sw: 'Swipe →', cta: 'Learn wine by playing, prepare WSET', st: 'New post', tag: '#wine #winelovers #grapes #wset #thewinegoat' },
 it: { k: 'Vino · Livello 2 · Scheda vitigno', b: 'Uva a bacca nera', w: 'Uva a bacca bianca', gl: 'Nel bicchiere', ar: 'Profumi', wh: 'Dove cresce', fo: 'A tavola', nt: 'Da sapere', sw: 'Scorri →', cta: 'Impara il vino giocando, preparati al WSET', st: 'Nuovo post', tag: '#vino #wine #vitigni #wset #thewinegoat' },
 fr: { k: 'Vin · Niveau 2 · Fiche cépage', b: 'Cépage noir', w: 'Cépage blanc', gl: 'Dans le verre', ar: 'Arômes', wh: 'Où il pousse', fo: 'À table', nt: 'Bon à savoir', sw: 'Glissez →', cta: 'Apprenez le vin en jouant, préparez le WSET', st: 'Nouveau post', tag: '#vin #wine #cepages #wset #thewinegoat' },
 es: { k: 'Vino · Nivel 2 · Ficha de uva', b: 'Uva tinta', w: 'Uva blanca', gl: 'En la copa', ar: 'Aromas', wh: 'Dónde crece', fo: 'En la mesa', nt: 'Para saber', sw: 'Desliza →', cta: 'Aprende vino jugando, prepara el WSET', st: 'Nuevo post', tag: '#vino #wine #uvas #wset #thewinegoat' },
 'es-ar': { k: 'Vino · Nivel 2 · Ficha de cepa', b: 'Cepa tinta', w: 'Cepa blanca', gl: 'En la copa', ar: 'Aromas', wh: 'Dónde crece', fo: 'En la mesa', nt: 'Para saber', sw: 'Deslizá →', cta: 'Aprendé vino jugando, prepará el WSET', st: 'Nuevo post', tag: '#vino #vinoargentino #cepas #wset #thewinegoat' },
 pl: { k: 'Wino · Poziom 2 · Karta szczepu', b: 'Szczep czerwony', w: 'Szczep biały', gl: 'W kieliszku', ar: 'Aromaty', wh: 'Gdzie rośnie', fo: 'Do jedzenia', nt: 'Warto wiedzieć', sw: 'Przesuń →', cta: 'Ucz się o winie, grając; przygotuj się do WSET', st: 'Nowy post', tag: '#wino #wine #szczepy #wset #thewinegoat' },
 'pt-br': { k: 'Vinho · Nível 2 · Ficha da uva', b: 'Uva tinta', w: 'Uva branca', gl: 'Na taça', ar: 'Aromas', wh: 'Onde cresce', fo: 'À mesa', nt: 'Bom saber', sw: 'Arraste →', cta: 'Aprenda vinho jogando, prepare o WSET', st: 'Novo post', tag: '#vinho #wine #uvas #wset #thewinegoat' },
 de: { k: 'Wein · Stufe 2 · Rebsortenprofil', b: 'Rote Rebsorte', w: 'Weiße Rebsorte', gl: 'Im Glas', ar: 'Aromen', wh: 'Wo sie wächst', fo: 'Zum Essen', nt: 'Gut zu wissen', sw: 'Wischen →', cta: 'Wein spielend lernen, auf WSET vorbereiten', st: 'Neuer Post', tag: '#wein #wine #rebsorten #wset #thewinegoat' }
};
const F = f => 'file://' + path.join(ROOT, 'fonts', f);
const CSS = `@font-face{font-family:Fr;src:url(${F('fraunces-800.woff2')});font-weight:800}@font-face{font-family:Dm;src:url(${F('dmsans-500.woff2')});font-weight:500}@font-face{font-family:Dm;src:url(${F('dmsans-800.woff2')});font-weight:800}
*{box-sizing:border-box}body{margin:0;font-family:Dm,sans-serif;overflow:hidden}
.s{position:relative;width:1080px;padding:80px 84px;display:flex;flex-direction:column;overflow:hidden}
.cream{background:#f8efe1;color:#3e0f22}.plum{background:linear-gradient(160deg,#8f2146,#5c0f2a);color:#fff}
.k{font:800 30px/1 Dm;letter-spacing:.04em;color:#b8862b;margin:0}.plum .k{color:#f3d58c}
h1{font:800 104px/1 Fr,Georgia,serif;margin:22px 0 46px;letter-spacing:-.01em}
.cl{display:flex;gap:26px;align-items:flex-start;background:#fff;border-radius:34px;padding:34px 38px;margin:0 0 26px;box-shadow:0 18px 34px -24px rgba(62,15,34,.5)}
.cl b{flex:none;width:70px;height:70px;border-radius:50%;background:#8c1d40;color:#fff;font:800 38px/70px Fr;text-align:center}
.cl p{margin:0;font:500 50px/1.28 Dm}
.sw{margin-top:auto;font:800 34px/1 Dm;color:#8c1d40}.plum .sw{color:#f3d58c}
.g{position:absolute;right:40px;bottom:30px;width:330px}
.ans{font:800 150px/1 Fr;margin:30px 0 26px;color:#f3d58c}
.q{font:500 44px/1.35 Dm;margin:0 0 auto;max-width:820px}
.cta{display:inline-block;align-self:flex-start;background:#f3d58c;color:#3e0f22;border-radius:999px;padding:26px 44px;font:800 40px/1 Dm;margin-top:40px}
.url{font:800 46px/1 Dm;margin-top:22px}
.wm{height:74px;align-self:flex-start;margin-bottom:34px}
.chip{align-self:flex-start;border-radius:999px;padding:14px 30px;font:800 32px/1 Dm;background:#8c1d40;color:#fff;margin:0 0 40px}.plum .chip{background:#f3d58c;color:#3e0f22}
.big{font:500 58px/1.3 Dm;margin:0;max-width:900px}
.row{background:#fff;color:#3e0f22;border-radius:34px;padding:34px 40px;margin:0 0 24px;box-shadow:0 18px 34px -24px rgba(62,15,34,.5)}
.plum .row{background:rgba(255,255,255,.1);color:#fff;box-shadow:none}
.row h3{margin:0 0 12px;font:800 30px/1 Dm;letter-spacing:.03em;color:#b8862b}.plum .row h3{color:#f3d58c}
.row p{margin:0;font:500 46px/1.32 Dm}
.cta2{margin-top:auto;background:#f3d58c;color:#3e0f22;border-radius:34px;padding:34px 40px;font:800 40px/1.25 Dm}.cta2 b{display:block;font:800 50px/1.2 Dm;margin-top:12px;color:#8c1d40}`;
const page = (h, cls, H) => `<!doctype html><meta charset="utf8"><style>${CSS}${THCSS}</style><div class="s ${cls}" style="height:${H}px">${h}</div>`;
(async () => {
  const day = +(process.argv[2] || 0), out = path.resolve(process.argv[3] || '.'); fs.mkdirSync(out, { recursive: true });
  const name = ORDER[day % ORDER.length], g = G[name];
  const wm = 'file://' + path.join(ROOT, 'img/wordmark.webp'), wml = 'file://' + path.join(ROOT, 'img/wordmark-light.webp');
  const goat = 'file://' + path.join(ROOT, 'img/goat-cheers.webp');
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1350 } }), meta = {};
  /* own identity per grape (theme.js): its colours, its wine in the glass, its aroma icons, a layout that changes every day */
  const t = TH[name], v = day % 3, dark = g.t === 'b', c1 = 'th1', w1 = t.dark ? wml : wm, ink = t.dark ? '#fff' : t.ink, deep = t.dark ? t.bg[1] : t.ink;
  THCSS = `.th1{background:linear-gradient(160deg,${t.bg[0]},${t.bg[1]});color:${ink}}.th1 .k{color:${t.acc}}.th1 .chip{background:${t.acc};color:${t.dark ? '#1a0a10' : '#fff'}}.th1 .sw{color:${t.acc}}.th1 .big{color:${ink}}
.th2{background:${t.dark ? '#f8efe1' : t.bg[0]};color:#2a1a10}.th2 h1{color:${deep}}.th2 .k{color:${t.dark ? t.bg[0] : t.acc}}.th2 .row h3{color:${t.dark ? t.bg[0] : t.acc}}.th2 .sw{color:${t.dark ? t.bg[0] : t.acc}}
.th3{background:linear-gradient(200deg,${deep},#1a0a10);color:#fff}.th3 .k{color:${t.acc}}.th3 .row{background:rgba(255,255,255,.1);color:#fff;box-shadow:none}.th3 .row h3{color:${t.acc}}.th3 .cta2{background:${t.acc};color:#1a0a10}.th3 .cta2 b{color:#1a0a10}`;
  const H1 = [`position:absolute;right:20px;bottom:40px`, `position:absolute;right:30px;top:330px`, `position:absolute;left:300px;bottom:30px`][v], TXW = [600, 560, 900][v];
  for (const [acc, [lang, link]] of Object.entries(ACC)) {
    const T = L[lang], X = g[lang], row = (h, t) => `<div class="row"><h3>${h}</h3><p>${t}</p></div>`;
    const slides = [
      [`<img class="wm" src="${w1}"><p class="k">${T.k}</p><h1 style="font-size:${name.length > 14 ? 96 : 124}px">${name}</h1><span class="chip">${dark ? T.b : T.w}</span><p class="big" style="max-width:${TXW}px;${v === 1 ? 'margin-top:auto;margin-bottom:40px' : ''}">${X.id}</p>${v === 1 ? '' : `<p class="sw">${T.sw}</p>`}<div style="${H1}">${hero(name, v, false)}</div>${v === 1 ? `<p class="sw" style="margin-top:0">${T.sw}</p>` : ''}`, c1, 1350],
      [`<img class="wm" src="${t.dark ? wm : wm}"><p class="k">${T.k}</p><h1 style="font-size:96px;margin-bottom:44px">${name}</h1>${row(T.gl, X.glass)}${row(T.ar, X.arom)}<p class="sw">${T.sw}</p>`, 'th2', 1350],
      [`<img class="wm" src="${wml}"><p class="k">${T.k}</p><h1 style="font-size:96px;margin-bottom:44px">${name}</h1>${row(T.wh, X.where)}${X.note ? row(T.nt, X.note) : row(T.fo, X.food)}<div class="cta2">${T.cta}<b>${link}</b></div>`, 'th3', 1350],
      [`<img class="wm" src="${w1}" style="margin-top:110px"><p class="k">${T.st} · ${T.k}</p><h1 style="font-size:${name.length > 14 ? 110 : 140}px">${name}</h1><span class="chip">${dark ? T.b : T.w}</span><p class="big" style="font-size:64px">${X.id}</p><div style="align-self:center;margin:30px 0 0;height:640px">${hero(name, (v + 1) % 3, true)}</div><div class="cta2" style="margin-bottom:110px">${T.cta}<b>${link}</b></div>`, c1, 1920]];
    const files = [];
    for (let i = 0; i < slides.length; i++) { const [h, cls, H] = slides[i]; await p.setViewportSize({ width: 1080, height: H }); const hf = path.join(out, '_slide.html'); fs.writeFileSync(hf, page(h, cls, H)); await p.goto('file://' + hf); await p.waitForTimeout(400);
      const f = path.join(out, `${acc}-${i < 3 ? 's' + (i + 1) : 'story'}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 90 }); files.push(f); }
    const caption = `🍇 ${name} — ${T.k}\n\n${X.id}\n\n${T.gl}: ${X.glass}\n${T.ar}: ${X.arom}\n${T.wh}: ${X.where}\n${T.fo}: ${X.food}${X.note ? `\n${T.nt}: ${X.note}` : ''}\n\n${T.cta} 👉 ${link}\n\n${T.tag}`;
    meta[acc] = { lang, link, grape: name, caption, files };
  }
  try{ fs.unlinkSync(path.join(out, '_slide.html')); }catch(e){}
  fs.writeFileSync(path.join(out, 'posts.json'), JSON.stringify(meta, null, 1)); await b.close(); console.log(name, Object.keys(meta).join(','));
})();
