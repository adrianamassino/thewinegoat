# lessons-01 · voice check

Measured on the final MP4s (AAC) with ffmpeg `ebur128=peak=true` and `silencedetect=n=-45dB:d=0.3`; voice and music levels from the mix stage (lib/voice.py, BS.1770 gating).
Targets: voice about −16 LUFS, music about 14 dB under the voice while it speaks, final −14 to −16 LUFS integrated, true peak ≤ −1.5 dBTP, no silent gaps.

| # | Reel | Course | Music style | Voice | Duration | Size | Final I (LUFS) | True peak (dBTP) | LRA (LU) | Voice (LUFS) | Music under voice (LUFS) | Music bed, no voice (LUFS) | Min short-term (LUFS) | Silent gaps |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | lesson-wine-skins-colour-tannin | Vinho · Nível 1 | ukulele | azure:pt-BR-FranciscaNeural | 70.4 s | 8.57 MB | -14.9 | -1.8 | 1.9 | -16 | -31.9 (−15.9 dB) | – | -16.8 | 0 |

Voices: Microsoft Azure neural voices (`azure:<voice>`), recorded through tools/tts and kept in tools/tts/out/clips/. One voice per reel, rotated across the reels of the language (`voices` in tools/social/lessons/text/pt-br/meta.json, defaults in tools/tts/defaults.json). No local voices for this language (owner's rule: Azure for every language except English).

Music library (tools/social/lib/music.py, original, synthesised in code). ✔ = used in this batch (each style at most once):
- · **lofi**: lo-fi hip hop · 76 BPM · F minor · dusty Rhodes, swung boom-bap, vinyl crackle
- · **bossa**: bossa nova · 132 BPM · D minor · nylon guitar, rimshot clave, shaker
- · **pop**: upbeat pop pluck · 120 BPM · A major · synth-pluck arps, four-on-the-floor, claps
- · **folk**: acoustic folk · 92 BPM · E major · fingerpicked guitar, stomp and clap, whistle
- · **synthwave**: synthwave · 100 BPM · A minor · detuned saw pads, gated arps, driving bass
- · **swing**: jazz swing · 168 BPM · B-flat major · piano comping, walking bass, swung ride
- · **house**: minimal house · 124 BPM · F minor · organ stabs, offbeat hats, sub bass
- · **cinematic**: cinematic strings · 70 BPM · C minor · string ensemble, spiccato ostinato, low drums
- ✔ **ukulele**: ukulele · 112 BPM · C major · uke strums, glockenspiel, finger snaps
- · **funk**: funk · 104 BPM · E minor · slap bass, muted guitar scratch, brass stabs
