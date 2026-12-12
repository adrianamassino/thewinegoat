/* Questions for the full-length mock exam pages (Level 1: 30, Level 2: 50), from the app's own banks, in every language
   the app has them in. Never the 25 of the home quiz / guide quick test (assets/homequiz/sets.json).
   The same questions in every language (so the pages are true translations of each other): spread over the level's
   groups of chapters by exam weighting; a language gets its page only when every chosen question exists in it.
   → tools/seo2/mock_qs.json   { w1: { n, ids, tn:{lang:{group:name}}, langs: { en: [[id, group, q, [options], correctIndex, why], …] } }, w2: … }
   Run: node tools/seo2/mock_qs.js */
"use strict";
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const B = require("../homequiz/build_levels.js");
const ROOT = path.resolve(__dirname, "../..");
const SETS = JSON.parse(fs.readFileSync(path.join(ROOT, "assets/homequiz/sets.json"), "utf8")).sets;
const WANT = { w1: 30, w2: 50 };
const hash = s => parseInt(crypto.createHash("md5").update(s).digest("hex").slice(0, 8), 16);
const BAD = /\b(map|picture|photo|image|shown|illustrat|diagram|label below|this label)\b/i;
const out = {};
for (const set of Object.keys(WANT)) {
  const N = WANT[set], S = B.SRC[set](), M = B.maps(set, S), C = S.C, home = new Set(SETS[set].ids);
  const LANGS = B.HOME.filter(l => l !== "en");
  const cov = b => LANGS.filter(l => B.inLang(b, l, M, S));
  /* languages worth a page: those that have most of the bank */
  const bank = C.bank.filter(b => !home.has(b.id) && b.o.length === 4 && !BAD.test(b.q[2]) && !b.h);
  const per = {}; for (const l of LANGS) per[l] = bank.filter(b => B.inLang(b, l, M, S)).length;
  const good = LANGS.filter(l => per[l] >= bank.length * 0.5);
  const full = bank.filter(b => good.every(l => B.inLang(b, l, M, S)));
  const byC = {}; for (const b of full) (byC[b.c] = byC[b.c] || []).push(b);
  const groups = C.groups.filter(g => g.c.some(c => byC[c]));
  const W = groups.reduce((a, g) => a + g.w, 0);
  let n = groups.map(g => Math.max(1, Math.round(N * g.w / W)));
  while (n.reduce((a, x) => a + x, 0) > N) n[n.indexOf(Math.max(...n))]--;
  while (n.reduce((a, x) => a + x, 0) < N) n[n.indexOf(Math.max(...n))]++;
  const chosen = [];
  groups.forEach((g, gi) => {
    const chs = g.c.filter(c => byC[c]), used = new Set(); let k = n[gi], r = 0;
    while (k > 0) { let took = 0;
      for (const c of chs) { if (!k) break; const cand = byC[c].filter(b => !used.has(b.id)).sort((x, y) => hash("m" + set + x.id) - hash("m" + set + y.id)); if (!cand.length) continue; used.add(cand[0].id); chosen.push({ b: cand[0], g: g.k }); k--; took++; }
      if (!took) throw new Error(set + ": group " + g.k + " has too few questions"); r++; }
  });
  const langs = {}, tn = {};
  for (const l of ["en", ...good]) {
    tn[l] = {}; for (const g of groups) tn[l][g.k] = B.tx([g.n.it, g.n.fr, g.n.en, g.n.es], l, M, S) || g.n.en;
    langs[l] = chosen.map(({ b, g }) => { const T = B.inLang(b, l, M, S); if (!T) throw new Error(set + " " + l + " " + b.id);
      /* options in a fixed shuffled order (the same position in every language) */
      const ord = T.o.map((_, i) => i).sort((x, y) => hash(b.id + "o" + x) - hash(b.id + "o" + y));
      return [b.id, g, T.q, ord.map(i => T.o[i]), ord.indexOf(0), T.e]; });
  }
  out[set] = { n: N, groups: groups.map((g, i) => [g.k, n[i]]), tn, langs };
  console.log(set, "bank", C.bank.length, "usable", bank.length, "in all page languages", full.length, "→", chosen.length, "| languages:", ["en", ...good].join(" "), "| skipped:", LANGS.filter(l => !good.includes(l)).map(l => l + ":" + per[l]).join(" "));
}
fs.writeFileSync(path.join(__dirname, "mock_qs.json"), JSON.stringify(out));
