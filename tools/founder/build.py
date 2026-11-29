#!/usr/bin/env python3
"""Founder page ("Why The Wine Goat"), editorial layout: every block is text + a tidy photo wall with a caption under each photo.
Run from the repository root: python3 /home/claude/founder/gen2.py"""
import json, os, re, shutil, html, sys, collections
from PIL import Image, ImageOps
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from content import T
from manifest3 import P
from captions import C
assert len(C) == len(P)
P = [(f, g, c) for (f, g, _, _), c in zip(P, C)]
SITE = "https://thewinegoat.com"; A = "/mnt/user-data/attachments/3f268032-b4c3-5225-a7f8-c79dc4579a8b/"
e = lambda s: html.escape(s, quote=True)

# ---- photos (EXIF stripped) ----
shutil.rmtree("img/founder", ignore_errors=True); os.makedirs("img/founder")
CROPS = {"25b22e63-image.jpg": (0.20, 0.07, 0.87, 0.70)}   # tighter crops (fractions of width/height): left, top, right, bottom
ME = set("b6451072 bbc64696 55b13995 c2c259a1 805e1138 39e489a9 89de2b93 1dda0135 7a1e2c63 f9d855a0 d731a5d2 ec1ef1c6 c8e8a280 e88707f8 e70bb050 0dbc7e0e 8e509e24 e4ecc515 4eb82cc2 993fe5b7 072f4ff5 0746e745 05b26399 chemalbec edceffec 8217de33 d3de5259 64fea97f".split())   # photos with the founder (or her dogs as the subject): shown larger
STAR = set("89de2b93 072f4ff5 ec1ef1c6 e88707f8 0dbc7e0e 8e509e24 e4ecc515 edceffec 993fe5b7 39e489a9 bbc64696 8217de33".split())   # one lead photo per place: shown first and much larger
BY = collections.OrderedDict(); cnt = collections.Counter()
for f, g, c in P:
    cnt[g] += 1; name = f"{g}-{cnt[g]:02d}"
    im = ImageOps.exif_transpose(Image.open(os.path.join(A, f))).convert("RGB")
    if f in CROPS:
        x0, y0, x1, y1 = CROPS[f]; im = im.crop((int(im.width * x0), int(im.height * y0), int(im.width * x1), int(im.height * y1)))
    for w, suf in ((1400, ""), (640, "-s")):
        x = im.copy(); x.thumbnail((w, w)); x.save(f"img/founder/{name}{suf}.webp", "WEBP", quality=76, method=6)
    if g == "hero":
        W, H = im.size; im.crop((0, int(H * .30), W, int(H * .30) + int(W * 630 / 1200))).resize((1200, 630)).save("img/founder/og-founder.jpg", quality=82)
    BY.setdefault(g, []).append(dict(star=any(k in f for k in STAR), me=any(k in f for k in ME), file=name, en=f'{c[0]}. {c[1]}', it=f'{c[2]}. {c[3]}', pl=dict(en=c[0], it=c[2]), tx=dict(en=c[1], it=c[3]), w=im.width, h=im.height))

# ---- extra text ----
X = {"en": dict(
  dogs=["My other great passion is animals. My dogs come with me almost everywhere. That is why you will see them in so many of these photos: waiting by a barrel, sniffing a tasting table, posing in front of a row of bottles. Wineries are usually happy to welcome them, and they have become part of every visit.",
        "I found Nala, my bigger dog, in Morocco, and she has since come with me to the vineyards of California. Peppino, the small one, flew with me all the way to Mendoza. They have visited more wineries than many wine lovers.",
        "If you wonder why the mascot of this project is a goat, now you know: a good study companion should be curious, stubborn and happy to climb any slope."],
  ch={"italia": ("Italy, where it all began", ""), "paris": ("Paris", ""), "champagne": ("Champagne, and English sparkling", ""),
      "douro": ("Douro Valley, Portugal", "Steep schist terraces above the river: the home of Port. Standing on those slopes explains the wine better than any map."),
      "madeira": ("Madeira", "An island in the Atlantic and a wine that is heated and aged for years. I visited the lodges and tasted it from the driest style to the sweetest."),
      "canarie": ("Canary Islands", "Lanzarote, Fuerteventura and Tenerife. On Lanzarote each vine grows in its own hollow of black volcanic ash: a technique you have to see to believe."),
      "spagna": ("Spain: Jerez and Mallorca", "Sherry in the town where it is made, during the Feria, and tastings among the vineyards of Mallorca, dogs included."),
      "sicilia": ("Sicily", "The vineyards on the slopes of Etna, where altitude and volcanic soil give wines unlike anything else in the south."),
      "bulgaria": ("Bulgaria", "The region of Melnik and its native grapes, which you will hardly find anywhere else."),
      "hungary": ("Hungary", "Tokaj and its Eszencia, so sweet and concentrated that it is served by the spoon."),
      "grecia": ("Greece", "Tastings on Zakynthos, Corfu and Kefalonia, as well as Santorini and Crete. On Zakynthos the local white is Verdea."),
      "marocco": ("Morocco", "A tasting among the argan trees. Morocco is also where I found Nala."),
      "california": ("California, with Nala", ""), "argentina": ("Argentina, with Peppino", "")},
  creds_h="Trained in wine, and in how to study", road="So I kept travelling. From the terraces of the Douro to the black ash of Lanzarote, from a spoonful of Tokaji Eszencia to a family stall in a Bulgarian village: here are some of the places that taught me the most.", diary="My wine travel diary", diary_p="Tap a photo to see it larger.", scroll="Read the story"),
 "it": dict(
  dogs=["L'altra mia grande passione sono gli animali. I miei cani vengono con me quasi ovunque. Per questo li vedrai in tante di queste foto: in attesa accanto a una botte, con il naso su un tavolo di degustazione, in posa davanti a una fila di bottiglie. Le cantine di solito li accolgono volentieri, e ormai fanno parte di ogni visita.",
        "Nala, la più grande, l'ho trovata in Marocco, e da allora è venuta con me tra le vigne della California. Peppino, il piccolo, ha volato con me fino a Mendoza. Hanno visitato più cantine di tanti appassionati di vino.",
        "Se ti chiedi perché la mascotte di questo progetto sia una capra, ora lo sai: un buon compagno di studio deve essere curioso, testardo e felice di arrampicarsi su qualsiasi pendio."],
  ch={"italia": ("Italia, dove tutto è cominciato", ""), "paris": ("Parigi", ""), "champagne": ("Champagne, e gli spumanti inglesi", ""),
      "douro": ("Valle del Douro, Portogallo", "Ripide terrazze di scisto sopra il fiume: la casa del Porto. Stare su quei pendii spiega il vino meglio di qualsiasi mappa."),
      "madeira": ("Madeira", "Un'isola nell'Atlantico e un vino che viene riscaldato e invecchiato per anni. Ho visitato le cantine e l'ho degustato dallo stile più secco al più dolce."),
      "canarie": ("Isole Canarie", "Lanzarote, Fuerteventura e Tenerife. A Lanzarote ogni vite cresce nella sua conca di cenere vulcanica nera: una tecnica che bisogna vedere per crederci."),
      "spagna": ("Spagna: Jerez e Maiorca", "Lo Sherry nella città dove nasce, durante la Feria, e le degustazioni tra le vigne di Maiorca, cani compresi."),
      "sicilia": ("Sicilia", "Le vigne sulle pendici dell'Etna, dove l'altitudine e il suolo vulcanico danno vini diversi da tutto il resto del sud."),
      "bulgaria": ("Bulgaria", "La regione di Melnik e i suoi vitigni autoctoni, che difficilmente troverai altrove."),
      "hungary": ("Ungheria", "Il Tokaj e la sua Eszencia, così dolce e concentrata da essere servita al cucchiaio."),
      "grecia": ("Grecia", "Degustazioni a Zante, Corfù e Cefalonia, oltre che a Santorini e Creta. A Zante il bianco locale è la Verdea."),
      "marocco": ("Marocco", "Una degustazione tra gli alberi di argan. Il Marocco è anche il posto dove ho trovato Nala."),
      "california": ("California, con Nala", ""), "argentina": ("Argentina, con Peppino", "")},
  creds_h="Formata sul vino, e sul metodo di studio", road="Così ho continuato a viaggiare. Dalle terrazze del Douro alla cenere nera di Lanzarote, da un cucchiaio di Tokaji Eszencia a un banco di famiglia in un villaggio bulgaro: ecco alcuni dei luoghi che mi hanno insegnato di più.", diary="Il mio diario di viaggio nel vino", diary_p="Tocca una foto per vederla più grande.", scroll="Leggi la storia")}

def size(m, w):
    r = w / max(m["w"], m["h"]); return round(m["w"] * r), round(m["h"] * r)

def img(m, lang, eager=False, sizes="(max-width:700px) 46vw, 300px"):
    w1, h1 = size(m, 1400); w2, h2 = size(m, 640)
    load = 'fetchpriority="high" decoding="async"' if eager else 'loading="lazy" decoding="async"'
    return (f'<img src="/img/founder/{m["file"]}-s.webp" srcset="/img/founder/{m["file"]}-s.webp {w2}w, /img/founder/{m["file"]}.webp {w1}w" '
            f'sizes="{sizes}" width="{w2}" height="{h2}" alt="{e(m[lang])}" {load}>')

def rows_of(items, target):
    """Split photos into rows whose summed aspect ratios are as even as possible (every row fills its width exactly)."""
    ars = [m["w"] / m["h"] for m in items]; n = len(ars); tot = sum(ars)
    if not n: return []
    k = max(1, min(n, round(tot / target + 0.25)))
    INF = 1e9; best = [[INF] * (k + 1) for _ in range(n + 1)]; cut = [[0] * (k + 1) for _ in range(n + 1)]; best[0][0] = 0
    pre = [0]
    for a in ars: pre.append(pre[-1] + a)
    for i in range(1, n + 1):
        for j in range(1, min(i, k) + 1):
            for c in range(j - 1, i):
                v = max(best[c][j - 1], abs((pre[i] - pre[c]) - tot / k))
                if v < best[i][j]: best[i][j] = v; cut[i][j] = c
    out = []; i = n; j = k
    while j > 0:
        c = cut[i][j]; out.append(items[c:i]); i = c; j -= 1
    return out[::-1]

def strip(g, lang, L):
    """A place as one still composition (no carousel): the lead photo large on one side, the others in rows that fill the rest,
    every photo in its own proportions; one caption line under it."""
    items = sorted(BY[g], key=lambda m: (not m["star"], not m["me"])); places = []
    for m in items:
        if m["pl"][lang] not in places: places.append(m["pl"][lang])
    tile = lambda m, sz="(max-width:700px) 46vw, 300px": f'<button type="button" class="zoom" style="--ar:{m["w"] / m["h"]:.3f}" data-full="/img/founder/{m["file"]}.webp" data-cap="{e(m[lang])}" aria-label="{e(L["photo_of"] + ": " + m[lang])}">{img(m, lang, sizes=sz)}</button>'
    rows = lambda its, t: "".join('<div class="prow">' + "".join(tile(m) for m in r) + '</div>' for r in rows_of(its, t))
    lead = items[0] if items[0]["star"] else None; rest = items[1:] if lead else items
    if lead and rest:
        inner = f'<div class="comp"><div class="lead">{tile(lead, "(max-width:900px) 92vw, 500px")}</div><div class="rest">{rows(rest, 2.3)}</div></div>'
    elif lead: inner = f'<div class="comp one"><div class="lead">{tile(lead, "(max-width:900px) 92vw, 500px")}</div></div>'
    else: inner = f'<div class="rest">{rows(rest, 3.4)}</div>'
    return f'<figure class="strip"><div class="in">{inner}<figcaption>{e(", ".join(places))}</figcaption></div></figure>'

def chapter(h, ps, g, lang, L, extra="", h_tag="h2", cls=""):
    return (f'<section class="chap {cls}" id="{g}"><div class="col"><{h_tag}>{e(h)}</{h_tag}>' + "".join(f"<p>{e(p)}</p>" for p in ps if p) + extra + '</div>'
            + (strip(g, lang, L) if g in BY else "") + '</section>')

CSS = r"""<style id="founder-css">
.fdr{--wine:#8c1d40;--deep:#3f0b1e;--gold:#c79a3a;--paper:#fbf7f1;--ink:#2a1b20;--mut:#6a565c;--line:#e6d9cc;overflow-x:clip}
.fdr h1,.fdr h2,.fdr h3,.fdr blockquote{font-family:Fraunces,Georgia,serif;font-weight:800;letter-spacing:-.015em;color:var(--deep)}
.fdr .in{max-width:1180px;margin:0 auto;padding:0 28px;box-sizing:border-box}
.fhero{position:relative;overflow:hidden;padding:24px 0 84px}
.fhero .in{position:relative;z-index:1;display:grid;grid-template-columns:minmax(0,11fr) minmax(0,9fr);gap:64px;align-items:end}
.fdr h1{font-size:clamp(40px,6.1vw,88px);line-height:.96;margin:0 0 28px}
.fdr h1 span{display:block;color:var(--wine);white-space:nowrap}
.lede{font-size:clamp(19px,1.9vw,23px);line-height:1.55;color:var(--ink);max-width:34em;margin:0 0 18px}
.sign{font-family:Fraunces,Georgia,serif;font-style:italic;color:var(--wine);font-size:19px;margin:0}
.hpic{margin:0;position:relative}
.hpic .frame{aspect-ratio:4/5;border-radius:320px 320px 4px 4px;overflow:hidden;box-shadow:0 60px 90px -50px rgba(63,11,30,.7)}
.hpic .frame img{width:100%;height:100%;object-fit:cover;object-position:50% 38%;display:block}
.hpic:before{content:"";position:absolute;inset:-16px -16px 16px 16px;border:1px solid var(--gold);border-radius:320px 320px 4px 4px;pointer-events:none}
.fizz{position:absolute;inset:0;pointer-events:none;z-index:0}
.fizz i{position:absolute;bottom:-30px;border-radius:50%;border:1.5px solid rgba(199,154,58,.75);background:radial-gradient(circle at 30% 28%,rgba(255,255,255,.95) 0 14%,rgba(255,255,255,.15) 38%,rgba(199,154,58,.2) 100%);animation:fizz linear infinite;opacity:0}
@keyframes fizz{0%{transform:translate(0,0) scale(.6);opacity:0}8%{opacity:.9}50%{transform:translate(var(--sw),-55vh) scale(1)}92%{opacity:.7}100%{transform:translate(0,-110vh) scale(1.1);opacity:0}}
.creds{background:var(--deep);color:#f6ebe4;padding:76px 0 84px}
.creds h2{color:#fff;font-size:clamp(30px,3.6vw,46px);line-height:1.08;margin:0 0 34px;max-width:16em}
.creds .cols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px 64px;margin:0 0 46px}
.creds h3{font-family:inherit;font-weight:600;letter-spacing:0;color:var(--gold);font-size:15px;margin:0 0 6px}
.creds ul{list-style:none;margin:0;padding:0}
.creds li{padding:13px 0;border-top:1px solid rgba(255,255,255,.16);font-size:17px;line-height:1.45;display:flex;justify-content:space-between;gap:18px}
.creds li span{color:#d9c3ba;text-align:right;flex:none;max-width:48%}
.dips{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;align-items:center}
.dips .zoom{display:block;padding:0;border:0;background:#fff;cursor:zoom-in;border-radius:3px;overflow:hidden;box-shadow:0 22px 40px -22px rgba(0,0,0,.7);transform:rotate(var(--r,0deg));transition:transform .25s}
.dips .zoom:nth-child(odd){--r:-1.2deg}.dips .zoom:nth-child(even){--r:1deg}
.dips .zoom:hover,.dips .zoom:focus-visible{transform:rotate(0) scale(1.03)}
.dips img{display:block;width:100%;height:auto}
.chap{padding:92px 0 0}
.chap .col{max-width:660px;margin:0 auto 0 0;padding:0 28px;box-sizing:border-box;margin-left:max(0px,calc((100vw - 1180px)/2))}
.chap h2{font-size:clamp(34px,4.6vw,62px);line-height:1;margin:0 0 24px}
.chap h3{font-size:clamp(30px,3.8vw,50px);line-height:1;margin:0 0 14px;color:var(--wine)}
.chap p{font-size:19px;line-height:1.7;color:var(--ink);margin:0 0 16px}
.chap.place p{color:var(--mut);font-size:18px}
.chap blockquote{margin:34px 0 0;padding:0 0 0 26px;border-left:3px solid var(--gold);font-weight:600;font-size:clamp(23px,2.6vw,31px);line-height:1.3;color:var(--wine)}
.strip{margin:34px 0 0;padding-left:max(28px,calc((100vw - 1180px)/2 + 28px))}
.reel{list-style:none;margin:0;padding:0 28px 0 0;display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x proximity;scrollbar-width:none;--h:clamp(280px,42vw,470px)}
.reel::-webkit-scrollbar{display:none}
.reel:focus-visible{outline:2px solid var(--gold);outline-offset:6px}
.reel{align-items:flex-end}
.reel li{flex:none;scroll-snap-align:start;height:var(--h);aspect-ratio:var(--ar)}
.reel li.star{--h:clamp(400px,62vw,680px)}
.reel li.star .zoom{box-shadow:0 40px 60px -40px rgba(63,11,30,.65)}
.reel .zoom{display:block;width:calc(var(--h)*var(--ar));height:var(--h);padding:0;border:0;background:#efe6dc;cursor:zoom-in;border-radius:4px;overflow:hidden}
.reel img{display:block;width:100%;height:100%;object-fit:cover}
.reel .zoom:focus-visible{outline:3px solid var(--gold);outline-offset:-3px}
.strip figcaption{display:flex;justify-content:space-between;align-items:center;gap:16px;margin:14px 0 0;padding-right:max(28px,calc((100vw - 1180px)/2 + 28px));font-family:Fraunces,Georgia,serif;font-style:italic;font-size:17px;color:var(--mut)}
.snav{display:flex;gap:8px;flex:none}
.snav button{width:42px;height:42px;border-radius:50%;border:1px solid var(--line);background:#fff;color:var(--wine);font-size:18px;line-height:1;cursor:pointer}
.snav button:hover{border-color:var(--wine)}.snav button:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
.diaryh{margin-top:110px;padding:64px 0 0;border-top:1px solid var(--line)}
.diaryh h2{font-size:clamp(40px,6vw,84px);line-height:.96;margin:0;max-width:11em}
.chap.place{padding-top:76px}
.fend{position:relative;overflow:hidden;margin:120px 0 0;background:var(--wine);color:#fff;padding:84px 0}
.fend .in{position:relative;z-index:1;display:grid;grid-template-columns:minmax(0,7fr) minmax(0,4fr);gap:56px;align-items:center}
.fend h2{color:#fff;font-size:clamp(34px,4.4vw,58px);line-height:1;margin:0 0 20px}
.fend p{color:#f7e6ea;font-size:19px;line-height:1.65;margin:0 0 14px;max-width:34em}
.fend .acts{display:flex;flex-wrap:wrap;gap:12px;margin-top:26px}.fend .btn{margin:0}
.fend .btn-primary{background:#fff!important;color:var(--wine)!important;box-shadow:none!important}
.fend .btn-out{background:transparent;color:#fff;border:2px solid #fff!important;box-shadow:none!important}
.fend .goat{width:min(100%,260px);height:auto;justify-self:center;display:block}
.fend .fizz i{border-color:rgba(255,255,255,.45);background:radial-gradient(circle at 30% 28%,rgba(255,255,255,.8) 0 14%,rgba(255,255,255,.05) 40%)}
.fnote{font-size:14px;color:var(--mut);max-width:760px;margin:34px auto 40px;padding:0 28px;line-height:1.55}
.lb{border:0;padding:0;background:transparent;max-width:min(94vw,1100px);max-height:94vh}
.lb::backdrop{background:rgba(30,8,15,.9)}
.lb img{max-width:100%;max-height:80vh;display:block;margin:0 auto;border-radius:4px}
.lb p{color:#fff;text-align:center;margin:14px auto 0;font-family:Fraunces,Georgia,serif;font-style:italic;font-size:17px;line-height:1.5;max-width:60ch}
.lb button{position:fixed;top:14px;right:14px;width:44px;height:44px;border-radius:50%;border:0;background:#fff;color:#8c1d40;font-size:24px;cursor:pointer}
@media (max-width:900px){
 .fhero{padding-bottom:56px}.fhero .in{grid-template-columns:1fr;gap:34px}.hpic{order:-1;max-width:420px;margin:0 16px 0 0}
 .creds{padding:56px 0 60px}.creds .cols{grid-template-columns:1fr;gap:28px}.dips{grid-template-columns:repeat(2,minmax(0,1fr))}
 .chap{padding-top:68px}.chap.place{padding-top:56px}.diaryh{margin-top:80px;padding-top:48px}
 .fend{margin-top:84px;padding:60px 0}.fend .in{grid-template-columns:1fr;gap:28px}.fend .goat{width:150px;justify-self:start;order:-1}
}
@media (max-width:560px){.fdr .in,.chap .col,.fnote{padding-left:18px;padding-right:18px}.strip{padding-left:18px}.reel{gap:10px;padding-right:18px;--h:clamp(240px,74vw,340px)}.reel li.star{--h:clamp(330px,108vw,480px)}.strip figcaption{padding-right:18px}.snav{display:none}.creds li{flex-direction:column;gap:2px}.creds li span{text-align:left;max-width:none}}
@media (prefers-reduced-motion:reduce){.fizz{display:none}.dips .zoom{transition:none}.reel{scroll-behavior:auto}}
.strip{margin:36px 0 0;padding:0}
.strip figcaption{display:block;margin:14px 0 0;padding:0;font-family:Fraunces,Georgia,serif;font-style:italic;font-size:17px;color:var(--mut)}
.comp{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:12px;align-items:start}
.chap:nth-of-type(even) .comp{grid-template-columns:minmax(0,7fr) minmax(0,5fr)}.chap:nth-of-type(even) .comp .lead{order:2}
.comp.one{grid-template-columns:minmax(0,460px)}
.rest{display:flex;flex-direction:column;gap:12px;min-width:0}
.prow{display:flex;gap:12px}
.strip .zoom{display:block;padding:0;border:0;background:#efe6dc;cursor:zoom-in;border-radius:4px;overflow:hidden;min-width:0}
.prow .zoom{flex:calc(var(--ar)*100) 1 0;aspect-ratio:var(--ar)}
.lead .zoom{width:100%;aspect-ratio:var(--ar);box-shadow:0 44px 64px -44px rgba(63,11,30,.6)}
.strip .zoom img{display:block;width:100%;height:100%;object-fit:cover}
.strip .zoom:focus-visible{outline:3px solid var(--gold);outline-offset:-3px}
@media (max-width:900px){.comp,.chap:nth-of-type(even) .comp{grid-template-columns:1fr}.chap:nth-of-type(even) .comp .lead{order:0}.comp.one{grid-template-columns:minmax(0,1fr)}}
@media (max-width:560px){.comp,.rest,.prow{gap:8px}.prow{flex-wrap:wrap}.prow .zoom{flex:calc(var(--ar)*100) 1 calc(var(--ar)*120px)}}
</style>"""
FIZZ_HERO = '<span class="fizz" aria-hidden="true"><i style="left:21%;width:14px;height:14px;animation-duration:15s;animation-delay:-20s;--sw:-18px"></i><i style="left:70%;width:8px;height:8px;animation-duration:10s;animation-delay:-11s;--sw:-18px"></i><i style="left:6%;width:10px;height:10px;animation-duration:10s;animation-delay:-13s;--sw:18px"></i><i style="left:32%;width:8px;height:8px;animation-duration:10s;animation-delay:-17s;--sw:18px"></i><i style="left:74%;width:6px;height:6px;animation-duration:10s;animation-delay:-7s;--sw:-18px"></i><i style="left:8%;width:18px;height:18px;animation-duration:12s;animation-delay:-1s;--sw:-10px"></i><i style="left:55%;width:12px;height:12px;animation-duration:11s;animation-delay:-17s;--sw:-18px"></i><i style="left:73%;width:12px;height:12px;animation-duration:19s;animation-delay:-5s;--sw:-18px"></i><i style="left:49%;width:10px;height:10px;animation-duration:10s;animation-delay:-17s;--sw:-18px"></i><i style="left:81%;width:6px;height:6px;animation-duration:12s;animation-delay:-15s;--sw:18px"></i><i style="left:61%;width:14px;height:14px;animation-duration:18s;animation-delay:-14s;--sw:10px"></i><i style="left:33%;width:12px;height:12px;animation-duration:11s;animation-delay:-7s;--sw:-18px"></i><i style="left:69%;width:12px;height:12px;animation-duration:16s;animation-delay:-10s;--sw:18px"></i><i style="left:79%;width:12px;height:12px;animation-duration:10s;animation-delay:-3s;--sw:18px"></i><i style="left:45%;width:8px;height:8px;animation-duration:11s;animation-delay:-15s;--sw:18px"></i><i style="left:87%;width:6px;height:6px;animation-duration:10s;animation-delay:-17s;--sw:10px"></i><i style="left:90%;width:14px;height:14px;animation-duration:14s;animation-delay:-19s;--sw:18px"></i><i style="left:10%;width:24px;height:24px;animation-duration:10s;animation-delay:-8s;--sw:18px"></i><i style="left:9%;width:8px;height:8px;animation-duration:20s;animation-delay:-9s;--sw:18px"></i><i style="left:93%;width:12px;height:12px;animation-duration:15s;animation-delay:-11s;--sw:-18px"></i><i style="left:47%;width:24px;height:24px;animation-duration:11s;animation-delay:-19s;--sw:-18px"></i><i style="left:9%;width:24px;height:24px;animation-duration:12s;animation-delay:-9s;--sw:-10px"></i></span>'
FIZZ_BAND = '<span class="fizz" aria-hidden="true"><i style="left:52%;width:10px;height:10px;animation-duration:15s;animation-delay:-15s;--sw:-18px"></i><i style="left:59%;width:8px;height:8px;animation-duration:15s;animation-delay:-17s;--sw:10px"></i><i style="left:57%;width:8px;height:8px;animation-duration:17s;animation-delay:-8s;--sw:18px"></i><i style="left:89%;width:14px;height:14px;animation-duration:15s;animation-delay:-7s;--sw:-10px"></i><i style="left:24%;width:8px;height:8px;animation-duration:11s;animation-delay:-7s;--sw:-10px"></i><i style="left:64%;width:6px;height:6px;animation-duration:18s;animation-delay:-5s;--sw:10px"></i><i style="left:2%;width:12px;height:12px;animation-duration:11s;animation-delay:-13s;--sw:10px"></i><i style="left:18%;width:14px;height:14px;animation-duration:20s;animation-delay:-16s;--sw:-18px"></i><i style="left:89%;width:24px;height:24px;animation-duration:17s;animation-delay:-12s;--sw:18px"></i><i style="left:52%;width:18px;height:18px;animation-duration:10s;animation-delay:-15s;--sw:18px"></i><i style="left:26%;width:6px;height:6px;animation-duration:10s;animation-delay:-6s;--sw:18px"></i><i style="left:16%;width:8px;height:8px;animation-duration:14s;animation-delay:-19s;--sw:-18px"></i><i style="left:2%;width:8px;height:8px;animation-duration:18s;animation-delay:-4s;--sw:-18px"></i><i style="left:80%;width:14px;height:14px;animation-duration:9s;animation-delay:-2s;--sw:-10px"></i><i style="left:21%;width:18px;height:18px;animation-duration:19s;animation-delay:-8s;--sw:10px"></i><i style="left:62%;width:14px;height:14px;animation-duration:10s;animation-delay:-3s;--sw:18px"></i></span>'
JS = r"""<script>(function(){var d=document.getElementById('lb'),im=d&&d.querySelector('img'),cp=d&&d.querySelector('p');
document.addEventListener('click',function(ev){var n=ev.target.closest('.snav button');
if(n){var r=n.closest('.strip').querySelector('.reel');r.scrollBy({left:(n.classList.contains('snext')?1:-1)*r.clientWidth*.8,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});return}
if(!d||!d.showModal)return;var b=ev.target.closest('.zoom');if(b){im.src=b.dataset.full;im.alt=b.dataset.cap;cp.textContent=b.dataset.cap;d.showModal();return}
if(ev.target===d||ev.target.closest('.lb button'))d.close()});})();</script>"""

def page(lang):
    L = T[lang]; Z = X[lang]
    tpl = open("about/index.html" if lang == "en" else "it/chi-siamo/index.html").read()
    head_links = re.search(r'<link rel="icon".*?<link rel="stylesheet" href="/assets/seo.css">', tpl, re.S).group(0)
    header = re.search(r'<header class="top">.*?</header>', tpl, re.S).group(0)
    footer = re.search(r'<footer class="foot">.*?</footer>', tpl, re.S).group(0)
    tail = tpl[tpl.index('</footer>') + 9:]
    langs = "".join(f'<a href="{T[l]["slug"]}" hreflang="{l}" lang="{l}">{"English" if l == "en" else "Italiano"}</a>' for l in T)
    header = re.sub(r'<nav class="seolangs".*?</nav>', f'<nav class="seolangs" aria-label="Language">{langs}</nav>', header, flags=re.S)
    url = SITE + L["slug"]
    alts = "".join(f'<link rel="alternate" hreflang="{l}" href="{SITE + T[l]["slug"]}">' for l in T) + f'<link rel="alternate" hreflang="x-default" href="{SITE + T["en"]["slug"]}">'
    og = SITE + "/img/founder/og-founder.jpg"; hero = BY["hero"][0]
    ld = {"@context": "https://schema.org", "@graph": [
        {"@type": "AboutPage", "@id": url + "#webpage", "url": url, "name": L["title"], "headline": L["h1"], "description": L["desc"], "inLanguage": lang,
         "isPartOf": {"@id": SITE + "/#website"}, "about": {"@id": SITE + "/#founder"}, "mainEntity": {"@id": SITE + "/#founder"},
         "publisher": {"@id": SITE + "/#organization"}, "breadcrumb": {"@id": url + "#breadcrumb"},
         "primaryImageOfPage": {"@type": "ImageObject", "url": SITE + f"/img/founder/{hero['file']}.webp"}},
        {"@type": "Person", "@id": SITE + "/#founder", "name": "Adriana", "jobTitle": "Founder", "worksFor": {"@id": SITE + "/#organization"},
         "image": SITE + f"/img/founder/{hero['file']}.webp", "knowsLanguage": ["it", "es", "pl", "fr", "en"], "birthPlace": {"@type": "Place", "name": "Piedmont, Italy"},
         "alumniOf": [{"@type": "CollegeOrUniversity", "name": "University of Cambridge"}, {"@type": "CollegeOrUniversity", "name": "HEC Paris"}, {"@type": "CollegeOrUniversity", "name": "University of California, Berkeley"}],
         "knowsAbout": ["Wine", "Champagne", "WSET exam preparation", "Study methods"]},
        {"@type": "BreadcrumbList", "@id": url + "#breadcrumb", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": L["home_l"], "item": SITE + L["home"]},
            {"@type": "ListItem", "position": 2, "name": L["crumb"], "item": url}]}]}
    S = L["s"]
    h1 = e(L["h1"]).replace("The Wine Goat", "<span>The Wine Goat</span>", 1)
    li = lambda a, b="": f'<li>{e(a)}' + (f'<span>{e(b)}</span>' if b else '') + '</li>'
    dips = "".join(f'<button type="button" class="zoom" data-full="/img/founder/{m["file"]}.webp" data-cap="{e(m[lang])}" aria-label="{e(L["photo_of"] + ": " + m[lang])}">{img(m, lang, sizes="(max-width:900px) 46vw, 270px")}</button>' for m in BY.get("diplomi", []))
    creds = (f'<section class="creds" id="training"><div class="in"><h2>{e(Z["creds_h"])}</h2><div class="cols">'
             f'<div><h3>{e(L["train_h"])}</h3><ul>' + "".join(li(t) for t in L["train"]) + '</ul></div>'
             f'<div><h3>{e(L["schools_h"])}</h3><ul>' + "".join(li(a, b) for a, b in L["schools"]) + '</ul></div></div>'
             + (f'<div class="dips">{dips}</div>' if dips else '') + '</div></section>')
    quote = f'<blockquote>{e(S[4][1][2])}</blockquote>'
    places = "".join(chapter(Z["ch"][g][0], [Z["ch"][g][1]], g, lang, L, h_tag="h3", cls="place") for g in ["douro", "madeira", "canarie", "spagna", "sicilia", "grecia", "bulgaria", "hungary", "marocco"])
    body = f"""<main class="fdr"><nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="{L["home"]}">{e(L["home_l"])}</a></li><li aria-current="page">{e(L["crumb"])}</li></ol></nav>
<section class="fhero">{FIZZ_HERO}<div class="in"><div><h1>{h1}</h1><p class="lede pcred-x">{e(L["lede"])}</p><p class="sign">{e(L["sign"])}</p></div>
<figure class="hpic"><div class="frame">{img(hero, lang, eager=True, sizes="(max-width:900px) 92vw, 520px")}</div></figure></div></section>
{creds}
{chapter(S[3][0], S[3][1], "champagne", lang, L)}
{chapter(S[4][0], S[4][1][:2], "origin", lang, L, extra=quote)}
{chapter(S[2][0], S[2][1], "method", lang, L)}
{chapter(S[0][0], S[0][1], "italia", lang, L)}
{chapter(S[1][0], S[1][1], "paris", lang, L)}
<div class="diaryh"><div class="in"><h2>{e(S[5][0])}</h2></div></div>
{chapter("", S[5][1] + [Z["road"]], "travels", lang, L).replace("<h2></h2>", "")}
{places}
{chapter(S[6][0], Z["dogs"][:2], "california", lang, L)}
{chapter(Z["ch"]["argentina"][0], [Z["dogs"][2]], "argentina", lang, L, h_tag="h3", cls="place")}
<section class="fend" id="for-you">{FIZZ_BAND}<div class="in"><div><h2>{e(S[7][0])}</h2>{"".join(f"<p>{e(p)}</p>" for p in S[7][1])}
<div class="acts"><a class="btn btn-primary" href="{L["app"]}">{e(L["cta"])}</a><a class="btn btn-out" href="{L["how"]}">{e(L["cta2"])}</a></div></div>
<img class="goat" src="/img/logo-emblem.webp" alt="" width="360" height="410" loading="lazy"></div></section>
<p class="fnote">{e(L["photos_note"])} {e(L["indep"])}</p>
</main>
<dialog class="lb" id="lb" aria-label="{e(L["photo_of"])}"><button type="button" aria-label="{e(L["close"])}">×</button><img src="data:," alt=""><p></p></dialog>"""
    out = f'''<!DOCTYPE html>
<html lang="{lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(L["title"])}</title>
<meta name="description" content="{e(L["desc"])}">
<meta name="robots" content="index,follow,max-snippet:-1,max-image-preview:large">
<link rel="canonical" href="{url}">{alts}
<meta property="og:type" content="profile"><meta property="og:site_name" content="The Wine Goat"><meta property="og:title" content="{e(L["title"])}"><meta property="og:description" content="{e(L["desc"])}"><meta property="og:url" content="{url}"><meta property="og:locale" content="{lang}"><meta property="og:image" content="{og}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:image" content="{og}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{e(L["title"])}"><meta name="twitter:description" content="{e(L["desc"])}">
{head_links}
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
{CSS}
</head>
<body class="seo">{header}
{body}
{footer}{JS}{tail}'''
    p = L["slug"].strip("/") + "/index.html"
    os.makedirs(os.path.dirname(p), exist_ok=True); open(p, "w").write(out); print("wrote", p, len(out))

for lang in T: page(lang)
