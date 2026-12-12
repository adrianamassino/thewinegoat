/* Look of the daily grape posts, taken from the site (owner, 6 Dec 2026: "much more of our site's identity", nothing childish):
   cream page, Fraunces titles with the gold underline, wine-gradient pills and band, white cards with a gold edge, and one real
   photo of the grape's home vineyards per post (img/photos, already on the site with credits in photo-credits). One photo per grape,
   never shared; three layouts in rotation. Scales 1-5 follow each grape's own "In the glass" text. */
const P = {   // photo, place shown on it, [acidity, tannin (0 = white: not shown), body]
 'Malbec':            ['mendoza-vineyard-andes-grapes-vines-grapevines-vineyard-fruits-pixabay-553463.webp', '', [3, 4, 5]],
 'Riesling':          ['steep-vineyard-urzig-mosel.webp', 'Ürzig · Mosel', [5, 0, 2]],
 'Sauvignon Blanc':   ['sancerre-vineyards-loire-valley.webp', 'Sancerre · Loire', [5, 0, 2]],
 'Pinot Noir':        ['clos-de-vougeot-vineyard-chateau-burgundy.webp', 'Clos de Vougeot · Bourgogne', [5, 2, 2]],
 'Nebbiolo':          ['serralunga-d-alba-castle-langhe-vineyards.webp', 'Serralunga d’Alba · Langhe', [5, 5, 4]],
 'Tempranillo':       ['laguardia-autumn-vineyard-rioja-alavesa.webp', 'Laguardia · Rioja Alavesa', [3, 4, 4]],
 'Chardonnay':        ['0525-vineyards-in-bourgogne-franche-comte-meursault-vineyards-1.webp', 'Meursault · Bourgogne', [4, 0, 4]],
 'Syrah':             ['barossa-valley-vineyards-mengler-hill.webp', 'Mengler Hill · Barossa Valley', [3, 4, 5]],
 'Sangiovese':        ['0558-vineyards-in-tuscany-vigne-di-nipozzano-pelago.webp', 'Nipozzano · Chianti Rufina', [5, 5, 3]],
 'Cabernet Sauvignon':['napa-valley-vineyard-autumn.webp', 'Napa Valley · California', [5, 5, 5]],
 'Merlot':            ['saint-emilion-village-square-gironde.webp', 'Saint-Émilion · Bordeaux', [3, 3, 4]],
 'Gewurztraminer':    ['kaysersberg-vineyards-castle-alsace.webp', 'Kaysersberg · Alsace', [1, 0, 5]],
 'Chenin Blanc':      ['vineyard-mountains-drakenstein-western-cape.webp', 'Drakenstein · Western Cape', [5, 0, 3]],
 'Grenache':          ['priorat-vineyards-escaladei-catalonia.webp', 'Escaladei · Priorat', [2, 2, 4]],
};
const SC = { en: ['Acidity', 'Tannins', 'Body'], it: ['Acidità', 'Tannini', 'Corpo'], fr: ['Acidité', 'Tanins', 'Corps'], es: ['Acidez', 'Taninos', 'Cuerpo'], 'es-ar': ['Acidez', 'Taninos', 'Cuerpo'],
  pl: ['Kwasowość', 'Taniny', 'Ciało'], 'pt-br': ['Acidez', 'Taninos', 'Corpo'], de: ['Säure', 'Tannine', 'Körper'] };
/* colours come from each grape's own palette (build.js sets --d1 --d2 dark gradient, --a accent, --k ink, --l light page, --m meter track) */
const CSS2 = `
.s{padding:0!important}.pad{padding:70px 76px;display:flex;flex-direction:column;flex:1;position:relative}
.cr{background:var(--l);color:#2b1a20}.wn{background:linear-gradient(160deg,var(--d1),var(--d2));color:#fff}
.pill{align-self:flex-start;display:inline-flex;align-items:center;gap:14px;background:#fff;border:2px solid rgba(0,0,0,.07);border-radius:999px;padding:14px 28px;font:800 27px/1 Dm;color:var(--k);box-shadow:0 10px 24px -18px rgba(0,0,0,.5)}
.pill i{width:14px;height:14px;border-radius:50%;background:var(--d1);display:block}.wn .pill{background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.3);color:var(--a)}.wn .pill i{background:var(--a)}
.ttl{font:800 128px/1.02 Fr,Georgia,serif;letter-spacing:-.015em;margin:26px 0 0;color:var(--k);display:inline-block;align-self:flex-start}.wn .ttl{color:#fff}
.gl{height:10px;border-radius:9px;background:linear-gradient(90deg,var(--d1),var(--d2) 70%,rgba(0,0,0,0));margin:14px 0 30px;width:62%}.wn .gl{background:linear-gradient(90deg,var(--a),var(--a) 60%,rgba(255,255,255,0))}
.kind{align-self:flex-start;background:linear-gradient(135deg,var(--d1),var(--d2));color:#fff;border-radius:999px;padding:14px 30px;font:800 29px/1 Dm;box-shadow:0 14px 26px -14px rgba(0,0,0,.6)}.wn .kind{background:var(--a);color:var(--d2)}
.lead{font:500 50px/1.3 Dm;margin:30px 0 0;color:#2b1a20}.wn .lead{color:#fff}
.ph{position:relative;overflow:hidden;background:#ddd center/cover}.ph .cap{position:absolute;left:28px;bottom:28px;background:rgba(255,255,255,.94);color:var(--k);border-radius:999px;padding:12px 24px;font:800 25px/1 Dm}
.fr{border-radius:40px;border:5px solid var(--a);box-shadow:0 34px 60px -34px rgba(0,0,0,.65)}.cr .fr{border-color:#fff}
.arch{border-radius:260px 260px 36px 36px;border:6px solid #fff;box-shadow:0 34px 60px -34px rgba(0,0,0,.6)}
.card{background:#fff;border:2px solid rgba(0,0,0,.06);border-top:6px solid var(--d1);border-radius:30px;padding:30px 36px;margin:0 0 22px;box-shadow:0 22px 40px -30px rgba(0,0,0,.5)}
.card h3{margin:0 0 10px;font:800 27px/1 Dm;letter-spacing:.04em;color:var(--d1)}.card p{margin:0;font:500 43px/1.3 Dm}
.wn .card{background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.22);border-top-color:var(--a);box-shadow:none}.wn .card h3{color:var(--a)}.wn .card p{color:#fff}
.mt{display:flex;align-items:center;gap:22px;margin:0 0 20px}.mt b{width:230px;font:800 33px/1 Dm;color:var(--k)}.mt span{flex:1;display:flex;gap:12px}.mt span i{flex:1;height:26px;border-radius:13px;background:var(--m)}.mt span i.on{background:linear-gradient(135deg,var(--d1),var(--d2))}
.wn .mt b{color:#fff}.wn .mt span i{background:rgba(255,255,255,.18)}.wn .mt span i.on{background:var(--a)}
.ar{display:flex;gap:30px;align-items:center}.ar .ic{display:flex;gap:14px;flex:none}.ar .ic div{width:104px;height:104px;border-radius:50%;background:var(--l);display:flex;align-items:center;justify-content:center}.wn .ar .ic div{background:rgba(255,255,255,.9)}
.go{margin-top:auto;display:flex;flex-direction:column;gap:10px;background:var(--a);color:var(--d2);border-radius:34px;padding:32px 40px;font:800 36px/1.25 Dm}.go b{font:800 50px/1.1 Fr,serif;color:var(--d2)}
.cr .go{background:linear-gradient(135deg,var(--d1),var(--d2));color:#fff}.cr .go b{color:var(--a)}
.swp{margin-top:auto;font:800 31px/1 Dm;color:var(--d1)}.wn .swp{color:var(--a)}
.wm2{height:66px;align-self:flex-start;margin-bottom:26px}`;
module.exports = { P, SC, CSS2 };
