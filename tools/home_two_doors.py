#!/usr/bin/env python3
"""Homes: two doors in the hero instead of the two buttons.
Goat Academy (exam preparation) opens the app in study mode; Goat Play (learn wine by playing) opens it in play mode.
The app keeps the choice, so each visitor lands on their own screen afterwards.
Idempotent; run from the repo root. Add a language by adding its texts to T (homes without texts are left untouched)."""
import os, re
T = {
 'en': ('', 'Mock exams, flashcards and a study plan built on your exam date.', 'Start studying free', 'How much do you know about wine? Find out by playing, a few minutes a day. Free.', 'Take the challenge'),
 'it': ('it/', "Simulazioni, flashcard e un piano di studio costruito sulla tua data d'esame.", 'Inizia a studiare gratis', 'Quanto ne sai di vino? Scoprilo giocando, pochi minuti al giorno. Gratis.', 'Accetta la sfida'),
 'fr': ('fr/', "Examens blancs, flashcards et un plan d'étude calé sur votre date d'examen.", 'Commencer à réviser gratuitement', 'Que savez-vous vraiment du vin ? Découvrez-le en jouant, quelques minutes par jour. Gratuit.', 'Relever le défi'),
 'es': ('es/', 'Simulacros, tarjetas y un plan de estudio a medida de tu fecha de examen.', 'Empieza a estudiar gratis', '¿Cuánto sabes de vino? Descúbrelo jugando, unos minutos al día. Gratis.', 'Acepta el reto'),
 'es-ar': ('es-ar/', 'Simulacros, flashcards y un plan de estudio a medida de tu fecha de examen.', 'Empezá a estudiar gratis', '¿Cuánto sabés de vino? Descubrilo jugando, unos minutos por día. Gratis.', 'Aceptá el desafío'),
 'de': ('de/', 'Probeprüfungen, Lernkarten und ein Lernplan, abgestimmt auf deinen Prüfungstermin.', 'Kostenlos lernen', 'Wie viel weißt du über Wein? Finde es spielerisch heraus, ein paar Minuten am Tag. Kostenlos.', 'Nimm die Herausforderung an'),
 'pt-br': ('pt-br/', 'Simulados, flashcards e um plano de estudo feito para a data da sua prova.', 'Comece a estudar grátis', 'Quanto você sabe de vinho? Descubra jogando, alguns minutos por dia. Grátis.', 'Aceite o desafio'),
 'pt': ('pt/', 'Exames simulados, flashcards e um plano de estudo feito para a data do seu exame.', 'Comece a estudar grátis', 'Quanto sabe de vinho? Descubra a jogar, alguns minutos por dia. Grátis.', 'Aceite o desafio'),
 'pl': ('pl/', 'Egzaminy próbne, fiszki i plan nauki dopasowany do daty twojego egzaminu.', 'Zacznij naukę za darmo', 'Ile wiesz o winie? Sprawdź, grając kilka minut dziennie. Za darmo.', 'Podejmij wyzwanie'),
}
LEVELS = 'WSET® 1 · 2 · 3 · Diploma'
CSS = ('<style id="doors3-css">.doors3{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:22px 0 6px;max-width:680px}'
       '.door3{display:flex;flex-direction:column;gap:8px;border-radius:22px;padding:22px 22px 20px;text-decoration:none}'
       '.door3 b{font-family:Fraunces,Georgia,serif;font-weight:800;font-size:clamp(24px,2.6vw,30px);line-height:1.1}'
       '.door3 span{font-size:15.5px;line-height:1.45}.door3 small{font-weight:800;font-size:14px;letter-spacing:.02em}'
       '.door3 i{font-style:normal;margin-top:auto;display:flex;align-items:center;justify-content:center;min-height:50px;padding:10px 16px;border-radius:999px;font-weight:800;font-size:16px;text-align:center}'
       '.door3.da{background:linear-gradient(160deg,#8c1d40,#5a1029);color:#fff;box-shadow:0 18px 36px -22px rgba(90,16,41,.9)}.door3.da span{color:#f8e9ee}.door3.da small{color:#f3d48a}.door3.da i{background:#fdf6ec;color:#6d1631}'
       '.door3.dp{background:#ecdcb8;color:#5a1029}.door3.dp span{color:#4a3a2c}.door3.dp i{background:linear-gradient(180deg,#a3264f,#8c1d40);color:#fff}'
       '.door3:hover i,.door3:focus-visible i{filter:brightness(1.06)}.door3:focus-visible{outline:3px solid #d4a23a;outline-offset:3px}'
       '.hero3 .doors3+.ctas3>a{display:none}'
       '@media(max-width:620px){.doors3{grid-template-columns:1fr}}</style>')
n = 0
for lang, (d, a_txt, a_btn, p_txt, p_btn) in T.items():
    p = d + 'index.html'
    if not os.path.exists(p): continue
    s = open(p, encoding='utf8').read()
    s2 = re.sub(r'<style id="doors3-css">.*?</style>', '', s, flags=re.S)
    s2 = re.sub(r'<div class="doors3">.*?</div><!--/doors3-->', '', s2, flags=re.S)
    i = s2.find('<section class="hero3">')
    if i < 0: continue
    j = s2.index('</section>', i)
    k = s2.find('<div class="ctas3">', i, j)
    if k < 0: continue
    m = re.search(r'href="([^"#]*/app/[^"#]*)#', s2[k:j]) or re.search(r'href="([^"#]*/app/[^"#]*)"', s2[k:j])
    base = m.group(1) if m else '/app/'
    doors = (f'<div class="doors3"><a class="door3 da" href="{base}#go=start&amp;mode=exam"><b>Goat Academy</b><span>{a_txt}</span><small>{LEVELS}</small><i>{a_btn}</i></a>'
             f'<a class="door3 dp" href="{base}#go=play&amp;mode=play"><b>Goat Play</b><span>{p_txt}</span><i>{p_btn}</i></a></div><!--/doors3-->')
    s2 = s2[:k] + doors + s2[k:]
    s2 = s2.replace('</head>', CSS + '</head>', 1)
    if s2 != s: open(p, 'w', encoding='utf8').write(s2); n += 1
print('homes updated:', n)
