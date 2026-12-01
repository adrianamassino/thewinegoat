# batch-03 · fr · voice check

Voices: Microsoft Azure neural voices, one per reel, rotated through the language's list in tools/tts/defaults.json
(recorded through tools/tts, kept in tools/tts/out/clips/). No local voices (owner's rule: Azure for every language except English).
Measured on the final MP4s (AAC) with ffmpeg `ebur128=peak=true` and `silencedetect=n=-45dB:d=0.3`.
Targets: final about −16 LUFS integrated, true peak ≤ −1.5 dBTP, music under the voice (side-chain ducked), no silent gaps, each file ≤ 9.5 MB.

| # | Reel | Voice | Duration | Size | Final I (LUFS) | True peak (dBTP) | LRA (LU) | Speech | Silent gaps |
|---|---|---|---|---|---|---|---|---|---|
| 1 | reel-wine-rank-by-body | azure:fr-FR-DeniseNeural | 28.0 s | 9.04 MB | -16.1 | -4.2 | 2.4 | 8 lines, 20.6 s, 15.8 characters/s | 0 |
| 2 | reel-wine-guess-the-grape | azure:fr-FR-HenriNeural | 26.7 s | 8.84 MB | -16.1 | -3.3 | 3.6 | 7 lines, 19.6 s, 17.5 characters/s | 0 |
| 3 | reel-wine-pov-blind-tasting | azure:fr-FR-VivienneMultilingualNeural | 26.6 s | 8.85 MB | -16.1 | -4.5 | 3.5 | 7 lines, 20.3 s, 16.3 characters/s | 0 |
| 4 | reel-wine-red-flags-tasting | azure:fr-FR-RemyMultilingualNeural | 24.4 s | 8.88 MB | -16.1 | -2.9 | 3.5 | 8 lines, 17.3 s, 18.7 characters/s | 0 |
| 5 | reel-wine-spot-the-fault | azure:fr-FR-DeniseNeural | 27.0 s | 8.85 MB | -16.1 | -4.5 | 1.8 | 7 lines, 20.7 s, 18.5 characters/s | 0 |
| 6 | reel-wine-place-or-grape | azure:fr-FR-HenriNeural | 30.0 s | 8.90 MB | -16.0 | -3.7 | 2.5 | 8 lines, 23.0 s, 20.9 characters/s | 0 |
| 7 | reel-spirits-guess-the-spirit | azure:fr-FR-VivienneMultilingualNeural | 27.3 s | 8.95 MB | -16.1 | -4.3 | 4.7 | 8 lines, 19.7 s, 16.6 characters/s | 0 |
