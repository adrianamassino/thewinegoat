// Wine Diploma (D5) · Sherry and flor. Facts: app/l4/d5 + app/index.html (first classification: light wines 15–15.5%,
// fuller 17%; flor: thick yeast layer, feeds on alcohol, nutrients and oxygen, protects from oxidation, max 15.5%;
// Fino/Manzanilla biological only: pale lemon, almond, herbs, bread dough; Manzanilla in Sanlúcar de Barrameda, thicker
// flor all year; Oloroso oxidative: brown, full, toffee, leather, spice, walnut; Amontillado biological then refortified
// to 17% and oxidative; solera: drawn from the oldest level, topped up from the next, only an average age).
'use strict';
const { D, K, scene } = require('./_kit');
const butt = (florAt) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 300" width="420"><defs><linearGradient id="bw7" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3e7a8"/><stop offset="1" stop-color="#d8c470"/></linearGradient></defs>
  <ellipse cx="210" cy="150" rx="200" ry="135" fill="#8e5a2c" stroke="#4a2a10" stroke-width="6"/><ellipse cx="210" cy="150" rx="178" ry="114" fill="#f6efe0"/>
  <path d="M38 170 Q210 168 382 170 L380 190 Q300 262 210 264 Q120 262 40 190 Z" fill="url(#bw7)"/>
  <g data-at="${florAt}"><path d="M38 170 Q210 160 382 170 L382 178 Q210 170 38 178 Z" fill="#fffaf0" stroke="#e0d4b0" stroke-width="2"/>${[...Array(14)].map((_, i) => `<circle cx="${60 + i * 23}" cy="${168 + (i % 3)}" r="${6 + (i % 3) * 2}" fill="#fffaf0" stroke="#e0d4b0" stroke-width="1.5"/>`).join('')}</g>
  <path d="M20 150 L400 150" stroke="#4a2a10" stroke-width="0"/></svg>`;
module.exports = {
  course: 'wine', level: 4, bg: 'cream', music: 'bossa',
  imagery: 'Drawings: a solera of stacked casks, a cask cut open with a white layer of flor on pale wine, glasses of pale, amber and brown wine, a drop of spirit',
  tile: (t) => ({ variant: 'edit', head: t.cover.head, sub: t.cover.sub, headSize: 140, gap: 40, reelHint: true,
    items: [{ svg: D.glassPhoto(150, 'sherry'), h: 380 }, { svg: D.solera(420), h: 300 }, { svg: D.glassPhoto(150, 'brown'), h: 380 }] }),
  scenes: (t) => {
    const L = (i) => t.scenes[i].labels;
    return [
      { titleSize: 130, vis: K.figure({ art: scene(760, 370, [[D.glassPhoto(150, 'sherry'), 40, 0, 180, 370], [D.solera(460), 210, 60, 360, 300], [D.glassPhoto(150, 'brown'), 560, 0, 180, 370]]), chips: [{ text: L(0).flor, at: 's2' }] }) },
      { titleSize: 110, vis: K.steps([{ art: D.glassPhoto(130, 'sherry'), label: L(1).base, at: 's1', n: 1 }, { art: K.I.drop('#f4f2ea'), label: L(1).light, at: 's2', n: 2 }, { art: K.I.drop('#f4f2ea'), label: L(1).full, at: 's3', n: 3 }]) },
      { titleSize: 110, vis: K.figure({ art: butt('s1'), chips: [{ text: L(2).layer, at: 's1' }, { text: L(2).feeds, at: 's2' }, { text: L(2).protects, at: 's3' }] }) },
      { titleSize: 110, vis: K.figure({ art: scene(760, 290, [[D.glassPhoto(150, 'sherry'), 300, 0, 160, 290]]), chips: [{ text: L(3).only, at: 's1' }, { text: L(3).notes, at: 's2' }, { text: L(3).manz, at: 's3' }] }) },
      { titleSize: 110, vis: K.figure({ art: scene(760, 290, [[D.glassPhoto(150, 'brown'), 300, 0, 160, 290]]), chips: [{ text: L(4).kill, at: 's1' }, { text: L(4).oxy, at: 's2' }, { text: L(4).notes, at: 's2+1.6' }] }) },
      { titleSize: 110, vis: K.steps([{ art: butt('s1'), label: L(5).flor, at: 's1', n: 1 }, { art: K.I.drop('#f4f2ea'), label: L(5).refort, at: 's1+2', n: 2 }, { art: D.glassPhoto(130, 'amber'), label: L(5).oxy, at: 's1+3.5', n: 3 }]) },
      { titleSize: 110, vis: K.figure({ art: scene(760, 290, [[D.solera(520), 140, 0, 480, 290]]), chips: [{ text: L(6).draw, at: 's2' }, { text: L(6).top, at: 's2+1.6' }, { text: L(6).avg, at: 's3' }] }) },
      { titleSize: 110, vis: K.versus({ art: D.glassPhoto(120, 'sherry'), title: L(7).leftT, rows: [L(7).l1, L(7).l2] }, { art: D.glassPhoto(120, 'brown'), title: L(7).rightT, rows: [L(7).r1, L(7).r2] }, { rowAt: [['s1', 's1+0.4'], ['s1+1', 's1+1.4']] }) },
    ];
  },
};
