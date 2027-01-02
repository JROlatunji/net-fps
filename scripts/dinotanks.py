#!/usr/bin/env python3
"""What the dinotanks sound like (level 4), made from recordings: packed into audio/dinotanks.bin, which js/tank-bank.js
reads and js/tank-sound.js plays.

Every sound here is layers of real recordings (Freesound, all CC0 1.0: SOURCES below, and audio/CREDITS.txt), cut,
repitched by playing them slower or faster, filtered, saturated and put in a room. Synthesis is only ever support:
a low sine under a roar or a gun, for the weight a phone can't play anyway.

  python3 scripts/dinotanks.py <sources dir> [--fetch] [--listen dir]

The sources dir holds fs_<id>.ogg, Freesound's HQ previews (--fetch downloads what's missing). --listen also writes
every take as an .mp3, and js/tank-sound.js's engines can be heard with scripts/test-voices.mjs.

Nobody who made this could hear it. What it's made of, and the checks on it (levels, clipping, loops that don't
click, how much a phone gets), are measured; what it sounds like is the Groom's to say.
"""
import json, os, struct, subprocess, sys, urllib.request
from fractions import Fraction
import numpy as np
from scipy.signal import butter, sosfilt, resample_poly, fftconvolve, lfilter

SR = 48000          # worked at
OUT = 24000         # kept at (what a PlayStation would, near enough; and 4 bits a sample)
rng = np.random.default_rng(7)

# --- Where every recording's from: Freesound id: (who, what it is). All CC0 1.0, checked on each sound's page ---
SOURCES = {
    # animals
    263115: ('lauramellis', 'Tiger Roar (Louisville Zoo)'),
    527844: ('D.jones', 'Alligator Growls 02.wav'),
    527845: ('D.jones', 'Elephant Trumpets Growls.flac'),
    819668: ('ikbenraar', 'Elephant sound'),
    519594: ('Nivatius', 'Bison bellowing - Yellowstone National Park'),
    397236: ('black_trillium', 'Horse Snort.wav'),
    233177: ('JarredGibb', 'Pig - Grunt and Squeal 4 - 96kHz.wav'),
    # engines
    637883: ('kyles', 'tractor idle engine motor close1.flac'),
    718409: ('bruno.auzet', 'Tractor engine working'),
    406194: ('kyles', 'dump truck engine work loud close pull away.wav'),
    187676: ('qubodup', 'Driving Tank Engine.flac'),
    # tracks, skids
    849062: ('christerljung', 'tracks moving'),
    124397: ('alienistcog', 'chain-rattle-large.aif'),
    534853: ('deerlord', 'MetalScrape_4.wav'),
    637161: ('kyles', 'auto car or van stop brake skid gravel short.flac'),
    # the chaingun
    396324: ('SuperPhat', 'HeavyMachineGun.wav'),
    210102: ('GrayJoy', 'Brass bullet shell casing drop onto concrete'),
    723999: ('D31V228', 'Servo motor working'),
    # the other seven's throats
    538697: ('bruno.auzet', 'horse snort.wav'),
    827111: ('TheKingOfGeeks360', 'Bovines - Cattle; Loud Bellow from Hereford Bull'),
    535810: ('Breviceps', 'Indian rhinoceros (Rhinoceros unicornis)'),
    513565: ('spurioustransients', 'Cow moo #8'),
    117795: ('felix.blume', 'Cows moo at 10m in an estancia of Tierra del fuego'),
    684188: ('muri_kuri', 'whale song'),
    171945: ('RebekahDay', 'LowWhalesong.wav'),
    759858: ('cmp1', 'Hippopotamus Sounds'),
    499564: ('felix.blume', 'Sea Lion screaming in Caleta Portales (Chile)'),
    519599: ('Nivatius', 'Grizzly Bear growl eating'),
    849186: ('Diim_1', 'Lobo Marino Grunendo - Growling Sea Lion'),
    257858: ('tompallant', 'Pig_Grunts_Snorts_Breathing_Hackney_City_Farm.wav'),
    352698: ('Jofae', 'Angry Pig Oinking'),
    437960: ('craigsmith', 'G12-28-Seal Bark.wav'),
    456802: ('Breviceps', 'Kea screaming'),
    697363: ('GrayEpic', 'Eagle s.mp3'),
    268580: ('7h3_lark', 'Rattle_Snake.wav'),
    361470: ('Jofae', 'Crow Caw'),
    332726: ('sethlind', 'screaming monkey or bird.wav'),
    740195: ('el_boss', 'Goose Hiss'),
    553374: ('xoiziox', 'Snake Hiss'),
    805297: ('jahjahjahjah', 'goose honk'),
    # the gauss cannon, the rockets, what they hit, the landings
    162260: ('qubodup', 'Railgun - Extremely LOUD Cannon'),
    396240: ('weaveofkev', 'Welding_Electric Sparks.wav'),
    616992: ('TRP', '210914 Thunder, crack, pretty close, bit of distance'),
    127845: ('GaryQ', 'Tank fire Mixed.wav'),
    675760: ('craigsmith', 'S16-18 Tesla coil sparking and humming.wav'),
    842933: ('sammerz_', '[Loud] Camera Flash Charge-Up'),
    125326: ('adeluc4', 'camera flash charge.wav'),
    521377: ('Jarusca', 'Rocket Launch'),
    587173: ('derplayer', 'firework_rocket_ignition.ogg'),
    840511: ('qubodup', 'Rocket Launch'),
    151858: ('NHMWretched', 'Missile firing fl.mp3'),
    560510: ('Nox_Sound', 'Explosion_Debris_Short_Stereo.wav'),
    231765: ('unfa', 'Tank Explosion'),
    132929: ('deleted_user_1887925', 'Explosion and Rubble/Debris'),
    859154: ('qubodup', 'Loud Bang Crashing Metal Chunk Dropped in Metal Container'),
    569555: ('Nox_Sound', 'Foley_Impact_Metal_Long_Mono.wav'),
    587443: ('SamsterBirdies', 'Scrap metal dropping / crashing'),
    30932: ('aust_paul', 'bullet ricochet.wav'),
    237375: ('squareal', 'Car Crash'),
    471192: ('AuDRoger', 'metal crash 2.wav'),
    # gears and air
    118243: ('E-Audio', 'Column Gear Select Up (mono).wav'),
    457294: ('brunoboselli', 'Air (or steam) pressure release'),
}
PREVIEW = {}  # id: preview address, filled in by --fetch from the sound's page

# --- Tools ---
def src(sid, at=0, d=None):
    """A recording, mono, from at for d seconds, its loudest at 1"""
    path = os.path.join(SRC, f'fs_{sid}.ogg')
    cmd = ['ffmpeg', '-v', 'error', '-ss', str(at)] + (['-t', str(d)] if d else []) + ['-i', path, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-']
    x = np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32).astype(float)
    x = hp(x, 20)
    return x / (np.abs(x).max() + 1e-9)

def speed(x, r):
    """Played r times as fast: lower and longer under 1, as a film's sound people do it"""
    f = Fraction(r).limit_denominator(240)
    return resample_poly(x, f.denominator, f.numerator)

def hp(x, f, n=2): return sosfilt(butter(n, f, 'hp', fs=SR, output='sos'), x)
def lp(x, f, n=2): return sosfilt(butter(n, min(f, SR / 2 - 100), 'lp', fs=SR, output='sos'), x)
def bp(x, a, b, n=2): return sosfilt(butter(n, [a, b], 'bp', fs=SR, output='sos'), x)
def eq(x, f, db, q=1.0):
    """A bell, +db at f"""
    A = 10 ** (db / 40); w = 2 * np.pi * f / SR; al = np.sin(w) / (2 * q)
    b = [1 + al * A, -2 * np.cos(w), 1 - al * A]; a = [1 + al / A, -2 * np.cos(w), 1 - al / A]
    return lfilter(np.array(b) / a[0], np.array(a) / a[0], x)
def shelf(x, f, db, low=True):
    A = 10 ** (db / 40); w = 2 * np.pi * f / SR; al = np.sin(w) / 2 * np.sqrt(2); c = np.cos(w); s = 2 * np.sqrt(A) * al
    if low: b = [A * ((A + 1) - (A - 1) * c + s), 2 * A * ((A - 1) - (A + 1) * c), A * ((A + 1) - (A - 1) * c - s)]; a = [(A + 1) + (A - 1) * c + s, -2 * ((A - 1) + (A + 1) * c), (A + 1) + (A - 1) * c - s]
    else: b = [A * ((A + 1) + (A - 1) * c + s), -2 * A * ((A - 1) + (A + 1) * c), A * ((A + 1) + (A - 1) * c - s)]; a = [(A + 1) - (A - 1) * c + s, 2 * ((A - 1) - (A + 1) * c), (A + 1) - (A - 1) * c - s]
    return lfilter(np.array(b) / a[0], np.array(a) / a[0], x)
def sat(x, drive):
    """Pushed into saturation (tape, more or less): drive 0 is clean"""
    if drive <= 0: return x
    g = 1 + drive * 4; return np.tanh(x * g) / np.tanh(g)
def fade(x, a=0.005, r=0.05):
    x = x.copy(); na, nr = int(a * SR), int(r * SR)
    if na: x[:na] *= np.linspace(0, 1, na) ** 2
    if nr: x[-nr:] *= np.linspace(1, 0, nr) ** 2
    return x
def shape(x, pts):
    """A loudness curve: [[seconds, gain], ...], straight lines between"""
    t = np.arange(len(x)) / SR; p = np.array(pts, float)
    return x * np.interp(t, p[:, 0], p[:, 1])
def put(out, x, at, g=1.0):
    i = int(at * SR); n = min(len(x), len(out) - i)
    if n > 0: out[i:i + n] += g * x[:n]
    return out
def env(x, ms=25):
    """How loud it is as it goes (RMS, smoothed)"""
    n = max(1, int(ms / 1000 * SR)); k = np.ones(n) / n
    return np.sqrt(np.convolve(x * x, k, 'same'))
def comp(x, thr=0.3, ratio=3, ms=8):
    """A compressor: everything over thr brought down, so it's dense without being loud"""
    e = env(x, ms) + 1e-9; over = np.maximum(e / thr, 1)
    return x * over ** (1 / ratio - 1)
def room(x, t60=1.2, wet=0.25, pre=0.012, tone=3000, size=1.0):
    """A big hard space round it: a few early bounces and a decaying tail (made here: no recording of a room)"""
    n = int(t60 * SR * 1.2); t = np.arange(n) / SR
    ir = rng.standard_normal(n) * np.exp(-6.9 * t / t60); ir = lp(ir, tone); ir[: int(pre * SR)] = 0
    for d, g in [(0.017, 0.5), (0.029, 0.35), (0.041, 0.3), (0.063, 0.22)]:
        i = int(d * size * SR); ir[i] += g * 40
    ir /= np.sqrt((ir ** 2).sum()) + 1e-9
    y = fftconvolve(x, ir)[: len(x) + n]
    dry = np.pad(x, (0, len(y) - len(x)))
    return dry + wet * y * (np.abs(x).max() / (np.abs(y).max() + 1e-9))
def sine_under(e, f0, f1=None, g=0.3):
    """The support: a low sine that follows what it's under, sliding from f0 to f1"""
    n = len(e); f = np.linspace(f0, f1 or f0, n); ph = 2 * np.pi * np.cumsum(f) / SR
    return g * e / (e.max() + 1e-9) * np.sin(ph)
def kw(x):
    h = hp(x, 38); return h + 0.58 * hp(h, 1700, 1)
def loud(x, w=0.4):
    """The loudness of its loudest w seconds (K-weighted, dB): what everything's matched by"""
    n = int(w * SR); e = kw(np.pad(x, (0, n))) ** 2; c = np.concatenate([[0], np.cumsum(e)])
    return 10 * np.log10(((c[n:] - c[:-n]) / n).max() + 1e-12)
def phone(x):
    """What a phone's speaker gets of it: everything under 300 Hz gone (dB, as loud)"""
    return loud(hp(x, 300, 4))
def level(x, db):
    x = x * 10 ** ((db - loud(x)) / 20)
    m = 0.9; a = np.abs(x); k = a > m * 0.75   # (the top's rounded, never clipped)
    return np.where(k, np.sign(x) * (m * 0.75 + m * 0.25 * np.tanh((a - m * 0.75) / (m * 0.25))), x)
def loop(x, long, xf=0.25, at=0.0):
    """A loop of long seconds with no join: the next xf seconds laid over its start, equal power"""
    n, m, i = int(long * SR), int(xf * SR), int(at * SR)
    seg = x[i:i + n + m].copy(); assert len(seg) == n + m, 'not long enough to loop'
    k = np.linspace(0, np.pi / 2, m)
    out = seg[:n].copy(); out[:m] = seg[:m] * np.sin(k) + seg[n:n + m] * np.cos(k)
    return out

# --- The sounds, by name: [(takes), loop?, loudness, {what the game needs to know}] ---
S = {}
def add(name, takes, db, is_loop=False, **meta):
    S[name] = dict(takes=[level(t, db) if not is_loop else level_loop(t, db) for t in takes], loop=is_loop, meta=meta)
def level_loop(x, db):
    # (a loop's loudness is its average, and its top's left alone: it's matched again by the one it's crossfaded with)
    x = x - x.mean(); e = np.sqrt(np.mean(kw(x) ** 2)); x = x * 10 ** (db / 20) / (e + 1e-9)
    return np.clip(x, -0.95, 0.95)
def mouth(x):
    """How far the jaw's open, 60 times a second, from how loud the roar is (the game's gape())"""
    e = env(x, 40); e = e / (e.max() + 1e-9); step = SR // 60
    m = [float(e[i:i + step].max()) for i in range(0, len(e), step)]
    # (it opens fast, over a few frames, and closes slower, and it's open or it's not: the bottom third's shut)
    o, out = 0, []
    for v in m: v = max(0, (v - 0.12) / 0.88) ** 0.7; o = o + (v - o) * (0.45 if v > o else 0.18); out.append(o)
    top = max(out) or 1
    return [round(v / top, 3) for v in out]

# how a roar goes, from the moment it opens its mouth: up fast, held, falling away, and a rattle at the end that dies
ARC = lambda at, long=2.9: [[0, 1], [at, 1], [at + 0.25, 1], [at + 0.31 * long, 0.95], [at + 0.59 * long, 0.55], [at + 0.83 * long, 0.25], [at + long, 0]]
def cut(sid, at, d, r=1.0):
    """A piece of a recording, played r times as fast"""
    x = src(sid, at, d); return speed(x, r) if r != 1 else x
def bend(x, r0, r1):
    """Played faster or slower as it goes, from r0 times as fast to r1: a note that bends"""
    n = len(x); pos = [0.0]; t = 0.0
    while pos[-1] < n - 2: t += 1; pos.append(pos[-1] + r0 + (r1 - r0) * min(1, pos[-1] / n))
    return np.interp(np.array(pos), np.arange(n), x)
def events(sid, at, d, n, gap=0.15, long=0.35):
    """The n loudest moments of a recording, each long seconds, at least gap apart, in the order they come"""
    x = src(sid, at, d); e = env(x, 20); taken = []
    for j in np.argsort(-e):
        if len(taken) >= n: break
        if all(abs(j - k) > gap * SR for k in taken): taken.append(j)
    return [fade(x[max(0, k - int(0.03 * SR)): k + int(long * SR)], 0.004, 0.08) for k in sorted(taken)]
def crest(x, hz, fb=0.55):
    """Through a long tube, as the Parasaurolophus's crest: a resonance at hz and its overtones"""
    dl = int(SR / hz); y = x.copy()
    for i in range(dl, len(y)): y[i] += fb * y[i - dl]
    return y / (np.abs(y).max() + 1e-9) * np.abs(x).max()
def finish(out, at, long, drive, sub, t60, wet, size=1.0, tone=3000, presence=0):
    """Every roar ends the same way: shaped, pushed, a low sine for weight, and the room. presence: dB more of what a phone can play, for the ones that are mostly rumble"""
    if presence: out = eq(shelf(out, 160, -presence / 2), 1600, presence, 0.6)
    x = comp(sat(shape(out, ARC(at, long)), drive), 0.35, 2)
    if sub: x = x + sine_under(env(x, 60) * (np.arange(len(x)) / SR > at), sub[0], sub[1], sub[2])
    return trim_tail(room(fade(hp(x, 45), 0.002, 0.3), t60, wet, size=size, tone=tone))
def trim_tail(x, floor=0.003):
    a = np.abs(x); k = np.nonzero(a > floor * a.max())[0]
    return fade(x[: k[-1] + 1], 0.001, 0.08)

# ============ The roars, by seat. Two of each were made for him to pick from, A and B; he picked A for every one (Jan 2), and only A's packed ============
def roar_rex():
    # The film's: a breath in, a tiger's attack and a baby elephant's scream, a long way down, over an alligator, and the alligator's rattle to finish
    out = np.zeros(int(4.5 * SR))
    put(out, fade(hp(speed(src(397236, 0.38, 0.5)[::-1], 0.7), 120), 0.08, 0.1), 0, 0.35)   # (a horse's snort, backwards: drawn in)
    put(out, fade(shape(eq(cut(263115, 0.92, 1.35, 0.72), 700, 4), [[0, 1], [0.9, 1], [1.8, 0.2]]), 0.01, 0.3), 0.42, 0.75)
    put(out, fade(eq(eq(cut(527845, 0.06, 1.02, 0.58), 1200, 3, 0.8), 3500, -4), 0.03, 0.35), 0.5, 0.9)
    put(out, fade(shape(lp(cut(527844, 0.4, 3.6, 0.78), 2400), [[0, 0.5], [0.4, 0.7], [1.6, 0.9], [4, 0.6]]), 0.15, 0.6), 0.5, 0.8)
    return [finish(out, 0.42, 2.9, 0.5, (52, 38, 0.35), 1.5, 0.22)]
def roar_triceratops():
    # A. Two snorts through its nose, and a bull: a Hereford's bellow, slowed, with a bison under it
    out = np.zeros(int(4 * SR))
    for k, (a, d) in enumerate([(7.8, 0.55), (9.3, 0.45)]): put(out, fade(bp(cut(538697, a, d, 0.7), 150, 6000), 0.005, 0.12), 0.02 + 0.33 * k, 0.55)
    put(out, fade(eq(cut(827111, 0.55, 2.1, 0.72), 500, 3), 0.04, 0.4), 0.7, 1.0)
    put(out, fade(lp(cut(519594, 9.65, 1.3, 0.72), 2500), 0.05, 0.4), 0.74, 0.55)
    A = finish(out, 0.7, 2.6, 0.45, (62, 46, 0.3), 1.2, 0.2)
    # B. A rhino's grunts, twice, and a cow's moo, a long way down, over a bison
    out = np.zeros(int(4 * SR)); g = events(535810, 0, 9, 2, 0.6, 0.4)
    for k, x in enumerate(g): put(out, fade(speed(x, 0.65), 0.005, 0.1), 0.02 + 0.36 * k, 0.6)
    put(out, fade(eq(cut(513565, 3.55, 1.1, 0.55), 700, 3), 0.04, 0.4), 0.72, 1.0)
    put(out, fade(lp(cut(519594, 6.12, 1.2, 0.75), 2500), 0.05, 0.4), 0.76, 0.6)
    B = finish(out, 0.72, 2.6, 0.5, (58, 44, 0.3), 1.2, 0.2)
    return [A, B]
def roar_brachiosaurus():
    # A. A song more than a roar: a whale's, a little lower, and a baby elephant's trumpet slowed right down into a horn in the middle of it; a huge space round it
    out = np.zeros(int(5 * SR))
    put(out, fade(cut(684188, 0.2, 3.1, 0.85), 0.3, 0.8), 0.0, 0.9)
    put(out, fade(eq(cut(527845, 0.06, 1.0, 0.45), 600, 3), 0.25, 0.6), 0.55, 0.8)
    A = finish(out, 0.25, 3.4, 0.25, (44, 36, 0.25), 2.6, 0.45, 1.6, 2200)
    # B. A hippo's long call, slowed, with an elephant's roar an octave down under it, and a whale under that
    out = np.zeros(int(5 * SR))
    put(out, fade(eq(cut(759858, 0.1, 2.0, 0.5), 400, 3), 0.15, 0.6), 0.0, 0.8)
    put(out, fade(lp(cut(819668, 6.12, 1.55, 0.5), 2000), 0.2, 0.6), 0.2, 0.75)
    put(out, fade(lp(cut(171945, 1.6, 3.2, 1.0), 1200), 0.3, 0.8), 0.1, 1.0)
    B = finish(out, 0.2, 3.4, 0.35, (40, 32, 0.3), 2.6, 0.45, 1.6, 2200, presence=3)
    return [A, B]
def roar_spinosaurus():
    # A. A crocodile: an alligator's rattle, so low you can count it, that tears open into a sea lion's scream, slowed, with a tiger's snarl in it
    out = np.zeros(int(4.5 * SR))
    put(out, fade(lp(cut(527844, 7.2, 2.0, 0.62), 2000), 0.1, 0.3), 0.0, 0.9)
    put(out, fade(eq(cut(499564, 3.6, 0.75, 0.55), 1200, 5), 0.01, 0.35), 0.95, 1.5)
    put(out, fade(cut(263115, 0.95, 1.0, 0.8), 0.01, 0.3), 1.0, 0.45)
    A = finish(out, 0.95, 2.4, 0.6, (50, 40, 0.18), 1.4, 0.22, presence=10)
    # B. A bear's growl and an alligator's under it, and a sea lion's growl over the top at the end
    out = np.zeros(int(4.5 * SR))
    put(out, fade(cut(519599, 9.5, 2.2, 0.75), 0.1, 0.4), 0.0, 0.9)
    put(out, fade(lp(cut(527844, 0.4, 2.6, 0.7), 1800), 0.1, 0.4), 0.0, 0.7)
    put(out, fade(eq(cut(849186, 2.15, 0.55, 0.6), 800, 3), 0.01, 0.3), 0.8, 0.9), put(out, fade(eq(cut(499564, 7.6, 0.7, 0.6), 1400, 5), 0.01, 0.3), 1.2, 1.3)
    B = finish(out, 0.2, 3.0, 0.6, (48, 38, 0.18), 1.4, 0.22, presence=10)
    return [A, B]
def roar_ankylosaurus():
    # A. Never opens its mouth for it: three great grunts, each bigger than the last: a pig's, a long way down, with a hippo in the last
    out = np.zeros(int(4 * SR)); g = events(257858, 0, 14, 3, 0.4, 0.32)
    for k, (x, r, at) in enumerate(zip(g, [0.5, 0.46, 0.42], [0.0, 0.5, 1.05])): put(out, fade(lp(speed(x, r), 3000), 0.004, 0.12), at, 0.65 + 0.15 * k)
    put(out, fade(lp(cut(759858, 0.1, 1.0, 0.6), 2000), 0.02, 0.4), 1.05, 0.6)
    A = finish(out, 0.0, 2.5, 0.55, (55, 40, 0.22), 1.0, 0.15, presence=9)
    # B. A hippo's call, cut into three and slowed, and an angry pig with it
    out = np.zeros(int(4 * SR)); h = events(759858, 0, 2.6, 3, 0.5, 0.45); pg = events(352698, 0, 5.5, 3, 0.4, 0.35)
    for k, (x, y, at) in enumerate(zip(h, pg, [0.0, 0.5, 1.05])):
        put(out, fade(speed(x, 0.62), 0.004, 0.12), at, 0.6 + 0.15 * k), put(out, fade(lp(speed(y, 0.55), 3000), 0.004, 0.12), at + 0.02, 0.45 + 0.1 * k)
    B = finish(out, 0.0, 2.5, 0.55, (55, 40, 0.22), 1.0, 0.15, presence=9)
    return [A, B]
def roar_stegosaurus():
    # A. A bray: in and out, in and out, and it cracks: a seal's barks, one up and one down, and a pig's squeal for the breath in
    out = np.zeros(int(4 * SR)); barks = events(437960, 15, 14, 3, 1.5, 0.55)
    for k, (x, r, at) in enumerate(zip(barks, [0.72, 0.62, 0.68], [0.25, 0.85, 1.45])):
        put(out, fade(cut(233177, 0.14, 0.3, 0.6), 0.02, 0.1), at - 0.24, 0.35), put(out, fade(eq(speed(x, r), 800, 3), 0.004, 0.15), at, 0.9)
    A = finish(out, 0.0, 2.6, 0.5, (70, 55, 0.25), 1.1, 0.2)
    # B. An elephant's trumpet, twice, a long way down, and a cow to finish it
    out = np.zeros(int(4 * SR))
    for k, (r, at) in enumerate([(0.72, 0.0), (0.6, 0.55)]): put(out, fade(cut(819668, 0.0, 0.9, r), 0.01, 0.2), at, 0.8)
    put(out, fade(eq(cut(117795, 11.8, 1.6, 0.7), 700, 3), 0.05, 0.4), 1.2, 0.9)
    B = finish(out, 0.0, 2.8, 0.5, (66, 50, 0.25), 1.1, 0.2)
    return [A, B]
def roar_dilophosaurus():
    # A. The smallest, and the nastiest: a kea's hoots, faster and faster, then an eagle's scream, and a rattlesnake for the frill
    out = np.zeros(int(3.5 * SR)); hoots = events(456802, 0, 4.4, 4, 0.9, 0.2)
    for k, x in enumerate(hoots): put(out, fade(speed(x, 0.85), 0.004, 0.06), [0, 0.2, 0.36, 0.5][k], 0.45 + 0.1 * k)
    put(out, fade(eq(cut(697363, 0.0, 1.5, 0.82), 2200, 3), 0.01, 0.3), 0.62, 1.0)
    put(out, fade(hp(cut(268580, 0.3, 1.3, 1.0), 1500), 0.1, 0.4), 1.0, 0.45)
    A = finish(out, 0.6, 1.6, 0.4, None, 0.9, 0.18)
    # B. Crows, getting angrier, a monkey's scream, and a goose's and a snake's hiss after
    out = np.zeros(int(3.5 * SR))
    for k in range(4): put(out, fade(cut(361470, 0.04, 0.32, 0.78 + 0.05 * k), 0.004, 0.06), 0.13 * k, 0.45 + 0.12 * k)
    put(out, fade(eq(cut(332726, 4.0, 0.8, 0.85), 2000, 3), 0.01, 0.2), 0.58, 1.0)
    put(out, fade(cut(740195, 0.0, 0.9, 0.9), 0.05, 0.3), 1.2, 0.5), put(out, fade(hp(cut(553374, 0.3, 1.2, 1.0), 1200), 0.1, 0.4), 1.25, 0.4)
    B = finish(out, 0.55, 1.7, 0.4, None, 0.9, 0.18)
    return [A, B]
def roar_parasaurolophus():
    # A. The crest's a trombone: an elephant's trumpet, slowed, blown twice through a long tube, and the second note bends down
    out = np.zeros(int(4.5 * SR))
    n1 = crest(cut(527845, 0.06, 0.55, 0.7), 110); n2 = crest(bend(src(527845, 0.06, 1.0), 0.72, 0.56), 110)
    put(out, fade(n1, 0.03, 0.15), 0.0, 0.85), put(out, fade(n2, 0.04, 0.4), 0.75, 1.0)
    A = finish(out, 0.0, 2.9, 0.35, (55, 44, 0.2), 1.9, 0.35, 1.3, 2600)
    # B. A goose's honk, slowed right down, through the same tube, twice, the second bending; a whale under it
    out = np.zeros(int(4.5 * SR))
    n1 = crest(cut(805297, 0.1, 0.22, 0.35), 98); n2 = crest(bend(src(805297, 0.1, 0.25), 0.36, 0.27), 98)
    put(out, fade(n1, 0.03, 0.12), 0.0, 0.85), put(out, fade(n2, 0.04, 0.35), 0.72, 1.0), put(out, fade(lp(cut(684188, 0.3, 2.2, 0.9), 900), 0.3, 0.6), 0.1, 0.4)
    B = finish(out, 0.0, 2.9, 0.35, (49, 40, 0.2), 1.9, 0.35, 1.3, 2600)
    return [A, B]
ROARS = [roar_rex, roar_triceratops, roar_brachiosaurus, roar_spinosaurus, roar_ankylosaurus, roar_stegosaurus, roar_dilophosaurus, roar_parasaurolophus]

# ============ The engine: four loops, from ticking over to flat out, crossfaded and repitched by the game (his pick, Jan 2: A, a bulldozer's diesel). Each tank plays it at its own size ============
def engine():
    # a tractor ticking over close up, the same working, a dump truck pulling away loaded, a tank flat out
    loops = []
    for sid, at, long, r, tone in [(637883, 6, 4.0, 0.8, (180, 3, 0.8)), (718409, 4, 4.0, 0.85, (250, 3, 0.9)), (406194, 9.5, 4.0, 0.85, (400, 2, 0.9)), (187676, 0.2, 4.0, 0.85, None)]:
        x = hp(cut(sid, at, long * r + 0.5, r), 35)
        if tone: x = eq(x, *tone)
        loops.append(loop(x, long, 0.3))
    return loops
ENGINE_REV = [0, 0.33, 0.66, 1]

# ============ Tracks and skids (his pick: A, light clanks with a big chain over them) ============
def tracks():
    a = loop(hp(cut(849062, 0, 3.6, 0.8), 60), 4.0, 0.3)
    ch = loop(bp(cut(124397, 20, 8, 0.7), 300, 6000), 4.0, 0.3)
    return [a + 0.45 * ch]
def skid():
    m = loop(hp(cut(534853, 2.7, 3.2, 0.8), 200), 3.0, 0.3)
    g = src(637161, 0.15, 0.8); g = np.concatenate([g, g[::-1], g, g[::-1], g]); g = loop(lp(g, 6000), 3.0, 0.3)
    return [m + 0.8 * g]

# ============ The chaingun (his pick: B, a heavy machine gun): each round (15 a second), its tail, what goes round, and the cases ============
def shots_from(sid, at, long, n=4, gap=0.06, r=1.0, tone=None):
    """Rounds out of a burst: each from a loud moment to just before the next"""
    x = src(sid, at, long)
    e = env(x, 3); found = []; i = 0; step = int(gap * SR)
    while i < len(e) - step and len(found) < 24:
        j = i + int(np.argmax(e[i:i + step * 2])); found.append(j); i = j + step
    found = sorted(found, key=lambda j: -e[j])[:n]
    out = []
    for j in sorted(found):
        s = x[max(0, j - int(0.002 * SR)): j + int(0.16 * SR)]
        s = speed(s, r) if r != 1 else s
        if tone: s = eq(s, *tone)
        out.append(fade(s, 0.0005, 0.05))
    return out
def chain_rounds():
    out = []
    for s in shots_from(396324, 1.0, 2.0, 4, 0.09, 0.8, (120, 5, 1)):
        t = np.arange(len(s)) / SR; thump = np.exp(-t * 40) * np.sin(2 * np.pi * (70 * t + 30 * (1 - np.exp(-t * 30)) / 30))
        out.append(comp(sat(s + 0.4 * thump, 0.4), 0.4, 4))
    return out
def chain_tail():
    x = shape(src(396324, 7.2, 0.8), [[0, 0], [0.004, 1], [0.8, 0.6]])
    return room(fade(lp(x, 5000), 0.001, 0.2), 1.8, 0.6)
def whirr():
    return loop(bp(src(723999, 0.2, 8.5), 150, 7000), 4.0, 0.3)
def casings():
    x = src(210102, 0, 6); e = env(x, 3); out = []
    for j in np.argsort(-e)[::2000][:60]:
        if len(out) >= 4: break
        s = x[max(0, j - 200): j + int(0.35 * SR)]
        if all(abs(j - k) > SR * 0.4 for k, _ in out): out.append((j, fade(s, 0.0005, 0.1)))
    return [s for _, s in out]

# ============ The gauss cannon, the rockets, what they hit, and the landings. Two of each were made, A and B; he picked A (Jan 2) ============
def thump(long, f0, f1, k=18):
    t = np.arange(int(long * SR)) / SR; f = f1 + (f0 - f1) * np.exp(-t * 12)
    return np.exp(-t * k) * np.sin(2 * np.pi * np.cumsum(f) / SR)
# (a shot: all of it at once, and then gone, quickly, into its tail)
CRACK = [[0, 1], [0.07, 1], [0.35, 0.5], [1.1, 0.18], [2.4, 0.04], [3.2, 0]]
BLAST = [[0, 1], [0.08, 1], [0.45, 0.42], [1.1, 0.14], [2.0, 0]]
WHOOSH = [[0, 1], [0.05, 1], [0.3, 0.5], [0.8, 0.14], [1.3, 0]]
def gauss():
    # A. A railgun's crack, welding sparks for the electricity, thunder for the tail
    out = np.zeros(int(3.2 * SR))
    put(out, fade(cut(162260, 0.0, 2.1, 0.9), 0.0005, 0.5), 0, 0.9), put(out, fade(hp(cut(396240, 1.5, 0.3, 1.0), 800), 0.001, 0.1), 0, 0.5)
    put(out, fade(lp(cut(616992, 1.0, 2.6, 0.8), 2500), 0.05, 1.0), 0.15, 0.6), put(out, thump(0.6, 140, 40, 7), 0, 0.5)
    A = trim_tail(room(comp(sat(shape(out, CRACK), 0.4), 0.4, 3), 2.0, 0.3))
    # B. A tank's gun, a tesla coil's snap in front of it, the railgun's second shot over it
    out = np.zeros(int(3.2 * SR))
    put(out, fade(cut(127845, 0.0, 3.0, 0.9), 0.0005, 0.8), 0, 0.85), put(out, fade(hp(cut(675760, 0.3, 0.25, 1.0), 600), 0.001, 0.08), 0, 0.5)
    put(out, fade(cut(162260, 2.95, 1.5, 1.15), 0.0005, 0.5), 0, 0.5), put(out, thump(0.6, 120, 36, 6), 0, 0.5)
    B = trim_tail(room(comp(sat(shape(out, CRACK), 0.45), 0.4, 3), 2.0, 0.3))
    return [A, B]
def charge():
    # coming back up to full, just before it can go again: A, a camera's flash charging, a lot faster; B, another, lower
    A = fade(lp(cut(842933, 0.6, 0.9, 0.8), 9000), 0.05, 0.08); B = fade(comp(cut(125326, 1.35, 0.8, 1.35), 0.2, 4), 0.05, 0.08)
    return [A, B]
def rocket():
    # A. a rocket's launch, a firework's ignition at the front of it; B. another launch, and a missile's
    a = np.zeros(int(1.8 * SR)); put(a, fade(cut(521377, 0.0, 1.4, 0.9), 0.001, 0.4), 0, 1.0); put(a, fade(cut(587173, 0.0, 0.45, 1.0), 0.001, 0.2), 0, 0.5); put(a, thump(0.4, 110, 45, 10), 0, 0.4)
    b = np.zeros(int(1.8 * SR)); put(b, fade(cut(840511, 0.0, 1.7, 0.9), 0.001, 0.5), 0, 1.0); put(b, fade(cut(151858, 0.0, 0.6, 1.0), 0.001, 0.3), 0, 0.5); put(b, thump(0.4, 100, 40, 10), 0, 0.4)
    return [trim_tail(comp(sat(shape(a, WHOOSH), 0.3), 0.4, 3)), trim_tail(comp(sat(shape(b, WHOOSH), 0.3), 0.4, 3))]
def booms(k):
    # what a rocket does when it lands (three each, so no two are the same): A, short explosions with their debris; B, a tank going up, and rubble after
    out = []
    if k == 'a':
        for at, d in [(0, 2.0), (3.0, 3.6), (8.0, 4.2)]:
            x = fade(cut(560510, at, d, 0.85), 0.0005, 0.6); x = np.pad(x, (0, int(0.5 * SR))); put(x, thump(0.9, 90, 28, 5), 0, 0.6); out.append(trim_tail(comp(sat(shape(x, BLAST), 0.4), 0.45, 3)))
    else:
        for at, r in [(0, 0.85), (0, 1.0), (0, 0.75)]:
            x = fade(cut(231765, at, 4.0, r), 0.0005, 1.0); x = np.pad(x, (0, int(0.5 * SR))); put(x, 0.5 * fade(cut(132929, 2.0, 2.5, 1.0), 0.2, 0.8), 0.6, 0.5); put(x, thump(0.9, 80, 26, 5), 0, 0.6); out.append(trim_tail(comp(sat(shape(x, BLAST), 0.4), 0.45, 3)))
    return out
def lands(k):
    # tonnes of metal coming down, or into something: A, a metal chunk dropped into a skip and hard impacts; B, scrap crashing down
    out = []
    if k == 'a':
        for sid, at, d in [(859154, 0, 1.6), (569555, 0, 1.6), (569555, 3.0, 1.6), (569555, 6.1, 1.6)]:
            x = fade(cut(sid, at, d, 0.75), 0.0005, 0.4); x = np.pad(x, (0, int(0.3 * SR))); put(x, thump(0.5, 100, 35, 9), 0, 0.6); out.append(trim_tail(comp(sat(x, 0.4), 0.4, 3)))
    else:
        for at in [0, 2.4, 4.6, 8.0]:
            x = fade(cut(587443, at, 1.8, 0.8), 0.0005, 0.5); x = np.pad(x, (0, int(0.3 * SR))); put(x, thump(0.5, 95, 32, 9), 0, 0.6); out.append(trim_tail(comp(sat(x, 0.4), 0.4, 3)))
    return out
def pings(k):
    # a round hitting a target: A, ricochets; B, short metal hits
    if k == 'a': return [fade(x, 0.0005, 0.2) for x in events(30932, 0, 2.4, 4, 0.3, 0.45)]
    return [fade(speed(x, 1.2), 0.0005, 0.15) for x in events(569555, 0, 12, 4, 1.5, 0.4)]
def smashes(k):
    # a target breaking: A, a car crash; B, metal crashing
    if k == 'a': return [trim_tail(comp(fade(cut(237375, 0.38, 1.9, 0.9), 0.0005, 0.6), 0.4, 3))]
    return [trim_tail(comp(fade(cut(471192, 0.0, 1.2, 0.8), 0.0005, 0.4), 0.4, 3)), trim_tail(comp(fade(cut(587443, 4.6, 1.6, 0.85), 0.0005, 0.5), 0.4, 3))]

def shifts():
    """A gear going in: a car's column shift, far heavier (slowed), with a knock under it"""
    out = []
    for a, d in [(0.02, 0.3), (0.41, 0.28)]:
        x = speed(src(118243, a, d), 0.55); t = np.arange(len(x)) / SR
        x = x + 0.5 * np.exp(-t * 30) * np.sin(2 * np.pi * 60 * t)
        out.append(fade(eq(x, 250, 4), 0.001, 0.08))
    return out
def air():
    """Air let out of the brakes, as it comes to a stop"""
    return [fade(shape(bp(src(457294, 0.0, 1.4), 500, 9000), [[0, 0], [0.02, 1], [0.3, 0.7], [1.4, 0]]), 0.002, 0.3)]

def build():
    for seat, make in enumerate(ROARS):
        rr = make()[:1]   # (his picks, Jan 2: A for all of them)
        add('roar %d' % seat, rr, -16, mouth=[mouth(t) for t in rr])
    add('engine', engine(), -22, True, rev=ENGINE_REV)
    add('tracks', tracks(), -24, True)
    add('skid', skid(), -24, True)
    add('chain', chain_rounds(), -17)
    add('chain tail', [chain_tail()], -22)
    add('whirr', [whirr()], -26, True)
    add('casing', casings(), -30)
    add('shift', shifts(), -24)
    add('air', air(), -28)
    # (his picks, Jan 2: A for all of these too. B's still in here, unused, should he want to hear it again: pass 'b')
    k = 'a'; i = 0
    add('gauss', [gauss()[i]], -15)
    add('charge', [charge()[i]], -21)
    add('rocket', [rocket()[i]], -20)
    add('boom', booms(k), -14)
    add('land', lands(k), -17)
    add('ping', pings(k), -22)
    add('smash', smashes(k), -18)

# --- The pack (as audio/sounds.bin: a JSON index, then IMA ADPCM, 4 bits a sample) ---
STEP = [7,8,9,10,11,12,13,14,16,17,19,21,23,25,28,31,34,37,41,45,50,55,60,66,73,80,88,97,107,118,130,143,157,173,190,209,230,253,279,307,337,371,408,449,494,544,598,658,724,796,876,963,1060,1166,1282,1411,1552,1707,1878,2066,2272,2499,2749,3024,3327,3660,4026,4428,4871,5358,5894,6484,7132,7845,8630,9493,10442,11487,12635,13899,15289,16818,18500,20350,22385,24623,27086,29794,32767]
IDX = [-1, -1, -1, -1, 2, 4, 6, 8]
def adpcm(x, pred=0, idx=0, state=False):
    out = []
    for v in np.clip(np.round(x * 32767), -32768, 32767).astype(int).tolist():
        st = STEP[idx]; d = v - pred; c = 0
        if d < 0: c = 8; d = -d
        if d >= st: c |= 4; d -= st
        if d >= st >> 1: c |= 2; d -= st >> 1
        if d >= st >> 2: c |= 1
        q = (st >> 3) + (st if c & 4 else 0) + (st >> 1 if c & 2 else 0) + (st >> 2 if c & 1 else 0)
        pred = max(-32768, min(32767, pred - q if c & 8 else pred + q)); idx = max(0, min(88, idx + IDX[c & 7])); out.append(c)
    if len(out) % 2: out.append(0)
    o = np.array(out, np.uint8); b = (o[::2] | o[1::2] << 4).tobytes()
    return (b, pred, idx) if state else b
def unadpcm(b, n, v=0, k=0):
    out = np.zeros(n)
    for i in range(n):
        c = b[i >> 1] >> 4 if i & 1 else b[i >> 1] & 15
        s = STEP[k]; d = (s >> 3) + (s if c & 4 else 0) + (s >> 1 if c & 2 else 0) + (s >> 2 if c & 1 else 0)
        v = max(-32768, min(32767, v - d if c & 8 else v + d)); k = max(0, min(88, k + IDX[c & 7])); out[i] = v / 32768
    return out

def fetch():
    os.makedirs(SRC, exist_ok=True)
    for sid, (who, _) in SOURCES.items():
        path = os.path.join(SRC, f'fs_{sid}.ogg')
        if os.path.exists(path): continue
        page = urllib.request.urlopen(f'https://freesound.org/people/{who.replace(" ", "%20")}/sounds/{sid}/', timeout=60).read().decode('utf8', 'replace')
        assert 'publicdomain/zero' in page, f'{sid} is not CC0 any more'
        import re
        mp3 = re.search(r'https://cdn\.freesound\.org/previews/[0-9]+/' + str(sid) + r'_[0-9]+-hq\.mp3', page)[0]
        urllib.request.urlretrieve(mp3.replace('.mp3', '.ogg'), path)
        print('fetched', sid)

if __name__ == '__main__':
    args = sys.argv[1:]
    SRC = args[0]; listen = None
    if '--listen' in args: listen = args[args.index('--listen') + 1]; os.makedirs(listen, exist_ok=True)
    if '--fetch' in args: fetch()
    build()
    index, blob = {}, b''
    for name, s in S.items():
        entry = {'r': OUT, 't': [], **({'loop': 1} if s['loop'] else {}), **{k: v for k, v in s['meta'].items() if k != 'mouth'}}
        for k, x in enumerate(s['takes']):
            if s['loop']:
                # (round and round: worked out as three of it, so there's no edge to it, and the middle one kept)
                n = int(len(x) * OUT / SR); y = resample_poly(np.tile(x, 3), OUT // 1000, SR // 1000)[n: 2 * n]
            else: y = resample_poly(x, OUT // 1000, SR // 1000)
            g = np.abs(y).max() / 0.97
            # (4 bits start from nothing; a loop starts from where its end leaves them, so it goes round without a step)
            start = adpcm(y / g, state=True)[1:] if s['loop'] else (0, 0)
            data = adpcm(y / g, *start)
            take = [len(blob), len(y), round(float(g), 4), s['meta']['mouth'][k] if 'mouth' in s['meta'] else 0, list(start)]
            entry['t'].append(take); blob += data
            if listen:
                p = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(OUT), '-ac', '1', '-i', '-', '-b:a', '160k', os.path.join(listen, f'{name.replace(" ", "-")}-{k}.mp3')], input=(unadpcm(data, len(y), *start) * g).astype('<f4').tobytes())
            print(f'{name:16} {k}  {len(y) / OUT:5.2f} s  loud {loud(x):6.1f}  phone {phone(x):6.1f}  top {np.abs(x).max():.2f}')
        index[name] = entry
    head = json.dumps(index, separators=(',', ':')).encode(); head += b' ' * (-len(head) % 4)
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'audio', 'dinotanks.bin')
    open(out, 'wb').write(struct.pack('<I', len(head)) + head + blob)
    print(len(S), 'sounds,', len(blob) // 1024, 'KB')
