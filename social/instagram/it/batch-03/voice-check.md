# batch-03 · it · voice check

Voices: Microsoft Azure neural voices, one per reel, rotated through the language's list in tools/tts/defaults.json
(recorded through tools/tts, kept in tools/tts/out/clips/). No local voices (owner's rule: Azure for every language except English).
Measured on the final MP4s (AAC) with ffmpeg `ebur128=peak=true` and `silencedetect=n=-45dB:d=0.3`.
Targets: final about −16 LUFS integrated, true peak ≤ −1.5 dBTP, music under the voice (side-chain ducked), no silent gaps, each file ≤ 9.5 MB.

| # | Reel | Voice | Duration | Size | Final I (LUFS) | True peak (dBTP) | LRA (LU) | Speech | Silent gaps |
|---|---|---|---|---|---|---|---|---|---|
| 1 | reel-wine-rank-by-body | azure:it-IT-IsabellaMultilingualNeural | 28.4 s | 9.04 MB | -16.1 | -4.5 | 2.4 | 8 lines, 21.2 s, 18.3 characters/s | 0 |
| 2 | reel-wine-guess-the-grape | azure:it-IT-IsabellaNeural | 31.0 s | 8.89 MB | -15.9 | -4.2 | 3.0 | 7 lines, 24.4 s, 13.6 characters/s | 0 |
| 3 | reel-wine-pov-blind-tasting | azure:it-IT-GiuseppeMultilingualNeural | 30.1 s | 8.85 MB | -15.9 | -4.0 | 2.7 | 7 lines, 23.9 s, 13.2 characters/s | 0 |
| 4 | reel-wine-red-flags-tasting | azure:it-IT-ElsaNeural | 26.0 s | 8.89 MB | -15.9 | -4.2 | 2.3 | 8 lines, 18.8 s, 16.2 characters/s | 0 |
| 5 | reel-wine-spot-the-fault | azure:it-IT-DiegoNeural | 30.3 s | 8.91 MB | -16.0 | -4.2 | 2.3 | 7 lines, 23.9 s, 15.4 characters/s | 0 |
| 6 | reel-wine-place-or-grape | azure:it-IT-IsabellaMultilingualNeural | 31.4 s | 8.89 MB | -16.0 | -4.7 | 2.4 | 8 lines, 24.3 s, 26.1 characters/s | 0 |
| 7 | reel-spirits-guess-the-spirit | azure:it-IT-IsabellaNeural | 30.9 s | 8.94 MB | -15.9 | -4.4 | 2.6 | 8 lines, 23.3 s, 13.9 characters/s | 0 |
