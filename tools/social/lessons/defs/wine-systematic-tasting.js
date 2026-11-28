// Wine L3 · How to taste with the systematic approach. Facts: app/index.html Level 3 (appearance: clarity clear-hazy,
// intensity from core to rim, colour; nose: condition clean-unclean, intensity light-pronounced, characteristics,
// development youthful-developing-fully developed-tired; palate: sweetness, acidity, tannin, alcohol, body, flavour
// intensity & characteristics, finish; one term per line, avoid ranges; quality: balance, intensity, length, complexity).
'use strict';
const { D, K, scene } = require('./_kit');
module.exports = {
  course: 'wine', level: 3, bg: 'cream', music: 'house',
  imagery: 'Drawings: glasses of ruby wine, an eye, a nose, a mouth, a star',
  tile: (t) => ({ variant: 'edit', head: t.cover.head, sub: t.cover.sub, headSize: 140, gap: 40, reelHint: true,
    items: [{ svg: K.I.eye(), h: 160 }, { svg: D.glassPhoto(160, 'ruby'), h: 400 }, { svg: K.I.nose(), h: 200 }] }),
  scenes: (t) => {
    const L = (i) => t.scenes[i].labels;
    return [
      { titleSize: 130, vis: K.figure({ art: scene(760, 370, [[K.I.eye(), 20, 140, 200, 140, 's2'], [D.glassPhoto(170, 'ruby'), 270, 0, 220, 370], [K.I.nose(), 520, 130, 110, 140, 's2+0.5'], [K.I.mouth(), 620, 160, 140, 100, 's2+1']]), chips: [{ text: L(0).same, at: 's2' }] }) },
      { titleSize: 120, vis: K.figure({ art: scene(760, 290, [[K.I.eye(), 120, 80, 220, 150], [D.glassPhoto(150, 'ruby'), 420, 0, 200, 290]]), chips: [{ text: L(1).clarity, at: 's2' }, { text: L(1).intensity, at: 's3' }, { text: L(1).colour, at: 's4' }] }) },
      { titleSize: 120, vis: K.list([{ icon: K.I.nose(), title: L(2).cond, sub: L(2).condSub, at: 's2' }, { icon: K.I.nose(), title: L(2).int, sub: L(2).intSub, at: 's3' }, { icon: K.I.nose(), title: L(2).aroma, sub: L(2).aromaSub, at: 's4' }, { icon: K.I.nose(), title: L(2).dev, sub: L(2).devSub, at: 's5' }], { iconW: 90 }) },
      { titleSize: 120, vis: K.figure({ art: scene(760, 290, [[K.I.mouth(), 230, 60, 300, 200]]), chips: [{ text: L(3).c1, at: 's2' }, { text: L(3).c2, at: 's2+0.5' }, { text: L(3).c3, at: 's2+1' }, { text: L(3).c4, at: 's2+1.5' }, { text: L(3).c5, at: 's2+2' }, { text: L(3).c6, at: 's3' }] }) },
      { titleSize: 110, vis: K.figure({ art: scene(760, 290, [[D.glassPhoto(150, 'ruby'), 280, 0, 200, 290]]), chips: [{ text: L(4).bad, at: 's2', fill: '#fbe3e7', ink: '#a3203a' }, { text: L(4).good, at: 's2+1.2', fill: '#e3f1e8', ink: '#1f6b3d' }, { text: L(4).scale, at: 's3' }] }) },
      { titleSize: 110, vis: K.list([{ icon: K.I.star(), title: L(5).b, at: 's2' }, { icon: K.I.star(), title: L(5).i, at: 's2+0.6' }, { icon: K.I.star(), title: L(5).l, at: 's2+1.2' }, { icon: K.I.star(), title: L(5).c, at: 's2+1.8' }], { iconW: 90 }) },
      { titleSize: 110, vis: K.figure({ art: scene(760, 290, [[K.I.eye(), 20, 90, 170, 120], [K.I.nose(), 220, 70, 120, 150], [K.I.mouth(), 370, 100, 170, 110], [K.I.star(), 590, 70, 150, 150]]),
        chips: [{ text: L(6).a, at: 's1' }, { text: L(6).b, at: 's1+0.5' }, { text: L(6).c, at: 's1+1' }, { text: L(6).d, at: 's1+1.5' }] }) },
    ];
  },
};
