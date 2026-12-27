#!/usr/bin/env python3
"""Reel pilot: when each word of a voice line starts, so captions can follow the voice word by word.
usage: wordtimes.py <workdir> [script.json]   (reads and rewrites <workdir>/timeline.json: every line gets "w", one start time
       per word; with the script, its labels and the hand-made bubble breaks "br" of its lines are copied too)

No speech recogniser is needed. A line is cut where the voice really pauses (silences of at least 0.12 s; shorter ones are
the closures of p, t, k inside a word); each pause is given to the comma, colon or full stop it is closest to, going by
where that mark should fall if the words shared the time in proportion to their length; the marks the voice runs through
without pausing are left alone. Inside each piece the words share the time in proportion to their length."""
import json, re, sys
import numpy as np, soundfile as sf

wd = sys.argv[1]; tl = json.load(open(wd + '/timeline.json'))
if len(sys.argv) > 2:
    sc = json.load(open(sys.argv[2])); tl['labels'] = sc.get('labels', {})
    for l, q in zip(tl['lines'], sc['lines']):
        assert l['text'] == q['text'], l['text']
        if 'br' in q: l['br'] = q['br']
for l in tl['lines']:
    words = l['text'].split(' '); x, sr = sf.read(l['wav']); x = x if x.ndim == 1 else x.mean(axis=1)
    hop = int(sr * .005); n = len(x) // hop; rms = np.sqrt(np.mean(x[:n * hop].reshape(n, hop) ** 2, axis=1) + 1e-12)
    rms = np.convolve(rms, np.ones(5) / 5, 'same'); quiet = rms < max(rms.max() * .045, .004)
    sp = np.nonzero(~quiet)[0]; a, b = sp[0], sp[-1] + 1                       # where the voice starts and ends
    gaps = []; i = a
    while i < b:
        if quiet[i]:
            j = i
            while j < b and quiet[j]: j += 1
            if (j - i) * .005 >= .12: gaps.append((i, j))
            i = j
        else: i += 1
    wgt = [len(re.sub(r'[^\w]', '', q)) + 1.2 for q in words]
    cuts = [k for k, q in enumerate(words[:-1]) if re.search(r'[,:;.?!]$', q)]   # the words after which the voice may pause
    pieces = []; start = 0; t0 = a; used = 0
    for g0, g1 in gaps:
        cand = [k for k in cuts if k >= start]
        if not cand: break
        tot = sum(wgt[start:]); exp = {k: t0 + (b - t0) * sum(wgt[start:k + 1]) / tot for k in cand}
        k = min(cand, key=lambda q: abs(exp[q] - g0))
        if abs(exp[k] - g0) * .005 > .7: continue
        pieces.append((start, k + 1, t0, g0)); start = k + 1; t0 = g1; used += 1
    pieces.append((start, len(words), t0, b))
    w = [0.0] * len(words)
    for i0, i1, f0, f1 in pieces:
        wt = wgt[i0:i1]; tot = sum(wt); acc = 0
        for k, q in enumerate(wt): w[i0 + k] = round(l['t'] + (f0 + (f1 - f0) * acc / tot) * .005, 3); acc += q
    l['w'] = w
    print(f"{l['scene']:6s} pauses {used}/{len(cuts)}  " + ' '.join(f"{q}@{t - l['t']:.2f}" for q, t in zip(words, w)))
json.dump(tl, open(wd + '/timeline.json', 'w'), ensure_ascii=False, indent=1)
