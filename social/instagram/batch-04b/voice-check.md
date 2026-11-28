# batch-04b · voice check

Measured on the final MP4s (AAC) with ffmpeg `ebur128=peak=true` and `silencedetect=n=-45dB:d=0.3`; voice and music levels from the mix stage (lib/voice.py, BS.1770 gating).
Targets: voice about −16 LUFS, music about 14 dB under the voice while it speaks, final −14 to −16 LUFS integrated, true peak ≤ −1.5 dBTP, no silent gaps.

| # | Reel | Course | Music style | Voice | Duration | Size | Final I (LUFS) | True peak (dBTP) | LRA (LU) | Voice (LUFS) | Music under voice (LUFS) | Music bed, no voice (LUFS) | Min short-term (LUFS) | Silent gaps |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | reel-wine-how-sweet-wines-are-made | Wine · Levels 2–3 | folk | af_heart | 90 s | 9.06 MB | -15.2 | -1.6 | 1.6 | -16 | -31.8 (−15.8 dB) | – | -17.1 | 0 |
| 2 | reel-wine-burgundy-labels-explained | Wine · Level 3 | cinematic | bm_george | 89.1 s | 9.03 MB | -15 | -1.7 | 1.3 | -16 | -31.9 (−15.9 dB) | – | -17 | 0 |

Voices: bf_emma = British female (en-gb), af_heart = American female (en-us), bm_george = British male (en-gb). One voice per reel, rotated so neighbouring reels never share one.
Change a voice: set `voice` on the reel (or `voice` on the batch / `TWG_VOICE` for all) in tools/social/batches/batch-04b.js and rebuild that reel with `--reels=<id>`.

Music library (tools/social/lib/music.py, original, synthesised in code). ✔ = used in this batch (each style at most once):
- · **lofi**: lo-fi hip hop · 76 BPM · F minor · dusty Rhodes, swung boom-bap, vinyl crackle
- · **bossa**: bossa nova · 132 BPM · D minor · nylon guitar, rimshot clave, shaker
- · **pop**: upbeat pop pluck · 120 BPM · A major · synth-pluck arps, four-on-the-floor, claps
- ✔ **folk**: acoustic folk · 92 BPM · E major · fingerpicked guitar, stomp and clap, whistle
- · **synthwave**: synthwave · 100 BPM · A minor · detuned saw pads, gated arps, driving bass
- · **swing**: jazz swing · 168 BPM · B-flat major · piano comping, walking bass, swung ride
- · **house**: minimal house · 124 BPM · F minor · organ stabs, offbeat hats, sub bass
- ✔ **cinematic**: cinematic strings · 70 BPM · C minor · string ensemble, spiccato ostinato, low drums
- · **ukulele**: ukulele · 112 BPM · C major · uke strums, glockenspiel, finger snaps
- · **funk**: funk · 104 BPM · E minor · slap bass, muted guitar scratch, brass stabs
