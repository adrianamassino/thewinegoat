#!/usr/bin/env python3
"""Voiceover for the localised Instagram reels (build.js --lang=xx).

  python3 tools/social/i18n/voice.py tts <lang> [batch-03]   # speak every scene line, write i18n/<lang>/voice-<batch>.json
  NODE_PATH=$(npm root -g) node tools/social/build.js batch-03 --lang=<lang> --only=reels   # x264 veryfast (batch.preset)
  python3 tools/social/i18n/voice.py mix <lang> [batch-03]   # lay the voice over each reel's music, ducked

Order matters: `tts` first (scene lengths are stretched to fit the spoken lines, see load.js), then render, then `mix`.
The spoken line of a scene is its burned-in caption (or T.voice[...] in the language table).
A T.voice line may carry SSML for foreign names, e.g. <lang xml:lang="fr-FR">Chablis</lang> (multilingual voices only),
and accents that fix the stress (Cóntale). Check every new recording with tools/tts/listen.py before publishing.

Voices: Microsoft Azure neural voices for EVERY language here (owner's decision, Dec 2026: English is the only language
that keeps local voices, and English is not built by this script). The voices of a language are in tools/tts/defaults.json
(azure:<voice>[:<rate>]); the reels of a batch rotate through them, one voice per reel. The recordings are made on GitHub
Actions (tools/tts/azure_tts.py, the key never leaves GitHub) and kept in the repo under tools/tts/out/clips/.
`tts` looks every line up there. If some are missing it writes tools/tts/requests/social-<batch>-<lang>.json, says so and
exits with code 3: commit + push that file, wait for the commit "Voices: new recordings", pull, run `tts` again.
Converted clips (44.1 kHz wav, silence trimmed) are cached in TTS_CACHE (default /home/claude/tts-cache).

Mix: voice normalised to -16 LUFS, music (a different style per reel from lib/music.py) under it at about -27 LUFS, side-chain ducked while the voice speaks,
final master -16 LUFS integrated / -1.5 dBTP; the video stream is copied, only the audio track is replaced.
"""
import hashlib, json, os, subprocess, sys, tempfile
import numpy as np
import soundfile as sf

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
CACHE = os.environ.get('TTS_CACHE', '/home/claude/tts-cache')
FFMPEG = '/usr/local/bin/ffmpeg' if os.path.exists('/usr/local/bin/ffmpeg') else 'ffmpeg'
sys.path.insert(0, os.path.join(ROOT, 'tools', 'tts'))
import clips as AZ  # repo-backed store of the Azure recordings

# language -> ['azure:<voice>[:<rate>]', ...]; reel i of a batch uses voice i modulo the list length
VOICES = {k: v for k, v in json.load(open(os.path.join(ROOT, 'tools', 'tts', 'defaults.json'), encoding='utf8')).items() if k != '_'}

def voice_of(lang, i):
    v = VOICES[lang][i % len(VOICES[lang])]
    if not v.startswith('azure:'):
        raise SystemExit(f'{lang}: "{v}" is not an Azure voice (tools/tts/defaults.json): only English may use local voices')
    return AZ.parse_voice(v)  # (voice, rate)

LEAD = 0.25  # voice starts this long after the scene starts (the title punches in first)

def trim(a, sr, thr=0.01):
    idx = np.where(np.abs(a) > thr)[0]
    if not len(idx):
        return a
    s, e = max(0, idx[0] - int(0.02 * sr)), min(len(a), idx[-1] + int(0.08 * sr))
    return a[s:e]

def clip_path(lang, text, voice):
    name, rate = voice
    return os.path.join(CACHE, lang, f'az-{name}-{AZ.clip_id(name, text, rate, None, AZ.spoken(text)[1])}.wav')

def dump(lang, batch, no_voice):
    env = dict(os.environ, NODE_PATH=subprocess.check_output(['npm', 'root', '-g'], text=True).strip())
    if no_voice:
        env['SOCIAL_NO_VOICE'] = '1'
    out = subprocess.check_output(['node', os.path.join(HERE, 'dump-voice.js'), lang, batch], env=env, cwd=ROOT, text=True)
    return json.loads(out)

def tts(lang, batch):
    data = dump(lang, batch, True)
    os.makedirs(os.path.join(CACHE, lang), exist_ok=True)
    want = [{'voice': voice_of(lang, i)[0], 'rate': voice_of(lang, i)[1], 'text': s['text'], 'ssml': AZ.spoken(s['text'])[1]} for i, r in enumerate(data['reels']) for s in r['scenes']]
    rid = f'social-{batch}-{lang}'
    missing, chars = AZ.ask(rid, want, note=f'tools/social/i18n/voice.py tts {lang} {batch}')
    if missing:
        sys.stderr.write(AZ.pending_message(rid, missing, chars))
        sys.exit(3)
    res = {'voice': ' / '.join(VOICES[lang]), 'lead': LEAD, 'reels': {}}
    for i, r in enumerate(data['reels']):
        voice = voice_of(lang, i)
        durs, texts = [], []
        for s in r['scenes']:
            p = clip_path(lang, s['text'], voice)
            if not os.path.exists(p):
                tmp = p + '.tmp.wav'
                AZ.to_wav(AZ.find(voice[0], s['text'], voice[1], None, AZ.spoken(s['text'])[1]), tmp, 44100)
                a, sr = sf.read(tmp, dtype='float32'); os.remove(tmp)
                sf.write(p, trim(a, sr), sr)
            info = sf.info(p)
            durs.append(round(LEAD + info.frames / info.samplerate, 2))
            texts.append(s['text'])
        res['reels'][r['id']] = {'voice': 'azure:' + voice[0] + ('' if voice[1] == '0%' else ':' + voice[1]), 'durations': durs, 'texts': texts}
        print(lang, r['id'], voice[0], ' '.join(f'{d:.1f}' for d in durs))
    with open(os.path.join(HERE, lang, f'voice-{batch}.json'), 'w') as f:
        json.dump(res, f, ensure_ascii=False, indent=1)

def lufs_gain_filter(path, target):
    err = subprocess.run([FFMPEG, '-hide_banner', '-i', path, '-af', f'loudnorm=I={target}:TP=-2:LRA=11:print_format=json', '-f', 'null', '-'],
                         capture_output=True, text=True).stderr
    j = json.loads(err[err.rfind('{'):err.rfind('}') + 1])
    return (f"loudnorm=I={target}:TP=-2:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}"
            f":measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true")

def mix(lang, batch):
    data = dump(lang, batch, False)
    only = [x for x in os.environ.get('TWG_REELS', '').split(',') if x]   # TWG_REELS=id,id: mix only those reels
    for i, r in enumerate(data['reels']):
        if only and r['id'] not in only:
            continue
        vo = voice_of(lang, i)
        mp4 = os.path.join(ROOT, data['out'], 'reels', f"{r['id']}.mp4")
        dur = r['dur']
        with tempfile.TemporaryDirectory() as td:
            sr = 44100
            track = np.zeros(int((dur + 0.5) * sr), dtype=np.float32)
            for s in r['scenes']:
                a, csr = sf.read(clip_path(lang, s['text'], vo), dtype='float32')
                if csr != sr:  # resample with ffmpeg-free linear interpolation (speech, upsampling only)
                    x = np.linspace(0, len(a) - 1, int(len(a) * sr / csr))
                    a = np.interp(x, np.arange(len(a)), a).astype(np.float32)
                o = int((s['start'] + LEAD) * sr)
                n = min(len(a), len(track) - o)
                track[o:o + n] += a[:n]
            vraw = os.path.join(td, 'voice-raw.wav')
            sf.write(vraw, track[:int(dur * sr)], sr)
            voice = os.path.join(td, 'voice.wav')
            subprocess.check_call([FFMPEG, '-y', '-loglevel', 'error', '-i', vraw, '-af', f"highpass=f=80,{lufs_gain_filter(vraw, -16)}", '-ar', str(sr), '-ac', '2', voice])
            # the music-only track of the freshly rendered reel is kept in the cache, so `mix` can be re-run safely
            music = os.path.join(CACHE, lang, 'music', f"{r['id']}.wav")
            os.makedirs(os.path.dirname(music), exist_ok=True)
            tag = subprocess.run([FFMPEG, '-hide_banner', '-i', mp4], capture_output=True, text=True).stderr
            if 'twg-voice' not in tag:
                subprocess.check_call([FFMPEG, '-y', '-loglevel', 'error', '-i', mp4, '-vn', '-ar', str(sr), '-ac', '2', music])
            fc = (f"[1:a]{lufs_gain_filter(music, -27)}[m];[0:a]asplit=2[v][sc];"
                  "[m][sc]sidechaincompress=threshold=0.02:ratio=6:attack=30:release=450:makeup=1[md];"
                  "[v][md]amix=inputs=2:duration=first:normalize=0[mx]")
            pre = os.path.join(td, 'premix.wav')
            subprocess.check_call([FFMPEG, '-y', '-loglevel', 'error', '-i', voice, '-i', music, '-filter_complex', fc, '-map', '[mx]', '-ar', str(sr), pre])
            final = os.path.join(td, 'final.wav')
            subprocess.check_call([FFMPEG, '-y', '-loglevel', 'error', '-i', pre, '-af', lufs_gain_filter(pre, -16).replace('TP=-2', 'TP=-1.5'), '-ar', str(sr), final])
            tmp = os.path.join(td, 'out.mp4')
            subprocess.check_call([FFMPEG, '-y', '-loglevel', 'error', '-i', mp4, '-i', final, '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
                                   '-c:a', 'aac', '-b:a', '128k', '-ar', str(sr), '-ac', '2', '-t', str(dur), '-metadata', 'comment=twg-voice', '-movflags', '+faststart', tmp])
            os.replace(tmp, mp4)
        mb = os.path.getsize(mp4) / 1e6
        print(lang, r['id'], f'{dur:.1f}s', f'{mb:.2f} MB', 'OVER 9.5 MB' if mb > 9.5 else '')
    voice_check(lang, batch, data)

def voice_check(lang, batch, data):
    """<out>/voice-check.md: voice, duration, size and measured loudness of every voiced reel of the folder."""
    import re
    rows = []
    for i, r in enumerate(data['reels']):
        mp4 = os.path.join(ROOT, data['out'], 'reels', f"{r['id']}.mp4")
        if not os.path.exists(mp4):
            continue
        e = subprocess.run([FFMPEG, '-hide_banner', '-nostats', '-i', mp4, '-af', 'ebur128=peak=true,silencedetect=n=-45dB:d=0.3', '-f', 'null', '-'], capture_output=True, text=True).stderr
        if 'twg-voice' not in e:
            continue
        sm = e[e.rfind('Summary:'):]
        num = lambda rx: (lambda m: m.group(1) if m else '–')(re.search(rx, sm))
        dur = (lambda m: int(m.group(1)) * 60 + float(m.group(2)))(re.search(r'Duration: 00:(\d+):([\d.]+)', e))
        speech = sum(sf.info(clip_path(lang, s['text'], voice_of(lang, i))).duration for s in r['scenes'])
        chars = sum(len(s['text']) for s in r['scenes'])
        rows.append(f"| {len(rows) + 1} | {r['id']} | azure:{voice_of(lang, i)[0]} | {dur:.1f} s | {os.path.getsize(mp4) / 1e6:.2f} MB | {num(r'I:\s+(-?[\d.]+) LUFS')} | {num(r'Peak:\s+(-?[\d.]+) dBFS')} | {num(r'LRA:\s+(-?[\d.]+) LU')} | {len(r['scenes'])} lines, {speech:.1f} s, {chars / speech:.1f} characters/s | {len(re.findall('silence_start', e))} |")
    md = f"""# {batch} · {lang} · voice check

Voices: Microsoft Azure neural voices, one per reel, rotated through the language's list in tools/tts/defaults.json
(recorded through tools/tts, kept in tools/tts/out/clips/). No local voices (owner's rule: Azure for every language except English).
Measured on the final MP4s (AAC) with ffmpeg `ebur128=peak=true` and `silencedetect=n=-45dB:d=0.3`.
Targets: final about −16 LUFS integrated, true peak ≤ −1.5 dBTP, music under the voice (side-chain ducked), no silent gaps, each file ≤ 9.5 MB.

| # | Reel | Voice | Duration | Size | Final I (LUFS) | True peak (dBTP) | LRA (LU) | Speech | Silent gaps |
|---|---|---|---|---|---|---|---|---|---|
""" + '\n'.join(rows) + '\n'
    with open(os.path.join(ROOT, data['out'], 'voice-check.md'), 'w', encoding='utf8') as f:
        f.write(md)
    print('voice-check.md', len(rows), 'reels')

if __name__ == '__main__':
    cmd, lang = sys.argv[1], sys.argv[2]
    batch = sys.argv[3] if len(sys.argv) > 3 else 'batch-03'
    {'tts': tts, 'mix': mix}[cmd](lang, batch)
