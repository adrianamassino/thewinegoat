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
   language of the home. The 28 Level 3 region pages are not listed (one click below "questions by region").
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
   link text = the target's <h1> without its subtitle; labels from T. Inside the footer = page chrome: no lastmod change."""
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
       '.gdir h3{font-size:15px;line-height:1.3;margin:0 0 8px;color:#5e1028}.gdir ul{list-style:none;margin:0;padding:0}'
       '.gdir li{margin:0 0 7px;line-height:1.35}.gdir a{font-size:14.5px;color:inherit;text-decoration:none;border-bottom:1px solid rgba(94,16,40,.2)}'
       '.gdir a:hover{color:#5e1028;border-bottom-color:#5e1028}</style>' + C1)


def families():
    """[(key, {locale: path})] from the slug files, in file order"""
    out = []
    for f, pre in (('tools/site_i18n/slugs.json', ''), ('tools/seo_core/slugs.json', 'core:'), ('tools/seo_sp/slugs.json', 'sp:')):
        if os.path.exists(f):
            out += [(pre + k, v) for k, v in json.load(open(f, encoding='utf8')).items()]
    return out


def directory(S, locale, extra=()):
    """the html of the 'All WSET guides' section of one home (None when the language has no labels yet)"""
    lab = T.get(locale)
    if not lab: return None
    cats = OrderedDict((c, []) for c, _ in CATS)
    order = {k: i for c, ks in CATS for i, k in enumerate(ks)}
    for k, v in families():
        c = cat_of(k); p = v.get(locale)
        if c and p and S.ok(p) and p != home_of(locale): cats[c].append((order.get(k, 99), p))
    for p in extra: cats['more'].append((99, p))
    blocks = []
    for i, (c, items) in enumerate(cats.items()):
        if not items: continue
        ps = [p for _, p in sorted(items, key=lambda x: x[0])]
        labels = [short(h1_of(S, p)) for p in ps]
        li = ''.join(f'<li><a href="{html.escape(p, quote=True)}">{html.escape(t if labels.count(t) == 1 else h1_of(S, p))}</a></li>' for p, t in zip(ps, labels))
        blocks.append(f'<div><h3>{html.escape(lab[i + 1])}</h3><ul>{li}</ul></div>')
    return (f'{D0}<section class="sec3 lvl3" id="wset-guides"><div class="w"><h2>{html.escape(lab[0])}</h2>'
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
        i = s.find('<!--/corelinks-->', s.find('id="wset-prep"')) if 'id="wset-prep"' in s else -1   # after the 'prepare for WSET' block
        new = s[:i + 17] + sec + s[i + 17:] if i >= 0 and i < s.find('</main>') else s.replace('</main>', sec + '</main>', 1)
        new = new.replace('</head>', CSS + '</head>', 1)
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
        print('language | indexable pages | reached from its home | 1 click | 2 clicks | 3+ clicks | not reached')
        for l, n, r, c, orph in report(S):
            print(f'{l:8} | {n:3} | {r:3} | {c[1]:3} | {c[2]:3} | {sum(v for k, v in c.items() if k > 2):3} | {len(orph)} {orph[:5]}')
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
    changed = [p for p in S.pages if S.html.get(p, before[p]) != before[p]]
    if not check:
        for p in changed: open(S.pages[p]['path'], 'w', encoding='utf8').write(S.html[p])
    if not quiet or check:
        print(f'internal links: {len(changed)} page(s) {"would change" if check else "updated"} ({nl} link(s) pointed to the page\'s own language; '
              + (f'{nh} regional hreflang tag(s) normalised; ' if nh else '') + f'"All WSET guides" section on {len(homes)} home(s): {", ".join(homes) or "none"}; '
              + f'footer guide directory on {sum(fg.values())} guide(s) in {len(fg)} language(s))')
    return 1 if check and changed else 0


if __name__ == '__main__':
    sys.exit(main())
