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
    BY.setdefault(g, []).append(dict(me=any(k in f for k in ME), file=name, en=f'{c[0]}. {c[1]}', it=f'{c[2]}. {c[3]}', pl=dict(en=c[0], it=c[2]), tx=dict(en=c[1], it=c[3]), w=im.width, h=im.height))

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
  road="So I kept travelling. From the terraces of the Douro to the black ash of Lanzarote, from a spoonful of Tokaji Eszencia to a family stall in a Bulgarian village: here are some of the places that taught me the most.", diary="My wine travel diary", diary_p="Tap a photo to see it larger.", scroll="Read the story"),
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
  road="Così ho continuato a viaggiare. Dalle terrazze del Douro alla cenere nera di Lanzarote, da un cucchiaio di Tokaji Eszencia a un banco di famiglia in un villaggio bulgaro: ecco alcuni dei luoghi che mi hanno insegnato di più.", diary="Il mio diario di viaggio nel vino", diary_p="Tocca una foto per vederla più grande.", scroll="Leggi la storia")}

def size(m, w):
    r = w / max(m["w"], m["h"]); return round(m["w"] * r), round(m["h"] * r)

def img(m, lang, eager=False, sizes="(max-width:700px) 46vw, 300px"):
    w1, h1 = size(m, 1400); w2, h2 = size(m, 640)
    load = 'fetchpriority="high" decoding="async"' if eager else 'loading="lazy" decoding="async"'
    return (f'<img src="/img/founder/{m["file"]}-s.webp" srcset="/img/founder/{m["file"]}-s.webp {w2}w, /img/founder/{m["file"]}.webp {w1}w" '
            f'sizes="{sizes}" width="{w2}" height="{h2}" alt="{e(m[lang])}" {load}>')

def rows_of(items, target):
    """Split photos into rows whose summed aspect ratios are as even as possible (every row fills the width exactly)."""
    ars = [m["w"] / m["h"] for m in items]; n = len(ars); tot = sum(ars)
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

def gal(g, lang, L, side=False):
    """One block per place, in The Wine Goat's own shapes: the founder's photos as cellar arches with a gold outline,
    the other photos as a cluster of bubbles; one caption line under the block. Diplomas stay plain documents."""
    items = BY[g]; places = []
    for m in items:
        if m["pl"][lang] not in places: places.append(m["pl"][lang])
    tile = lambda m: f'<button type="button" class="zoom" style="--ar:{m["w"] / m["h"]:.3f}" data-full="/img/founder/{m["file"]}.webp" data-cap="{e(m[lang])}" aria-label="{e(L["photo_of"] + ": " + m[lang])}">{img(m, lang)}</button>'
    cap = f'<figcaption>{e(" · ".join(places))}</figcaption>'
    if g == "diplomi":
        rows = "".join('<div class="rowz">' + "".join(tile(m) for m in r) + '</div>' for r in rows_of(items, 2.9))
        return f'<figure class="wall2">{rows}{cap}</figure>'
    feat = [m for m in items if m["me"]]; rest = [m for m in items if not m["me"]]
    if not feat: feat, rest = rest[:2], rest[2:]
    n = len(feat); cols = min(n, 2) if side else (n if n <= 4 else 3)
    out = f'<div class="feats" style="--n:{cols}">' + "".join(tile(m) for m in feat) + '</div>'
    if rest: out += '<div class="bubs">' + "".join(tile(m) for m in rest) + '</div>'
    return f'<figure class="wall3">{out}{cap}</figure>'

def block(num, h, ps, g, lang, L, extra="", rev=False, h_tag="h2"):
    n = len(BY[g]); side = n <= 3
    head = f'<span class="num" aria-hidden="true">{num}</span>' if num else '<span class="rule" aria-hidden="true"></span>'
    txt = f'<div class="blk-t">{head}<{h_tag}>{e(h)}</{h_tag}>' + "".join(f"<p>{e(p)}</p>" for p in ps if p) + extra + '</div>'
    return f'<section class="blk {"side" if side else "full"}{" rev" if rev and side else ""}" id="{g}">{txt}{gal(g, lang, L, side)}</section>'

def solo(num, h, ps, extra="", sid=""):
    return (f'<section class="blk solo" id="{sid}"><div class="blk-t"><span class="num" aria-hidden="true">{num}</span><h2>{e(h)}</h2>'
            + "".join(f"<p>{e(p)}</p>" for p in ps) + extra + '</div></section>')

CSS = r"""<style id="founder-css">
.fdr{--wine:#8c1d40;--wine2:#5a1029;--gold:#d4a23a;--rose:#f6e3e8;--cream:#fbf7f1;--ink:#2a1b20;--mut:#5c4a50;overflow:hidden}
.fdr h1,.fdr h2,.fdr h3,.fdr .fact b,.fdr .sch b{font-family:Fraunces,Georgia,serif;font-weight:800;letter-spacing:-.01em;color:var(--wine2)}
.fdr .in{max-width:1160px;margin:0 auto;padding:0 24px;box-sizing:border-box}
.fhero{padding:20px 0 60px}
.fhero .in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:56px;align-items:center}
.kick{display:inline-block;background:var(--rose);color:var(--wine);font-weight:700;font-size:13px;letter-spacing:.08em;text-transform:uppercase;padding:6px 14px;border-radius:999px}
.fdr h1{font-size:clamp(40px,6vw,74px);line-height:1;margin:16px 0 18px}
.fdr h1 em{font-style:normal;color:var(--wine);white-space:nowrap;background:linear-gradient(transparent 78%,rgba(212,162,58,.45) 78% 94%,transparent 94%)}
.lede{font-size:clamp(18px,2vw,21px);line-height:1.6;color:var(--ink);max-width:54ch;margin:0 0 14px}
.sign{font-family:Fraunces,Georgia,serif;font-style:italic;color:var(--wine);font-size:18px;margin:0 0 22px}
.hacts{display:flex;flex-wrap:wrap;gap:12px}.hacts .btn{margin:0}
.btn-out{background:transparent;color:var(--wine);border:2px solid var(--wine)!important;box-shadow:none!important}
.hpic{position:relative;margin:0;justify-self:end;width:100%;max-width:560px}
.hpic .frame{position:relative;aspect-ratio:4/5;border-radius:280px 280px 36px 36px;overflow:hidden;border:8px solid #fff;box-shadow:0 40px 70px -34px rgba(90,16,41,.6)}
.hpic .frame img{width:100%;height:100%;object-fit:cover;object-position:50% 38%;display:block}
.hpic figcaption{font-size:14.5px;line-height:1.5;color:var(--mut);margin:14px 6px 0;text-align:center}
.bub{position:absolute;border-radius:50%;pointer-events:none;background:radial-gradient(circle at 32% 30%,#fff 0 12%,rgba(255,255,255,.4) 13%,rgba(212,162,58,.3) 55%,rgba(140,29,64,.2) 100%);box-shadow:inset -3px -4px 8px rgba(140,29,64,.16)}
.hpic>.bub{animation:rise 7s ease-in-out infinite}
.hpic .x1{width:92px;height:92px;left:-40px;top:16%}.hpic .x2{width:44px;height:44px;right:-10px;top:4%;animation-delay:-2s}
.hpic .x3{width:130px;height:130px;right:-52px;bottom:22%;animation-delay:-4s}.hpic .x4{width:30px;height:30px;left:6%;bottom:12%;animation-delay:-1s}
@keyframes rise{50%{transform:translateY(-14px)}}
.facts{background:var(--wine);color:#fff;position:relative;padding:34px 0;overflow:hidden}
.facts:before,.facts:after{content:"";position:absolute;border-radius:50%;background:rgba(255,255,255,.07)}
.facts:before{width:240px;height:240px;left:-60px;top:-120px}.facts:after{width:160px;height:160px;right:6%;bottom:-90px}
.facts ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:18px;position:relative}
.fact{display:flex;flex-direction:column;align-items:center;text-align:center;gap:8px}
.fact b{color:#fff;font-size:clamp(28px,3.4vw,40px);width:clamp(96px,10vw,118px);aspect-ratio:1;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 30% 28%,rgba(255,255,255,.28),rgba(255,255,255,.06) 60%);border:2px solid rgba(212,162,58,.75);line-height:1;padding:6px;box-sizing:border-box}
.fact b.sm{font-size:clamp(18px,2vw,22px)}
.fact span{font-size:15px;line-height:1.35;max-width:18ch;color:#f8e9ee}
.blk{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:56px;align-items:start;padding:72px 0;border-bottom:1px dashed #e3d3c6}
.blk.rev .blk-t{order:2}.blk.rev{grid-template-columns:minmax(0,7fr) minmax(0,5fr)}
.blk.solo{display:block;max-width:780px;margin:0 auto}
.blk-t{position:sticky;top:24px}.blk.solo .blk-t{position:static}
.blk-t p{font-size:18px;line-height:1.7;color:var(--ink);margin:0 0 14px}
.num{display:inline-grid;place-items:center;width:52px;height:52px;border-radius:50%;background:var(--rose);color:var(--wine);font-weight:800;font-family:Fraunces,Georgia,serif;font-size:19px;box-shadow:inset -4px -5px 0 rgba(140,29,64,.1)}
.fdr h2{font-size:clamp(28px,3.4vw,42px);line-height:1.1;margin:12px 0 16px}
.fdr h3{font-size:clamp(24px,2.6vw,32px);line-height:1.15;margin:10px 0 12px}
.fpin{display:inline-block;width:14px;height:14px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:var(--wine);box-shadow:inset 0 0 0 4px #fff,0 0 0 1px var(--wine)}
.place{display:inline-flex;align-items:center;gap:10px;font-weight:800;color:var(--wine);background:#fff;border:1px solid #eadfd4;padding:7px 16px 7px 12px;border-radius:999px;font-size:14.5px;margin:0 0 18px}
.wall{display:grid;gap:20px;align-items:start}
.wall.c1{grid-template-columns:minmax(0,420px)}.wall.c2{grid-template-columns:repeat(2,minmax(0,1fr))}.wall.c3{grid-template-columns:repeat(3,minmax(0,1fr))}
.wcol{display:flex;flex-direction:column;gap:22px;min-width:0}
.wall.c2 .wcol:nth-child(2),.wall.c3 .wcol:nth-child(2){margin-top:44px}
.shot2{margin:0;position:relative}
.zoom{display:block;width:100%;padding:0;border:0;background:#fff;cursor:zoom-in;overflow:hidden;border-radius:22px;box-shadow:0 18px 34px -22px rgba(90,16,41,.6);outline:5px solid #fff;outline-offset:-1px}
.zoom img{display:block;width:100%;height:auto;transition:transform .5s}
.zoom:hover img{transform:scale(1.04)}.zoom:focus-visible{outline:3px solid var(--gold);outline-offset:3px}
.arch .zoom{border-radius:999px 999px 22px 22px}.arch .zoom img{aspect-ratio:3/4;object-fit:cover}
.leaf .zoom{border-radius:70px 22px 70px 22px}
.shot2 .bub{width:54px;height:54px;right:-16px;top:-14px}
.shot2:nth-child(even) .bub{right:auto;left:-18px;top:auto;bottom:38%;width:38px;height:38px}
.shot2 figcaption{font-size:14.5px;line-height:1.5;color:var(--mut);margin:10px 4px 0}
.callout{position:relative;background:var(--rose);border-radius:28px;padding:26px 28px 26px 74px;margin:22px 0 0;font-family:Fraunces,Georgia,serif;font-size:21px;line-height:1.45;color:var(--wine2)}
.callout:before{content:"\201C";position:absolute;left:22px;top:6px;font-size:76px;line-height:1;color:var(--gold)}
.sch{list-style:none;margin:16px 0 0;padding:0;display:grid;grid-template-columns:repeat(2,1fr);gap:12px}
.sch li{background:#fff;border:1px solid #eadfd4;border-radius:20px;padding:14px 16px;display:flex;flex-direction:column;gap:2px;position:relative;overflow:hidden}
.sch li:after{content:"";position:absolute;width:60px;height:60px;border-radius:50%;right:-20px;top:-20px;background:var(--rose)}
.sch b{font-size:19px;position:relative;z-index:1}.sch span{color:var(--mut);font-size:15px;position:relative;z-index:1}
.lab{font-size:13px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--mut);margin:24px 0 0}
.tl{list-style:none;margin:16px 0 0;padding:0 0 0 30px;position:relative}
.tl:before{content:"";position:absolute;left:10px;top:6px;bottom:6px;width:2px;background:linear-gradient(var(--gold),var(--wine))}
.tl li{position:relative;margin:0 0 14px;font-size:17px;line-height:1.5}
.tl li:before{content:"";position:absolute;left:-28px;top:3px;width:18px;height:18px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff 0 18%,var(--gold) 20%,var(--wine) 100%)}
.trv{list-style:none;margin:18px 0 0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}
.trv li{background:#fff;border:1px solid #eadfd4;border-radius:20px;padding:14px 16px;display:flex;gap:12px;align-items:flex-start}
.trv .fl{font-size:26px;line-height:1;flex:none;width:44px;height:44px;border-radius:50%;background:var(--cream);display:grid;place-items:center}
.trv b{display:block;color:var(--wine2);font-size:16px}.trv span{font-size:14.5px;color:var(--mut);line-height:1.45}
.diary{background:linear-gradient(#f6e3e8,#fbf7f1 260px);padding:64px 0 0;margin-top:0;position:relative}
.diary-h{text-align:center;max-width:720px;margin:0 auto 8px}.diary-h p{color:var(--mut);font-size:16px;margin:0}
.diary .blk:last-child,.story .blk:last-of-type{border-bottom:0}
.fend{position:relative;margin:40px auto 56px;max-width:900px;background:linear-gradient(135deg,var(--wine),var(--wine2));color:#fff;border-radius:36px;padding:44px 40px;text-align:center;overflow:hidden}
.fend h2{color:#fff;margin:10px 0 12px}.fend p{color:#f8e9ee;font-size:18px;line-height:1.6;max-width:60ch;margin:0 auto 22px}
.fend .goat{width:86px;height:auto;margin:0 auto;display:block}
.fend .btn{margin:0 6px 8px}.fend .btn-out{color:#fff;border-color:#fff!important}
.fend .bub{opacity:.55}.fend .y1{width:120px;height:120px;left:-40px;top:-40px}.fend .y2{width:60px;height:60px;right:8%;bottom:-20px}.fend .y3{width:28px;height:28px;right:18%;top:22px}
.fnote{font-size:14px;color:var(--mut);max-width:760px;margin:0 auto 40px;text-align:center;line-height:1.55}
.lb{border:0;padding:0;background:transparent;max-width:min(94vw,1100px);max-height:94vh}
.lb::backdrop{background:rgba(30,12,18,.88)}
.lb img{max-width:100%;max-height:78vh;display:block;margin:0 auto;border-radius:16px}
.lb p{color:#fff;text-align:center;margin:12px auto 0;font-size:16px;line-height:1.5;max-width:60ch}
.lb button{position:fixed;top:14px;right:14px;width:44px;height:44px;border-radius:50%;border:0;background:#fff;color:#8c1d40;font-size:24px;cursor:pointer}
@media (max-width:900px){
 .fhero .in{grid-template-columns:1fr;gap:28px}.hpic{order:-1;justify-self:center;max-width:460px}
 .blk,.blk.rev{grid-template-columns:1fr;gap:28px;padding:52px 0}.blk.rev .blk-t{order:0}.blk-t{position:static}
 .facts ul{grid-template-columns:repeat(2,1fr);gap:24px 12px}
 .callout{padding:22px 20px 22px 58px;font-size:19px}.callout:before{left:14px}
}
@media (max-width:560px){.fdr .in{padding:0 16px}.wall.c3{grid-template-columns:repeat(2,minmax(0,1fr))}.wall.c3 .wcol:nth-child(3){grid-column:1/-1;flex-direction:row;flex-wrap:wrap;gap:16px}.wall.c3 .wcol:nth-child(3) .shot2{flex:1 1 44%}
 .wall{gap:14px}.wcol{gap:18px}.wall.c2 .wcol:nth-child(2),.wall.c3 .wcol:nth-child(2){margin-top:28px}.shot2 figcaption{font-size:13.5px}.sch{grid-template-columns:1fr}.fend{padding:36px 22px;border-radius:28px}.hpic .x3{right:-20px}.hpic .x1{left:-14px}}
@media (prefers-reduced-motion:reduce){.hpic>.bub{animation:none}.zoom img{transition:none}}
.blk{grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:40px 72px;align-items:center;padding:88px 0;border-bottom:0}
.blk.rev{grid-template-columns:minmax(0,6fr) minmax(0,5fr)}.blk.rev .lead{order:1}.blk.rev .blk-t{order:2}.blk.rev .strip{order:3}
.blk-t{position:static}.blk.solo{padding:72px 0}
.rule{display:block;width:44px;height:2px;background:var(--gold);margin-bottom:6px}
.lead{display:grid;gap:22px;align-items:start}
.lead.l1{grid-template-columns:minmax(0,440px);justify-content:center}
.lead.l2{grid-template-columns:1fr 1fr}.lead.l2 .ph2:nth-child(2){margin-top:72px}
.lead.l3{grid-template-columns:3fr 2fr}.lead.l3 .ph2:first-child{grid-row:span 2}
.lead.l3 .ph2:not(:first-child) img{aspect-ratio:1}
.strip{grid-column:1/-1;display:grid;gap:22px}.strip.s3{grid-template-columns:repeat(3,1fr)}.strip.s4{grid-template-columns:repeat(4,1fr)}
.ph2{margin:0}
.zoom{border-radius:4px;outline:0;box-shadow:none;background:#efe6dc}
.ph2 img{display:block;width:100%;height:auto;aspect-ratio:4/5;object-fit:cover}
.ph2 figcaption{margin:10px 0 0;font-size:14px;line-height:1.45;color:var(--mut)}
.ph2 figcaption b{display:block;font-size:11.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--wine);font-weight:700;margin-bottom:2px}
.diary{background:none;padding:40px 0 0;border-top:1px solid #eadfd4}
.diary-h{margin-top:40px}
.hpic .x1,.hpic .x4{display:none}
.hpic figcaption{font-size:13px;letter-spacing:.04em}
@media (max-width:900px){.blk,.blk.rev{grid-template-columns:1fr;gap:28px;padding:56px 0}.blk.rev .blk-t{order:0}.blk.rev .lead{order:1}.lead.l2 .ph2:nth-child(2){margin-top:40px}}
@media (max-width:560px){.strip.s3,.strip.s4{grid-template-columns:1fr 1fr;gap:16px}.lead{gap:16px}}
.fhero,.facts,.fend{position:relative;overflow:hidden}
.fhero .in,.facts .in{position:relative;z-index:1}.fend>*:not(.fizz){position:relative;z-index:1}
.fizz{position:absolute;inset:0;pointer-events:none;z-index:0}
.fizz i{position:absolute;bottom:-30px;border-radius:50%;border:1.5px solid rgba(212,162,58,.8);background:radial-gradient(circle at 30% 28%,rgba(255,255,255,.95) 0 14%,rgba(255,255,255,.15) 38%,rgba(212,162,58,.22) 100%);animation:fizz linear infinite;opacity:0;will-change:transform}
.facts .fizz i,.fend .fizz i{border-color:rgba(255,255,255,.4);background:radial-gradient(circle at 30% 28%,rgba(255,255,255,.8) 0 14%,rgba(255,255,255,.06) 40%,rgba(255,255,255,.03) 100%)}
.facts:before,.facts:after{display:none}
@keyframes fizz{0%{transform:translate(0,0) scale(.6);opacity:0}8%{opacity:.9}50%{transform:translate(var(--sw),-55vh) scale(1)}92%{opacity:.7}100%{transform:translate(0,-110vh) scale(1.1);opacity:0}}
.hpic .frame{border:0;border-radius:300px 300px 6px 6px;box-shadow:0 50px 80px -40px rgba(90,16,41,.55)}
.hpic:before{content:"";position:absolute;inset:-14px -14px 14px 14px;border:1px solid var(--gold);border-radius:300px 300px 6px 6px;pointer-events:none}
.kick{background:none;padding:0;letter-spacing:.16em;font-size:12.5px}
.num{background:none;box-shadow:none;width:auto;height:auto;font-size:15px;letter-spacing:.14em;color:var(--gold);display:block}
.num:after{content:"";display:block;width:44px;height:1px;background:var(--gold);margin-top:10px}
.sch li,.trv li{border-radius:6px}.sch li:after{display:none}.callout{border-radius:6px}.fend{border-radius:10px}
.fdr .fact b{border-width:1px;background:none;color:#fff}
@media (prefers-reduced-motion:reduce){.fizz{display:none}}
@media (max-width:900px){.hpic:before{inset:-8px -8px 8px 8px}}
.blk{display:block;padding:80px 0;border-bottom:0}
.blk.side{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:64px;align-items:center}
.blk.side.rev{grid-template-columns:minmax(0,6fr) minmax(0,5fr)}.blk.side.rev .blk-t{order:2}
.blk.full .blk-t{max-width:720px;margin:0 0 30px}
.wall2{margin:0;--h:250px}.blk.side .wall2{--h:300px}
.rowz{display:flex;flex-wrap:wrap;gap:8px;border-radius:14px;overflow:hidden}
.rowz:after{content:"";flex:120 1 0}
.rowz .zoom{flex:calc(var(--ar)*100) 1 calc(var(--ar)*var(--h));aspect-ratio:var(--ar);border-radius:0;box-shadow:none;outline:0;min-width:0}
.rowz .zoom img{width:100%;height:100%;aspect-ratio:auto;object-fit:cover}
.wall2.n1 .rowz{max-width:420px;margin:0 auto}.wall2.n1 .rowz:after,.wall2.n2 .rowz:after,.wall2.n3 .rowz:after{display:none}
.wall2 figcaption{margin-top:12px;font-size:12.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--mut);font-weight:600}
@media (max-width:900px){.blk,.blk.side,.blk.side.rev{display:block;padding:52px 0}.blk .blk-t{margin:0 0 24px}.wall2,.blk.side .wall2{--h:150px}.rowz{gap:5px}}

.wall2{display:flex;flex-direction:column;gap:8px}
.rowz{flex-wrap:nowrap;border-radius:0;overflow:visible}.rowz:after{display:none}
.rowz .zoom{flex:calc(var(--ar)*100) 1 0;border-radius:16px;overflow:hidden}.rowz.small .zoom{border-radius:10px}.rowz.big{max-width:100%}.duo{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,3fr);gap:8px;align-items:start}@media (max-width:700px){.duo{grid-template-columns:1fr}}
.wall2.n1 .rowz{max-width:440px;margin:0 auto;width:100%}
.wall2 figcaption{margin-top:6px}
.dipl{margin:22px 0 0}.dipl .wall2.n1 .rowz{max-width:none;margin:0}.dipl .zoom{box-shadow:0 14px 30px -18px rgba(42,27,32,.5);border:1px solid #eadfd4}
@media (max-width:700px){.wall2{gap:5px}.rowz{flex-wrap:wrap}.rowz .zoom{flex:calc(var(--ar)*100) 1 calc(var(--ar)*130px)}}

.wall3{margin:0}
.wall3 figcaption{margin-top:22px;text-align:center;font-size:12.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--mut);font-weight:600}
.feats{display:grid;gap:34px 30px;grid-template-columns:repeat(var(--n),minmax(0,290px));justify-content:center;align-items:start;padding:14px 14px 0 0}
.feats .zoom{aspect-ratio:3/4;border-radius:999px 999px 22px 22px;overflow:hidden;outline:0;background:#efe6dc;box-shadow:12px -12px 0 -1.5px var(--cream),12px -12px 0 0 var(--gold),0 30px 44px -30px rgba(90,16,41,.6)}
.feats .zoom:nth-child(even){border-radius:22px 22px 999px 999px;margin-top:46px;box-shadow:-12px 12px 0 -1.5px var(--cream),-12px 12px 0 0 var(--gold),0 30px 44px -30px rgba(90,16,41,.6)}
.feats .zoom img,.bubs .zoom img{width:100%;height:100%;object-fit:cover;object-position:50% 30%;aspect-ratio:auto}
.bubs{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:10px 16px;margin-top:34px}
.bubs .zoom{width:150px;aspect-ratio:1;border-radius:50%;overflow:hidden;border:5px solid #fff;outline:0;box-shadow:0 0 0 1.5px var(--gold),0 16px 26px -16px rgba(90,16,41,.55)}
.bubs .zoom:nth-child(3n+2){width:112px;margin-top:38px}.bubs .zoom:nth-child(4n+3){width:178px}.bubs .zoom:nth-child(5n+4){margin-top:-26px}
.bubs .zoom img{object-position:50% 50%}
.blk.side .feats{grid-template-columns:repeat(var(--n),minmax(0,250px))}
.blk.side .bubs .zoom{width:120px}.blk.side .bubs .zoom:nth-child(3n+2){width:92px}.blk.side .bubs .zoom:nth-child(4n+3){width:140px}
@media (max-width:700px){.feats{grid-template-columns:repeat(2,minmax(0,1fr));gap:26px 20px;padding:10px 10px 0 0}.feats .zoom:nth-child(even){margin-top:30px}
 .feats .zoom{box-shadow:8px -8px 0 -1.5px var(--cream),8px -8px 0 0 var(--gold)}.feats .zoom:nth-child(even){box-shadow:-8px 8px 0 -1.5px var(--cream),-8px 8px 0 0 var(--gold)}
 .feats[style*="--n:1"]{grid-template-columns:minmax(0,260px)}
 .bubs{gap:8px 10px}.bubs .zoom,.blk.side .bubs .zoom{width:104px;border-width:4px}.bubs .zoom:nth-child(3n+2),.blk.side .bubs .zoom:nth-child(3n+2){width:80px;margin-top:24px}.bubs .zoom:nth-child(4n+3),.blk.side .bubs .zoom:nth-child(4n+3){width:122px}}
</style>"""

FIZZ_HERO = '<span class="fizz" aria-hidden="true"><i style="left:21%;width:14px;height:14px;animation-duration:15s;animation-delay:-20s;--sw:-18px"></i><i style="left:70%;width:8px;height:8px;animation-duration:10s;animation-delay:-11s;--sw:-18px"></i><i style="left:6%;width:10px;height:10px;animation-duration:10s;animation-delay:-13s;--sw:18px"></i><i style="left:32%;width:8px;height:8px;animation-duration:10s;animation-delay:-17s;--sw:18px"></i><i style="left:74%;width:6px;height:6px;animation-duration:10s;animation-delay:-7s;--sw:-18px"></i><i style="left:8%;width:18px;height:18px;animation-duration:12s;animation-delay:-1s;--sw:-10px"></i><i style="left:55%;width:12px;height:12px;animation-duration:11s;animation-delay:-17s;--sw:-18px"></i><i style="left:73%;width:12px;height:12px;animation-duration:19s;animation-delay:-5s;--sw:-18px"></i><i style="left:49%;width:10px;height:10px;animation-duration:10s;animation-delay:-17s;--sw:-18px"></i><i style="left:81%;width:6px;height:6px;animation-duration:12s;animation-delay:-15s;--sw:18px"></i><i style="left:61%;width:14px;height:14px;animation-duration:18s;animation-delay:-14s;--sw:10px"></i><i style="left:33%;width:12px;height:12px;animation-duration:11s;animation-delay:-7s;--sw:-18px"></i><i style="left:69%;width:12px;height:12px;animation-duration:16s;animation-delay:-10s;--sw:18px"></i><i style="left:79%;width:12px;height:12px;animation-duration:10s;animation-delay:-3s;--sw:18px"></i><i style="left:45%;width:8px;height:8px;animation-duration:11s;animation-delay:-15s;--sw:18px"></i><i style="left:87%;width:6px;height:6px;animation-duration:10s;animation-delay:-17s;--sw:10px"></i><i style="left:90%;width:14px;height:14px;animation-duration:14s;animation-delay:-19s;--sw:18px"></i><i style="left:10%;width:24px;height:24px;animation-duration:10s;animation-delay:-8s;--sw:18px"></i><i style="left:9%;width:8px;height:8px;animation-duration:20s;animation-delay:-9s;--sw:18px"></i><i style="left:93%;width:12px;height:12px;animation-duration:15s;animation-delay:-11s;--sw:-18px"></i><i style="left:47%;width:24px;height:24px;animation-duration:11s;animation-delay:-19s;--sw:-18px"></i><i style="left:9%;width:24px;height:24px;animation-duration:12s;animation-delay:-9s;--sw:-10px"></i></span>'
FIZZ_BAND = '<span class="fizz" aria-hidden="true"><i style="left:52%;width:10px;height:10px;animation-duration:15s;animation-delay:-15s;--sw:-18px"></i><i style="left:59%;width:8px;height:8px;animation-duration:15s;animation-delay:-17s;--sw:10px"></i><i style="left:57%;width:8px;height:8px;animation-duration:17s;animation-delay:-8s;--sw:18px"></i><i style="left:89%;width:14px;height:14px;animation-duration:15s;animation-delay:-7s;--sw:-10px"></i><i style="left:24%;width:8px;height:8px;animation-duration:11s;animation-delay:-7s;--sw:-10px"></i><i style="left:64%;width:6px;height:6px;animation-duration:18s;animation-delay:-5s;--sw:10px"></i><i style="left:2%;width:12px;height:12px;animation-duration:11s;animation-delay:-13s;--sw:10px"></i><i style="left:18%;width:14px;height:14px;animation-duration:20s;animation-delay:-16s;--sw:-18px"></i><i style="left:89%;width:24px;height:24px;animation-duration:17s;animation-delay:-12s;--sw:18px"></i><i style="left:52%;width:18px;height:18px;animation-duration:10s;animation-delay:-15s;--sw:18px"></i><i style="left:26%;width:6px;height:6px;animation-duration:10s;animation-delay:-6s;--sw:18px"></i><i style="left:16%;width:8px;height:8px;animation-duration:14s;animation-delay:-19s;--sw:-18px"></i><i style="left:2%;width:8px;height:8px;animation-duration:18s;animation-delay:-4s;--sw:-18px"></i><i style="left:80%;width:14px;height:14px;animation-duration:9s;animation-delay:-2s;--sw:-10px"></i><i style="left:21%;width:18px;height:18px;animation-duration:19s;animation-delay:-8s;--sw:10px"></i><i style="left:62%;width:14px;height:14px;animation-duration:10s;animation-delay:-3s;--sw:18px"></i></span>'
JS = r"""<script>(function(){var d=document.getElementById('lb');if(!d||!d.showModal)return;var im=d.querySelector('img'),cp=d.querySelector('p');
document.addEventListener('click',function(ev){var b=ev.target.closest('.zoom');if(b){im.src=b.dataset.full;im.alt=b.dataset.cap;cp.textContent=b.dataset.cap;d.showModal();return}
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
    h1 = e(L["h1"]).replace("The Wine Goat", "<em>The Wine Goat</em>", 1)
    facts = "".join(f'<li class="fact"><b class="{"sm" if len(v) > 3 else ""}">{e(v)}</b><span>{e(t)}</span></li>' for v, t in L["facts"])
    schools = f'<p class="lab">{e(L["schools_h"])}</p><ul class="sch">' + "".join(f'<li><b>{e(a)}</b><span>{e(b)}</span></li>' for a, b in L["schools"]) + '</ul>'
    train = f'<p class="lab">{e(L["train_h"])}</p><ol class="tl">' + "".join(f'<li>{e(t)}</li>' for t in L["train"]) + '</ol>'
    trav = f'<p class="lab">{e(L["travels_h"])}</p><ul class="trv">' + "".join(f'<li><span class="fl" aria-hidden="true">{f}</span><div><b>{e(c)}</b>{"<span>" + e(d) + "</span>" if d else ""}</div></li>' for f, c, d in L["travels"]) + '</ul>'
    diary = "".join(block("", Z["ch"][g][0], [Z["ch"][g][1]], g, lang, L, rev=bool(k % 2), h_tag="h3") for k, g in enumerate(["douro", "madeira", "canarie", "spagna", "sicilia", "grecia", "bulgaria", "hungary", "marocco"]))
    body = f'''<main class="fdr"><nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="{L["home"]}">{e(L["home_l"])}</a></li><li aria-current="page">{e(L["crumb"])}</li></ol></nav>
<section class="fhero">{FIZZ_HERO}<div class="in"><div><span class="kick">{e(L["kicker"])}</span><h1>{h1}</h1><p class="lede pcred-x">{e(L["lede"])}</p><p class="sign">— {e(L["sign"])}</p>
<div class="hacts"><a class="btn btn-out" href="#champagne">{e(Z["scroll"])} ↓</a></div></div>
<figure class="hpic"><div class="frame">{img(hero, lang, eager=True, sizes="(max-width:900px) 92vw, 560px")}</div>
</figure></div></section>
<section class="facts" aria-label="{e(L["kicker"])}">{FIZZ_BAND}<div class="in"><ul>{facts}</ul></div></section>
<div class="story in">
{block("01", S[3][0], S[3][1], "champagne", lang, L, extra=train + ('<div class="dipl">' + gal("diplomi", lang, L, True) + '</div>' if "diplomi" in BY else ""))}
{solo("02", S[2][0], S[2][1], schools, "method")}
{solo("03", S[4][0], S[4][1][:2], f'<blockquote class="callout">{e(S[4][1][2])}</blockquote>', "origin")}
{block("04", S[0][0], S[0][1], "italia", lang, L)}
{block("05", S[1][0], S[1][1], "paris", lang, L, rev=True)}
{solo("06", S[5][0], S[5][1] + [Z["road"]], "", "travels")}
</div>
<div class="diary"><div class="in"><div class="diary-h"><h2>{e(Z["diary"])}</h2><p>{e(Z["diary_p"])}</p></div>{diary}</div></div>
<div class="story in">
{block("07", S[6][0], Z["dogs"][:2], "california", lang, L)}
{block("", Z["ch"]["argentina"][0], [Z["dogs"][2]], "argentina", lang, L, rev=True, h_tag="h3")}
<section class="fend" id="for-you">{FIZZ_BAND}
<img class="goat" src="/img/logo-emblem.webp" alt="" width="360" height="410" loading="lazy"><h2>{e(S[7][0])}</h2>{"".join(f"<p>{e(p)}</p>" for p in S[7][1])}
<a class="btn btn-primary" href="{L["app"]}">{e(L["cta"])}</a><a class="btn btn-out" href="{L["how"]}">{e(L["cta2"])}</a></section>
<p class="fnote">{e(L["photos_note"])} {e(L["indep"])}</p>
</div></main>
<dialog class="lb" id="lb" aria-label="{e(L["photo_of"])}"><button type="button" aria-label="{e(L["close"])}">×</button><img src="data:," alt=""><p></p></dialog>'''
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
