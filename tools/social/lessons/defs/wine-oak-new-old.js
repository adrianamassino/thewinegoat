// Wine L2 · Oak: new vs old barrels. Facts: app/l2 (staves heated over a flame and bent, toast level -> sweet spice,
// charred wood; new barrel: vanilla, coconut, charred wood, spice; less each use, after 2-3 uses little left = old oak,
// chosen for oxygen; oxygen softens red tannins, caramel/dried fruit/nut; small barrels faster; large vessels rarely add
// oak flavour; chips/staves in inert vessel, much cheaper).
'use strict';
const { D, K, scene } = require('./_kit');
module.exports = {
  course: 'wine', level: 2, bg: 'cream', music: 'folk',
  imagery: 'Drawings: oak barrel, flame, small barrel, large oak vat, oak staves, steel tank',
  tile: (t) => ({ variant: 'edit', head: t.cover.head, sub: t.cover.sub, headSize: 140, gap: 40, reelHint: true,
    items: [{ svg: D.barrel(300), h: 300 }, { svg: K.I.staves(), h: 180 }] }),
  scenes: (t) => {
    const L = (i) => t.scenes[i].labels;
    return [
      { titleSize: 128, vis: K.figure({ art: scene(760, 370, [[D.barrel(320), 200, 20, 360, 340]]), chips: [{ text: L(0).newO, at: 's2' }, { text: L(0).oldO, at: 's3' }] }) },
      { titleSize: 110, vis: K.steps([{ art: K.I.staves(), label: L(1).staves, at: 's1', n: 1 }, { art: K.I.flame(), label: L(1).flame, at: 's1+1', n: 2 }, { art: D.barrel(200), label: L(1).toast, at: 's2', n: 3 }]) },
      { titleSize: 110, vis: K.figure({ art: scene(760, 290, [[D.barrel(260), 230, 10, 300, 270]]), chips: [{ text: L(2).c1, at: 's2' }, { text: L(2).c2, at: 's2+0.5' }, { text: L(2).c3, at: 's2+1' }, { text: L(2).c4, at: 's2+1.5' }] }) },
      { titleSize: 104, vis: K.bars([{ label: L(3).r1, total: 10, value: L(3).v1, at: 's1' }, { label: L(3).r2, total: 5, value: L(3).v2, at: 's1+1.2' }, { label: L(3).r3, total: 1.3, value: L(3).v3, at: 's2' }], { max: 12 }) },
      { titleSize: 110, vis: K.figure({ art: scene(760, 370, [[D.barrel(300), 80, 20, 330, 330], [D.glassPhoto(160, 'ruby'), 470, 0, 220, 370, 's2']]), chips: [{ text: L(4).tannin, at: 's2' }, { text: L(4).notes, at: 's3' }] }) },
      { titleSize: 110, vis: K.versus({ art: K.I.barrelSmall(), title: L(5).leftT, rows: [L(5).left1, L(5).left2] }, { art: K.I.vat(), title: L(5).rightT, rows: [L(5).right1] }, { colAt: ['s2', 's3'], rowAt: [['s2', 's2+1.2'], ['s3']] }) },
      { titleSize: 110, vis: K.steps([{ art: K.I.tank('#e8d890', false), label: L(6).tank, at: 's1', n: 1 }, { art: K.I.staves(), label: L(6).staves, at: 's1+1', n: 2 }], { artH: 300 }) },
      { titleSize: 110, vis: K.figure({ art: scene(760, 290, [[D.barrel(240), 60, 10, 260, 270], [K.I.barrelSmall(), 360, 80, 160, 190], [K.I.staves(), 540, 120, 200, 140]]), chips: [{ text: L(7).a, at: 's1' }, { text: L(7).b, at: 's1+1' }, { text: L(7).c, at: 's1+2' }] }) },
    ];
  },
};
