// Wine L2 · How Port is made. Facts: app/l2 (+ d5) (fortified during fermentation so it is short; quick extraction by
// foot treading or machines; grape spirit kills yeast, sugar remains, sweet and high alcohol; ruby: large vessels, little
// oxygen, colour and cooked black fruit; best tawnies: long ageing in small barrels, more oxygen, brown, walnut, coffee,
// caramel; LBV single year, Reserve Ruby style; Vintage only declared exceptional years, more tannic, long-lived).
'use strict';
const { D, K, PH, scene, ph } = require('./_kit');
const P = PH('rabelo-port-wine-boats-douro-porto', 'Traditional rabelo boats on the Douro, seen from the Gaia quay with Porto’s Ribeira behind.');
module.exports = {
  course: 'wine', level: 2, bg: 'burgundy', music: 'cinematic', photos: [P],
  imagery: 'Photo: traditional rabelo boats on the Douro with Porto behind; drawings: black grapes, fermenting tank with a cap of skins, spirit drop, glasses of ruby and tawny wine, large oak vat, small barrel',
  tile: (t) => ({ variant: 'arch', photo: P.src, pos: 'center 50%', tone: 'burgundy', head: t.cover.head, headSize: 96, sub: t.cover.sub, archH: 620 }),
  scenes: (t) => {
    const L = (i) => t.scenes[i].labels;
    return [
      { titleSize: 120, photo: ph(P, { h: 900, pos: 'center 50%', textTop: 760 }) },
      { titleSize: 110, vis: K.steps([{ art: D.grapes(150, 'red'), label: L(1).grapes, at: 's1', n: 1 }, { art: K.I.tank('#7a1430', true), label: L(1).extract, at: 's2', n: 2 }, { art: D.glassPhoto(130, 'deepred'), label: L(1).deep, at: 's2+1.4', n: 3 }]) },
      { titleSize: 110, vis: K.steps([{ art: K.I.tank('#7a1430', false), label: L(2).ferm, at: 's1', n: 1 }, { art: K.I.drop('#f4f2ea'), label: L(2).spirit, at: 's1+1', n: 2 }, { art: D.glassPhoto(130, 'ruby'), label: L(2).sweet, at: 's2', n: 3 }]) },
      { titleSize: 120, vis: K.figure({ art: scene(760, 370, [[K.I.vat(), 120, 30, 320, 330], [D.glassPhoto(160, 'ruby'), 480, 0, 210, 370, 's2']]), chips: [{ text: L(3).large, at: 's1' }, { text: L(3).fruit, at: 's2' }] }) },
      { titleSize: 120, vis: K.figure({ art: scene(760, 370, [[K.I.barrelSmall(), 140, 110, 240, 240], [D.glassPhoto(160, 'tawny'), 470, 0, 210, 370, 's2']]), chips: [{ text: L(4).small, at: 's1' }, { text: L(4).notes, at: 's2' }] }) },
      { titleSize: 110, vis: K.list([{ icon: D.glassPhoto(70, 'ruby'), title: L(5).lbv, sub: L(5).lbvSub, at: 's1' }, { icon: D.glassPhoto(70, 'deepred'), title: L(5).vin, sub: L(5).vinSub, at: 's2' }]) },
      { titleSize: 110, vis: K.versus({ art: K.I.vat(), title: L(6).leftT, rows: [L(6).l1, L(6).l2] }, { art: K.I.barrelSmall(), title: L(6).rightT, rows: [L(6).r1, L(6).r2] }, { rowAt: [['s1+1', 's1+1.3'], ['s1+1.8', 's1+2.1']] }) },
    ];
  },
};
