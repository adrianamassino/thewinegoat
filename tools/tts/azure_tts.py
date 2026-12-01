#!/usr/bin/env python3
"""The Wine Goat: natural voices with Azure AI Speech (runs on GitHub Actions; the key never leaves the repo secrets).

Each file tools/tts/requests/<id>.json asks for one or more recordings:
  {"text": "…", "voices": ["it-IT-IsabellaNeural", …], "rate": "0%", "style": null}
or a list of lines:  {"lines": [{"id": "s01", "text": "…"}, …], "voices": ["…"]}
Output: tools/tts/out/<id>/<voice>[-<line id>].mp3  plus  tools/tts/out/<id>/report.json (what was made, what failed).
The video tools use a third form, one voice per sentence (written for you by tools/tts/clips.py `ask`):
  {"clips": [{"voice": "it-IT-ElsaNeural", "text": "…", "rate": "+5%", "ssml": "… <lang xml:lang=\"fr-FR\">…</lang> …"}, …]}
Output: tools/tts/out/clips/<voice>/<clip id>.mp3 (clip id = hash of voice, rate, style and text: see clips.py), so a sentence
is recorded once whichever video uses it; errors go to tools/tts/out/<id>/report.json.
Every run also saves the voices the region offers (all but English) in tools/tts/out/voices.json.
Free tier: 20 requests a minute, so the script waits about 3 s between recordings and retries when told to slow down.
Counting: Azure bills what is inside <voice>…</voice>, markup included, and CJK characters twice; usage.json counts the same way.
A recording that already exists for the same text and voice is not made again (the free tier is counted in characters).
Spending guard: the Azure resource must be on the Free F0 tier (it stops at its monthly allowance instead of billing), and this
script keeps its own monthly character count (out/usage.json) and stops at MONTHLY_CAP, below that allowance.
Languages: every language except English (en-* voices are refused here; English keeps the voices built in tools/social).
Secrets: AZURE_SPEECH_KEY, AZURE_SPEECH_REGION (for example "westeurope"). Without them the script only validates.
"""
import datetime, glob, hashlib, html, json, os, sys, time, urllib.request, urllib.error

ROOT = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, ROOT)
import clips as C
KEY = "".join(os.environ.get("AZURE_SPEECH_KEY", "").split())
import re
_raw_region = os.environ.get("AZURE_SPEECH_REGION", "")
REGION = re.sub(r"[^a-z0-9]", "", _raw_region.strip().lower())
if not re.fullmatch(r"[a-z0-9]{4,30}", REGION):   # the region is not a secret: fall back to where the resource was created
    print(f"AZURE_SPEECH_REGION looks wrong (length {len(_raw_region)}), using northeurope"); REGION = "northeurope"
FMT = "audio-48khz-96kbitrate-mono-mp3"   # mono speech: 96 kbit/s is transparent and keeps the repo small (about 50 KB a sentence)
MONTHLY_CAP = int(os.environ.get("TTS_MONTHLY_CAP", "450000"))   # our own stop, below Azure's free monthly allowance
USAGE = os.path.join(ROOT, "out", "usage.json")                  # characters sent to Azure, per calendar month (UTC)
PAUSE = float(os.environ.get("TTS_PAUSE", "3.2"))                # seconds between recordings (free tier: 20 requests a minute)
DEADLINE = time.time() + 60 * float(os.environ.get("TTS_MINUTES", "40"))   # stop cleanly before the job's own time limit


def call(url, data=None, headers=None):
    req = urllib.request.Request(url, data=data, headers=dict(headers or {}, **{"Ocp-Apim-Subscription-Key": KEY, "User-Agent": "thewinegoat-tts"}))
    for attempt in range(6):
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code == 429 and attempt < 5:   # told to slow down: nothing was recorded, wait and try again
                wait = min(60, max(5, int(e.headers.get("Retry-After") or 0), 10 * (attempt + 1))); print(f"  slow down (429), waiting {wait} s"); time.sleep(wait); continue
            raise RuntimeError(f"HTTP {e.code} {e.reason}: {e.read().decode('utf8', 'replace')[:300].replace(KEY, '***')}")


def ssml(text, voice, rate, style, frag=None):
    lang = "-".join(voice.split("-")[:2])
    body = C.body(text, rate, style, frag)
    return (f'<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="https://www.w3.org/2001/mstts" xml:lang="{lang}">'
            f'<voice name="{html.escape(voice)}">{body}</voice></speak>').encode("utf8")


def main():
    files = sorted(glob.glob(os.path.join(ROOT, "requests", "*.json")))
    problems = 0; jobs = []
    for f in files:
        rid = os.path.basename(f)[:-5]
        try: r = json.load(open(f, encoding="utf8"))
        except Exception as e: print(f"{rid}: not valid JSON ({e})"); problems += 1; continue
        if r.get("clips"):   # one voice per sentence, stored by clip id (tools/tts/clips.py)
            for c in r["clips"]:
                try:
                    if c["voice"].lower().startswith("en-"): print(f"{rid}: {c['voice']} skipped, English is not recorded with Azure"); continue
                    if not re.fullmatch(r"[A-Za-z0-9-]{5,80}", c["voice"]): raise ValueError("voice name")
                    C.body(c["text"], c.get("rate"), c.get("style"), c.get("ssml"))
                    jobs.append((rid, c["voice"], None, c["text"], C.clean_rate(c.get("rate")), c.get("style"), c.get("ssml")))
                except Exception as e: print(f"{rid}: bad clip ({e})"); problems += 1
            continue
        lines = r.get("lines") or ([{"id": "", "text": r["text"]}] if r.get("text") else [])
        if not lines or not r.get("voices"): print(f"{rid}: needs text (or lines) and voices"); problems += 1; continue
        for v in r["voices"]:
            if v.lower().startswith("en-"):   # owner's rule: Azure for every language except English (English keeps its own voices)
                print(f"{rid}: {v} skipped, English is not recorded with Azure"); continue
            for ln in lines:
                jobs.append((rid, v, ln.get("id", ""), ln["text"], r.get("rate", "0%"), r.get("style"), None))
    chars = sum(C.cost(j[3], j[4], j[5], j[6]) for j in jobs)
    print(f"key length {len(KEY)}, region length {len(REGION)}")
    print(f"{len(files)} request file(s), {len(jobs)} recording(s), {chars} characters in all")
    if problems: sys.exit(1)
    if not KEY or not REGION:
        print("no AZURE_SPEECH_KEY / AZURE_SPEECH_REGION: validated only, nothing recorded"); return
    known = None
    try:
        listed = json.loads(call(f"https://{REGION}.tts.speech.microsoft.com/cognitiveservices/voices/list"))
        known = {v["ShortName"] for v in listed}
        keep = ("ShortName", "Locale", "LocaleName", "Gender", "VoiceType", "Status", "StyleList", "SecondaryLocaleList", "WordsPerMinute")
        slim = []
        for v in sorted(listed, key=lambda v: (v.get("Locale", ""), v.get("ShortName", ""))):
            if v.get("Locale", "").lower().startswith("en-"): continue
            x = {k: v[k] for k in keep if v.get(k)}
            if "SecondaryLocaleList" in x: x["SecondaryLocaleList"] = len(x["SecondaryLocaleList"])   # how many other languages it speaks
            slim.append(x)
        os.makedirs(os.path.join(ROOT, "out"), exist_ok=True)
        with open(os.path.join(ROOT, "out", "voices.json"), "w", encoding="utf8") as f:
            f.write("[\n" + ",\n".join(json.dumps(x, ensure_ascii=False) for x in slim) + "\n]\n")
        print(f"{len(slim)} voices listed in out/voices.json")
    except Exception as e: print("could not list voices:", e)
    reports = {}; failed = 0; made = 0; capped = 0; late = 0
    month = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m")
    usage = {}
    try: usage = json.load(open(USAGE, encoding="utf8"))
    except Exception: pass
    print(f"characters already used in {month}: {usage.get(month, 0)} of our cap {MONTHLY_CAP}")
    last = 0.0
    for rid, voice, lid, text, rate, style, frag in jobs:
        out_dir = os.path.join(ROOT, "out", rid)
        rep = reports.setdefault(rid, {})
        if lid is None:   # clip store
            name = C.clip_id(voice, text, rate, style, frag); path = C.clip_path(voice, text, rate, style, frag); sig = name
            if C.find(voice, text, rate, style, frag): continue
            label = f"clips/{voice}/{name}"
        else:
            name = voice + (f"-{lid}" if lid else "") + ".mp3"; path = os.path.join(out_dir, name); label = f"{rid}/{name}"
            sig = hashlib.sha1(f"{voice}|{rate}|{style}|{text}".encode("utf8")).hexdigest()[:12]
            old = {}
            try: old = json.load(open(os.path.join(out_dir, "report.json"), encoding="utf8"))
            except Exception: pass
            if os.path.exists(path) and old.get(name, {}).get("sig") == sig:
                rep[name] = old[name]; continue
        n = C.cost(text, rate, style, frag)
        if known is not None and voice not in known:
            rep[name] = {"voice": voice, "error": "voice not available in this region"}; print(f"skip {label}: voice not available"); continue
        month = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m")
        if usage.get(month, 0) + n > MONTHLY_CAP:
            capped += 1; rep[name] = {"voice": voice, "error": "monthly cap reached, will be recorded next month"}; print(f"held {label}: monthly cap reached"); continue
        if time.time() > DEADLINE:
            late += 1; continue
        time.sleep(max(0.0, last + PAUSE - time.time())); last = time.time()
        usage[month] = usage.get(month, 0) + n   # counted before the call: a failed call still counts, never the opposite
        json.dump(usage, open(USAGE, "w", encoding="utf8"), indent=1)
        try:
            audio = call(f"https://{REGION}.tts.speech.microsoft.com/cognitiveservices/v1", ssml(text, voice, rate, style, frag),
                         {"Content-Type": "application/ssml+xml", "X-Microsoft-OutputFormat": FMT})
            if len(audio) < 1000: raise RuntimeError(f"empty recording ({len(audio)} bytes)")
            os.makedirs(os.path.dirname(path), exist_ok=True)
            open(path, "wb").write(audio); made += 1
            if lid is not None: rep[name] = {"sig": sig, "chars": n, "bytes": len(audio)}
            print(f"recorded {label} ({n} characters)")
        except Exception as e:
            failed += 1; rep[name] = {"voice": voice, "error": str(e)[:200]}; print(f"FAILED {label}: {e}")
    for rid, rep in reports.items():
        p = os.path.join(ROOT, "out", rid, "report.json")
        if not rep and not os.path.exists(p): continue   # clip requests: a report only when something went wrong
        os.makedirs(os.path.dirname(p), exist_ok=True)
        json.dump(rep, open(p, "w", encoding="utf8"), indent=1, ensure_ascii=False)
    if late: print(f"{late} recording(s) left for the next run (time limit): run the workflow again")
    print(f"{made} new recording(s), {failed} failed, {capped} held for next month; used in {month}: {usage.get(month, 0)} characters")
    if failed and not made: sys.exit(1)


if __name__ == "__main__":
    main()
