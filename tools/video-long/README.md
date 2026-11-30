# tools/video-long: long-form YouTube study videos

How to build: see the header of `build.py`. Voices: `lib/tts.py`.

## Voices: Azure for every language except English (owner's decision, December 2026)

**English keeps its local Kokoro voice. Every other language must be narrated with Microsoft Azure neural voices,
never with the local engines (Kokoro, Piper, MMS): those were judged fake and mechanical.** The non-English entries
still listed in `lib/tts.py` (`VOICES`) are from before this decision: do not publish a non-English video made with
them. Before the first non-English long video, add an `azure` engine to `lib/tts.py` on the model of the reels:

- Recordings are made on GitHub Actions (the key is a GitHub secret and never reaches this machine):
  `tools/tts/azure_tts.py` on `main`, triggered by a push of `tools/tts/requests/<id>.json`, stores each sentence at
  `tools/tts/out/clips/<voice>/<clip id>.mp3`.
- `tools/tts/clips.py` (standard library only) is the local side: `find(voice, text, rate)` returns the mp3 or `None`,
  `ask(request_id, clips)` writes the request file and returns what is missing and its cost in characters,
  `to_wav()` converts for the mixer, `clips.py status` shows the month's usage (budget 400,000 characters a month),
  `clips.py check <request id>` checks durations and levels.
- Voices per language, rotated one per video: `tools/tts/defaults.json` (voice string `azure:<voice>[:<rate>]`).
- Working examples: `tools/social/lib/voice.py` (`synth`) and `tools/social/i18n/voice.py` (`tts`); operator steps in
  `tools/social/LOCALIZE.md`, section "Voices".

A one-hour narration is roughly 50,000 to 60,000 characters (Chinese, Japanese and Korean count double): check
`clips.py status` before pushing a request, and split long videos over two months if needed.
