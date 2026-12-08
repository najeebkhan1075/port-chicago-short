# Port Chicago - soundtrack cue sheet

All sound is original: synthesized in numpy/scipy by `sfx_gen.py` / `instruments.py`, placed by `sfx.py` / `music.py`, mixed by `mix.py`.
Voice = `voice/voice.wav`, gain only (no EQ, no compression, no pitch).

## Files
| file | content |
|---|---|
| `mix.wav` | final mix, 48 kHz, stereo, 24-bit, 3,294,672 samples = 68.639 s |
| `stem_voice.wav` / `stem_music.wav` / `stem_sfx.wav` | stems at mix gain (they sum to the mix before the master limiter) |

## Master loudness (own BS.1770-4 meter)
- Integrated **-14.0 LUFS**, true peak **-1.2 dBTP**, LRA 2.1 LU, max momentary -9.1 LUFS, max short-term -12.4 LUFS
- Stems: voice -13.6 LUFS, music -24.7 LUFS, sfx -33.5 LUFS (voice gain +7.03 dB, same gain on every stem)
- Master limiter (4x oversampled look-ahead, ceiling -1.2 dBTP): max gain reduction 6.54 dB, active (>0.1 dB) on 18.66 % of samples, >0.5 dB on 9.15 %

ffmpeg ebur128 cross-check:
```
Summary:
  Integrated loudness:
    I:         -14.0 LUFS
    Threshold: -24.1 LUFS
  Loudness range:
    LRA:         2.1 LU
    Threshold: -34.2 LUFS
    LRA low:   -15.2 LUFS
    LRA high:  -13.1 LUFS
  True peak:
    Peak:       -1.2 dBFS
```

## Voice on top: per-section loudness (LUFS, integrated per stem, at mix gain)
bed = music + sfx. margin = voice - bed (integrated over the section). speech median / p10 = median and 10th percentile of the 400 ms momentary margin (voice - bed) over windows centred on spoken words.

| section (shots) | time s | voice | music | sfx | bed | margin LU | speech median LU | speech p10 LU |
|---|---|---|---|---|---|---|---|---|
| hook | 0.00-4.27 | -13.1 | -22.9 | -36.3 | -22.7 | 9.6 | 9.3 | 5.1 |
| setting | 4.27-14.42 | -13.1 | -23.6 | -30.2 | -23.4 | 10.3 | 9.5 | 5.0 |
| action | 14.42-23.63 | -13.1 | -23.1 | -35.1 | -23.1 | 10.0 | 8.8 | 5.2 |
| burst (dropout) | 23.63-28.47 | -13.8 | -49.6 | -30.8 | -30.8 | 17.0 | 16.7 | 10.7 |
| return | 28.47-46.24 | -13.5 | -25.7 | -35.1 | -25.4 | 11.9 | 11.2 | 7.1 |
| bowl | 46.24-56.67 | -14.9 | -26.4 | -34.9 | -25.9 | 10.9 | 10.6 | 4.1 |
| consequence | 56.67-64.40 | -14.0 | -24.5 | -37.0 | -24.3 | 10.3 | 9.6 | 5.2 |
| callback | 64.40-68.64 | -15.5 | -26.7 | -37.5 | -26.3 | 10.9 | 10.2 | 4.4 |

## Music map (original march, Bb major, 120 bpm: quarter note = footfall)
Music target per section, LU under the voice (after a -3 dB speech duck keyed from words.json): hook -9.5, setting -10.5, action -10.0, return -12.0, bowl -11.5, consequence -10.5, callback -11.0. Applied section gains (dB): hook -12.7, setting -9.5, action -8.3, return -9.0, bowl -11.5, consequence -8.8, callback -13.4, dropout -8.3.

Rides (music only, dB): 3.55-4.05 s -3.0, 43.90-44.40 s -4.0, 67.90-68.40 s -3.0 - so quiet sentence-final words stay on top and the band blooms in the gaps after them.

| time s | frame | music |
|---|---|---|
| 0.00 | 0 | hook: theme A1-A2 tutti, 7 whistlers, tuba/after-beats/snare; snare fill 3.0-3.95 under 'unsafe way again.' |
| 4.35 | 130 | setting: theme A1-A2 light (glock + fife, tuba on 1/3, horns on 2/4, light snare) |
| 9.85 | 296 | full band: theme A3-A4 (cymbal) under segregated crews pressed faster |
| 14.45 | 434 | action march: Bryan loaded, then refusal and fifty held firm (theme repeats) |
| 22.65 | 680 | action: snare roll crescendo into the dead stop on the detonation |
| 23.63 | 709 | DEAD STOP on the detonation - music silent through 320 died, respectful |
| 28.60 | 858 | warm return: pad Bb - Eb/Bb - Bb - F7, soft low brass, vibes through refusal and trial |
| 44.45 | 1333 | DEAD STOP on convicted - held breath before the analogy |
| 46.35 | 1390 | analogy: music-box theme A1 over the lit-fireworks analogy |
| 51.95 | 1558 | desegregation: march returns, 6 whistlers, theme A1-A4 |
| 56.75 | 1702 | Truman equality + exoneration: warm pad returns |
| 64.50 | 1935 | callback: ship sails golden, relaxed swung version, vibes, walking pizzicato bass, brushes |
| 68.05 | 2042 | final Bb chord on helped change it, rings out to the end |

## SFX events
Level convention: every EVENT has a naive level (LU vs the voice stem, as the event's max momentary loudness); applied = naive - 6 dB (standard mix rule) + distance/intensity offsets. BEDS are integrated loudness, not reduced. 'mix LUFS' = the event's max momentary loudness in the final mix (voice stem = -13.6 LUFS integrated).

| # | time s | frame | cue | what | naive LU | applied LU | mix LUFS | pan |
|---|---|---|---|---|---|---|---|---|
| 1 | 0.000 | 0.0 | amb_farm (bed, integrated) | harbour air: breeze, gulls, water (hook-loading) | -29 | -29.0 | -42.6 | +0.00 |
| 2 | 1.395 | 41.9 | bell_knock | gavel knock on mutiny (hook) | -8 | -14.0 | -27.6 | +0.00 |
| 3 | 4.268 | 128.0 | family_murmur | pier murmur + gulls at Port Chicago | -10 | -16.0 | -29.8 | +0.00 |
| 4 | 9.787 | 293.6 | warning_clank | pressed faster: crate clank + rigging rattle | -7 | -13.0 | -26.6 | +0.00 |
| 5 | 20.943 | 628.3 | doors_smash | fire flashed: crackle + whoosh on the pier (no voices) | -5 | -11.0 | -24.6 | +0.00 |
| 6 | 23.628 | 708.8 | amb_blast (bed, integrated) | distant rumble bed (detonation aftermath, gentle, respectful) | -18 | -18.0 | -31.6 | +0.00 |
| 7 | 23.628 | 708.8 | exploded_hit | detonation: deep boom + debris rattle (distant) | -6 | -12.0 | -25.6 | +0.00 |
| 8 | 28.473 | 854.2 | amb_farm2 (bed, integrated) | warm harbour air returns (refusal-trial-analogy-memorial) | -30 | -30.0 | -43.6 | +0.00 |
| 9 | 28.473 | 854.2 | release_clank | survivors ordered back: chain tap + brass clink | -10 | -16.0 | -29.6 | +0.00 |
| 10 | 34.851 | 1045.5 | cat_bell | refusal: quiet harbour bell (gentle, far) | -16 | -22.0 | -35.6 | +0.20 |
| 11 | 37.843 | 1135.3 | fall_whistle | fifty held firm: boots still, crate clink | -6 | -12.0 | -25.6 | +0.00 |
| 12 | 44.449 | 1333.5 | house_wreck | convicted: gavel thud + courtroom hush (gentle) | -5 | -11.0 | -24.6 | +0.00 |
| 13 | 44.449 | 1333.5 | impact_boom | gavel moment: soft thud, then quiet | -12 | -18.0 | -31.6 | +0.00 |
| 14 | 46.241 | 1387.2 | squeeze_creak | fireworks bundle creak on the tray | -9 | -15.0 | -28.6 | +0.00 |
| 15 | 49.661 | 1489.8 | hands_strain | lit fireworks named: soft whoosh + crackle creak | -10 | -16.0 | -29.6 | +0.00 |
| 16 | 51.844 | 1555.3 | empty_swell | change swell as desegregation begins | -10 | -16.0 | -29.6 | +0.00 |
| 17 | 56.391 | 1691.7 | empty_pop | fifty freed: pop + relief | -5 | -11.0 | -24.6 | +0.00 |
| 18 | 56.668 | 1700.0 | survived_clank | equality ordered: quiet brass clanks | -11 | -17.0 | -30.6 | +0.00 |
| 19 | 60.630 | 1818.9 | chickens_gone | memorial murmur, exoneration | -13 | -19.0 | -32.9 | +0.00 |
| 20 | 64.398 | 1931.9 | crater_steps | pier steps as ship sails golden | -16 | -22.0 | -35.6 | +0.00 |
| 21 | 65.198 | 1955.9 | theatre_step | quiet pier step 2/3 on callback | -16 | -22.0 | -35.6 | +0.20 |
| 22 | 65.998 | 1979.9 | theatre_step | quiet pier step 3/3 on callback | -16 | -22.0 | -35.6 | +0.00 |
| 23 | 67.739 | 2032.2 | final_chime | soft triangle chime on the final chord | -12 | -18.0 | -31.6 | +0.30 |
