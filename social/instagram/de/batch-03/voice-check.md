# batch-03 · de · voice check

Voices: Microsoft Azure neural voices, one per reel, rotated through the language's list in tools/tts/defaults.json
(recorded through tools/tts, kept in tools/tts/out/clips/). No local voices (owner's rule: Azure for every language except English).
Measured on the final MP4s (AAC) with ffmpeg `ebur128=peak=true` and `silencedetect=n=-45dB:d=0.3`.
Targets: final about −16 LUFS integrated, true peak ≤ −1.5 dBTP, music under the voice (side-chain ducked), no silent gaps, each file ≤ 9.5 MB.

| # | Reel | Voice | Duration | Size | Final I (LUFS) | True peak (dBTP) | LRA (LU) | Speech | Silent gaps |
|---|---|---|---|---|---|---|---|---|---|
| 1 | reel-wine-rank-by-body | azure:de-DE-KatjaNeural | 31.6 s | 9.03 MB | -16.1 | -4.3 | 3.8 | 8 lines, 24.4 s, 15.1 characters/s | 0 |
| 2 | reel-wine-guess-the-grape | azure:de-DE-ConradNeural | 28.4 s | 8.89 MB | -15.9 | -3.2 | 3.6 | 7 lines, 21.7 s, 14.2 characters/s | 0 |
| 3 | reel-wine-pov-blind-tasting | azure:de-DE-SeraphinaMultilingualNeural | 32.1 s | 8.86 MB | -16.0 | -4.8 | 3.4 | 7 lines, 25.7 s, 12.0 characters/s | 0 |
| 4 | reel-wine-red-flags-tasting | azure:de-DE-FlorianMultilingualNeural | 26.5 s | 8.90 MB | -15.9 | -3.9 | 2.4 | 8 lines, 19.3 s, 17.5 characters/s | 0 |
| 5 | reel-wine-spot-the-fault | azure:de-DE-KatjaNeural | 29.5 s | 8.90 MB | -16.0 | -4.4 | 2.6 | 7 lines, 23.2 s, 15.7 characters/s | 0 |
| 6 | reel-wine-place-or-grape | azure:de-DE-ConradNeural | 32.7 s | 8.89 MB | -16.0 | -3.3 | 2.2 | 8 lines, 25.5 s, 17.6 characters/s | 0 |
| 7 | reel-spirits-guess-the-spirit | azure:de-DE-SeraphinaMultilingualNeural | 34.6 s | 8.94 MB | -16.0 | -4.4 | 3.4 | 8 lines, 27.3 s, 11.8 characters/s | 0 |
