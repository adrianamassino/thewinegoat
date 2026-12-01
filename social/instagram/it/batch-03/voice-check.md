# batch-03 · it · voice check

Voices: Microsoft Azure neural voices, one per reel, rotated through the language's list in tools/tts/defaults.json
(recorded through tools/tts, kept in tools/tts/out/clips/). No local voices (owner's rule: Azure for every language except English).
Measured on the final MP4s (AAC) with ffmpeg `ebur128=peak=true` and `silencedetect=n=-45dB:d=0.3`.
Targets: final about −16 LUFS integrated, true peak ≤ −1.5 dBTP, music under the voice (side-chain ducked), no silent gaps, each file ≤ 9.5 MB.

| # | Reel | Voice | Duration | Size | Final I (LUFS) | True peak (dBTP) | LRA (LU) | Speech | Silent gaps |
|---|---|---|---|---|---|---|---|---|---|
| 1 | reel-wine-rank-by-body | azure:it-IT-IsabellaNeural | 30.4 s | 9.04 MB | -16.1 | -4.6 | 2.5 | 8 lines, 23.1 s, 14.2 characters/s | 0 |
| 2 | reel-wine-guess-the-grape | azure:it-IT-GiuseppeMultilingualNeural | 31.5 s | 8.89 MB | -16.0 | -4.0 | 3.3 | 7 lines, 24.9 s, 13.3 characters/s | 0 |
| 3 | reel-wine-pov-blind-tasting | azure:it-IT-ElsaNeural | 27.9 s | 8.85 MB | -15.9 | -4.3 | 3.3 | 7 lines, 21.6 s, 14.6 characters/s | 0 |
| 4 | reel-wine-red-flags-tasting | azure:it-IT-DiegoNeural | 27.4 s | 8.91 MB | -16.0 | -4.0 | 2.5 | 8 lines, 20.1 s, 15.1 characters/s | 0 |
| 5 | reel-wine-spot-the-fault | azure:it-IT-IsabellaNeural | 29.8 s | 8.91 MB | -16.0 | -4.2 | 1.9 | 7 lines, 23.5 s, 15.6 characters/s | 0 |
| 6 | reel-wine-place-or-grape | azure:it-IT-GiuseppeMultilingualNeural | 34.0 s | 8.91 MB | -15.9 | -3.8 | 2.3 | 8 lines, 26.7 s, 15.8 characters/s | 0 |
| 7 | reel-spirits-guess-the-spirit | azure:it-IT-ElsaNeural | 30.6 s | 8.95 MB | -16.0 | -4.3 | 4.1 | 8 lines, 23.1 s, 14.0 characters/s | 0 |
