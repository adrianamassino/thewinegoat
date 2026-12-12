#!/usr/bin/env python3
"""Pilot reel: the post text for one language (the whole voiceover, as the owner asks, then the link and a few tags). usage: captions.py <lang> <out.txt> [topic, default champagne]"""
import json, os, sys
d = os.path.dirname(os.path.abspath(__file__)); lang, out = sys.argv[1:3]
topic = sys.argv[3] if len(sys.argv) > 3 else 'champagne'
s = json.load(open(f'{d}/{topic}.{lang}.json')); lab = json.load(open(f'{d}/labels.{lang}.json')); L = [l['text'] for l in s['lines']]
short = topic.startswith('short.')
body = [l for l, x in zip(L, s['lines']) if x['scene'] not in (('hook', 'a', 'ask', 'end') if short else ('hook', 'ask', 'end'))]
ask = [l for l, x in zip(L, s['lines']) if x['scene'] == 'ask']; end = [l for l, x in zip(L, s['lines']) if x['scene'] == 'end']
tags = '#wine #winetips #winelovers #sommelier #wset #thewinegoat' if short else {'champagne': '#champagne #wine #sparklingwine #wset #winelovers #thewinegoat', 'barrel': '#wine #oak #barrel #winemaking #wset #winelovers #thewinegoat'}.get(topic, '#wine #wset #thewinegoat')
hook = [l for l, x in zip(L, s['lines']) if x['scene'] == 'hook'] or L[:1]
txt = ' '.join(hook) + "\n\n" + '\n'.join('• ' + b for b in body) + f"\n\n{' '.join(ask)}\n\n{' '.join(end)}\n👉 {lab['url']}\n\n{tags}\n"
open(out, 'w').write(txt); print(len(txt), 'chars')
