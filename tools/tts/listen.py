#!/usr/bin/env python3
"""Listen-back check for recorded voice lines: nobody can listen here, so a speech recogniser does.
Every line is transcribed (Whisper small, via sherpa-onnx) and compared with the text that was meant to be spoken.
A word the recogniser hears differently is a line to re-record or re-spell. It catches misread and swallowed words and
mangled foreign names. It does NOT judge accent, stress or vowel quality: those still need a human ear.

  python3 tools/tts/listen.py social <lang> [batch-03]     # every line of the localised reels of that batch
  python3 tools/tts/listen.py file <lang> <audio> "<text>" # one file

Model: ASR_MODEL (default /home/claude/asr/sherpa-onnx-whisper-small; from the sherpa-onnx "asr-models" release)."""
import difflib, json, os, re, subprocess, sys, unicodedata
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, HERE); import clips as AZ
M = os.environ.get('ASR_MODEL', '/home/claude/asr/sherpa-onnx-whisper-small')
WL = {'es-ar': 'es', 'pt-br': 'pt', 'zh-hant': 'zh'}
_rec = {}
def rec(lang):
    import sherpa_onnx
    l = WL.get(lang, lang)
    if l not in _rec:
        _rec[l] = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=f'{M}/small-encoder.int8.onnx', decoder=f'{M}/small-decoder.int8.onnx',
                                                             tokens=f'{M}/small-tokens.txt', language=l, task='transcribe', num_threads=4)
    return _rec[l]
def hear(lang, path):
    w = f'/tmp/_listen-{os.getpid()}.wav'; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', path, '-ac', '1', '-ar', '16000', w], check=True)
    a, sr = sf.read(w, dtype='float32'); r = rec(lang); s = r.create_stream(); s.accept_waveform(sr, a); r.decode_stream(s); return s.result.text.strip()
def norm(t):
    t = unicodedata.normalize('NFKD', t.lower()); t = ''.join(c for c in t if not unicodedata.combining(c))
    out = []
    for w in re.findall(r"[^\W_]+", t.replace('’', "'").replace("'", ' ')):   # letters and digits of any script (Greek, Cyrillic, Polish ł…)
        if re.search(r"[\u0e00-\u0e7f\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]", w): out.extend(w)   # Thai, Japanese, Chinese, Korean: character by character
        else: out.append(w)
    return out
def diff(want, got):
    a, b = norm(want), norm(got); out = []
    for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b).get_opcodes():
        if op != 'equal': out.append((' '.join(a[i1:i2]) or '∅', ' '.join(b[j1:j2]) or '∅'))
    return out
def main():
    mode = sys.argv[1]
    if mode == 'file':
        _, _, lang, path, text = sys.argv[:5]; g = hear(lang, path); print(g); print(diff(text, g)); return
    lang = sys.argv[2]; batch = sys.argv[3] if len(sys.argv) > 3 else 'batch-03'
    d = json.load(open(os.path.join(ROOT, 'tools', 'social', 'i18n', lang, f'voice-{batch}.json'), encoding='utf8'))
    bad = 0; n = 0
    for reel, v in d['reels'].items():
        name, rate = AZ.parse_voice(v['voice'])
        for t in v['texts']:
            p = AZ.find(name, t, rate, None, AZ.spoken(t)[1]); n += 1; t = re.sub(r'<[^>]+>', '', t)
            if not p: print(f'[missing] {reel}: {t}'); bad += 1; continue
            g = hear(lang, p); df = diff(t, g)
            if df: bad += 1; print(f'[{reel} · {name}]\n   meant: {t}\n   heard: {g}\n   diff : ' + '; '.join(f'{a} → {b}' for a, b in df))
    print(f'{lang} {batch}: {n} lines, {bad} to look at')
if __name__ == '__main__': main()
