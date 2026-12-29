/* The Wine Goat — (1) misure d'uso anonime e (2) blocco a pagamento per livello.
   Caricato per ultimo, dopo lo script principale e onboard.js.

   (1) MISURE: sempre attive. Nessun cookie, nessun identificativo, nessun dato della persona: solo contatori
       (window.twgTrack → supabase/stats.sql).
       · evento "use": uno strumento aperto o portato a termine, seguito dal livello.
           app_3      l'app aperta (una volta al giorno per dispositivo)
           pods_3     la sezione podcast aperta (una volta al giorno)        pod_3      un episodio avviato
           pod_done_3 un episodio ascoltato fino alla fine                    film_3 / film_done_3: lo stesso per i film
           maps_3, atlas_3, flash_3, exam_3, open_3, notes_3 …: la sezione aperta (una volta al giorno)
           fc_3       una sessione di flashcard     openq_3  una domanda aperta     mock_3  una simulazione avviata
           s_practice_3, s_exam_3, s_open_3, s_map_3, s_sat_3, s_errors_3: una sessione di quel tipo conclusa
       · evento "wall": il blocco a pagamento, seguito dal tipo (q domande, o domande aperte, p podcast, f film,
           m simulazione, r risultato del test di livello, c scheda nel profilo o nel percorso guidato) e dal livello.
           view_q_3 mostrato    uniq_q_3 mostrato (una volta al giorno per dispositivo)    buy_q_3 clic su «sblocca»
           all_q_3  clic su «tutti i livelli»    later_q_3 «non ora»    bdx_q_3 «continua gratis con Bordeaux»

   (2) BLOCCO PER LIVELLO: attivo solo con TWG_CONFIG.paywall.on = true; finché manca, l'app si comporta come prima.
       TWG_CONFIG.paywall = { on:true, free:{q:50,open:1,pods:2,films:2,mock:10},
         products:{ l2:{months:3,amount:{eur:29,usd:29},price:{default:"29 €",en:"$29"},link:"https://buy.stripe.com/…"},
                    l3:{months:6,amount:{…},price:{…},link:"…"}, all:{months:12,amount:{…},price:{…},link:"…"} } }
       · Il prezzo scritto nell'app segue la valuta che mostrerà Stripe: euro nei paesi dell'euro, dollari altrove
         (amount). Se manca amount, o il fuso orario non si legge, vale l'etichetta per lingua (price).
       · Livello 1 (vini, spirits, sake, birra) e giochi: sempre gratis.
       · Altri livelli: gratis le prime free.q domande del livello (test di livello compreso), free.open domande
         aperte, free.pods podcast, free.films film e le prime free.mock domande di una simulazione; poi il blocco.
       · Ogni acquisto sblocca il suo livello (purchases.scope: l2, l3) oppure tutto (all o vuoto). */
(function () {
  "use strict";
  if (typeof render !== "function" || typeof wallOpen !== "function" || typeof T !== "object") return;

  const LS = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  };
  const own = n => Object.prototype.hasOwnProperty.call(window, n);
  const LV = LS.get("twg-level") || "3";                 // il livello è fisso per tutta la pagina: cambiarlo la ricarica
  const TAG = /^[a-z0-9]{1,3}$/.test(LV) ? LV : "3";
  const track = (ev, x) => { try { if (window.twgTrack) window.twgTrack(ev, x); } catch (e) {} };
  const today = () => new Date().toISOString().slice(0, 10);

  /* una volta al giorno per dispositivo: il promemoria resta sul dispositivo e non viene mai inviato */
  let SEEN = (() => { try { const x = JSON.parse(LS.get("twg-use") || "null"); if (x && x.d === today() && x.k) return x; } catch (e) {} return { d: today(), k: {} }; })();
  function firstToday(key) {
    const d = today(); if (SEEN.d !== d) SEEN = { d, k: {} };
    if (SEEN.k[key]) return false;
    SEEN.k[key] = 1; LS.set("twg-use", JSON.stringify(SEEN)); return true;
  }
  const use = (name, id) => { if (firstToday("u:" + name + (id == null ? "" : ":" + id))) track("use", name + "_" + TAG); };
  const count = name => track("use", name + "_" + TAG);
  const wallEv = (what, kind) => track("wall", what + "_" + String(kind || "q").slice(0, 1) + "_" + TAG);
  const wallSeen = kind => { wallEv("view", kind); if (firstToday("w:" + kind)) wallEv("uniq", kind); };

  /* ============================== (2) blocco per livello ============================== */
  const CFG = (window.TWG_CONFIG && window.TWG_CONFIG.paywall) || null;
  let NEW = false;
  try { NEW = !!(CFG && CFG.on && CFG.products) && levelPaywall(); } catch (e) { NEW = false; }

  function levelPaywall() {
    const PROD = CFG.products;
    const NAT = typeof NATIVE !== "undefined" && !!NATIVE;                    // nelle app iOS/Android resta l'acquisto unico dello store
    const FREELV = /^(1|s1|k1|b1)$/.test(LV);
    const SCOPE = { "2": "l2", s2: "l2", "3": "l3", s3: "l3" }[LV] || "all"; // l'accesso che copre questo livello
    const sellable = k => !!(PROD[k] && PROD[k].link && /^https:\/\/buy\.stripe\.com\//.test(PROD[k].link));
    if (!NAT && !sellable("all")) return false;                               // senza link funzionanti non si cambia niente
    const MAIN = !NAT && SCOPE !== "all" && sellable(SCOPE) ? SCOPE : "all";
    const FREE = Object.assign({ q: 50, open: 1, pods: 2, films: 2, mock: 10 }, CFG.free || {});

    /* --- testi nuovi: italiano, francese, inglese, spagnolo (le altre lingue leggono l'inglese, come il resto del blocco) --- */
    const TX = {
      it: { pwUnlock: "Sblocca il {l} · {p}", pwAll: "Oppure tutti i livelli per 12 mesi · {p}", pwList: "Tutte le {n} domande · simulazioni d'esame complete con punteggio", pwLock: "Hai finito le domande gratuite del {l}.", pwOn: "Attivo fino al {d}", pwKeep: "Per ritrovarlo su altri dispositivi, crea il profilo con l'e-mail del pagamento.", pwDone: "{l} sbloccato 🎉 Buono studio!" },
      fr: { pwUnlock: "Débloquer le {l} · {p}", pwAll: "Ou tous les niveaux pendant 12 mois · {p}", pwList: "Les {n} questions · examens blancs complets avec score", pwLock: "Vous avez terminé les questions gratuites du {l}.", pwOn: "Actif jusqu'au {d}", pwKeep: "Pour le retrouver sur vos autres appareils, créez votre profil avec l'e-mail du paiement.", pwDone: "{l} débloqué 🎉 Bonnes révisions !" },
      en: { pwUnlock: "Unlock {l} · {p}", pwAll: "Or all levels for 12 months · {p}", pwList: "All {n} questions · full mock exams with your score", pwLock: "You've finished the free questions for {l}.", pwOn: "Active until {d}", pwKeep: "To have it on your other devices too, create your profile with the email you paid with.", pwDone: "{l} unlocked 🎉 Happy studying!" },
      es: { pwUnlock: "Desbloquear el {l} · {p}", pwAll: "O todos los niveles durante 12 meses · {p}", pwList: "Las {n} preguntas · simulacros completos con puntuación", pwLock: "Has terminado las preguntas gratuitas del {l}.", pwOn: "Activo hasta el {d}", pwKeep: "Para tenerlo también en tus otros dispositivos, crea tu perfil con el correo del pago.", pwDone: "{l} desbloqueado 🎉 ¡Buen estudio!" },
    };
    TX["es-ar"] = TX.es;
    const pw = k => (TX[lang] && TX[lang][k]) || TX.en[k];
    const E = s => esc(String(s == null ? "" : s));

    /* Il prezzo come lo mostrerà Stripe: i link hanno un prezzo in euro e uno in dollari, e Stripe sceglie dal paese di chi
       paga (euro nei paesi dell'euro, dollari negli altri). Qui il paese si ricava dal fuso orario del dispositivo: resta
       sul dispositivo, non viene inviato. La cifra è scritta come si usa nella lingua dell'app (29 €, €29, US$ 29…). */
    const EUROTZ = /^(Europe\/(Vienna|Brussels|Sofia|Zagreb|Nicosia|Tallinn|Helsinki|Mariehamn|Paris|Berlin|Busingen|Athens|Dublin|Rome|Riga|Vilnius|Luxembourg|Malta|Amsterdam|Lisbon|Bratislava|Ljubljana|Madrid|Andorra|Monaco|San_Marino|Vatican|Podgorica)|Asia\/(Nicosia|Famagusta)|Atlantic\/(Madeira|Azores|Canary)|Africa\/Ceuta|America\/(Guadeloupe|Martinique|Cayenne|St_Barthelemy|Marigot|Miquelon)|Indian\/(Reunion|Mayotte))$/;
    const CUR = (() => { try { const z = Intl.DateTimeFormat().resolvedOptions().timeZone; if (z) return EUROTZ.test(z) ? "eur" : "usd"; } catch (e) {} return ""; })();
    const money = (n, cur) => {
      try { return new Intl.NumberFormat({ pt: "pt-PT", es: "es-ES" }[lang] || lang, { style: "currency", currency: cur.toUpperCase(), minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(n); }
      catch (e) { return ""; }
    };
    const price = k => {
      if (NAT) return priceNow();
      const x = PROD[k] || {}, p = x.price || {};
      if (CUR && x.amount && typeof x.amount[CUR] === "number") { const s = money(x.amount[CUR], CUR); if (s) return s; }
      return p[lang] || p.default || "";
    };
    const months = k => (NAT ? 12 : (PROD[k] && PROD[k].months) || 12);
    const terms = k => String(t("wlTerms")).replace("12", String(months(k)));
    const lvLabel = () => ({ "2": t("lvL2"), "3": t("lvL3"), s2: t("lvL2") + " Spirits", s3: t("lvL3") + " Spirits" })[LV] || t("buyT");
    const nQ = () => { try { return new Intl.NumberFormat(lang, { useGrouping: "always" }).format(BANK.length); } catch (e) { try { return BANK.length.toLocaleString(lang); } catch (x) { return String(BANK.length); } } };
    const listFor = () => (LV === "3" || LV === "4" ? t("wlList") : pw("pwList").replace("{n}", nQ()));
    const button = k => (k === "all" ? t("wlGo").replace("{p}", price("all")) : pw("pwUnlock").replace("{l}", lvLabel()).replace("{p}", price(k)));
    const altBtn = attr => (MAIN !== "all" && sellable("all") ? `<button type="button" ${attr}>${E(pw("pwAll").replace("{p}", price("all")))}</button>` : "");

    /* --- le regole dell'assaggio --- */
    HOOK.q = 0; HOOK.d = 0;                               // niente attesa di 150 domande e 4 giorni
    GATE.freeCh = []; GATE.perCh = 1e9;                   // non più un tot per capitolo: un totale per livello (sotto)
    GATE.open = FREE.open; GATE.pods = FREE.pods; GATE.films = FREE.films; GATE.mock = FREE.mock;
    const doneHere = () => { let n = 0; try { for (const b of BANK) if (P.q[b.id]) n++; } catch (e) {} return n; };
    gQLocked = function (it) {
      try {
        if (!it || it.pick !== null || gOpen()) return false;
        if (!BY[it.id] || P.q[it.id]) return false;        // rivedere una domanda già fatta resta sempre gratis
        return doneHere() >= FREE.q;
      } catch (e) { return false; }
    };
    if (!NAT && sellable(MAIN)) { STR.link = PROD[MAIN].link; STR.price = { get default() { return price(MAIN); } }; }   // #go=buy dal sito

    /* --- a quale livello dà diritto ogni acquisto --- */
    const covers = sc => !sc || sc === "all" || sc === SCOPE;
    function applyScopes() {                               // PRO.until = fino a quando è aperto QUESTO livello
      try {
        if (!PRO || !PRO.sc) return;                       // acquisti senza livello (i primi, o dallo store): valgono per tutto
        let best = null;
        for (const k of Object.keys(PRO.sc)) if (covers(k) && PRO.sc[k] && (!best || new Date(PRO.sc[k]) > new Date(best))) best = PRO.sc[k];
        if (best) PRO.until = best; else delete PRO.until;
      } catch (e) {}
    }
    applyScopes();
    /* l'app chiama questo quando apre l'accesso con la ricevuta del pagamento (buyClaim, in index.html) */
    window.twgPaid = function () { try { applyScopes(); lsSet(PROK, JSON.stringify(PRO)); render(); } catch (e) {} };
    /* il messaggio dopo il pagamento: «Livello 2 sbloccato» per chi ha comprato un livello, «Accesso completo» per tutti i livelli */
    window.twgPaidText = function () {
      try { const full = !PRO.sc || (PRO.sc.all && new Date(PRO.sc.all) > new Date()); if (!full && gPro()) return pw("pwDone").replace("{l}", lvLabel()); } catch (e) {}
      return t("paidOk");
    };
    /* un accesso salvato sul dispositivo prima dei livelli: lo si rilegge dall'account, così vale per il livello giusto */
    if (PRO && PRO.until && !PRO.sc) setTimeout(() => { try { proRefresh(); } catch (e) {} }, 1800);
    proRefresh = async function () {
      const A = window.twgAccount; let ok = false;
      if (A && A.enabled() && A.signedIn()) {
        try {
          const sb = A.client(), was = proActive(); let rows = null;
          let r = await sb.from("purchases").select("expires_at,scope").eq("refunded", false);
          if (r.error) { r = await sb.from("purchases").select("expires_at").eq("refunded", false); }
          if (!r.error) rows = r.data || [];
          if (rows) {
            const sc = {};
            for (const x of rows) { const k = x.scope || "all"; if (x.expires_at && (!sc[k] || new Date(x.expires_at) > new Date(sc[k]))) sc[k] = x.expires_at; }
            PRO = { chk: Date.now(), sc }; applyScopes(); lsSet(PROK, JSON.stringify(PRO));
            if (was !== proActive()) render();
            ok = proActive();
          }
        } catch (e) { ok = false; }
      }
      if (ok) { try { wallClose(); resumeAfterPay(); } catch (e) {} }            // dopo il pagamento si riparte da dove ci si era fermati
      if (!ok && NAT && typeof IAP !== "undefined" && IAP) { try { ok = iapApply((await IAP.getCustomerInfo()).customerInfo); } catch (e) {} }
      return ok;
    };

    function buy(k, kind, c) {
      if (!NAT) { if (!sellable(k)) { buyBanner(t("buySoon")); return; } STR.link = PROD[k].link; }
      LS.set(RESK, JSON.stringify({ k: kind === "m" || kind === "o" || kind === "p" ? kind : "q", c: c || null, t: Date.now() }));
      buyGo();
    }

    /* --- il blocco --- */
    wallOpen = function (kind, ctx) {
      ctx = ctx || {};
      if (gOpen() || document.getElementById("twgwall")) return;
      try { if (kind === "q" && quiz && quiz.mode === "exam") kind = "m"; } catch (e) {}
      let st = 0; try { st = duoStreak(); } catch (e) {}
      const done = Object.keys(P.q || {}).length;
      let h = "", p = "";
      if (kind === "q" && ctx.c) { const tot = BANK.filter(b => b.c === ctx.c).length, left = Math.max(0, tot - gDoneInCh(ctx.c)); h = t("wlQT").replace("{c}", chName(ctx.c)); p = t("wlQP").replace("{r}", left); }
      else { const K = { o: ["wlOT", "wlOP"], p: ["wlPT", "wlPP"], f: ["wlFT", "wlFP"], m: ["wlMT", "wlMP"] }[kind] || ["wlMT", "wlMP"]; h = t(K[0]); p = t(K[1]); }
      const chips = [st > 1 ? t("wlStreak").replace("{s}", st) : "", done ? t("wlDone").replace("{n}", done) : ""].filter(Boolean).map(x => `<span>${E(x)}</span>`).join("");
      const bg = document.createElement("div"); bg.id = "twgwall"; bg.setAttribute("role", "dialog"); bg.setAttribute("aria-modal", "true");
      bg.innerHTML = `<div class="wlbox"><div class="wlgoat">${typeof goat === "function" ? goat("g12", "md") : "🍷"}</div>
        ${chips ? `<div class="wlchips">${chips}</div>` : ""}
        <h2>${E(h)}</h2><p>${E(p)}</p>
        <p class="wllist">${E(listFor())}</p>
        <button type="button" class="buygo" data-wlbuy>${E(button(MAIN))}</button>
        <small>${E(terms(MAIN))} · 🔒 ${payBrand()}</small>
        <div class="wlalt">${altBtn("data-wlall")}${NAT ? `<button type="button" data-wlrestore>${E(t("iapRestore"))}</button>` : ""}<button type="button" data-wlx>${E(t("wlLater"))}</button></div></div>`;
      bg.addEventListener("click", e => {
        if (e.target === bg || e.target.closest("[data-wlx]")) { wallClose(); return; }
        if (e.target.closest("[data-wlbuy]")) { buy(MAIN, kind, ctx.c); return; }
        if (e.target.closest("[data-wlall]")) buy("all", kind, ctx.c);
      });
      document.body.appendChild(bg); requestAnimationFrame(() => bg.classList.add("on"));
    };

    /* la scheda che resta al posto della domanda bloccata: non parla più di «questo capitolo» */
    { const _rq = renderQ; renderQ = function () { let h = _rq.apply(this, arguments);
        try { if (typeof h === "string" && h.indexOf("wllock") > 0) h = h.replace(E(t("wlLockC")), E(pw("pwLock").replace("{l}", lvLabel()))); } catch (e) {}
        return h; }; }

    /* --- l'offerta fuori dal blocco: risultato del test di livello, percorso guidato, profilo --- */
    function examDays() { try { const ex = prExamISO(); if (!ex) return null; const d = Math.round((new Date(ex + "T12:00") - new Date(dayKey(Date.now()) + "T12:00")) / 864e5); return isFinite(d) ? d : null; } catch (e) { return null; } }
    function offerHTML(where) {
      const d = examDays();
      const exam = d != null && d >= 0
        ? `<p class="pwexam">📅 ${E(d === 0 ? t("prExamToday") : t("prExamIn").replace("{n}", d))}</p>`
        : where === "r" ? `<label class="pwdate"><span>${E(t("obDateQ"))}</span><input type="date" data-pwexam min="${today()}"></label>` : "";
      return `<div class="buyc pwoffer"><div class="buyh"><span class="buyic">🍷</span><b>${E(MAIN === "all" ? t("buyT") : lvLabel() + " · " + t("buyT"))}</b></div>
        ${exam}<p>${E(listFor())}</p>
        <button type="button" class="buygo" data-pwbuy="${MAIN}" data-pwat="${where}">${E(button(MAIN))}</button>
        <small>${E(terms(MAIN))} · 🔒 ${payBrand()}</small>${altBtn(`class="pwalt" data-pwbuy="all" data-pwat="${where}"`)}</div>`;
    }
    const SHOWN = {};
    const shown = where => { if (!SHOWN[where]) { SHOWN[where] = 1; wallSeen(where); } };

    /* sul risultato del test di livello, prima che venga chiesto l'account */
    { const _rr = renderResult; renderResult = function () { let h = _rr.apply(this, arguments);
        try { if (typeof h === "string" && !FREELV && !gOpen() && h.indexOf("odres") > 0) { const i = h.indexOf('<div class="odcta">'); if (i > 0) { h = h.slice(0, i) + offerHTML("r") + h.slice(i); shown("r"); } } } catch (e) {}
        return h; }; }

    /* nel profilo e alla fine del percorso guidato (dove oggi resta solo il titolo, senza pulsante) */
    { const _bc = buyCard; buyCard = function () {
        try {
          if (gPro()) {
            const full = !PRO.sc || Object.keys(PRO.sc).some(k => (k === "all") && new Date(PRO.sc[k]) > new Date());
            // accesso aperto con la ricevuta, senza account: nessuna finestra, solo una riga dentro la scheda
            const A = window.twgAccount, note = PRO.dev && A && A.enabled() && !A.signedIn() ? `<small class="pwkeep">${E(pw("pwKeep"))}</small>` : "";
            const withNote = h => (note && typeof h === "string" ? h.replace(/<\/p><\/div><\/div>\s*$/, `</p>${note}</div></div>`) : h);
            if (full) return withNote(_bc.apply(this, arguments));
            let d = PRO.until; try { d = new Date(PRO.until).toLocaleDateString(lang, { day: "numeric", month: "long", year: "numeric" }); } catch (e) {}
            return withNote(`<div class="buyc on"><span class="buyic">🏆</span><div><b>${E(lvLabel())}</b><p>${E(pw("pwOn").replace("{d}", d))}</p></div></div>`);
          }
          if (FREELV) return "";
          shown("c"); return offerHTML("c");
        } catch (e) { return ""; } }; }

    document.addEventListener("click", e => {
      const b = e.target && e.target.closest && e.target.closest("[data-pwbuy]"); if (!b) return;
      e.preventDefault(); e.stopPropagation();
      const k = b.dataset.pwbuy === "all" ? "all" : MAIN, at = b.dataset.pwat || "c";
      wallEv(k === "all" && MAIN !== "all" ? "all" : "buy", at); buy(k, "q", null);
    }, true);
    document.addEventListener("change", e => {
      const i = e.target && e.target.matches && e.target.matches("[data-pwexam]") ? e.target : null; if (!i) return;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(i.value)) return;
      try { PR.exam = i.value; prSave(); render(); } catch (x) {}
    });

    try { const st = document.createElement("style"); st.textContent = `
.buyc.on .pwkeep{display:block;margin-top:8px;font-size:13.5px;line-height:1.4;opacity:.92}
.pwoffer{text-align:left}.pwoffer .pwexam{margin:10px 0 0;font-weight:700;color:#fff}
.pwoffer .pwdate{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin:10px 0 0;font-weight:600;color:#fff}
.pwoffer .pwdate input{flex:1 1 150px;min-height:44px;padding:8px 12px;border:0;border-radius:12px;font:inherit;color:#2b1a20;background:#fff}
.pwoffer .pwalt{display:block;width:100%;margin-top:10px;padding:8px;border:0;background:none;color:#fff;font:600 14.5px/1.3 inherit;font-family:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer;opacity:.9}
.pwoffer .pwalt:focus-visible,.pwoffer .pwdate input:focus-visible{outline:3px solid #f3d58c;outline-offset:2px}
.odres .pwoffer{margin:16px 0}
`; document.head.appendChild(st); } catch (e) {}
    return true;
  }

  /* ============================== (1) misure ============================== */
  /* il blocco: quante volte compare e che cosa si tocca */
  { const _w = wallOpen; wallOpen = function (kind) {
      const had = !!document.getElementById("twgwall");
      const r = _w.apply(this, arguments);
      try {
        const el = document.getElementById("twgwall");
        if (!had && el) {
          let k = String(kind || "q").slice(0, 1);
          try { if (NEW && k === "q" && quiz && quiz.mode === "exam") k = "m"; } catch (e) {}
          wallSeen(k);
          el.addEventListener("click", e => {
            const x = e.target;
            if (x.closest("[data-wlbuy]")) wallEv("buy", k);
            else if (x.closest("[data-wlall]")) wallEv("all", k);
            else if (x.closest("[data-wlbdx]")) wallEv("bdx", k);
            else if (x === el || x.closest("[data-wlx]")) wallEv("later", k);
          }, true);
        }
      } catch (e) {}
      return r; };
    window.twgWall = wallOpen; }

  /* le sezioni aperte e le sessioni concluse */
  const SECTION = { pods: "pods", pod: "pods", films: "films", film: "films", maps: "maps", atlas: "atlas", flash: "flash", exam: "exam", open: "open",
    notes: "notes", schemi: "schemi", grapes: "grapes", sat: "sat", traps: "traps", path: "path", errors: "errors", match: "match", plan: "plan",
    school: "school", l2les: "lessons", l2match: "match", wd: "detective", g_gp: "games", play: "play", cellar: "cellar" };
  let lastView = null, lastS = -1;
  function observe() {
    try { if (typeof view === "string" && view !== lastView) { lastView = view; const s = SECTION[view]; if (s) use(s); } } catch (e) {}
    try {
      const S = (P && P.s) || [];
      if (lastS < 0 || S.length < lastS) lastS = S.length;
      else if (S.length > lastS) {
        for (let i = lastS; i < S.length; i++) { const x = S[i]; if (x && typeof x.m === "string" && /^[a-z0-9]{1,10}$/.test(x.m) && Date.now() - (+x.t || 0) < 120000) count("s_" + x.m); }
        lastS = S.length;
      }
    } catch (e) {}
  }
  { const _r = render; render = function () { const out = _r.apply(this, arguments); observe(); return out; }; }
  use("app"); observe();

  /* podcast: avviati e ascoltati fino in fondo */
  if (own("pdPlay") && typeof pdCur === "function") { const _p = pdPlay; pdPlay = function () {
      const r = _p.apply(this, arguments);
      try { const p = pdCur(); if (p && !document.getElementById("twgwall")) use("pod", p.id); } catch (e) {}
      return r; }; }
  if (own("pdSave")) { const _s = pdSave; pdSave = function (id, patch) {
      try { if (patch && patch.done) count("pod_done"); } catch (e) {}
      return _s.apply(this, arguments); }; }

  /* film: avviati e visti fino in fondo */
  if (own("flOpen")) { const _o = flOpen; flOpen = function (i) {
      const r = _o.apply(this, arguments);
      try { if (view === "film" && FL && String(FL.f) === String(i)) use("film", i); } catch (e) {}
      return r; }; }
  if (own("flStep")) { const _s = flStep; flStep = function () {
      let was = false; try { was = !!(FL && FL.end); } catch (e) {}
      const r = _s.apply(this, arguments);
      try { if (!was && FL && FL.end) count("film_done"); } catch (e) {}
      return r; }; }

  /* simulazioni avviate, flashcard, domande aperte */
  if (own("mkStart")) { const _m = mkStart; mkStart = function () {
      const r = _m.apply(this, arguments);
      try { if (typeof MK !== "undefined" && MK) count("mock"); } catch (e) {}
      return r; }; }
  if (own("startQuiz")) { const _q = startQuiz; startQuiz = function (ids, mode) {
      try { if (mode === "exam" && ids && ids.length) count("mock"); } catch (e) {}
      return _q.apply(this, arguments); }; }
  if (own("fcStart")) { const _f = fcStart; fcStart = function () { try { use("fc"); } catch (e) {} return _f.apply(this, arguments); }; }
  if (own("openQ")) { const _o = openQ; openQ = function (id) {
      const r = _o.apply(this, arguments);
      try { if (typeof oq !== "undefined" && oq === id && !document.getElementById("twgwall")) use("openq", id); } catch (e) {}
      return r; }; }
})();
