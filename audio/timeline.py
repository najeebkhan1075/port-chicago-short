# Port Chicago picture/sound timeline. DUR is the measured voice.wav
# duration; every beat is anchored to words.json / sentences.json.
import json
import os
import wave

FPS = 30
_HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(_HERE)
VOICE = os.path.join(ROOT, "voice", "voice.wav")


def _voice_dur():
    with wave.open(VOICE, "rb") as w:
        return w.getnframes() / w.getframerate()


DUR = _voice_dur()                       # 68.639 s (measured)
TOTAL = int(round(DUR * FPS))
fr = lambda f: f / FPS

WORDS = json.load(open(os.path.join(ROOT, "voice", "words.json"), encoding="utf-8"))


def word_start(word, occurrence=0):
    hits = [w for w in WORDS if w["word"] == word]
    return float(hits[occurrence]["start"])


def word_end(word, occurrence=0):
    hits = [w for w in WORDS if w["word"] == word]
    return float(hits[occurrence]["end"])


# sentence starts (exact, from sentences.json) -- the reliable anchors
SENT = {0: 0.0, 1: 4.268, 2: 9.787, 3: 14.417, 4: 19.742, 5: 24.149, 6: 28.473, 7: 32.991, 8: 37.843, 9: 41.639, 10: 46.241, 11: 51.844, 12: 56.668, 13: 60.63, 14: 64.398}

# ---- anchors from the narration (words.json / sentences.json) ----
# Legacy names kept so music.py / sfx.py / mix.py need no structural changes.
HOOK_END = SENT[1]                       # setting: Port Chicago pier
SETTING_END = SENT[3]                    # Bryan loaded
HOOP = SENT[2]                           # segregated, pressed faster
SLIP = SENT[2]                           # faster and faster
BURST = 28.473                           # Luckily, survivors lived
BURST_SENT = 30.398                      # Unluckily
BLAST = 23.628                           # munitions detonated
WALL = 44.449                            # convicted (gavel)
GALLONS = 20.943                         # fire flashed on the pier
WAVE = SENT[8]                           # fifty held firm
TEA = 34.851                             # refused ammunition duty
WAKE = SENT[13]                          # exonerated 2024
SNAP = 44.449                            # gavel, then quiet
DIED2 = SENT[14]
LUCKILY = SENT[6]
UNLUCKY = 30.398
VAT = SENT[10]                           # lit-fireworks analogy
HOOPS = SENT[10]
STRAIN = 49.661                          # fireworks named
BALLOON = SENT[11]                       # public anger forced change
POP = 56.391                             # the fifty were freed
AFTER = SENT[12]                         # Truman equality
CENTURY = SENT[14]
THEATRE = SENT[14]                       # callback
STILL = SENT[14]
END = DUR

# music dropout: silent from the detonation through the plainly
# stated loss (320 died), returning at Luckily. Respectful.
QUAKE = 23.628                           # "detonated"
DROPOUT_START = QUAKE
RETURN = SENT[6]                         # Luckily, survivors lived
CRASH = SNAP
BOWL_ANALOGY = SENT[10]
LAKE = SENT[14]

SECTIONS = [
    ("hook", 0.0, HOOK_END),
    ("setting", HOOK_END, SETTING_END),
    ("action", SETTING_END, QUAKE),
    ("dropout", QUAKE, RETURN),
    ("return", RETURN, BOWL_ANALOGY),
    ("bowl", BOWL_ANALOGY, AFTER),
    ("consequence", AFTER, LAKE),
    ("callback", LAKE, DUR),
]


def words(path):
    return json.load(open(path, encoding="utf-8"))
