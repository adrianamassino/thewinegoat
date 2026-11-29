# -*- coding: utf-8 -*-
"""Internal links: every language version is reachable from its own home, in its own language. Idempotent.
Run from the repo root (the tools/site_i18n/build.py sync runs it on every build, before the sitemaps):

    python3 tools/seo_tech/internal_links.py            # fix what needs fixing
    python3 tools/seo_tech/internal_links.py --check    # change nothing, exit 1 if a page would change
    python3 tools/seo_tech/internal_links.py --report   # change nothing, print the crawl of every language from its home
    options: --quiet

Nothing here is a list kept by hand: "the same page in another language" comes from the hreflang alternates that the
pages themselves carry, and the pages come from the built site (same inventory as tools/seo_tech/sitemaps.py).

1. Links to another language (everywhere except the language menus): when a page of /de/ links to the English, Spanish…
   version of a page that also exists in German, the link is pointed to the German page (and its hreflang="…" hint is
   dropped). Links to a page that has no version in that language are left alone.
2. Every home gets a structured "All WSET guides" section (<!--guidedir--> … <!--/guidedir-->, rebuilt on every run,
   styles in <!--guidedir-css-->): the page families of tools/site_i18n/slugs.json, tools/seo_core/slugs.json and
   tools/seo_sp/slugs.json that exist in that language, grouped (Level 1, 2, 3, Diploma, practice questions, mock
   exams, study guides, how to pass, spirits, schools; a new family is placed by its key, e.g. wset-level-3 → Level 3,
   unknown ones under "More guides"). Link text = the page's own <h1> without its subtitle; group labels in the
   language of the home. It is the last section of the home, right above the footer, and lists every guide of the
   language: the 28 Level 3 region pages in their own full-width group, how it works / FAQ / other pages under "More guides";
   no section on a home whose language has no guide yet.
   It replaces the older flat "More WSET resources" list of the en/it/fr/es/th/tr homes, so a home never has two
   link blocks. Any page of the language that the home still would not reach is added under "More guides", so
   every indexable page is reachable from its home (tools/seo_tech/audit.py fails otherwise).
3. The footer "For schools" link gets its label in the language of the home.
5. Meta descriptions of regional versions (es-ar) from tools/seo_tech/regional_meta.json (the builders copy them
   from the base language otherwise).
4. Regional hreflang codes follow one policy on every page (see hreflang_regions): es-UY → the Argentine page,
   redundant country codes removed.
6. Every guide gets the complete "All WSET guides" directory of its language in its footer (<!--fguides--> … <!--/fguides-->,
   see footer_guides): every guide links to every other guide of the same language, so every link has its backlink.
   Grouped (Level 1, 2, 3, Level 3 by region, Diploma, Spirits, practice questions, mock exams, study guides, more);
   link text = the target's <h1> without its subtitle; labels from T. Inside the footer = page chrome: no lastmod change.
7. Every other page with a footer (homes, About, founder page, photo credits) gets a compact titled directory of the main pages
   of its language at the top of its footer (<!--fsite--> … <!--/fsite-->, see footer_site).
8. The schools pages, whose text links no guide, get the level / preparation guides before their closing call to action
   (<!--guidelinks--> … <!--/guidelinks-->, see school_links): every guide links at least 3 other guides from its text.
tools/seo_tech/audit.py fails when a page has no inbound link from its language, is more than 3 clicks from its home, has no
footer directory, or (a guide) links fewer than 3 other guides from its text."""
import html, json, os, re, sys
from collections import Counter, OrderedDict
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sitemaps as SM

SITE = SM.SITE
A, Z = '<!--guidelinks-->', '<!--/guidelinks-->'
MENUS = re.compile(r'<nav class="seolangs".*?</nav>|<details class="lg3">.*?</details>|<nav class="seolinks wrap intl-links".*?</nav>', re.S)
KEEP = re.compile(r'<head\b.*?</head>|<script\b.*?</script>|<style\b.*?</style>|<template\b.*?</template>|<!--(?!/?guidelinks-->).*?-->|' + MENUS.pattern, re.S | re.I)
ATAG = re.compile(r'<a\b[^>]*>', re.I)
HREF = re.compile(r'\bhref="([^"]*)"')
OWNLIST = re.compile(r'<nav class="seolinks wrap"(?! intl-links)[^>]*>.*?</nav>', re.S)


def home_of(locale): return '/' if locale == 'en' else f'/{locale}/'


def split_href(h):
    """internal href → (path, rest) with rest = ?query#fragment; None for external / non-page links"""
    h = html.unescape(h)
    if h.startswith(SITE): h = h[len(SITE):] or '/'
    if not h.startswith('/') or h.startswith('//'): return None
    m = re.match(r'([^?#]*)(.*)$', h)
    return m.group(1), m.group(2)


class Site:
    def __init__(self):
        self.pages = OrderedDict((d['url'][len(SITE):], d) for d in SM.scan())
        self.html = {}
        self.ver = {}    # path → {locale: path} of the indexable versions of the same page (from the page's own hreflang)
        for p, d in self.pages.items():
            if d['reason'] is not None: continue
            v = {}
            for code, h in d['alts']:
                t = h[len(SITE):] if h.startswith(SITE) else h
                q = self.pages.get(t)
                if code != 'x-default' and q and q['reason'] is None: v.setdefault(q['locale'], t)
            self.ver[p] = v

    def read(self, p):
        if p not in self.html: self.html[p] = open(self.pages[p]['path'], encoding='utf8').read()
        return self.html[p]

    def ok(self, p): return p in self.pages and self.pages[p]['reason'] is None

    def links(self, p):
        """internal page links of the content of p, language menus excluded"""
        s = self.read(p); b = s[s.find('<body'):] if '<body' in s else s
        b = KEEP.sub(' ', b)
        out = []
        for m in ATAG.finditer(b):
            h = HREF.search(m.group(0)); t = split_href(h.group(1)) if h else None
            if t and t[0] in self.pages: out.append(t[0])
        return out

    def crawl(self, locale):
        """{path: clicks from the home} for the pages of one language, following only links that stay in that language"""
        home = home_of(locale)
        if home not in self.pages: return {}
        dist = {home: 0}; q = [home]
        while q:
            x = q.pop(0)
            for y in self.links(x):
                if y not in dist and self.pages[y]['locale'] == locale: dist[y] = dist[x] + 1; q.append(y)
        return dist

    def locales(self):
        return sorted({d['locale'] for d in self.pages.values() if d['reason'] is None}, key=lambda l: (l != 'en', l))

    def members(self, locale):
        return [p for p, d in self.pages.items() if d['locale'] == locale and d['reason'] is None]


def remap(S, p):
    """links of page p to another language → the page's own language when that version exists; returns (html, n)"""
    s = S.read(p); loc = S.pages[p]['locale']; n = 0
    def tag(m):
        nonlocal n
        t = m.group(0)
        if re.search(r'\s(lang|data-lang)=', t): return t      # a deliberate link to another language
        h = HREF.search(t); x = split_href(h.group(1)) if h else None
        if not x or x[0] not in S.pages or S.pages[x[0]]['locale'] == loc: return t
        own = S.ver.get(x[0], {}).get(loc)
        if not own: return t
        n += 1
        t = t[:h.start(1)] + html.escape(own + x[1], quote=True) + t[h.end(1):]
        return re.sub(r'\s+hreflang="[^"]*"', '', t)
    out = []; last = 0
    for m in KEEP.finditer(s):
        out.append(ATAG.sub(tag, s[last:m.start()])); out.append(m.group(0)); last = m.end()
    out.append(ATAG.sub(tag, s[last:]))
    return ''.join(out), n


def h1_of(S, p):
    m = re.search(r'<h1[^>]*>(.*?)</h1>', S.read(p), re.S)
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', m.group(1)))).strip() if m else ''


def short(t):
    """the part of an <h1> before its subtitle ('WSET Level 3 mock exam: free practice test' → 'WSET Level 3 mock exam')"""
    for sep in (': ', '：', ' — ', ' – '):
        if sep in t and len(t.split(sep)[0]) >= 8: return t.split(sep)[0].strip()
    return t


# ---------------------------------------------------------------- "All WSET guides" directory on every home
# category → page groups (keys of tools/site_i18n/slugs.json, tools/seo_core/slugs.json as core:<key>, tools/seo_sp/slugs.json as sp:<key>)
CATS = [
    ('l1', ['wset-level-1', 'wset-level-1-study-guide']),
    ('l2', ['wset-level-2', 'wset-level-2-grapes-and-regions', 'wset-level-2-vs-level-3']),
    ('l3', ['wset-level-3', 'wset-level-3-exam-format', 'wset-level-3-grape-varieties', 'wset-level-3-flashcards', 'wset-systematic-approach-to-tasting']),
    ('dip', ['wset-diploma-level-4', 'wset-diploma-study-tips']),
    ('qs', ['core:practice', 'wset-level-1-practice-questions', 'wset-level-2-practice-questions', 'wset-level-3-practice-questions',
            'wset-level-3-short-answer-questions', 'wset-3-questions-by-region']),
    ('mock', ['core:mock', 'wset-level-3-mock-exam']),
    ('study', ['core:prep', 'core:wine', 'wset-levels-explained', 'core:flashcards', 'core:planner', 'is-wset-worth-it', 'wset-vs-court-of-master-sommeliers']),
    ('pass', ['how-to-pass-wset-level-2', 'how-to-pass-wset-level-3']),
    ('sp', ['sp:hub', 'sp:l1', 'sp:l2', 'sp:l3', 'sp:qs', 'sp:stills', 'sp:cats', 'sp:cocktails']),
    ('school', ['schools']),
    ('more', []),
]
SKIPKEYS = re.compile(r'^wset-3-questions__|^core:(how|faq)$')   # region pages: one click below "questions by region"; app pages: own home block


def cat_of(k):
    for c, ks in CATS:
        if k in ks: return c
    if SKIPKEYS.search(k): return None
    for rx, c in ((r'level-1|level1', 'l1'), (r'level-2', 'l2'), (r'level-3', 'l3'), (r'diploma|level-4', 'dip'), (r'how-to-pass', 'pass'),
                  (r'mock', 'mock'), (r'question|practice', 'qs'), (r'^sp:|spirit', 'sp'), (r'school', 'school')):
        if re.search(rx, k): return c
    return 'more'


T = {  # heading, then the categories in CATS order
 'en': ['All WSET guides', 'WSET Level 1', 'WSET Level 2', 'WSET Level 3', 'WSET Diploma', 'Practice questions', 'Mock exams', 'Study guides', 'How to pass WSET exams', 'WSET Spirits', 'WSET schools and providers', 'More guides'],
 'it': ['Tutte le guide WSET', 'WSET Livello 1', 'WSET Livello 2', 'WSET Livello 3', 'WSET Diploma', 'Domande di esercitazione', "Simulazioni d'esame", 'Guide di studio', 'Come superare gli esami WSET', 'WSET Spirits', 'Scuole e corsi WSET', 'Altre guide'],
 'fr': ['Tous les guides WSET', 'WSET Niveau 1', 'WSET Niveau 2', 'WSET Niveau 3', 'WSET Diploma', "Questions d'entraînement", "Examens blancs", 'Guides de révision', 'Réussir les examens WSET', 'WSET Spirits', 'Écoles et organismes WSET', 'Autres guides'],
 'es': ['Todas las guías WSET', 'WSET Nivel 1', 'WSET Nivel 2', 'WSET Nivel 3', 'WSET Diploma', 'Preguntas de práctica', 'Simulacros de examen', 'Guías de estudio', 'Cómo aprobar los exámenes WSET', 'WSET Spirits', 'Escuelas y centros WSET', 'Más guías'],
 'es-ar': ['Todas las guías WSET', 'WSET Nivel 1', 'WSET Nivel 2', 'WSET Nivel 3', 'WSET Diploma', 'Preguntas de práctica', 'Simulacros de examen', 'Guías de estudio', 'Cómo aprobar los exámenes WSET', 'WSET Spirits', 'Escuelas e institutos WSET', 'Más guías'],
 'de': ['Alle WSET-Leitfäden', 'WSET Level 1', 'WSET Level 2', 'WSET Level 3', 'WSET Diploma', 'Übungsfragen', 'Probeprüfungen', 'Lernleitfäden', 'WSET-Prüfungen bestehen', 'WSET Spirits', 'WSET-Schulen und Anbieter', 'Weitere Leitfäden'],
 'nl': ['Alle WSET-gidsen', 'WSET Level 1', 'WSET Level 2', 'WSET Level 3', 'WSET Diploma', 'Oefenvragen', 'Proefexamens', 'Studiegidsen', 'WSET-examens halen', 'WSET Spirits', 'WSET-scholen en aanbieders', 'Meer gidsen'],
 'pl': ['Wszystkie przewodniki WSET', 'WSET Level 1', 'WSET Level 2', 'WSET Level 3', 'WSET Diploma', 'Pytania ćwiczeniowe', 'Egzaminy próbne', 'Materiały do nauki', 'Jak zdać egzaminy WSET', 'WSET Spirits', 'Szkoły i ośrodki WSET', 'Więcej przewodników'],
 'pt': ['Todos os guias WSET', 'WSET Nível 1', 'WSET Nível 2', 'WSET Nível 3', 'WSET Diploma', 'Perguntas de treino', 'Exames simulados', 'Guias de estudo', 'Como passar nos exames WSET', 'WSET Spirits', 'Escolas e formadores WSET', 'Mais guias'],
 'pt-br': ['Todos os guias WSET', 'WSET Nível 1', 'WSET Nível 2', 'WSET Nível 3', 'WSET Diploma', 'Questões de treino', 'Simulados', 'Guias de estudo', 'Como passar nas provas WSET', 'WSET Spirits', 'Escolas e cursos WSET', 'Mais guias'],
 'ru': ['Все руководства WSET', 'WSET Level 1', 'WSET Level 2', 'WSET Level 3', 'WSET Diploma', 'Тренировочные вопросы', 'Пробные экзамены', 'Учебные материалы', 'Как сдать экзамены WSET', 'WSET Spirits', 'Школы и провайдеры WSET', 'Другие руководства'],
 'el': ['Όλοι οι οδηγοί WSET', 'WSET Level 1', 'WSET Level 2', 'WSET Level 3', 'WSET Diploma', 'Ερωτήσεις εξάσκησης', 'Δοκιμαστικές εξετάσεις', 'Οδηγοί μελέτης', 'Πώς να περάσεις τις εξετάσεις WSET', 'WSET Spirits', 'Σχολές και φορείς WSET', 'Περισσότεροι οδηγοί'],
 'ja': ['WSETガイド一覧', 'WSETレベル1', 'WSETレベル2', 'WSETレベル3', 'WSET Diploma', '練習問題', '模擬試験', '学習ガイド', 'WSET試験の合格法', 'WSET Spirits', 'WSETスクール・認定校', 'その他のガイド'],
 'ko': ['WSET 가이드 전체', 'WSET 레벨 1', 'WSET 레벨 2', 'WSET 레벨 3', 'WSET Diploma', '연습문제', '모의고사', '학습 가이드', 'WSET 시험 합격 전략', 'WSET Spirits', 'WSET 교육기관', '기타 가이드'],
 'zh-hans': ['全部 WSET 指南', 'WSET Level 1', 'WSET Level 2', 'WSET Level 3', 'WSET Diploma', '练习题', '模拟考试', '学习指南', '如何通过 WSET 考试', 'WSET Spirits', 'WSET 学校与课程机构', '更多指南'],
 'zh-hant': ['全部 WSET 指南', 'WSET Level 1', 'WSET Level 2', 'WSET Level 3', 'WSET Diploma', '練習題', '模擬考試', '學習指南', '如何通過 WSET 考試', 'WSET Spirits', 'WSET 學校與課程機構', '更多指南'],
 'ar': ['جميع أدلة WSET', 'WSET المستوى 1', 'WSET المستوى 2', 'WSET المستوى 3', 'WSET Diploma', 'أسئلة تدريبية', 'امتحانات تجريبية', 'أدلة دراسية', 'كيف تجتاز امتحانات WSET', 'WSET Spirits', 'مدارس ومراكز WSET', 'أدلة أخرى'],
 'th': ['คู่มือ WSET ทั้งหมด', 'WSET ระดับ 1', 'WSET ระดับ 2', 'WSET ระดับ 3', 'WSET Diploma', 'ข้อสอบฝึกหัด', 'ข้อสอบจำลอง', 'คู่มือการเรียน', 'วิธีสอบ WSET ให้ผ่าน', 'WSET Spirits', 'โรงเรียนและสถาบัน WSET', 'คู่มืออื่นๆ'],
 'tr': ['Tüm WSET rehberleri', 'WSET Seviye 1', 'WSET Seviye 2', 'WSET Seviye 3', 'WSET Diploma', 'Alıştırma soruları', 'Deneme sınavları', 'Çalışma rehberleri', 'WSET sınavlarını geçmek', 'WSET Spirits', 'WSET okulları ve kurumları', 'Diğer rehberler'],
}
SCHOOL_LABEL = {'en': 'For schools', 'it': 'Per le scuole', 'fr': 'Pour les écoles', 'es': 'Para escuelas', 'es-ar': 'Para escuelas', 'de': 'Für Weinschulen',
                'nl': 'Voor wijnscholen', 'pl': 'Dla szkół', 'pt': 'Para escolas', 'pt-br': 'Para escolas', 'ru': 'Для школ', 'el': 'Για σχολές', 'ja': 'スクール向け',
                'ko': '교육기관용', 'zh-hans': '面向学校', 'zh-hant': '學校專區', 'ar': 'للمدارس', 'th': 'สำหรับโรงเรียน', 'tr': 'Okullar için'}

# the 11 languages added later (tools/site_i18n/newlangs.py)
import sys as _sys, os as _os; _sys.path.insert(0, _os.path.join(_os.path.dirname(_os.path.abspath(__file__)), '../site_i18n')); import newlangs as NL
NL.merge(T, NL.GUIDEDIR); NL.merge(SCHOOL_LABEL, NL.SCHOOL_LABEL)
D0, D1 = '<!--guidedir-->', '<!--/guidedir-->'
C0, C1 = '<!--guidedir-css-->', '<!--/guidedir-css-->'
CSS = (C0 + '<style>.gdir{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(250px,100%),1fr));gap:14px;margin:16px 0 0}'
       '.gdir>div{background:#fff;border:1px solid rgba(94,16,40,.12);border-radius:14px;padding:14px 16px}'
       '.gdir h3{font-family:Fraunces,Georgia,serif;font-size:16px;line-height:1.3;margin:0 0 8px;color:#5e1028}.gdir ul{list-style:none;margin:0;padding:0}'
       '.gdir li{margin:0 0 7px;line-height:1.35;overflow-wrap:anywhere}.gdir a{font-size:14.5px;color:inherit;text-decoration:none;border-bottom:1px solid rgba(94,16,40,.3)}'
       '.gdir a:hover{color:#5e1028;border-bottom-color:#5e1028}.gdir a:focus-visible{outline:2px solid #8c1d40;outline-offset:2px;border-radius:3px}'
       '.gdir .gd-region{grid-column:1/-1}.gdir .gd-region ul{columns:4 200px;column-gap:24px}.gdir .gd-region li{break-inside:avoid}</style>' + C1)


def families():
    """[(key, {locale: path})] from the slug files, in file order"""
    out = []
    for f, pre in (('tools/site_i18n/slugs.json', ''), ('tools/seo_core/slugs.json', 'core:'), ('tools/seo_sp/slugs.json', 'sp:')):
        if os.path.exists(f):
            out += [(pre + k, v) for k, v in json.load(open(f, encoding='utf8')).items()]
    return out


def directory(S, locale, extra=()):
    """the html of the 'All WSET guides' section of one home ('' when the language has no guide, None without labels).
    Every guide of the language is listed (tools/seo_tech/internal_links.py guides()): the families of the slug files by
    category, the 28 Level 3 region pages in their own full-width group (label = the <h1> of 'questions by region'), any
    other guide (how it works, FAQ, wine maps…) under 'More guides'."""
    lab = T.get(locale)
    if not lab: return None
    cats = OrderedDict((c, []) for c, _ in CATS[:4]); cats['region'] = []
    for c, _ in CATS[4:]: cats[c] = []
    order = {k: i for c, ks in CATS for i, k in enumerate(ks)}
    seen = set(); hub = None
    for k, v in families():
        p = v.get(locale)
        if not (p and S.ok(p) and p != home_of(locale)) or p in seen: continue
        if k == 'wset-3-questions-by-region': hub = p
        c = 'region' if k.startswith('wset-3-questions__') else cat_of(k) or 'more'
        cats[c].append((order.get(k, 99), p)); seen.add(p)
    for p in list(guides(S, locale)) + list(extra):
        if p not in seen: cats['more'].append((99, p)); seen.add(p)
    names = dict(zip([c for c, _ in CATS], lab[1:]))
    names['region'] = short(h1_of(S, hub)) if hub else lab[3]
    blocks = []
    allp = [p for items in cats.values() for _, p in items]
    used = Counter(short(h1_of(S, p)) for p in allp)   # a short form shared by two pages anywhere in the section → their full <h1>
    for c, items in cats.items():
        if not items: continue
        ps = [p for _, p in sorted(items, key=lambda x: x[0])]
        labels = [short(h1_of(S, p)) for p in ps]
        li = ''.join(f'<li><a href="{html.escape(p, quote=True)}">{html.escape(t if used[t] == 1 else h1_of(S, p))}</a></li>' for p, t in zip(ps, labels))
        cl = ' class="gd-region"' if c == 'region' else ''
        blocks.append(f'<div{cl}><h3>{html.escape(names[c])}</h3><ul>{li}</ul></div>')
    if not blocks: return ''
    return (f'{D0}<section class="sec3 lvl3 gdirs" id="wset-guides" aria-labelledby="wset-guides-h"><div class="w"><h2 id="wset-guides-h">{html.escape(lab[0])}</h2>'
            f'<div class="gdir">{"".join(blocks)}</div></div></section>{D1}')


def strip_generated(s):
    for a, z in ((A, Z), (D0, D1), (C0, C1)): s = re.sub(re.escape(a) + '.*?' + re.escape(z), '', s, flags=re.S)
    return s


def guide_list(S, locale):
    """the home of `locale` with its 'All WSET guides' section, every indexable page of the language reachable from it"""
    home = home_of(locale)
    s = strip_generated(S.read(home))
    s = OWNLIST.sub('', s)   # the older flat 'More WSET resources' list: the directory replaces it (no duplicate block)
    s = re.sub(r'(<a class="fschool"[^>]*>)[^<]*(</a>)', lambda m: m.group(1) + html.escape(SCHOOL_LABEL.get(locale, m.group(0))) + m.group(2), s, count=1) \
        if locale in SCHOOL_LABEL else s
    if '</main>' not in s or locale not in T: S.html[home] = s; return s
    extra = []
    for _ in range(8):
        sec = directory(S, locale, extra)
        new = s.replace('</main>', sec + '</main>', 1)   # the last section of the home, right above the footer
        if sec: new = new.replace('</head>', CSS + '</head>', 1)
        S.html[home] = new
        dist = S.crawl(locale)
        miss = sorted(p for p in S.members(locale) if p not in dist and p not in extra)
        if not miss: break
        extra += miss
    return S.html[home]


# ---------------------------------------------------------------- "All WSET guides" directory at the bottom of every guide
# Every guide of a language links to every other guide of the same language, from its footer (<!--fguides--> … <!--/fguides-->,
# inside <footer class="foot">, rebuilt on every run; styles: .fguides in assets/seo.css). The block is the same on all the
# guides of a language (the current page is plain text with aria-current), so every link has its backlink by construction.
# Guides = the indexable pages of the language that have the guide footer (class="foot"), except the home (it has its own
# directory in <main>, above), About and photo credits. Links only within the language, never to noindex pages.
# It sits inside <footer>, which is page chrome for the sitemap lastmod fingerprint (tools/seo_tech/sitemaps.py CHROME), so it
# moves no date; commit it with "[seo-meta]" in the subject so the JSON-LD dateModified (tools/geo/sitewide.py) does not move either.
F0, F1 = '<!--fguides-->', '<!--/fguides-->'
FRX = re.compile(re.escape(F0) + '.*?' + re.escape(F1), re.S)
FOOT = '<footer class="foot"><div class="wrap">'
FGROUPS = [('l1', 1), ('l2', 2), ('l3', 3), ('region', None), ('dip', 4), ('sp', 9), ('qs', 5), ('mock', 6), ('study', 7), ('more', 11)]  # (group, label index in T)
NOT_GUIDE = re.compile(r'class="[^"]*\bpcred\b')   # photo credits pages
try: ABOUT = {SITE + u for u in json.load(open(os.path.join(SM.ROOT, 'tools/geo/slugs.json'), encoding='utf8'))['about'].values()}
except Exception: ABOUT = set()


def fgroup(k):
    if k is None: return 'study'                     # pages outside the slug files (wine maps, level test…)
    if k.startswith('wset-3-questions__'): return 'region'
    if k in ('core:how', 'core:faq'): return 'more'
    c = cat_of(k)
    return {'pass': 'study', 'school': 'more', None: 'more'}.get(c, c)


def guides(S, locale):
    """the pages of one language that carry (and are listed in) the footer directory"""
    home = home_of(locale); out = []
    for p in S.members(locale):
        if p == home or S.pages[p]['url'] in ABOUT: continue
        s = S.read(p)
        if FOOT not in s or NOT_GUIDE.search(s): continue
        out.append(p)
    return out


def footer_dir(S, locale, ps):
    """{group: (label, [(path, link text)])} for the guides ps of one language, in a stable order"""
    lab = T[locale]; key = {}
    order = {k: i for c, ks in CATS for i, k in enumerate(ks)}
    for k, v in families():
        p = v.get(locale)
        if p: key.setdefault(p, k)
    groups = OrderedDict((g, []) for g, _ in FGROUPS)
    for p in ps: groups[fgroup(key.get(p))].append((order.get(key.get(p), 99), p))
    hub = next((p for p in ps if key.get(p) == 'wset-3-questions-by-region'), None)
    names = {g: lab[i] if i is not None else (short(h1_of(S, hub)) if hub else lab[3]) for g, i in FGROUPS}
    def fshort(p):
        if key.get(p) == 'schools': return lab[10]      # the schools page's <h1> is a pitch, not a title
        if key.get(p) == 'core:faq': return h1_of(S, p)  # 'WSET Preparation: Frequently Asked Questions': the subtitle is the point
        t = short(h1_of(S, p))
        if t == h1_of(S, p) and ':' in t and len(t.split(':')[0]) >= 8: t = t.split(':')[0].strip()   # 'WSETレベル3 南アフリカ:練習問題と解答'
        return t or h1_of(S, p)
    lst = OrderedDict((g, [p for _, p in sorted(items)]) for g, items in groups.items() if items)
    labels = {p: fshort(p) for ps2 in lst.values() for p in ps2}
    seen = Counter(labels.values())   # a short form shared by two pages → their full <h1>
    return OrderedDict((g, (names[g], [(p, labels[p] if seen[labels[p]] == 1 else h1_of(S, p)) for p in ps2])) for g, ps2 in lst.items())


def footer_block(locale, D, cur):
    e = lambda x: html.escape(x, quote=True)
    parts = []
    for g, (name, items) in D.items():
        li = ''.join(f'<li><span aria-current="page">{e(t)}</span></li>' if p == cur else f'<li><a href="{e(p)}">{e(t)}</a></li>' for p, t in items)
        parts.append(f'<details class="fg fg-{g}"{"" if g == "region" else " open"}><summary>{e(name)}</summary><ul>{li}</ul></details>')
    return (f'{F0}<nav class="fguides" aria-labelledby="fguides-h"><h2 id="fguides-h">{e(T[locale][0])}</h2><div class="fg-grid">{"".join(parts)}</div></nav>'
            '<script>if(matchMedia("(max-width:640px)").matches)document.querySelectorAll(".fguides details[open]").forEach(function(d){d.open=false})</script>' + F1)


def footer_guides(S):
    """adds / refreshes the footer directory on every guide; returns {locale: number of guides}"""
    stats = {}
    for l in S.locales():
        ps = guides(S, l) if l in T else []
        for p in S.members(l):   # a page that is no longer a guide loses its stale block
            s = S.html.get(p) or S.read(p)
            if F0 in s and p not in ps: S.html[p] = FRX.sub('', s)
        if len(ps) < 2: continue
        D = footer_dir(S, l, ps)
        for p in ps:
            s = FRX.sub('', S.html.get(p) or S.read(p))
            S.html[p] = s.replace(FOOT, FOOT + footer_block(l, D, p), 1)
        stats[l] = len(ps)
    return stats


# ---------------------------------------------------------------- compact site directory in the footer of every other page
# The pages without the full guide directory (homes, About, founder page, photo credits) get a compact titled block of the most
# important links of their language at the top of their footer (<!--fsite--> … <!--/fsite-->, rebuilt on every run): level hubs,
# how to pass / exam format / tasting / study tools, practice questions and mock exams, and "The Wine Goat" (home, About, founder
# page, how it works, FAQ, schools, photo credits, the app). Only pages of the same language (never another language, never
# noindex, never external); a column keeps at most 8 links. Labels already in the site: column headings from T, link text = the
# target's <h1> without its subtitle (as in the guide directory), the footer labels of About / photo credits / founder page /
# schools as the page footers already print them, the app button of the home's header. A language whose only page is its home
# lists the home's own menu (its sections) and its app buttons. Styles: .fsite in assets/seo.css, inlined (<!--fsite-css-->)
# on the pages that do not load seo.css (homes). No script; inside <footer> = page chrome: no lastmod change.
S0, S1 = '<!--fsite-->', '<!--/fsite-->'
SRX = re.compile(re.escape(S0) + '.*?' + re.escape(S1), re.S)
SC0, SC1 = '<!--fsite-css-->', '<!--/fsite-css-->'
SCRX = re.compile(re.escape(SC0) + '.*?' + re.escape(SC1), re.S)
FOOT3 = '<footer class="foot3"><div class="w">'
FSITE = [(0, ['wset-level-1', 'wset-level-2', 'wset-level-3', 'wset-diploma-level-4', 'sp:hub', 'wset-levels-explained', 'core:wine', 'wset-level-2-vs-level-3']),
         (8, ['how-to-pass-wset-level-3', 'how-to-pass-wset-level-2', 'wset-level-3-exam-format', 'wset-systematic-approach-to-tasting', 'core:prep',
              'core:planner', 'core:flashcards', 'wset-level-3-grape-varieties']),
         (5, ['core:practice', 'wset-level-3-practice-questions', 'wset-level-3-short-answer-questions', 'wset-3-questions-by-region', 'core:mock',
              'wset-level-3-mock-exam', 'wset-level-2-practice-questions', 'wset-level-1-practice-questions'])]
FSITE_CSS = ('.fsite{margin:0 0 28px;padding:0 0 24px;border-bottom:1px solid rgba(255,255,255,.16);text-align:start}'
             '.fsite .fs-vh{position:absolute!important;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}'
             '.fsite .fs-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(170px,100%),1fr));gap:20px 28px;align-items:start}'
             '.fsite h3{font-family:Fraunces,Georgia,serif;font-size:15.5px;font-weight:700;line-height:1.3;color:#f3d58c;margin:0 0 8px;letter-spacing:.01em}'
             '.fsite ul{list-style:none;margin:0;padding:0}.fsite li{margin:0;padding:4px 0;font-size:14px;line-height:1.4;overflow-wrap:anywhere}'
             '.fsite a{color:#f6eef0;text-decoration:underline;text-decoration-color:rgba(246,238,240,.38);text-decoration-thickness:1px;text-underline-offset:3px}'
             '.fsite a:hover{color:#fff;text-decoration-color:#f3d58c}.fsite a:focus-visible{outline:2px solid #f3d58c;outline-offset:2px;border-radius:3px}'
             '.fsite [aria-current]{color:#fff;font-weight:700}'
             '@media (max-width:640px){.fsite .fs-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 18px}.fsite li{padding:6px 0}}'
             '@media (max-width:340px){.fsite .fs-grid{grid-template-columns:1fr}}')
FOOTLINK = re.compile(r'<a class="(fabout|ffounder|fschool|fphotos)" href="([^"]+)"[^>]*>([^<]+)</a>')


def fkeys(locale):
    """{path: family key} of one language"""
    key = {}
    for k, v in families():
        p = v.get(locale)
        if p: key.setdefault(p, k)
    return key


def home_bits(S, locale):
    """(app button (href, text), sign-in (href, text), menu [(href, text)]) from the home's header"""
    home = home_of(locale)
    s = S.html.get(home) or S.read(home); hd = re.search(r'<header\b.*?</header>', s, re.S); hd = hd.group(0) if hd else ''
    def absol(h):
        h = html.unescape(h)
        if h.startswith(('/', '#', 'http')): return h
        base = home
        while h.startswith('../'): h = h[3:]; base = '/'
        return (base if base != home else home) + (h[2:] if h.startswith('./') else h)
    txt = lambda x: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', x))).strip()
    app = re.search(r'<a class="[^"]*\bb3p\b[^"]*" href="([^"]+)"[^>]*>(.*?)</a>', hd, re.S)
    sign = re.search(r'<a class="lnk3" href="([^"]+)"[^>]*>(.*?)</a>', hd, re.S)
    menu = re.search(r'<ul class="nav3">(.*?)</ul>', hd, re.S)
    items = [(h, txt(t)) for h, t in re.findall(r'<a href="(#[^"]+)"[^>]*>(.*?)</a>', menu.group(1), re.S)] if menu else []
    return ((absol(app.group(1)), txt(app.group(2))) if app else None, (absol(sign.group(1)), txt(sign.group(2))) if sign else None, items)


def footer_site_dir(S, locale):
    """[(heading, [(href, link text)])] of one language"""
    lab = T.get(locale); home = home_of(locale); mem = set(S.members(locale))
    key = fkeys(locale); bykey = {k: p for p, k in key.items() if p in mem}
    app, sign, menu = home_bits(S, locale)
    cols = []
    if lab and len(mem) > 1:
        for i, ks in FSITE:
            ps = [bykey[k] for k in ks if k in bykey][:8]
            if ps: cols.append((lab[i], [(p, compact(flabel(S, p, key.get(p), lab))) for p in ps]))
    own = OrderedDict()   # footer links of the language (About, founder page, schools, photo credits) as the footers print them
    for p in sorted(mem):
        s = S.html.get(p) or S.read(p); f = re.search(r'<footer\b.*?</footer>', s, re.S)
        for c, h, t in FOOTLINK.findall(f.group(0) if f else ''):
            x = split_href(h)
            if x and x[0] in mem and c not in own: own[c] = (x[0], html.unescape(t).strip())
    twg = [(home, 'thewinegoat.com')]
    if 'fabout' in own: twg.append(own['fabout'])
    if 'ffounder' in own: twg.append(own['ffounder'])
    for k in ('core:how', 'core:faq'):
        if k in bykey: twg.append((bykey[k], compact(flabel(S, bykey[k], k, lab))))
    if 'schools' in bykey: twg.append((bykey['schools'], own['fschool'][1] if 'fschool' in own else flabel(S, bykey['schools'], 'schools', lab)))
    if 'fphotos' in own: twg.append(own['fphotos'])
    if len(mem) == 1:   # a language with only its home: the home's own menu
        twg += [(home + h, t) for h, t in menu if t]
        if sign: twg.append(sign)
    if app: twg.append(app)
    seen = set(); twg = [x for x in twg if not (x[0] in seen or seen.add(x[0]))]
    cols.append(('The Wine Goat', twg[:9]))
    return cols


def footer_site_block(cols, cur):
    e = lambda x: html.escape(x, quote=True)
    parts = []
    for n, (h, items) in enumerate(cols):
        li = ''.join(f'<li><span aria-current="page">{e(t)}</span></li>' if p == cur else f'<li><a href="{e(p)}">{e(t)}</a></li>' for p, t in items)
        parts.append(f'<div class="fs-col"><h3>{e(h)}</h3><ul>{li}</ul></div>')
    return (f'{S0}<nav class="fsite" aria-labelledby="fsite-h"><h2 id="fsite-h" class="fs-vh">The Wine Goat</h2>'
            f'<div class="fs-grid">{"".join(parts)}</div></nav>{S1}')


def compact(t):
    """a footer link text without its trailing clause ('WSET practice questions online, with answers and explanations' →
    'WSET practice questions online'), when what remains is still a title"""
    for sep in (', ', '，', '、', '، '):
        if sep in t and len(t.split(sep)[0]) >= (6 if re.search(r'[\u3000-\u9fff\uac00-\ud7af]', t) else 14): return t.split(sep)[0].strip()
    return t


def flabel(S, p, k, lab):
    """the link text of a guide in the footer blocks: its <h1> without the subtitle"""
    if k == 'schools' and lab: return lab[10]      # the schools page's <h1> is a pitch, not a title
    if k == 'core:faq': return h1_of(S, p)          # 'WSET Preparation: Frequently Asked Questions': the subtitle is the point
    t = short(h1_of(S, p))
    if t == h1_of(S, p) and ':' in t and len(t.split(':')[0]) >= 8: t = t.split(':')[0].strip()
    return t or h1_of(S, p)


def footer_site(S):
    """adds / refreshes the compact footer directory on every indexable page that has no full guide directory; returns the number of pages"""
    n = 0
    for l in S.locales():
        cols = None
        for p in S.members(l):
            s = SCRX.sub('', SRX.sub('', S.html.get(p) or S.read(p)))
            if F0 in s or (FOOT not in s and FOOT3 not in s): S.html[p] = s; continue
            if cols is None: cols = footer_site_dir(S, l)
            b = footer_site_block(cols, p)
            s = s.replace(FOOT, FOOT + b, 1) if FOOT in s else s.replace(FOOT3, FOOT3 + b, 1)
            if '/assets/seo.css' not in s[:s.find('</head>')]: s = s.replace('</head>', SC0 + '<style>' + FSITE_CSS + '</style>' + SC1 + '</head>', 1)
            S.html[p] = s; n += 1
    return n


# ---------------------------------------------------------------- related guides on the pages whose text has none (schools pages)
# Every guide has at least 3 in-body links to other guides of its language (tools/seo_tech/audit.py). The schools pages are a pitch
# with no guide link in their text: they get the level guides they talk about (Level 1, 2, 3, Diploma) and the exam preparation,
# practice questions and mock exams pages, right before the closing call to action (<!--guidelinks--> … <!--/guidelinks-->,
# heading = 'All WSET guides' of T, link text = the target's <h1> without its subtitle).
GL_KEYS = ['wset-level-1', 'wset-level-2', 'wset-level-3', 'wset-diploma-level-4', 'core:prep', 'core:practice', 'core:mock']
GRX = re.compile(re.escape(A) + '.*?' + re.escape(Z), re.S)


def body_guide_links(S, p, gset):
    """the other guides of gset that p links to from its <main> (breadcrumbs, menus, footer excluded)"""
    s = S.html.get(p) or S.read(p); m = re.search(r'<main\b.*?</main>', s, re.S)
    b = re.sub(r'<nav class="crumbs".*?</nav>', '', m.group(0) if m else '', flags=re.S)
    b = KEEP.sub(' ', b); out = set()
    for h in HREF.findall(' '.join(ATAG.findall(b))):
        x = split_href(h)
        if x and x[0] in gset and x[0] != p: out.add(x[0])
    return out


def school_links(S):
    n = 0
    for l in S.locales():
        if l not in T: continue
        key = fkeys(l); mem = set(S.members(l))
        sch = [p for p, k in key.items() if k == 'schools' and p in mem]
        for p in sch:
            s = GRX.sub('', S.html.get(p) or S.read(p)); S.html[p] = s
            gs = set(guides(S, l))
            if len(body_guide_links(S, p, gs)) >= 3: continue
            ps = [q for k in GL_KEYS for q, kk in key.items() if kk == k and q in gs][:8]
            if len(ps) < 3: continue
            li = ''.join(f'<li><a href="{html.escape(q, quote=True)}">{html.escape(flabel(S, q, key.get(q), T[l]))}</a></li>' for q in ps)
            blk = f'{A}<section class="seosec glinks"><h2>{html.escape(T[l][0])}</h2><ul>{li}</ul></section>{Z}'
            i = s.find('<section class="bfin">')
            s = s[:i] + blk + s[i:] if i >= 0 else s.replace('</main>', blk + '</main>', 1)
            S.html[p] = s; n += 1
    return n


def orphans(S, locale):
    """indexable pages of one language that no other page of the same language links to (none for a one-page language)"""
    mem = S.members(locale); ms = set(mem); inb = set()
    if len(mem) < 2: return []
    for p in mem:
        for q in S.links(p):
            if q in ms and q != p: inb.add(q)
    return [p for p in mem if p not in inb]


# ---------------------------------------------------------------- regional hreflang codes (one policy on every page)
ALT = re.compile(r'(\s*)<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">')
SAME_AS = {'es-UY': 'es-AR'}   # Uruguay reads the Argentine (rioplatense) version; every other Spanish-speaking country gets generic es


def hreflang_regions(s):
    """Policy: generic language codes (+ es-AR, pt-BR, zh-Hans, zh-Hant for the real regional versions, + es-UY → the
    es-AR page wherever an es-AR page exists). A country code that points to the same URL as its generic language code
    is redundant and removed (it-CH, fr-CA, en-GB, es-MX, es-419, pt-PT… on the homes): the generic code already serves
    every country of that language that has no version of its own."""
    head_end = s.find('</head>')
    if head_end < 0: return s, 0
    head = s[:head_end]; tags = list(ALT.finditer(head))
    if not tags: return s, 0
    href = {m.group(2): m.group(3) for m in tags}
    out = head; n = 0
    for m in reversed(tags):
        code, h = m.group(2), m.group(3)
        if code in SAME_AS:
            want = href.get(SAME_AS[code])
            if want == h: continue
            new = '' if want is None else m.group(1) + f'<link rel="alternate" hreflang="{code}" href="{want}">'
            out = out[:m.start()] + new + out[m.end():]; n += 1
            continue
        lang, _, reg = code.partition('-')
        if reg and len(reg) in (2, 3) and (reg.isupper() or reg.isdigit()) and href.get(lang) == h:
            out = out[:m.start()] + out[m.end():]; n += 1
    for code, base in SAME_AS.items():
        if base in href and code not in href:
            m = next(x for x in ALT.finditer(out) if x.group(2) == base)
            out = out[:m.end()] + m.group(1) + f'<link rel="alternate" hreflang="{code}" href="{href[base]}">' + out[m.end():]; n += 1
    return out + s[head_end:], n


# ---------------------------------------------------------------- regional meta descriptions
META = 'tools/seo_tech/regional_meta.json'


def regional_meta(s, path, M):
    """the description of tools/seo_tech/regional_meta.json for this path in <meta name=description>, og: and twitter:"""
    want = M.get(path)
    if not want: return s, 0
    v = html.escape(want, quote=True); n = 0
    def sub(rx, s):
        nonlocal n
        new = re.sub(rx, lambda m: m.group(1) + v + m.group(2), s, count=1)
        if new != s: n += 1
        return new
    head_end = s.find('</head>'); head = s[:head_end]
    for attr in ('name="description"', 'property="og:description"', 'name="twitter:description"'):
        head = sub(r'(<meta ' + re.escape(attr) + r' content=")[^"]*(")', head)
    return head + s[head_end:], n


def report(S):
    rows = []
    for l in S.locales():
        dist = S.crawl(l); mem = S.members(l)
        orph = sorted(p for p in mem if p not in dist)
        c = Counter(dist[p] for p in mem if p in dist)
        rows.append((l, len(mem), len(mem) - len(orph), c, orph))
    return rows


def main():
    os.chdir(SM.ROOT)
    check = '--check' in sys.argv; quiet = '--quiet' in sys.argv
    S = Site()
    if '--report' in sys.argv:
        print('language | indexable pages | reached from its home | 1 click | 2 clicks | 3+ clicks | not reached | no inbound link')
        for l, n, r, c, orph in report(S):
            o = orphans(S, l)
            print(f'{l:8} | {n:3} | {r:3} | {c[1]:3} | {c[2]:3} | {sum(v for k, v in c.items() if k > 2):3} | {len(orph)} {orph[:5]} | {len(o)} {o[:5]}')
        return 0
    before = {p: S.read(p) for p in S.pages}
    nl = 0
    for p in S.pages:
        if S.pages[p]['reason'] is not None: continue
        s, n = remap(S, p)
        if n: S.html[p] = s; nl += n
    nh = 0
    for p in S.pages:
        if S.pages[p]['reason'] is not None: continue
        s, n = hreflang_regions(S.html.get(p) or S.read(p))
        if n: S.html[p] = s; nh += n
    M = json.load(open(META, encoding='utf8')) if os.path.exists(META) else {}
    nm = 0
    for p in S.pages:
        if p in M:
            s, n = regional_meta(S.html.get(p) or S.read(p), p, M)
            if n: S.html[p] = s; nm += 1
    fg = footer_guides(S)
    homes = []
    for l in S.locales():
        if home_of(l) not in S.pages: continue
        if D0 in guide_list(S, l): homes.append(l)
    fs = footer_site(S)
    nsch = school_links(S)
    changed = [p for p in S.pages if S.html.get(p, before[p]) != before[p]]
    if not check:
        for p in changed: open(S.pages[p]['path'], 'w', encoding='utf8').write(S.html[p])
    if not quiet or check:
        print(f'internal links: {len(changed)} page(s) {"would change" if check else "updated"} ({nl} link(s) pointed to the page\'s own language; '
              + (f'{nh} regional hreflang tag(s) normalised; ' if nh else '') + f'"All WSET guides" section on {len(homes)} home(s): {", ".join(homes) or "none"}; '
              + f'footer guide directory on {sum(fg.values())} guide(s) in {len(fg)} language(s); compact footer directory on {fs} other page(s); '
              + f'related guides on {nsch} schools page(s))')
    return 1 if check and changed else 0


if __name__ == '__main__':
    sys.exit(main())
