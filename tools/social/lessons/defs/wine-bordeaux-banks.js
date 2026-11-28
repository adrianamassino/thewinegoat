// Wine L2 · Bordeaux: Left Bank vs Right Bank. Facts: app/l2 (Gironde estuary where Garonne and Dordogne meet; Left Bank
// west/south of Gironde and Garonne: Médoc, Graves, Sauternes, Cabernet Sauvignon usually leads; gravel drains after
// heavy rain and stores heat into the evening, helping Cabernet ripen; Right Bank north/east of Gironde and Dordogne:
// Saint-Émilion, Pomerol, Merlot; Pauillac, Margaux in the Haut-Médoc; Right Bank Merlot full-bodied, intense black
// fruit, can age for many years). Schematic map, not to scale.
'use strict';
const { D, K, scene } = require('./_kit');
function map(L, { rivers = null, left = null, right = null, hlLeft = false, hlRight = false } = {}) {
  const lab = (x, y, s, a, sz = 28, col = '#2a1b20') => `<g${a ? ` data-at="${a}"` : ''}><circle cx="${x}" cy="${y}" r="9" fill="#7a1430" stroke="#fff" stroke-width="3"/>${K.TB(x + 16, y + 9, s, { size: sz, anchor: 'start', fill: col, max: 18 })}</g>`;
  const riv = (d, a, w = 16) => `<path d="${d}" stroke="#6fa8d0" stroke-width="${w}" fill="none" stroke-linecap="round"${a ? ` data-draw="${a}" data-dur="1.2" pathLength="1"` : ''}/>`;
  return K.card(`
    <rect x="0" y="0" width="840" height="560" rx="22" fill="#eef0dc"/>
    <path d="M0 0 L120 0 C130 120 110 260 90 560 L0 560 Z" fill="#cfe2ee"/>${K.TB(30, 300, L.ocean, { size: 22, anchor: 'start', fill: '#4a7090', italic: true, weight: 600, max: 8 })}
    <path d="M150 0 L430 300 L560 420 L700 560 L120 560 C140 300 150 120 150 0 Z" fill="#e6d8b8" opacity="${hlLeft ? 1 : 0.35}"${left ? ` data-at="${left}"` : ''}/>
    <path d="M200 0 L840 0 L840 290 L600 300 L430 300 Z" fill="#ead2d8" opacity="${hlRight ? 1 : 0.35}"${right ? ` data-at="${right}"` : ''}/>
    ${riv('M170 40 C260 140 340 220 430 300', rivers ? `${rivers}+0.9` : null, 34)}
    ${riv('M430 300 C490 350 540 400 600 450 C640 485 680 520 720 560', rivers, 16)}
    ${riv('M430 300 C520 300 600 300 680 292 C730 288 790 282 840 280', rivers ? `${rivers}+0.4` : null, 16)}
    ${K.TB(255, 130, L.gironde, { size: 24, fill: '#3a6a90', italic: true, weight: 700, max: 14 })}${K.TB(640, 470, L.garonne, { size: 24, fill: '#3a6a90', italic: true, weight: 700, max: 14 })}${K.TB(720, 330, L.dordogne, { size: 24, fill: '#3a6a90', italic: true, weight: 700, max: 14 })}
    <g${left ? ` data-at="${left}"` : ''}>${K.TB(230, 470, L.leftBank, { size: 36, serif: true, fill: '#6a4a10', max: 12 })}${lab(220, 230, L.medoc, null)}${lab(380, 420, L.graves, null)}${lab(520, 520, L.sauternes, null)}</g>
    <g${right ? ` data-at="${right}"` : ''}>${K.TB(640, 120, L.rightBank, { size: 36, serif: true, fill: '#7a1430', max: 12 })}${lab(520, 230, L.pomerol, null)}${lab(640, 260, L.stemilion, null)}</g>
    <circle cx="470" cy="345" r="11" fill="#2a1b20"/>${K.TB(488, 360, L.bordeaux, { size: 24, anchor: 'start', max: 12 })}`, 560, { w: 760 });
}
module.exports = {
  course: 'wine', level: 2, bg: 'burgundy', music: 'swing',
  imagery: 'Schematic map of Bordeaux (Gironde, Garonne, Dordogne, Left Bank and Right Bank districts); drawings: gravel soil, sun, glasses of deep red and ruby wine',
  tile: (t) => ({ variant: 'solid', tone: 'burgundy', arc: t.cover.arc, arcSize: 64, arcR: 1000, art: `<div style="display:flex;gap:40px;align-items:flex-end">${D.glassPhoto(150, 'deepred')}${D.glassPhoto(150, 'ruby')}</div>`, artTop: 600, sub: t.cover.sub }),
  scenes: (t) => {
    const M = t.mapLabels;
    const L = (i) => t.scenes[i].labels;
    return [
      { titleSize: 112, vis: map(M, { left: 's2', right: 's2+0.8', hlLeft: true, hlRight: true }) },
      { titleSize: 110, vis: map(M, { rivers: 's1' }) },
      { titleSize: 110, vis: map(M, { left: 's1', hlLeft: true }), lineAt: ['s2'] },
      { titleSize: 110, vis: K.figure({ art: scene(760, 370, [[K.I.gravel(), 60, 80, 360, 240], [K.I.sun(), 480, 60, 220, 220, 's2+1.5']]), chips: [{ text: L(3).drain, at: 's2' }, { text: L(3).heat, at: 's2+1.5' }] }) },
      { titleSize: 110, vis: map(M, { right: 's1', hlRight: true }), lineAt: ['s2'] },
      { titleSize: 104, vis: K.versus({ art: D.glassPhoto(120, 'deepred'), title: L(5).leftT, rows: [L(5).l1, L(5).l2] }, { art: D.glassPhoto(120, 'ruby'), title: L(5).rightT, rows: [L(5).r1, L(5).r2] }, { colAt: ['s1', 's2'], rowAt: [['s1', 's1+1'], ['s2', 's2+1.5']] }) },
      { titleSize: 110, vis: map(M, { left: 's1', right: 's1+1.6', hlLeft: true, hlRight: true }) },
    ];
  },
};
