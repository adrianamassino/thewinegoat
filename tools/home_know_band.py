#!/usr/bin/env python3
"""Homes: a visible "How much do you know about wine?" band right under the hero, with three points
(content kept up to date, learn by playing, challenge other wine experts). Idempotent; run from the repo root.
Add a language by adding its texts to T (homes without texts are left untouched)."""
import os, re, sys
T = {
 'en': ('', 'How much do you know about wine?', 'Find out in 10 minutes, then keep playing.', 'Take the challenge',
        [('Always up to date', 'Content verified and regularly updated to the current exam specifications.'),
         ('Learn by playing', 'Quizzes, games and flashcards instead of rereading the book.'),
         ('Challenge other wine experts', 'Challenge a friend and climb the leaderboard.')]),
 'it': ('it/', 'Quanto ne sai di vino?', 'Scoprilo in 10 minuti, poi continua a giocare.', 'Accetta la sfida',
        [('Sempre aggiornato', "Contenuti verificati e aggiornati regolarmente secondo le specifiche d'esame in vigore."),
         ('Impara giocando', 'Quiz, giochi e flashcard al posto delle riletture.'),
         ('Sfida altri esperti del vino', 'Sfida un amico e scala la classifica.')]),
 'fr': ('fr/', 'Que savez-vous vraiment du vin ?', 'Découvrez-le en 10 minutes, puis continuez à jouer.', 'Relever le défi',
        [('Toujours à jour', "Contenu vérifié et mis à jour régulièrement selon les spécifications d'examen en vigueur."),
         ('Apprendre en jouant', 'Quiz, jeux et flashcards plutôt que relire le livre.'),
         ("Défiez d'autres experts du vin", 'Défiez un ami et grimpez au classement.')]),
 'es': ('es/', '¿Cuánto sabes de vino?', 'Descúbrelo en 10 minutos y sigue jugando.', 'Acepta el reto',
        [('Siempre actualizado', 'Contenido verificado y actualizado periódicamente según las especificaciones vigentes del examen.'),
         ('Aprende jugando', 'Cuestionarios, juegos y tarjetas en lugar de releer el libro.'),
         ('Reta a otros expertos del vino', 'Reta a un amigo y sube en la clasificación.')]),
 'es-ar': ('es-ar/', '¿Cuánto sabés de vino?', 'Descubrilo en 10 minutos y seguí jugando.', 'Aceptá el desafío',
        [('Siempre actualizado', 'Contenido verificado y actualizado periódicamente según las especificaciones vigentes del examen.'),
         ('Aprendé jugando', 'Cuestionarios, juegos y tarjetas en lugar de releer el libro.'),
         ('Desafiá a otros expertos del vino', 'Desafiá a un amigo y subí en la clasificación.')]),
}
CSS = ('<style id="know3-css">.know3{position:relative;overflow:hidden;background:linear-gradient(135deg,#8c1d40,#5a1029);color:#fff;padding:54px 20px;text-align:center}'
       '.knowq{font-family:Fraunces,Georgia,serif;font-weight:800;font-size:clamp(30px,4.6vw,54px);line-height:1.05;margin:0 0 10px}.knowq a{color:#8c1d40;text-decoration:none;background:linear-gradient(transparent 72%,rgba(212,162,58,.5) 72% 92%,transparent 92%)}'
       '.hero3 h1{font-size:clamp(30px,4.2vw,50px)!important}'
       '.know3 h2{font-family:Fraunces,Georgia,serif;font-weight:800;font-size:clamp(34px,6vw,64px);line-height:1.05;margin:0 0 10px;color:#fff}'
       '.know3 .ks{font-family:Fraunces,Georgia,serif;font-weight:800;font-size:clamp(24px,3.4vw,36px);color:#fff;margin:0 0 26px}.know3 ul{list-style:none;margin:0 auto 28px;padding:0;max-width:1040px;display:grid;grid-template-columns:repeat(3,1fr);gap:18px;text-align:left}'
       '.know3 li{border:1px solid rgba(255,255,255,.28);border-radius:10px;padding:18px 20px}.know3 li b{display:block;font-family:Fraunces,Georgia,serif;font-size:21px;margin-bottom:4px;color:#f3d48a}'
       '.know3 li span{font-size:15.5px;line-height:1.5;color:#f8e9ee}.know3 .kb{display:inline-flex;align-items:center;min-height:52px;padding:12px 28px;border-radius:999px;background:#d4a23a;color:#2a1b20;font-weight:800;text-decoration:none;font-size:17px}'
       '.know3>*{position:relative;z-index:1}.know3 .kz{position:absolute;inset:0;z-index:0;pointer-events:none}'
       '.know3 .kz i{position:absolute;bottom:-30px;border-radius:50%;border:1px solid rgba(255,255,255,.45);background:radial-gradient(circle at 30% 28%,rgba(255,255,255,.8) 0 14%,rgba(255,255,255,.05) 40%);animation:know3 linear infinite;opacity:0}'
       '@keyframes know3{0%{transform:translateY(0) scale(.6);opacity:0}10%{opacity:.9}100%{transform:translateY(-560px) scale(1.1);opacity:0}}'
       '@media(max-width:760px){.know3 ul{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.know3 .kz{display:none}}</style>')
BUB = '<span class="kz" aria-hidden="true">' + ''.join(
    f'<i style="left:{l}%;width:{s}px;height:{s}px;animation-duration:{d}s;animation-delay:-{k}s"></i>'
    for l, s, d, k in [(4, 10, 11, 2), (11, 18, 15, 7), (19, 8, 9, 4), (27, 14, 13, 9), (36, 6, 10, 1), (44, 22, 17, 12), (53, 9, 12, 5), (61, 15, 14, 3), (70, 7, 9, 8), (78, 20, 16, 10), (86, 11, 12, 6), (94, 8, 10, 0)]) + '</span>'
n = 0
for lang, (d, h, sub, btn, pts) in T.items():
    p = d + 'index.html'
    if not os.path.exists(p): continue
    s = open(p, encoding='utf8').read()
    s2 = re.sub(r'<style id="know3-css">.*?</style>', '', s, flags=re.S)
    s2 = re.sub(r'\n?<section class="know3".*?</section>', '', s2, flags=re.S)
    i = s2.find('<section class="hero3">')
    if i < 0: continue
    j = s2.index('</section>', i) + len('</section>')
    href = re.search(r'href="([^"]+)"[^>]*>[^<]*10\s*min', s2[i:j]) or re.search(r'href="([^"]*/app/[^"]*)"', s2[i:j])
    href = href.group(1) if href else '/app/'
    band = (f'\n<section class="know3" id="know">{BUB}<p class="ks">{sub}</p><ul>'
            + ''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in pts) + f'</ul><a class="kb" href="{href}">{btn} →</a></section>')
    # the question itself sits in the hero, right above the main title
    s2 = re.sub(r'<p class="knowq">.*?</p>', '', s2)
    hero = s2[i:j]; hero2 = re.sub(r'(<h1[ >])', f'<p class="knowq"><a href="{href}">{h}</a></p>' + r'\1', hero, count=1)
    s2 = s2[:i] + hero2 + s2[j:]; j = i + len(hero2)
    s2 = s2[:j] + band + s2[j:]
    s2 = s2.replace('<title>', CSS + '<title>', 1)   # not before </head>: internal_links.py keeps its own style there
    if s2 != s: open(p, 'w', encoding='utf8').write(s2); n += 1
if '--quiet' not in sys.argv: print(f'home know band: {n} home(s) updated')
