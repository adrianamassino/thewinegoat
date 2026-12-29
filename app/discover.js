/* The Wine Goat — far scoprire gli strumenti dell'app: podcast, film, atlante, esame simulato, domande aperte, giochi.
   Molti si fermano alle domande a crocette e non sanno che cosa c'è intorno.

   1. Una scheda dal basso, una volta sola: compare tornando alla home dopo le prime domande (per esempio dopo il
      test di livello). Elenca gli strumenti del livello; ognuno si apre con un tocco.
   2. Alla fine di ogni sessione di domande: una riga «Prova anche» con uno strumento non ancora provato.

   Vale per il Livello 2 e il Livello 3. Nomi e descrizioni degli strumenti sono quelli già presenti nell'app, in
   tutte le lingue; i pochi testi nuovi sono qui sotto (italiano, francese, inglese, spagnolo; le altre lingue leggono
   l'inglese, come il resto dell'app).
   Sul dispositivo resta solo un promemoria (localStorage "twg-disc"): scheda già vista, strumenti già aperti.
   Le misure sono anonime, come le altre (evento «use»): disc_3 = scheda mostrata, dgo_pods_3 = strumento aperto dalla
   scheda, tip_pods_3 = strumento aperto dalla riga a fine sessione. */
(function () {
  "use strict";
  if (typeof render !== "function" || typeof go !== "function" || typeof T !== "object" || typeof ICO !== "object") return;

  const LV = (() => { try { return localStorage.getItem("twg-level") || "3"; } catch (e) { return "3"; } })();
  if (LV !== "2" && LV !== "3") return;

  const KEY = "twg-disc";
  let S = (() => { try { const x = JSON.parse(localStorage.getItem(KEY) || "null"); if (x && typeof x === "object") return x; } catch (e) {} return {}; })();
  S.used = S.used || {}; S.tip = S.tip || {};
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  const track = x => { try { if (window.twgTrack) window.twgTrack("use", x + "_" + LV); } catch (e) {} };
  const E = s => (typeof esc === "function" ? esc(String(s == null ? "" : s)) : String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])));

  const TX = {
    it: { title: "Tutto quello che ti aiuta a passare l'esame", sub: "Oltre alle domande, nell'app trovi anche:", play: "Impara giocando, pochi minuti al giorno", tip: "Prova anche" },
    fr: { title: "Tout pour réussir l'examen", sub: "En plus des questions, l'application propose aussi :", play: "Apprendre en jouant, quelques minutes par jour", tip: "À essayer aussi" },
    en: { title: "Everything that helps you pass the exam", sub: "Beyond the questions, the app also has:", play: "Learn by playing, a few minutes a day", tip: "Also try" },
    es: { title: "Todo lo que te ayuda a aprobar el examen", sub: "Además de las preguntas, en la app también tienes:", play: "Aprende jugando, unos minutos al día", tip: "Prueba también" },
    "es-ar": { title: "Todo lo que te ayuda a aprobar el examen", sub: "Además de las preguntas, en la app también tenés:", play: "Aprendé jugando, unos minutos por día", tip: "Probá también" },
  };
  const tx = k => (TX[lang] && TX[lang][k]) || TX.en[k];
  /* quanti podcast, film, mappe e domande aperte ha questo livello (0 = lo strumento non c'è) */
  const N = {
    pods: () => { try { return typeof PODS !== "undefined" && PODS ? PODS.length : 0; } catch (e) { return 0; } },
    films: () => { try { return typeof FILMS !== "undefined" && FILMS ? FILMS.length : 0; } catch (e) { return 0; } },
    maps: () => { try { return typeof MAPS !== "undefined" && MAPS ? MAPS.length : 0; } catch (e) { return 0; } },
    open: () => { try { return typeof OPEN !== "undefined" && OPEN ? OPEN.length : 0; } catch (e) { return 0; } },
    les: () => { try { return L2 && L2.lessons ? L2.lessons.length : 0; } catch (e) { return 0; } },
  };

  /* gli strumenti, nell'ordine in cui vengono proposti; views = le schermate che contano come «già provato» */
  const ALL = LV === "3" ? [
    { k: "pods", go: "pods", ic: "pod", t: () => t("tr_pods"), d: () => t("pdIntro"), n: N.pods, ok: () => N.pods() > 0, views: ["pods", "pod"] },
    { k: "films", go: "films", ic: "film", t: () => t("tr_films"), d: () => t("trd_films"), n: N.films, ok: () => N.films() > 0, views: ["films", "film"] },
    { k: "atlas", go: "atlas", ic: "maps", t: () => t("tr_atlas"), d: () => t("trd_atlas"), n: () => 0, ok: () => N.maps() > 0, views: ["atlas", "maps"] },
    { k: "exam", go: "exam", ic: "quiz", t: () => t("wsMock"), d: () => t("wsMockD"), n: () => 0, ok: () => true, views: ["exam"] },
    { k: "open", go: "open", ic: "open", t: () => t("tr_open"), d: () => t("trd_open"), n: N.open, ok: () => N.open() > 0, views: ["open"] },
    { k: "play", go: "play", ic: "guess", t: () => t("gpTitleKey"), d: () => tx("play"), n: () => 0, ok: () => true, views: ["play", "wd", "match"] },
  ] : [
    { k: "pods", go: "pods", ic: "pod", t: () => t("tr_pods"), d: () => t("pdIntro"), n: N.pods, ok: () => N.pods() > 0, views: ["pods", "pod"] },
    { k: "les", go: "l2les", ic: "schemi", t: () => t("l2Les"), d: () => t("l2LesD"), n: N.les, ok: () => N.les() > 0, views: ["l2les"] },
    { k: "exam", go: "exam", ic: "quiz", t: () => t("l2Mock"), d: () => t("l2MockD"), n: () => 0, ok: () => true, views: ["exam"] },
    { k: "play", go: "play", ic: "guess", t: () => t("gpTitleKey"), d: () => tx("play"), n: () => 0, ok: () => true, views: ["play", "wd", "match"] },
  ];
  const feats = () => ALL.filter(f => { try { return f.ok() && typeof f.t() === "string" && f.t() !== ""; } catch (e) { return false; } });
  const row = (f, cls, attr) => {
    const n = f.n();
    return `<button type="button" class="${cls}" ${attr}="${f.k}"><span class="rec-ic">${ICO[f.ic] || ""}</span><span class="rec-tx"><b>${E(f.t())}</b><span>${E(f.d())}</span></span>${n ? `<span class="dnum">${n}</span>` : (ICO.chev || "")}</button>`;
  };

  /* ---------- 1. la scheda ---------- */
  const busy = () => !!(document.getElementById("twgwall") || document.getElementById("acct-bg") || document.querySelector(".sheet-bg,.msheet-bg,.exdlg,#buyban.on"));
  const answered = () => { try { return Object.keys(P.q || {}).length; } catch (e) { return 0; } };
  const onHome = () => { try { return view === "home" && !quiz && !!document.querySelector("#main section.home2"); } catch (e) { return false; } };
  function closeSheet() { const b = document.getElementById("dsheet"); if (b) b.remove(); }
  function openSheet() {
    const list = feats(); if (list.length < 3) return false;
    closeSheet();
    const bg = document.createElement("div"); bg.className = "sheet-bg"; bg.id = "dsheet";
    bg.innerHTML = `<div class="sheet dsheet" role="dialog" aria-modal="true" aria-label="${E(tx("title"))}">
      <div class="sheet-h"><h2>${E(tx("title"))}</h2><button type="button" class="btn ghost" data-dx aria-label="✕">✕</button></div>
      <p class="dsub">${E(tx("sub"))}</p>
      <div class="reclist">${list.map(f => row(f, "rec", "data-dgo")).join("")}</div>
      <button type="button" class="btn primary dok" data-dx>${E(t("obNext"))}</button></div>`;
    bg.addEventListener("click", e => {
      const b = e.target.closest && e.target.closest("[data-dgo]");
      if (b) { const f = ALL.find(x => x.k === b.dataset.dgo); closeSheet(); if (f) { track("dgo_" + f.k); go(f.go); } return; }
      if (e.target === bg || (e.target.closest && e.target.closest("[data-dx]"))) closeSheet();
    });
    document.body.appendChild(bg);
    return true;
  }
  window.twgDiscover = openSheet;                          // per riaprirla da un pulsante, se un giorno servirà
  let timer = 0;
  function maybeSheet() {
    if (S.sheet || timer || !onHome() || answered() < 5) return;
    timer = setTimeout(() => {
      timer = 0;
      if (S.sheet || !onHome() || busy() || answered() < 5) return;
      if (openSheet()) { S.sheet = Date.now(); save(); track("disc"); }
    }, 1200);
  }

  /* ---------- 2. la riga a fine sessione ---------- */
  function nextTip() {
    const list = feats().filter(f => !S.used[f.k] && (S.tip[f.k] || 0) < 3);
    return list.length ? list[0] : null;
  }
  if (typeof renderResult === "function") {
    const _rr = renderResult;
    renderResult = function () {
      let h = _rr.apply(this, arguments);
      try {
        if (typeof h !== "string" || h.indexOf("odres") > 0 || h.indexOf("dtip") > 0) return h;      // non sul risultato del test di livello
        const f = nextTip(); if (!f) return h;
        const i = h.lastIndexOf("</section>"); if (i < 0) return h;
        if (!renderResult._seen || renderResult._seen !== quiz) { renderResult._seen = quiz; S.tip[f.k] = (S.tip[f.k] || 0) + 1; save(); }
        h = h.slice(0, i) + `<div class="dtip"><h2 class="hsec">${E(tx("tip"))}</h2><div class="reclist">${row(f, "rec", "data-dtip")}</div></div>` + h.slice(i);
      } catch (e) {}
      return h;
    };
  }
  document.addEventListener("click", e => {
    const b = e.target && e.target.closest && e.target.closest("[data-dtip]"); if (!b) return;
    const f = ALL.find(x => x.k === b.dataset.dtip); if (!f) return;
    e.preventDefault(); track("tip_" + f.k); go(f.go);
  });

  /* ---------- quello che è già stato aperto non viene più proposto ---------- */
  let last = null;
  function seen() {
    try {
      if (typeof view !== "string" || view === last) return; last = view;
      const f = ALL.find(x => x.views.indexOf(view) >= 0);
      if (f && !S.used[f.k]) { S.used[f.k] = 1; save(); }
    } catch (e) {}
  }
  const _render = render;
  render = function () { const r = _render.apply(this, arguments); try { seen(); maybeSheet(); } catch (e) {} return r; };
  try { seen(); maybeSheet(); } catch (e) {}

  try {
    const st = document.createElement("style"); st.textContent = `
.dsheet .sheet-h{align-items:flex-start;gap:12px}.dsheet .sheet-h h2{margin:0;font:800 22px/1.2 Fraunces,Georgia,serif}
.dsheet .dsub{margin:-4px 0 14px;color:var(--muted)}
.dsheet .rec-tx>span{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.dsheet .dok{display:block;width:100%;margin-top:16px}
.dnum{flex:none;min-width:34px;padding:4px 9px;border-radius:999px;background:var(--accent-soft,#fbe9ee);color:var(--accent,#8c1d40);font:700 13px/1.3 inherit;font-family:inherit;text-align:center}
.dtip{margin-top:18px}.dtip .hsec{margin-bottom:10px}`;
    document.head.appendChild(st);
  } catch (e) {}
})();
