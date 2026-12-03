#!/usr/bin/env python3
"""Homes, all languages: every Diploma unit (D1-D6) is now in the app. Rewrites the sentences that said
"D1, D2, D4 and D5 available, D3 and D6 in preparation" (hero text, Level 4 card, badge) to "D1–D6 available",
keeping each language's own words. Also fixes the stored hero texts in tools/site_i18n/home_wset_block.json. Idempotent."""
import re, glob, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
END = r'.。।։'
# "… D1, D2, D4 and D5 <available>, D3 and D6 <in preparation>."  ->  "… D1–D6 <available>."
A = re.compile(r'D1, D2, D4 (?:[^\s<>]+ )?(?:ו-)?D5([^,;؛،<>' + END + r']*?)\s*[,;؛،·]\s*(?:[^<>' + END + r']*?)D6[^<>' + END + r']*([' + END + r']?)')
B = re.compile(r'D1[,、・·،] ?D2[,、・·،] ?D4[,、・·،] ?D5(?=[ 는はが])')          # badge: "D1, D2, D4, D5 available"
# languages whose sentence has another shape: exact replacements
X = [
 ('الوحدات D1 و D2 و D4 و D5 متاحة في التطبيق؛ والوحدتان D3 و D6 قيد الإعداد.', 'الوحدات D1–D6 متاحة في التطبيق.'),
 ('D1・D2・D4・D5はアプリで提供中、D3とD6は準備中です。', 'D1〜D6はアプリで提供中です。'),
 ('D1, D2, D4, D5는 앱에서 이용할 수 있고, D3와 D6는 준비 중이에요.', 'D1–D6 모두 앱에서 이용할 수 있어요.'),
 ('D1、D2、D4 和 D5 已在应用中上线，D3 和 D6 准备中。', 'D1–D6 已在应用中上线。'),
 ('D1、D2、D4 和 D5 已在應用程式中上線，D3 和 D6 準備中。', 'D1–D6 已在應用程式中上線。'),
 ('เปิดให้ใช้ยูนิต D1, D2, D4 และ D5 แล้ว ส่วน D3 และ D6 อยู่ระหว่างจัดทำ', 'เปิดให้ใช้ยูนิต D1–D6 แล้ว'),
 ('D1, D2, D4 และ D5 อยู่ในแอปแล้ว ส่วน D3 และ D6 อยู่ระหว่างจัดทำ', 'D1–D6 อยู่ในแอปแล้ว'),
 ('ޔުނިޓް D1، D2، D4 އަދި D5 ލިބެން އެބައޮތް، D3 އާއި D6 ތައްޔާރުކުރަމުން ދަނީ.', 'ޔުނިޓް D1–D6 ލިބެން އެބައޮތް.'),
 ('D1، D2، D4 އަދި D5 އެޕުގައި އެބައޮތް؛ D3 އާއި D6 ތައްޔާރުކުރަމުން ދަނީ.', 'D1–D6 އެޕުގައި އެބައޮތް.'),
]
def fix(s):
    for a_, b_ in X: s = s.replace(a_, b_)
    s = s.replace('&#x27;', '\x01')          # apostrophes are written as entities: keep their ';' out of the pattern
    s = A.sub(lambda m: 'D1–D6' + m.group(1) + m.group(2), s)
    return B.sub('D1–D6', s).replace('\x01', '&#x27;')
def main():
    n = 0
    for f in [ROOT / 'index.html'] + [pathlib.Path(p) for p in glob.glob(str(ROOT / '*' / 'index.html')) if '/app/' not in p] + [ROOT / 'tools' / 'site_i18n' / 'home_wset_block.json']:
        s = f.read_text(encoding='utf-8'); t = fix(s)
        if t != s: f.write_text(t, encoding='utf-8'); n += 1
    print('files changed:', n)
if __name__ == '__main__':
    main()
