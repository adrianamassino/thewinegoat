#!/usr/bin/env python3
"""The Wine Goat: natural voices with Azure AI Speech (runs on GitHub Actions; the key never leaves the repo secrets).

Each file tools/tts/requests/<id>.json asks for one or more recordings:
  {"text": "…", "voices": ["it-IT-IsabellaNeural", …], "rate": "0%", "style": null}
or a list of lines:  {"lines": [{"id": "s01", "text": "…"}, …], "voices": ["…"]}
Output: tools/tts/out/<id>/<voice>[-<line id>].mp3  plus  tools/tts/out/<id>/report.json (what was made, what failed).
A recording that already exists for the same text and voice is not made again (the free tier is counted in characters).
Secrets: AZURE_SPEECH_KEY, AZURE_SPEECH_REGION (for example "westeurope"). Without them the script only validates.
"""
import glob, hashlib, html, json, os, sys, urllib.request, urllib.error

ROOT = os.path.dirname(os.path.abspath(__file__))
KEY = os.environ.get("AZURE_SPEECH_KEY", "").strip()
REGION = os.environ.get("AZURE_SPEECH_REGION", "").strip().lower().replace(" ", "")
FMT = "audio-48khz-192kbitrate-mono-mp3"


def call(url, data=None, headers=None):
    req = urllib.request.Request(url, data=data, headers=dict(headers or {}, **{"Ocp-Apim-Subscription-Key": KEY, "User-Agent": "thewinegoat-tts"}))
    try:
        with urllib.request.urlopen(req, timeout=120) as r:
            return r.read()
    except urllib.error.HTTPError as e:
        raise RuntimeError(f"HTTP {e.code} {e.reason}: {e.read().decode('utf8', 'replace')[:300].replace(KEY, '***')}")


def ssml(text, voice, rate, style):
    lang = "-".join(voice.split("-")[:2])
    body = html.escape(text)
    if rate and rate != "0%": body = f'<prosody rate="{html.escape(rate)}">{body}</prosody>'
    if style: body = f'<mstts:express-as style="{html.escape(style)}">{body}</mstts:express-as>'
    return (f'<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="https://www.w3.org/2001/mstts" xml:lang="{lang}">'
            f'<voice name="{html.escape(voice)}">{body}</voice></speak>').encode("utf8")


def main():
    files = sorted(glob.glob(os.path.join(ROOT, "requests", "*.json")))
    problems = 0; jobs = []
    for f in files:
        rid = os.path.basename(f)[:-5]
        try: r = json.load(open(f, encoding="utf8"))
        except Exception as e: print(f"{rid}: not valid JSON ({e})"); problems += 1; continue
        lines = r.get("lines") or ([{"id": "", "text": r["text"]}] if r.get("text") else [])
        if not lines or not r.get("voices"): print(f"{rid}: needs text (or lines) and voices"); problems += 1; continue
        for v in r["voices"]:
            for ln in lines:
                jobs.append((rid, v, ln.get("id", ""), ln["text"], r.get("rate", "0%"), r.get("style")))
    chars = sum(len(j[3]) for j in jobs)
    print(f"{len(files)} request file(s), {len(jobs)} recording(s), {chars} characters in all")
    if problems: sys.exit(1)
    if not KEY or not REGION:
        print("no AZURE_SPEECH_KEY / AZURE_SPEECH_REGION: validated only, nothing recorded"); return
    known = None
    try: known = {v["ShortName"] for v in json.loads(call(f"https://{REGION}.tts.speech.microsoft.com/cognitiveservices/voices/list"))}
    except Exception as e: print("could not list voices:", e)
    reports = {}; failed = 0; made = 0
    for rid, voice, lid, text, rate, style in jobs:
        out_dir = os.path.join(ROOT, "out", rid); os.makedirs(out_dir, exist_ok=True)
        name = voice + (f"-{lid}" if lid else "") + ".mp3"; path = os.path.join(out_dir, name)
        sig = hashlib.sha1(f"{voice}|{rate}|{style}|{text}".encode("utf8")).hexdigest()[:12]
        rep = reports.setdefault(rid, {})
        old = {}
        try: old = json.load(open(os.path.join(out_dir, "report.json"), encoding="utf8"))
        except Exception: pass
        if os.path.exists(path) and old.get(name, {}).get("sig") == sig:
            rep[name] = old[name]; continue
        if known is not None and voice not in known:
            rep[name] = {"error": "voice not available in this region"}; print(f"skip {rid}/{name}: voice not available"); continue
        try:
            audio = call(f"https://{REGION}.tts.speech.microsoft.com/cognitiveservices/v1", ssml(text, voice, rate, style),
                         {"Content-Type": "application/ssml+xml", "X-Microsoft-OutputFormat": FMT})
            open(path, "wb").write(audio); rep[name] = {"sig": sig, "chars": len(text), "bytes": len(audio)}; made += 1
            print(f"recorded {rid}/{name} ({len(text)} characters)")
        except Exception as e:
            failed += 1; rep[name] = {"error": str(e)[:200]}; print(f"FAILED {rid}/{name}: {e}")
    for rid, rep in reports.items():
        json.dump(rep, open(os.path.join(ROOT, "out", rid, "report.json"), "w", encoding="utf8"), indent=1, ensure_ascii=False)
    print(f"{made} new recording(s), {failed} failed")
    if failed and not made: sys.exit(1)


if __name__ == "__main__":
    main()
