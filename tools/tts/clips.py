#!/usr/bin/env python3
"""Shared by the recorder (azure_tts.py, on GitHub Actions) and the video tools (tools/social, tools/video-long).

A clip = one sentence in one Azure voice. It lives in the repo at
    tools/tts/out/clips/<voice>/<clip id>.mp3
where the clip id is a hash of voice + rate + style + what is sent (plain text, or an SSML fragment). The same sentence in
the same voice is therefore recorded, and paid, only once, whichever video uses it.

Local side (no key needed, standard library + ffmpeg only):
    find(voice, text, rate, style, ssml)     -> path of the mp3, or None when it is not recorded yet
    ask(request_id, clips)                   -> writes tools/tts/requests/<request_id>.json and returns what is missing
    to_wav(mp3, wav, sr)                     -> mono wav for the mixers
    python3 tools/tts/clips.py status        -> characters used this month, pending requests and their cost
    python3 tools/tts/clips.py check [id …]  -> every recorded clip of the request(s): duration, characters per second, peak;
                                                flags empty, clipped, too fast or too slow clips (nobody can listen here)
"""
import datetime, hashlib, json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(ROOT, "out")
REQ = os.path.join(ROOT, "requests")
BUDGET = 400000                      # owner's monthly budget (the recorder itself stops at 450,000; Azure F0 gives about 500,000)
SSML_OK = re.compile(r"</?(lang|break|phoneme|sub|say-as|emphasis|prosody)\b[^<>]*>")
_WIDE = re.compile(r"[ᄀ-ᇿ⺀-鿿가-힯豈-﫿＀-￯]")   # Azure bills CJK characters twice


def clean_rate(rate):
    rate = str(rate or "0%").strip()
    if not re.fullmatch(r"[+-]?\d{1,2}%", rate): raise ValueError(f"rate must look like +5% or -10% (got {rate!r})")
    return "0%" if rate.lstrip("+-") == "0%" else rate


def clip_id(voice, text, rate="0%", style=None, ssml=None):
    return hashlib.sha1(f"{voice}|{clean_rate(rate)}|{style or ''}|{ssml or text}".encode("utf8")).hexdigest()[:16]


def clip_path(voice, text, rate="0%", style=None, ssml=None):
    return os.path.join(OUT, "clips", voice, clip_id(voice, text, rate, style, ssml) + ".mp3")


def body(text, rate="0%", style=None, ssml=None):
    """What goes inside <voice>…</voice>. Everything in it is billed, tags included."""
    import html
    if ssml:
        if "<" in SSML_OK.sub("", ssml): raise ValueError("ssml: only lang, break, phoneme, sub, say-as, emphasis and prosody tags are allowed")
        b = ssml
    else:
        b = html.escape(text, quote=False)
    rate = clean_rate(rate)
    if rate != "0%": b = f'<prosody rate="{rate}">{b}</prosody>'
    if style:
        if not re.fullmatch(r"[A-Za-z-]{2,30}", style): raise ValueError("style: letters only")
        b = f'<mstts:express-as style="{style}">{b}</mstts:express-as>'
    return b


def cost(text, rate="0%", style=None, ssml=None):
    """Characters Azure counts for one clip (upper bound: markup counts, CJK counts twice)."""
    b = body(text, rate, style, ssml)
    return len(b) + len(_WIDE.findall(b))


def find(voice, text, rate="0%", style=None, ssml=None):
    p = clip_path(voice, text, rate, style, ssml)
    return p if os.path.exists(p) and os.path.getsize(p) > 1000 else None


def used(month=None):
    month = month or datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m")
    try: return json.load(open(os.path.join(OUT, "usage.json"), encoding="utf8")).get(month, 0)
    except Exception: return 0


def ask(request_id, clips, note=None):
    """clips: [{"voice", "text", "rate"?, "style"?, "ssml"?}]. Writes the request file with ALL the clips of this job (the
    recorder skips the ones it already made) and returns (missing clips, characters the missing ones will cost)."""
    seen, items = set(), []
    for c in clips:
        if c["voice"].lower().startswith("en-"): raise ValueError("English is not recorded with Azure (owner's rule)")
        k = clip_id(c["voice"], c["text"], c.get("rate"), c.get("style"), c.get("ssml"))
        if (c["voice"], k) in seen: continue
        seen.add((c["voice"], k))
        items.append({k2: v for k2, v in (("voice", c["voice"]), ("text", c["text"]), ("ssml", c.get("ssml")), ("rate", clean_rate(c.get("rate"))), ("style", c.get("style"))) if v and v != "0%"})
    missing = [c for c in items if not find(c["voice"], c["text"], c.get("rate"), c.get("style"), c.get("ssml"))]
    path = os.path.join(REQ, request_id + ".json")
    new = json.dumps({"note": note or "", "clips": items}, ensure_ascii=False, indent=1) + "\n"
    if missing and (not os.path.exists(path) or open(path, encoding="utf8").read() != new):
        os.makedirs(REQ, exist_ok=True); open(path, "w", encoding="utf8").write(new)
    return missing, sum(cost(c["text"], c.get("rate"), c.get("style"), c.get("ssml")) for c in missing)


def pending_message(request_id, missing, chars):
    rel = f"tools/tts/requests/{request_id}.json"
    over = used() + chars > BUDGET
    return (f"\nAZURE VOICES PENDING: {len(missing)} clip(s), {chars} characters, are not recorded yet.\n"
            f"  request file written: {rel}\n"
            f"  used this month: {used()} characters; budget {BUDGET}" + ("  -> THIS WOULD GO OVER THE BUDGET: do not push, wait for next month\n" if over else "\n") +
            f"  next: git add {rel} && git commit -m 'Voices: request {request_id}' && git pull --rebase origin main && git push origin HEAD:main\n"
            f"        wait for the commit 'Voices: new recordings' (1-3 minutes, about 3 s per clip), git pull --rebase origin main, run this command again.\n")


def to_wav(mp3, wav, sr=44100):
    """mp3 -> mono wav at sr; Azure's leading/trailing silence is removed by the caller's own trim."""
    ff = "/usr/local/bin/ffmpeg" if os.path.exists("/usr/local/bin/ffmpeg") else "ffmpeg"
    subprocess.check_call([ff, "-y", "-loglevel", "error", "-i", mp3, "-ac", "1", "-ar", str(sr), "-c:a", "pcm_s16le", wav])
    return wav


def parse_voice(v):
    """'azure:it-IT-IsabellaNeural' or 'azure:it-IT-IsabellaNeural:+5%' -> (voice, rate)"""
    parts = v.split(":")
    if parts[0] != "azure" or len(parts) < 2: raise ValueError(f"not an azure voice: {v}")
    return parts[1], clean_rate(parts[2] if len(parts) > 2 else "0%")


def spoken(text):
    """(text, ssml): a respelling may carry SSML (for example <lang xml:lang="fr-FR">Chablis</lang>); then the rest is escaped."""
    if not SSML_OK.search(text): return text, None
    import html
    out, pos = "", 0
    for m in SSML_OK.finditer(text):
        out += html.escape(text[pos:m.start()], quote=False) + m.group(0); pos = m.end()
    return text, out + html.escape(text[pos:], quote=False)


def measure(mp3):
    """(seconds of speech without the silence at both ends, peak dBFS, mean dBFS)"""
    ff = "/usr/local/bin/ffmpeg" if os.path.exists("/usr/local/bin/ffmpeg") else "ffmpeg"
    e = subprocess.run([ff, "-hide_banner", "-nostats", "-i", mp3, "-af", "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,volumedetect,ametadata=print:file=-", "-f", "null", "-"],
                       capture_output=True, text=True).stderr
    num = lambda rx: (lambda m: float(m[-1]) if m else None)(re.findall(rx, e))
    t = re.findall(r"time=(\d+):(\d+):([\d.]+)", e)
    dur = (int(t[-1][0]) * 3600 + int(t[-1][1]) * 60 + float(t[-1][2])) if t else 0.0
    return dur, num(r"max_volume: (-?[\d.]+) dB"), num(r"mean_volume: (-?[\d.]+) dB")


def check(ids):
    """Sanity check without ears. Speech rate is counted in characters per second of speech (CJK counts double, Thai as is)."""
    import glob
    bad = 0
    for f in sorted(glob.glob(os.path.join(REQ, "*.json"))):
        rid = os.path.basename(f)[:-5]
        if ids and rid not in ids: continue
        cl = json.load(open(f, encoding="utf8")).get("clips") or []
        if not cl: continue
        rows = []
        for c in cl:
            p = find(c["voice"], c["text"], c.get("rate"), c.get("style"), c.get("ssml"))
            if not p: rows.append((c, None)); continue
            dur, peak, mean = measure(p)
            n = len(c["text"]) + len(_WIDE.findall(c["text"]))
            rows.append((c, (dur, peak, mean, n / dur if dur else 0)))
        done = [r for r in rows if r[1]]
        size = lambda c: len(c["text"]) + len(_WIDE.findall(c["text"]))
        cps = sorted(r[1][3] for r in done if size(r[0]) >= 25)
        med = cps[len(cps) // 2] if cps else 0
        flags = []
        for c, m in rows:
            if not m: flags.append(("NOT RECORDED", c, "")); continue
            dur, peak, mean, r = m
            why = []
            if dur < 0.25: why.append("empty")
            if peak is not None and peak > -0.1: why.append(f"clipped (peak {peak} dB)")
            if mean is not None and mean < -40: why.append(f"very quiet (mean {mean} dB)")
            if med and size(c) >= 25 and not (0.6 * med <= r <= 1.5 * med): why.append(f"{r:.1f} characters/s against a median of {med:.1f}")
            if size(c) < 25 and dur > 4.5: why.append(f"{dur:.1f} s for {len(c['text'])} characters")
            if why: flags.append(("; ".join(why), c, f"{dur:.2f} s"))
        tot = sum(m[0] for _, m in done)
        voices = sorted({c["voice"] for c in cl})
        print(f"{rid}: {len(done)}/{len(cl)} clips recorded, {tot:.1f} s of speech, median {med:.1f} characters/s, "
              f"peak {max((m[1] for _, m in done if m[1] is not None), default=0):.1f} dB, voices {', '.join(voices)}" + ("" if flags else "  OK"))
        for why, c, d in flags:
            bad += 1; print(f"   CHECK {c['voice']} {d} [{why}]: {c['text'][:70]}")
    return bad


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "check":
        sys.exit(1 if check(sys.argv[2:]) else 0)
    month = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m")
    print(f"{month}: {used()} characters used, budget {BUDGET}")
    import glob
    for f in sorted(glob.glob(os.path.join(REQ, "*.json"))):
        r = json.load(open(f, encoding="utf8"))
        cl = r.get("clips") or []
        miss = [c for c in cl if not find(c["voice"], c["text"], c.get("rate"), c.get("style"), c.get("ssml"))]
        if cl: print(f"  {os.path.basename(f)}: {len(cl)} clips, {len(miss)} not recorded yet ({sum(cost(c['text'], c.get('rate'), c.get('style'), c.get('ssml')) for c in miss)} characters)")
