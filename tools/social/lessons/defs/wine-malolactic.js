// Wine L2 · Malolactic conversion. Facts: app/l2 (after alcoholic fermentation, bacteria not yeast; lowers acidity, can
// add buttery flavours, softer rounder; nearly always in reds, buttery notes not really noticeable; in whites a choice:
// usually prevented for aromatic varieties like Riesling, certain Chardonnay styles benefit; tasting clue).
'use strict';
const { D, K, scene } = require('./_kit');
module.exports = {
  course: 'wine', level: 2, bg: 'course', music: 'lofi',
  imagery: 'Drawings: glasses of golden, pale and ruby wine, a block of butter, yeast cells, rod-shaped bacteria',
  tile: (t) => ({ variant: 'edit', head: t.cover.head, sub: t.cover.sub, headSize: 120, gap: 50, reelHint: true,
    items: [{ svg: D.glassPhoto(170, 'gold'), h: 400 }, { svg: K.I.butter(), h: 240 }] }),
  scenes: (t) => {
    const L = (i) => t.scenes[i].labels;
    return [
      { titleSize: 104, vis: K.figure({ art: scene(760, 370, [[D.glassPhoto(170, 'gold'), 160, 0, 240, 370], [K.I.butter(), 430, 170, 240, 170, 's1+1.5']]), chips: [{ text: L(0).mlf, at: 's2' }] }) },
      { titleSize: 110, vis: K.steps([{ art: K.I.yeast(), label: L(1).yeast, at: 's1', n: 1 }, { art: K.I.bacteria(), label: L(1).bacteria, at: 's2', n: 2 }], { artH: 300 }) },
      { titleSize: 120, vis: K.figure({ art: scene(760, 290, [[K.I.bacteria(), 60, 40, 220, 220], [D.glassPhoto(140, 'gold'), 300, 0, 160, 290, 's2'], [K.I.butter(), 500, 120, 220, 150, 's2+1.5']], [[250, 150, 300, 's2']]),
        chips: [{ text: L(2).acid, at: 's2' }, { text: L(2).butter, at: 's2+1.5' }, { text: L(2).soft, at: 's3' }] }) },
      { titleSize: 110, vis: K.figure({ art: scene(760, 370, [[D.glassPhoto(180, 'ruby'), 260, 0, 240, 370]]), chips: [{ text: L(3).always, at: 's1+0.8' }, { text: L(3).hidden, at: 's2' }] }) },
      { titleSize: 110, vis: K.versus({ art: D.glassPhoto(140, 'pale'), title: L(4).leftT, rows: [L(4).left1, L(4).left2] }, { art: D.glassPhoto(140, 'gold'), title: L(4).rightT, rows: [L(4).right1, L(4).right2] },
        { colAt: ['s2', 's3'], rowAt: [['s2', 's2+1.2'], ['s3', 's3+1.2']] }) },
      { titleSize: 110, vis: K.list([{ icon: D.glassPhoto(90, 'pale'), title: L(5).fresh, sub: L(5).freshSub, at: 's1' }, { icon: K.I.butter(), title: L(5).soft, sub: L(5).softSub, at: 's2' }]) },
      { titleSize: 110, vis: K.figure({ art: scene(760, 370, [[K.I.bacteria(), 40, 80, 220, 220], [D.glassPhoto(170, 'gold'), 280, 0, 220, 370], [K.I.butter(), 520, 170, 220, 160]]), chips: [{ text: L(6).a, at: 's1' }, { text: L(6).b, at: 's1+1.2' }] }) },
    ];
  },
};
