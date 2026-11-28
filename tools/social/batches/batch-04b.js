// Instagram batch 04b — The Wine Goat (@the.winegoat). ENGLISH ONLY. Two explainer reels replacing the two rejected
// batch-04 quiz reels ("3 sweet whites, 3 tricks" and "Rank the Burgundy pyramid").
// Owner rules for voice reels (Nov 2026): explanatory mini-lessons, no multiple choice / A-B-C / guess-rank-match (quizzes
// live in the app); every step the voice explains has a matching visual on screen at the same moment (diagram, label,
// map or photo), animated with the narration; mostly wine; the Instagram caption carries the full voiceover text,
// then "Practise free on thewinegoat.com", hashtags and photo credits, within 2,200 characters.
// Facts: app content only (Wine Level 2: noble rot, icewine, late harvest, appassimento, fortification, Tokaji, VDN;
// Wine Level 3 in app/index.html: Burgundy hierarchy, labels, slope, Côte d'Or villages). Books stay private.
// Imagery: white-wine visuals only (white grapes, pale/golden wine) on the sweet-wine reel; Burgundy reel uses maps,
// labels and a real photo of the Clos de Vougeot; no goat needed.
'use strict';
const D = require('../lib/illus2');
const X = require('../lib/illus5');
const { PH } = require('../lib/photos');

const ph = (p, o = {}) => ({ src: p.src, pos: o.pos || 'center', h: o.h || 1000, textTop: o.textTop });
// shift the voice marks of a diagram by n sentences (diagrams are written with s1, s2, ...)
const shift = (html, n) => html.replace(/data-(at|draw)="s(\d+)/g, (m, k, i) => `data-${k}="s${+i + n}`);
const row = (items, gap = 30) => `<div style="display:flex;justify-content:center;align-items:flex-end;gap:${gap}px;margin-top:30px">${items.join('')}</div>`;
const CUT_WHITE = 'tools/social/assets/cutouts/grapes-white.png';

const P = {
  tokaj: PH('tokaj-vineyard-hungary', 'A vineyard near Tokaj, Hungary.'),
  vougeot: PH('clos-de-vougeot-chateau-de-la-tour', 'Vine rows leading to the Château de la Tour in the Clos de Vougeot, Côte de Nuits, Burgundy.'),
  grapes: PH('red-and-white-grape-bunches-hanging', 'Cut-out of the green-white grape bunch from a studio photo of hanging grape bunches.'),
};

const reels = [
  /* E1 · Wine L2 · How sweet wines are made (acoustic folk, af_heart) */
  { id: 'reel-wine-how-sweet-wines-are-made', title: 'How sweet wines are made', bg: 'cream', course: 'wine', level: 2, badge: 'Wine · Levels 2–3',
    music: 'folk', voice: 'af_heart',
    hashtags: ['#wset', '#wset2', '#wset3', '#winestudent', '#sweetwine', '#noblerot', '#sauternes', '#tokaji', '#icewine', '#winemaking', '#learnwine', '#wineeducation'],
    alt: 'Animated explainer reel on a cream background with a "Wine · Levels 2–3" badge and a voiceover. A bunch of green-white grapes and a glass of golden wine introduce five ways to make sweet wine. Noble rot: a diagram of a misty morning and a warm, dry afternoon over a riverside vineyard, then a grape berry pierced by the Botrytis fungus losing water and shrivelling, then a photo of a vineyard near Tokaj with Sauternes and Tokaji Aszú named. Icewine: a frozen bunch below 0 °C and a press where the ice stays behind and a little rich juice runs out. Late harvest: a timeline of a berry ripening and shrivelling on the vine (Vendanges Tardives). Drying: bunches drying indoors on racks (appassimento, Recioto di Soave). Fortification: a fermenting tank, 96% spirit added, the yeast die and the sugar stays (Muscat de Beaumes-de-Venise). Recap of the five methods and "Practise free on thewinegoat.com". Captions match the voice; original acoustic folk music.',
    imagery: 'Cut-out bunch of green-white grapes and drawn glasses of golden and pale wine; diagrams: misty morning and warm afternoon over a riverside vineyard, a grape berry pierced by the fungus losing water and shrivelling, a frozen bunch below 0 °C and a press keeping the ice back, a ripening timeline, bunches drying on racks indoors, fermenting tank + 96% spirit; photo: a vineyard near Tokaj',
    photos: [P.grapes, P.tokaj],
    tile: { variant: 'edit', head: 'How sweet wines <em>are made</em>', headSize: 122, sub: 'Five methods, explained step by step', gap: 40, reelHint: true,
      items: [{ src: CUT_WHITE, h: 420 }, { svg: D.glassPhoto(170, 'gold'), h: 420 }, { svg: D.glassPhoto(170, 'pale'), h: 420 }] },
    scenes: [
      { hook: true, kicker: 'How it’s made', title: 'How sweet wines <em>are made</em>', titleSize: 116,
        vis: row([`<img src="${CUT_WHITE}" style="height:420px" alt="">`, `<div data-at="s2">${D.glassPhoto(170, 'gold')}</div>`], 60),
        vo: 'How do you make a sweet wine? You need sugar that the yeast never turns into alcohol. Here are five ways to get it.' },
      { kicker: 'Method 1 · Noble rot', title: 'It starts with <em>a fungus</em>', titleSize: 96, tag: 'Botrytis',
        vis: shift(X.noblerotConditions(), 1),
        vo: 'Method one is noble rot, from the Botrytis fungus. It needs ripe grapes and damp, misty mornings, often from a nearby river. Then warm, dry afternoons hold the fungus back.' },
      { kicker: 'Noble rot · how it works', title: 'Tiny holes, <em>less water</em>', titleSize: 104,
        vis: X.botrytisBerry(),
        vo: 'The fungus makes tiny holes in the grape skins. Water evaporates through them. Sugar, acid and flavour become concentrated.' },
      { kicker: 'Noble rot · classics', title: 'Sauternes <em>and Tokaji</em>', titleSize: 104,
        photo: ph(P.tokaj, { h: 820, pos: 'center 55%', textTop: 700 }),
        lines: [{ html: '<b>Sauternes</b> · Bordeaux', at: 's1+0.6' }, { html: '<b>Tokaji Aszú</b> · Hungary, mainly <b>Furmint</b>', at: 's2' }],
        vo: 'Classic examples: Sauternes in Bordeaux, and Tokaji Aszú from Hungary, mainly from Furmint. This is a vineyard near Tokaj.' },
      { kicker: 'Method 2 · Icewine', title: 'Frozen <em>on the vine</em>', titleSize: 110, tag: 'Eiswein',
        vis: shift(X.icewine(), 1),
        vo: 'Method two is icewine. The grapes freeze naturally on the vine, below zero. They are pressed while still frozen. The ice stays in the press, and only a little rich, concentrated juice runs out.' },
      { kicker: 'Method 3 · Late harvest', title: 'Leave them <em>on the vine</em>', titleSize: 104, tag: 'Vendanges Tardives',
        vis: shift(X.lateHarvest(), 1),
        vo: 'Method three is late harvest. The grapes stay on the vine long after the normal harvest. They get riper, then start to shrivel, so the sugar concentrates. In Alsace, look for Vendanges Tardives.' },
      { kicker: 'Method 4 · Drying', title: 'Dry them <em>after picking</em>', titleSize: 104, tag: 'Appassimento',
        vis: X.dryingRacks(),
        vo: 'Method four is drying the grapes after picking. Healthy bunches rest indoors on racks or in airy lofts, and slowly lose water. In Italy this is appassimento, the basis of Recioto di Soave.' },
      { kicker: 'Method 5 · Fortification', title: 'Stop the yeast <em>early</em>', titleSize: 104, tag: 'Fortification',
        vis: X.fortify().replace('grape spirit', 'strong spirit'),
        vo: 'Method five stops the fermentation early. Strong spirit at about ninety-six percent goes into the fermenting juice, lifting it to fifteen to twenty percent alcohol. The yeast die, so the natural sugar stays. That is how Muscat de Beaumes-de-Venise is made.' },
      { kicker: 'Recap', title: 'Five ways <em>to sweetness</em>', titleSize: 110,
        vis: X.sweetRecap() + `<div data-at="s2" style="margin-top:34px;display:flex;justify-content:center"><span class="cta-pill">Practise free on thewinegoat.com</span></div>`,
        vo: 'Noble rot, ice, time on the vine, drying, or a dose of spirit. Practise the sweet wine questions free on thewinegoat.com.' },
    ] },

  /* E2 · Wine L3 · Burgundy classification explained (cinematic strings, bm_george) */
  { id: 'reel-wine-burgundy-labels-explained', title: 'Burgundy labels, explained', bg: 'burgundy', course: 'wine', level: 3,
    music: 'cinematic', voice: 'bm_george',
    hashtags: ['#wset', '#wset3', '#winestudent', '#burgundy', '#bourgogne', '#pinotnoir', '#grandcru', '#premiercru', '#gevreychambertin', '#winelabel', '#learnwine', '#wineeducation'],
    alt: 'Animated explainer reel on a deep burgundy background with a "Wine · Level 3" badge and a voiceover. Opens on a photo of vine rows leading to the Château de la Tour in the Clos de Vougeot. A four-level pyramid builds up: regional, village, premier cru, grand cru. A Bourgogne label with callouts (region name only; Gamay in some regionals). A schematic map of the Côte d\'Or with the Côte de Nuits villages from north to south: Gevrey-Chambertin, Vougeot, Vosne-Romanée, Nuits-Saint-Georges. A slope cross-section: village vineyards on the flat, premier and grand crus mid-slope on shallow, well-drained soil, frost on the flat, east-facing slope sheltered from westerly winds. Labels with callouts for Gevrey-Chambertin Premier Cru Les Cazetiers and Chambertin Grand Cru (no village name), then Gevrey-Chambertin (village) next to Chambertin (grand cru). Recap pyramid and "Practise free on thewinegoat.com". Captions match the voice; original cinematic strings music.',
    imagery: 'Photo: vine rows leading to the Château de la Tour in the Clos de Vougeot; diagrams: four-level quality pyramid, generic Burgundy front labels with callouts (Bourgogne; Gevrey-Chambertin Premier Cru Les Cazetiers; Chambertin Grand Cru), schematic map of the Côte d\'Or from Dijon to Santenay with the Côte de Nuits villages, slope cross-section',
    photos: [P.vougeot],
    tile: { variant: 'arch', photo: P.vougeot.src, pos: 'center 40%', tone: 'burgundy', head: 'Burgundy labels, <em>explained</em>', headSize: 88, sub: 'Regional, village, premier cru, grand cru', archH: 640 },
    scenes: [
      { hook: true, kicker: 'Burgundy, explained', title: 'How to read <em>a Burgundy label</em>', titleSize: 104,
        photo: ph(P.vougeot, { h: 900, pos: 'center 45%', textTop: 760 }),
        vo: 'Burgundy labels look confusing, but they follow a simple pyramid. The Clos de Vougeot, seen here, is a grand cru.' },
      { kicker: 'The pyramid', title: 'Four <em>levels</em>', titleSize: 120,
        vis: X.pyramid(900, { build: true }),
        vo: 'Four levels. Regional at the bottom. Then village. Then premier cru. Grand cru at the top.' },
      { kicker: 'Level 1 · Regional', title: 'The label says <em>Bourgogne</em>', titleSize: 100,
        vis: X.frontLabel([
          { text: 'Bourgogne', size: 66, serif: true, color: '#6e1532', call: { label: 'Region name only', a: 's1+0.8' } },
          { text: 'APPELLATION BOURGOGNE CONTRÔLÉE', size: 15, weight: 700, color: '#6b5a60', ls: 1 },
          { text: 'Rouge', size: 34, serif: true, call: { label: 'Gamay: some regionals', a: 's2', w: 300 } },
        ]),
        vo: 'Regional wines can come from across Burgundy, so the label names the region: Bourgogne. Some regional reds may include Gamay; from village level up, red Burgundy is Pinot Noir.' },
      { kicker: 'Level 2 · Village', title: 'One village, <em>one name</em>', titleSize: 104,
        vis: X.coteDorMap(),
        vo: 'Village wines come from a single village. In the Côte de Nuits, from north to south: Gevrey-Chambertin, Vougeot, Vosne-Romanée and Nuits-Saint-Georges.' },
      { kicker: 'Why the levels differ', title: 'It’s all <em>on the slope</em>', titleSize: 104,
        vis: X.slopeSection(),
        vo: 'Village vineyards are often on the flat, at the foot of the slope. Premier and grand crus sit mid-slope, on shallow, well-drained soils. The flat is more prone to frost. And the slope faces east, sheltered from westerly winds.' },
      { kicker: 'Level 3 · Premier Cru', title: 'Village <em>+ vineyard</em>', titleSize: 110,
        vis: X.frontLabel([
          { text: 'Gevrey-Chambertin', size: 46, serif: true, color: '#6e1532', call: { label: 'Village', a: 's2' } },
          { text: 'PREMIER CRU', size: 30, ls: 4, call: { label: 'Premier Cru', a: 's2+0.9' } },
          { text: 'Les Cazetiers', size: 42, serif: true, call: { label: 'Vineyard', a: 's2+1.8' } },
        ]),
        vo: 'Premier cru stays part of the village appellation. So the label shows the village, Premier Cru, then the vineyard, like Les Cazetiers.' },
      { kicker: 'Level 4 · Grand Cru', title: 'The vineyard <em>is the name</em>', titleSize: 104,
        vis: X.frontLabel([
          { text: 'Chambertin', size: 66, serif: true, color: '#6e1532', call: { label: 'Vineyard only', a: 's2' } },
          { text: 'GRAND CRU', size: 32, ls: 4, call: { label: 'Grand Cru', a: 's2+0.9' } },
          { text: 'APPELLATION CONTRÔLÉE', size: 16, weight: 700, color: '#6b5a60', ls: 1, call: { label: 'No village name', a: 's3', fill: '#3e0f22' } },
        ]),
        vo: 'Grand crus are appellations in their own right. The label shows just the vineyard and Grand Cru. No village name at all.' },
      { kicker: 'The trap', title: 'Same name, <em>two levels</em>', titleSize: 108,
        vis: X.trap(),
        vo: 'Now the trap. Many villages added the name of their famous grand cru. So Gevrey-Chambertin is a village wine. Chambertin alone is the grand cru.' },
      { kicker: 'Recap', title: 'Read it <em>bottom to top</em>', titleSize: 108,
        vis: X.pyramid(740, { build: false, examples: true }) + `<div data-at="s2" style="margin-top:30px;display:flex;justify-content:center"><span class="cta-pill">Practise free on thewinegoat.com</span></div>`,
        vo: 'Region, village, village plus vineyard, and the vineyard alone. Practise the Burgundy questions free on thewinegoat.com.' },
    ] },
];

module.exports = {
  id: 'batch-04b', out: 'social/instagram/batch-04b', v2: true, reelTemplate: 'reel-viral.html', maxMB: 9.5, preset: 'veryfast',
  voiceover: true, explainer: true, minDur: 50, maxDur: 90, speed: 1.12, loudness: -15, duckDb: 16, bedLufs: -23,
  uniqueMusic: true, avoidMusic: ['bossa', 'swing', 'funk', 'pop'], // published batch-04 reels
  coverGrid: true, coverCols: 2,
  captionIntro: 'Two explainer reels replacing the two batch-04 quiz reels that were removed. Post them one or two days apart. Each caption below already contains the full voiceover text.',
  coverNote: 'Two explainer reels replacing the batch-04 quiz reels. Voice: af_heart (sweet wines), bm_george (Burgundy). Music: acoustic folk and cinematic strings, both new against the published batch-04 reels. The dashed band is the 4:5 profile-grid crop.',
  posts: [], stories: [], reels,
};
