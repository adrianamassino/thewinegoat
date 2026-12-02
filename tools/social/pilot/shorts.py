#!/usr/bin/env python3
"""Short reels: writes short.<topic>.<lang>.json (script + labels) for tools/social/pilot/short.js from the texts below.
   usage: shorts.py write            -> the script files
          shorts.py ask <request-id> -> the Azure request with every clip that is not recorded yet
   The 'did you know' and ending lines are the ones of champagne.<lang>.json (already recorded)."""
import json, os, sys
D = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(D, '..', '..', 'tts'))
LANGS = ['it', 'en', 'fr', 'es', 'es-ar', 'de', 'pt-br', 'pl', 'pt', 'nl', 'tr', 'el', 'ru']
T = json.load(open(os.path.join(D, 'shorts.texts.json'), encoding='utf8'))
ALIAS = T.pop('_alias', {})      # per language: words the voice must be told how to say

def script(topic, lang):
    bf = f'{D}/champagne.{lang}.json'; base = json.load(open(bf if os.path.exists(bf) else f'{D}/base.{lang}.json', encoding='utf8')); x = T[topic][lang]
    lines = [{'scene': s, 'text': x[s]} for s in ('hook', 'a', 'f1', 'f2', 'f3', 'f4', 'f5') if s in x]
    for l in lines:
        if x.get('say', {}).get(l['scene']): l['say'] = x['say'][l['scene']]
        elif lang in ALIAS:
            import re
            rx = re.compile('|'.join(re.escape(w) for w in sorted(ALIAS[lang], key=len, reverse=True)))
            say = rx.sub(lambda m: f'<sub alias="{ALIAS[lang][m.group(0)]}">{m.group(0)}</sub>', l['text'])
            if say != l['text']: l['say'] = say
    lines += [l for l in base['lines'] if l['scene'] in ('ask', 'end')]
    lab = {'kind': topic, 'q1': x['q'][0], 'q2': x['q'][1], 'key': x['key'], 'split': T[topic].get('split', .5), 'split4': T[topic].get('split4', .55)}
    if x.get('level'): lab['level'] = x['level']
    for i, c in enumerate(x['chips']): lab[f'c{i + 1}'] = c
    return {'id': f'short-{topic}', 'topic': 'short', 'lang': lang, 'voice': base['voice'], 'labels': lab, 'lines': lines}

if sys.argv[1] == 'write':
    for topic in T:
        for lang in LANGS:
            if lang in T[topic]: json.dump(script(topic, lang), open(f'{D}/short.{topic}.{lang}.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    print('written')
elif sys.argv[1] == 'ask':
    import clips as AZ
    cl = []
    for topic in T:
        for lang in LANGS:
            if lang == 'en' or lang not in T[topic]: continue
            s = script(topic, lang)
            for l in s['lines']:
                tx, frag = AZ.spoken(l.get('say', l['text'])); c = {'voice': s['voice'], 'text': tx}
                if frag: c['ssml'] = frag
                cl.append(c)
    print(AZ.ask(sys.argv[2], cl, note='short reels'))
