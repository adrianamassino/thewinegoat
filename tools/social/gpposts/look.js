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
 'Merlot':            ['saint-emilion-village-square-gironde.webp', 'Saint-Émilion · Bordeaux', [3, 3, 4]],
 'Gewurztraminer':    ['kaysersberg-vineyards-castle-alsace.webp', 'Kaysersberg · Alsace', [1, 0, 5]],
};
const SC = { en: ['Acidity', 'Tannins', 'Body'], it: ['Acidità', 'Tannini', 'Corpo'], fr: ['Acidité', 'Tanins', 'Corps'], es: ['Acidez', 'Taninos', 'Cuerpo'], 'es-ar': ['Acidez', 'Taninos', 'Cuerpo'],
  pl: ['Kwasowość', 'Taniny', 'Ciało'], 'pt-br': ['Acidez', 'Taninos', 'Corpo'], de: ['Säure', 'Tannine', 'Körper'] };
const CSS2 = `
.s{padding:0!important}.pad{padding:70px 76px;display:flex;flex-direction:column;flex:1;position:relative}
.cr{background:#fdf8f3;color:#2b1a20}.wn{background:linear-gradient(160deg,#8c1d40,#3e0f22);color:#fff}
.pill{align-self:flex-start;display:inline-flex;align-items:center;gap:14px;background:#fff;border:2px solid #efe3d8;border-radius:999px;padding:14px 28px;font:800 27px/1 Dm;color:#8c1d40;box-shadow:0 10px 24px -18px rgba(62,15,34,.5)}
.pill i{width:14px;height:14px;border-radius:50%;background:#d4a23a;display:block}.wn .pill{background:rgba(255,255,255,.12);border-color:rgba(243,213,140,.5);color:#f3d58c}
.ttl{font:800 128px/1.02 Fr,Georgia,serif;letter-spacing:-.015em;margin:26px 0 0;color:#3e0f22;display:inline-block;align-self:flex-start}.wn .ttl{color:#fff}
.gl{height:10px;border-radius:9px;background:linear-gradient(90deg,#d4a23a,#f3d58c 70%,rgba(243,213,140,0));margin:14px 0 30px;width:62%}
.kind{align-self:flex-start;background:linear-gradient(135deg,#a3244c,#6e1532);color:#fff;border-radius:999px;padding:14px 30px;font:800 29px/1 Dm;box-shadow:0 14px 26px -14px rgba(110,21,50,.8)}.wn .kind{background:#f3d58c;color:#3e0f22}
.lead{font:500 50px/1.3 Dm;margin:30px 0 0;color:#2b1a20}.wn .lead{color:#fff}
.ph{position:relative;overflow:hidden;background:#ddd center/cover}.ph .cap{position:absolute;left:28px;bottom:28px;background:rgba(253,248,243,.94);color:#3e0f22;border-radius:999px;padding:12px 24px;font:800 25px/1 Dm}
.fr{border-radius:40px;border:5px solid #f3d58c;box-shadow:0 34px 60px -34px rgba(62,15,34,.65)}
.card{background:#fff;border:2px solid #efe3d8;border-top:6px solid #d4a23a;border-radius:30px;padding:30px 36px;margin:0 0 22px;box-shadow:0 22px 40px -30px rgba(62,15,34,.55)}
.card h3{margin:0 0 10px;font:800 27px/1 Dm;letter-spacing:.04em;color:#8c1d40}.card p{margin:0;font:500 43px/1.3 Dm}
.wn .card{background:rgba(255,255,255,.09);border-color:rgba(243,213,140,.35);border-top-color:#f3d58c;box-shadow:none}.wn .card h3{color:#f3d58c}.wn .card p{color:#fff}
.mt{display:flex;align-items:center;gap:22px;margin:0 0 20px}.mt b{width:230px;font:800 33px/1 Dm;color:#3e0f22}.mt span{flex:1;display:flex;gap:12px}.mt span i{flex:1;height:26px;border-radius:13px;background:#f1e4d6}.mt span i.on{background:linear-gradient(135deg,#a3244c,#6e1532)}
.go{margin-top:auto;display:flex;flex-direction:column;gap:10px;background:linear-gradient(135deg,#f3d58c,#d4a23a);color:#3e0f22;border-radius:34px;padding:32px 40px;font:800 36px/1.25 Dm}.go b{font:800 50px/1.1 Fr,serif;color:#6e1532}
.swp{margin-top:auto;font:800 31px/1 Dm;color:#8c1d40}.wn .swp{color:#f3d58c}
.wm2{height:66px;align-self:flex-start;margin-bottom:26px}`;
module.exports = { P, SC, CSS2 };
