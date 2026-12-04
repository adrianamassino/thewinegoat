/* Daily Goat Play posts: "Who am I? Guess the grape" — 3-slide carousel (1080x1350) + story (1080x1920) per account language.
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
const L = {
 en: { k: 'Goat Play · Who am I?', t: 'Guess the grape', sw: 'Swipe for 2 more clues →', more: 'Two more clues', ans: 'The answer is…', q: 'How many clues did you need? Tell us in the comments.', cta: 'Play free every day', st: 'New post', stg: 'Guess the grape: 4 clues', c: n => `🍇 Who am I? 4 clues, 1 grape.\nHow many clues did you need? Tell us in the comments 👇\n\nOne short wine game a day, free, with Goat Play.\n👉 ${n}\n\n#wine #winelovers #winetasting #grapes #thewinegoat` },
 it: { k: 'Goat Play · Chi sono?', t: 'Indovina il vitigno', sw: 'Scorri per altri 2 indizi →', more: 'Altri due indizi', ans: 'La risposta è…', q: 'Quanti indizi ti sono serviti? Scrivilo nei commenti.', cta: 'Gioca gratis ogni giorno', st: 'Nuovo post', stg: 'Indovina il vitigno: 4 indizi', c: n => `🍇 Chi sono? 4 indizi, 1 vitigno.\nQuanti indizi ti sono serviti? Scrivilo nei commenti 👇\n\nUn gioco breve sul vino ogni giorno, gratis, con Goat Play.\n👉 ${n}\n\n#vino #wine #winelovers #vitigni #thewinegoat` },
 fr: { k: 'Goat Play · Qui suis-je ?', t: 'Devinez le cépage', sw: 'Glissez pour 2 autres indices →', more: 'Deux autres indices', ans: 'La réponse est…', q: 'Combien d’indices vous a-t-il fallu ? Dites-le en commentaire.', cta: 'Jouez gratuitement chaque jour', st: 'Nouveau post', stg: 'Devinez le cépage : 4 indices', c: n => `🍇 Qui suis-je ? 4 indices, 1 cépage.\nCombien d’indices vous a-t-il fallu ? Dites-le en commentaire 👇\n\nUn petit jeu sur le vin chaque jour, gratuit, avec Goat Play.\n👉 ${n}\n\n#vin #wine #winelovers #cepages #thewinegoat` },
 es: { k: 'Goat Play · ¿Quién soy?', t: 'Adivina la uva', sw: 'Desliza para 2 pistas más →', more: 'Dos pistas más', ans: 'La respuesta es…', q: '¿Cuántas pistas necesitaste? Cuéntanoslo en los comentarios.', cta: 'Juega gratis cada día', st: 'Nuevo post', stg: 'Adivina la uva: 4 pistas', c: n => `🍇 ¿Quién soy? 4 pistas, 1 uva.\n¿Cuántas pistas necesitaste? Cuéntanoslo en los comentarios 👇\n\nUn juego corto sobre vino cada día, gratis, con Goat Play.\n👉 ${n}\n\n#vino #wine #winelovers #uvas #thewinegoat` },
 'es-ar': { k: 'Goat Play · ¿Quién soy?', t: 'Adiviná la cepa', sw: 'Deslizá para 2 pistas más →', more: 'Dos pistas más', ans: 'La respuesta es…', q: '¿Cuántas pistas necesitaste? Contanos en los comentarios.', cta: 'Jugá gratis todos los días', st: 'Nuevo post', stg: 'Adiviná la cepa: 4 pistas', c: n => `🍇 ¿Quién soy? 4 pistas, 1 cepa.\n¿Cuántas pistas necesitaste? Contanos en los comentarios 👇\n\nUn juego corto sobre vino todos los días, gratis, con Goat Play.\n👉 ${n}\n\n#vino #wine #vinoargentino #cepas #thewinegoat` },
 pl: { k: 'Goat Play · Kim jestem?', t: 'Zgadnij szczep', sw: 'Przesuń po 2 kolejne wskazówki →', more: 'Dwie kolejne wskazówki', ans: 'Odpowiedź to…', q: 'Ile wskazówek było ci potrzebnych? Napisz w komentarzu.', cta: 'Graj za darmo codziennie', st: 'Nowy post', stg: 'Zgadnij szczep: 4 wskazówki', c: n => `🍇 Kim jestem? 4 wskazówki, 1 szczep.\nIle wskazówek było ci potrzebnych? Napisz w komentarzu 👇\n\nKrótka gra o winie każdego dnia, za darmo, z Goat Play.\n👉 ${n}\n\n#wino #wine #winelovers #szczepy #thewinegoat` },
 'pt-br': { k: 'Goat Play · Quem sou eu?', t: 'Adivinhe a uva', sw: 'Arraste para mais 2 pistas →', more: 'Mais duas pistas', ans: 'A resposta é…', q: 'Quantas pistas você precisou? Conta nos comentários.', cta: 'Jogue grátis todo dia', st: 'Novo post', stg: 'Adivinhe a uva: 4 pistas', c: n => `🍇 Quem sou eu? 4 pistas, 1 uva.\nQuantas pistas você precisou? Conta nos comentários 👇\n\nUm jogo curto sobre vinho todo dia, grátis, com o Goat Play.\n👉 ${n}\n\n#vinho #wine #winelovers #uvas #thewinegoat` },
 de: { k: 'Goat Play · Wer bin ich?', t: 'Errate die Rebsorte', sw: 'Wische für 2 weitere Hinweise →', more: 'Zwei weitere Hinweise', ans: 'Die Antwort ist…', q: 'Wie viele Hinweise hast du gebraucht? Schreib es in die Kommentare.', cta: 'Jeden Tag kostenlos spielen', st: 'Neuer Post', stg: 'Errate die Rebsorte: 4 Hinweise', c: n => `🍇 Wer bin ich? 4 Hinweise, 1 Rebsorte.\nWie viele Hinweise hast du gebraucht? Schreib es in die Kommentare 👇\n\nJeden Tag ein kurzes Weinspiel, kostenlos, mit Goat Play.\n👉 ${n}\n\n#wein #wine #winelovers #rebsorten #thewinegoat` }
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
.sw{margin-top:auto;font:800 34px/1 Dm;color:#8c1d40}
.g{position:absolute;right:40px;bottom:30px;width:330px}
.ans{font:800 150px/1 Fr;margin:30px 0 26px;color:#f3d58c}
.q{font:500 44px/1.35 Dm;margin:0 0 auto;max-width:820px}
.cta{display:inline-block;align-self:flex-start;background:#f3d58c;color:#3e0f22;border-radius:999px;padding:26px 44px;font:800 40px/1 Dm;margin-top:40px}
.url{font:800 46px/1 Dm;margin-top:22px}
.wm{height:74px;align-self:flex-start;margin-bottom:34px}`;
const page = (h, cls, H) => `<!doctype html><meta charset="utf8"><style>${CSS}</style><div class="s ${cls}" style="height:${H}px">${h}</div>`;
(async () => {
  const day = +(process.argv[2] || 0), out = path.resolve(process.argv[3] || '.'); fs.mkdirSync(out, { recursive: true });
  const name = ORDER[day % ORDER.length], g = GR.find(x => x[0] === name), goat = 'file://' + path.join(ROOT, 'img/goat-cheers.webp');
  const wm = 'file://' + path.join(ROOT, 'img/wordmark.webp'), wml = 'file://' + path.join(ROOT, 'img/wordmark-light.webp');
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1350 } }), meta = {};
  for (const [acc, [lang, link, dk]] of Object.entries(ACC)) {
    const T = L[lang], D = dk ? dict(dk) : null, clue = i => { const c = g[2][i]; if (lang === 'it') return c[0]; if (lang === 'fr') return c[1]; if (lang === 'en') return c[2]; return (D && D[c[2]]) || c[2]; };
    const cl = (i) => `<div class="cl"><b>${i + 1}</b><p>${clue(i)}</p></div>`;
    const slides = [
      [`<img class="wm" src="${wm}"><p class="k">${T.k}</p><h1>${T.t}</h1>${cl(0)}${cl(1)}<p class="sw">${T.sw}</p><img class="g" src="${goat}" style="width:280px">`, 'cream', 1350],
      [`<img class="wm" src="${wm}"><p class="k">${T.k}</p><h1>${T.more}</h1>${cl(2)}${cl(3)}<img class="g" src="${goat}" style="width:280px">`, 'cream', 1350],
      [`<img class="wm" src="${wml}"><p class="k">${T.ans}</p><div class="ans">${name}</div><p class="q">${T.q}</p><span class="cta">${T.cta}</span><span class="url">${link}</span><img class="g" src="${goat}">`, 'plum', 1350],
      [`<img class="wm" src="${wml}" style="margin-top:120px"><p class="k">${T.st}</p><h1 style="font-size:110px">${T.stg}</h1><div class="cl" style="color:#3e0f22">${'<b>1</b><p>' + clue(0) + '</p>'}</div><span class="cta">${T.cta}</span><span class="url">${link}</span><img class="g" src="${goat}" style="width:420px;bottom:120px">`, 'plum', 1920]];
    const files = [];
    for (let i = 0; i < slides.length; i++) { const [h, cls, H] = slides[i]; await p.setViewportSize({ width: 1080, height: H }); const hf = path.join(out, '_slide.html'); fs.writeFileSync(hf, page(h, cls, H)); await p.goto('file://' + hf); await p.waitForTimeout(400);
      const f = path.join(out, `${acc}-${i < 3 ? 's' + (i + 1) : 'story'}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 90 }); files.push(f); }
    meta[acc] = { lang, link, grape: name, caption: T.c(link), files };
  }
  try{ fs.unlinkSync(path.join(out, '_slide.html')); }catch(e){}
  fs.writeFileSync(path.join(out, 'posts.json'), JSON.stringify(meta, null, 1)); await b.close(); console.log(name, Object.keys(meta).join(','));
})();
