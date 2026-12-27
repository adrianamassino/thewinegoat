#!/usr/bin/env python3
"""Reel pilot, "Goat explains" look: music + a light layer of sound effects + voice, then mux with the rendered picture.
usage: audio_gx.py <workdir> <music style> <out.mp4> [cues.json]

Like audio.py, plus the effects: cues.json is a list of {"t": seconds, "kind": "whoosh" | "pop" | "tick" | "chime" | "thump",
"gain": 1.0, "pan": 0.0}. The effects are synthesised here (numpy, no samples), sit inside the music bed and are ducked
with it under the voice, so they are only really heard between the sentences: on a scene change, a switch, a label.
Without cues.json it does exactly what audio.py does."""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
from scipy.signal import butter, lfilter

SR = 44100
rng = np.random.default_rng(11)

def band(x, lo, hi):
    b, a = butter(2, [lo / (SR / 2), hi / (SR / 2)], 'band'); return lfilter(b, a, x)

def whoosh(d=.56):                       # air moving past: noise whose colour rises and falls
    n = int(d * SR); u = np.linspace(0, 1, n); x = rng.standard_normal(n)
    y = band(x, 250, 900) * (1 - u) ** 2 + band(x, 900, 2600) * 2 * u * (1 - u) + band(x, 2600, 6500) * u ** 2 * .7
    return y * np.sin(np.pi * u) ** 1.6

def pop(f0=540, d=.09):                  # a small "bloop"
    n = int(d * SR); t = np.arange(n) / SR; f = f0 * np.exp(-t * 9); ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.minimum(1, t / .003) * np.exp(-t * 38)

def tick(f0=2100):                       # a switch: click, clack
    def one(f, d=.03):
        n = int(d * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * f * t) + .5 * rng.standard_normal(n) * np.exp(-t * 500)) * np.exp(-t * 170)
    a, b = one(f0), one(f0 * .72); y = np.zeros(int(.1 * SR)); y[:len(a)] += a; i = int(.055 * SR); y[i:i + len(b)] += b * .8; return y

def chime(f0=1318.5, d=1.1):             # two soft bell notes, a fifth apart
    def note(f, d):
        n = int(d * SR); t = np.arange(n) / SR; y = sum(g * np.sin(2 * np.pi * f * m * t) * np.exp(-t * k) for m, g, k in ((1, 1, 4.5), (2.76, .35, 7), (5.4, .15, 11)))
        return y * np.minimum(1, t / .004)
    a, b = note(f0, d), note(f0 * 1.5, d - .08); y = np.zeros(int(d * SR)); y[:len(a)] += a; i = int(.08 * SR); y[i:i + len(b)] += b * .8; return y

def thump(d=.2):                         # a stamp landing
    n = int(d * SR); t = np.arange(n) / SR; f = 55 + 70 * np.exp(-t * 30); ph = 2 * np.pi * np.cumsum(f) / SR
    y = np.sin(ph) * np.exp(-t * 20); b, a = butter(2, 900 / (SR / 2), 'low'); nz = lfilter(b, a, rng.standard_normal(n)) * np.exp(-t * 90) * .6; return y + nz

KINDS = {'whoosh': (whoosh, .30), 'pop': (pop, .28), 'tick': (tick, .28), 'chime': (chime, .26), 'thump': (thump, .40)}   # generator, peak level next to music that peaks around 0.6: some 10 dB under the music while they sound

def effects(cues, dur):
    out = np.zeros((2, int((dur + 2) * SR)))
    for q in cues:
        fn, peak = KINDS[q['kind']]; y = fn(**q.get('args', {})); y = y / (np.abs(y).max() + 1e-9) * peak * q.get('gain', 1.0)
        i = max(0, int(q['t'] * SR)); y = y[: out.shape[1] - i]; n = len(y)
        if q['kind'] == 'whoosh': p = np.linspace(-.5, .5, n) * (1 if q.get('pan', 1) >= 0 else -1)     # it crosses the picture
        else: p = np.full(n, q.get('pan', 0.0))
        out[0, i:i + n] += y * np.cos((p + 1) * np.pi / 4); out[1, i:i + n] += y * np.sin((p + 1) * np.pi / 4)
    return out

if __name__ == '__main__':
    wd, style, outp = sys.argv[1:4]; lib = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')
    tl = json.load(open(wd + '/timeline.json')); dur = tl['dur']
    subprocess.run(['python3', lib + '/music.py', style, str(dur + .5), wd + '/music-raw.wav'], check=True)
    bed = wd + '/music-raw.wav'
    if len(sys.argv) > 4:
        m, sr = sf.read(bed, dtype='float64'); m = m.T; fx = effects(json.load(open(sys.argv[4])), dur)[:, :m.shape[1]]
        m[:, :fx.shape[1]] += fx; bed = wd + '/bed.wav'; sf.write(bed, np.clip(m, -1, 1).T, sr, subtype='PCM_16'); sf.write(wd + '/fx.wav', fx.T, sr, subtype='PCM_16')
    cfg = {'dur': dur, 'music': bed, 'clips': [{'wav': l['wav'], 't': l['t']} for l in tl['lines']], 'out': wd + '/mix.wav',
           'voice_lufs': -16, 'duck_db': 14, 'bed_lufs': -22, 'target_lufs': -15, 'tp': -1.5}
    json.dump(cfg, open(wd + '/mix.json', 'w'))
    print(subprocess.run(['python3', lib + '/voice.py', 'mix', wd + '/mix.json'], check=True, capture_output=True, text=True).stdout.strip().split('\n')[-1])
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wd + '/video.mp4', '-i', wd + '/mix.wav', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k',
                    '-af', f'afade=t=out:st={dur - 1.2}:d=1.2', '-shortest', '-movflags', '+faststart', outp], check=True)
