#!/usr/bin/env python3
"""Pilot reel: timeline from the recorded Azure clips. usage: timeline.py <script.json> <workdir> -> <workdir>/timeline.json"""
import json, os, sys
import numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'tts'))
import clips as AZ
s = json.load(open(sys.argv[1])); wd = sys.argv[2]; os.makedirs(wd + '/wav', exist_ok=True)
t = 0.35; out = []; prev = None
for i, l in enumerate(s['lines']):
    wav = f'{wd}/wav/{i:02d}.wav'
    if '--dry' in sys.argv:
        d = 0.5 + len(l['text']) * 0.068
        if prev is not None: t += {'ask': 0.7, 'end': 0.9}.get(l['scene'], 0.42) if l['scene'] != prev else 0.2
        out.append({'i': i, 'scene': l['scene'], 'text': l['text'], 't': round(t, 3), 'd': round(d, 3), 'wav': None}); t += d; prev = l['scene']; continue
    if 'Neural' in s['voice']:                      # Azure voice, recorded on GitHub and kept in the repo
        tx, frag = AZ.spoken(l.get('say', l['text'])); mp3 = AZ.find(s['voice'], tx, s.get('rate', '0%'), l.get('style'), frag)   # 'say': how the voice must pronounce it (SSML allowed), the captions keep 'text'
        if not mp3: sys.exit('not recorded: ' + l['text'])
        AZ.to_wav(mp3, wav, 44100)
    else:                                           # English: local Kokoro voice through lib/voice.py
        import subprocess, shutil
        jf, of = f'{wd}/job.json', f'{wd}/job-out.json'
        json.dump([{'id': 'x', 'text': l.get('say', l['text']), 'voice': s['voice'], 'speed': 1.0}], open(jf, 'w'))   # 'say' may respell a word (terroir → terwahr)
        subprocess.run(['python3', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib', 'voice.py'), 'synth', jf, of], check=True, stdout=subprocess.DEVNULL)
        src = json.load(open(of))['x']['wav']; x, sr = sf.read(src); x = x if x.ndim == 1 else x.mean(axis=1); sf.write(wav, x, sr)
    x, sr = sf.read(wav); e = np.abs(x) > 0.012; ix = np.nonzero(e)[0]   # trim the silence Azure leaves around a sentence
    ie = np.nonzero(np.abs(x) > 0.004)[0]   # the end uses a lower threshold: a soft last word ("dosaggio") must not be cut
    a, b = max(0, ix[0] - int(.03 * sr)), min(len(x), ie[-1] + int(.15 * sr)); x = x[a:b]; sf.write(wav, x, sr); d = len(x) / sr
    if prev is not None: t += {'ask': 0.7, 'end': 0.9}.get(l['scene'], 0.42) if l['scene'] != prev else 0.2
    out.append({'i': i, 'scene': l['scene'], 'text': l['text'], 't': round(t, 3), 'd': round(d, 3), 'wav': wav})
    t += d; prev = l['scene']
tl = {'id': s['id'], 'lang': s['lang'], 'topic': s.get('topic', 'champagne'), 'labels': s.get('labels', {}), 'anchors': s.get('anchors', {}), 'lines': out, 'dur': round(t + 3.2, 2), 'voiceEnd': round(t, 2)}
json.dump(tl, open(wd + '/timeline.json', 'w'), ensure_ascii=False, indent=1)
for o in out: print(f"{o['t']:6.2f} {o['d']:5.2f} {o['scene']:7s} {o['text']}")
print('dur', tl['dur'])
