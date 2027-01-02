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
    675442: ('craigsmith', 'S01-22_Lion snarls & roars 3.wav'),
    437980: ('craigsmith', 'G12-47-Lions Roaring.wav'),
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
    405086: ('kyles', 'truck large diesel or military tank APC armored personnel carrier'),
    572294: ('monosfera', 'tank_engine.wav'),
    637914: ('kyles', 'truck big diesel engine work up a hill sustained'),
    # tracks, skids
    849062: ('christerljung', 'tracks moving'),
    121531: ('cognito perceptu', 'tracked vehicle.wav'),
    88422: ('cognito perceptu', 'construction equipment tracked.wav'),
    124397: ('alienistcog', 'chain-rattle-large.aif'),
    534853: ('deerlord', 'MetalScrape_4.wav'),
    637161: ('kyles', 'auto car or van stop brake skid gravel short.flac'),
    # the chaingun
    160355: ('qubodup', 'Air Defense Artillery Avenger Training .50cal'),
    396324: ('SuperPhat', 'HeavyMachineGun.wav'),
    675620: ('craigsmith', 'S19-33 Gatling gun.wav'),
    210102: ('GrayJoy', 'Brass bullet shell casing drop onto concrete'),
    723999: ('D31V228', 'Servo motor working'),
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
    # (it opens fast, and closes slower, and it's open or it's not: the bottom third's shut)
    o, out = 0, []
    for v in m: v = max(0, (v - 0.12) / 0.88) ** 0.7; o = v if v > o else o + (v - o) * 0.18; out.append(round(o, 3))
    return out

# ============ T. rex: the biggest thing there is. Three of it, to pick from ============
# how a roar goes, from the moment it opens its mouth: up fast, held, falling away, and a rattle at the end that dies
ARC = lambda at: [[0, 1], [at, 1], [at + 0.25, 1], [at + 0.9, 0.95], [at + 1.7, 0.55], [at + 2.4, 0.25], [at + 2.9, 0]]
def rex_roars():
    takes = []
    # A. The film's: a breath in, a tiger's attack and a baby elephant's scream, a long way down, over an alligator, and the alligator's rattle to finish
    breath = speed(src(397236, 0.38, 0.5)[::-1], 0.7)                      # a horse's snort, backwards: drawn in
    tiger = speed(src(263115, 0.92, 1.35), 0.72)
    trumpet = speed(src(527845, 0.06, 1.02), 0.58)                         # 1 s of trumpet, 1.75 s of scream
    gator = speed(src(527844, 0.4, 3.6), 0.78)
    out = np.zeros(int(4.5 * SR))
    put(out, fade(hp(breath, 120), 0.08, 0.1), 0, 0.35)
    put(out, fade(shape(eq(tiger, 700, 4), [[0, 1], [0.9, 1], [1.8, 0.2]]), 0.01, 0.3), 0.42, 0.75)
    put(out, fade(eq(eq(trumpet, 1200, 3, 0.8), 3500, -4), 0.03, 0.35), 0.5, 0.9)
    put(out, fade(shape(lp(gator, 2400), [[0, 0.5], [0.4, 0.7], [1.6, 0.9], [4, 0.6]]), 0.15, 0.6), 0.5, 0.8)
    x = comp(sat(shape(out, ARC(0.42)), 0.5), 0.35, 2)
    x = x + sine_under(env(x, 60) * (np.arange(len(x)) / SR > 0.45), 52, 38, 0.35)
    takes.append(room(fade(hp(x, 45), 0.002, 0.3), 1.5, 0.22))
    # B. A bellow: a lion's roar, slowed, with a bison under it and the alligator's rattle after; no scream
    lion = speed(src(675442, 9.95, 1.55), 0.66)
    bison = speed(src(519594, 6.12, 1.2), 0.7)
    lion2 = speed(src(675442, 4.72, 1.3), 0.62)
    gator = speed(src(527844, 7.2, 2.4), 0.72)
    out = np.zeros(int(4.5 * SR))
    put(out, fade(hp(speed(src(397236, 1.9, 0.45)[::-1], 0.65), 120), 0.06, 0.1), 0, 0.3)
    put(out, fade(eq(lion, 900, 3), 0.005, 0.4), 0.3, 1.0)
    put(out, fade(lp(bison, 3000), 0.04, 0.4), 0.36, 0.7)
    put(out, fade(shape(lion2, [[0, 0.5], [1, 0.7], [2.1, 0.3]]), 0.2, 0.5), 1.6, 0.6)
    put(out, fade(lp(gator, 2000), 0.3, 0.6), 1.9, 0.6)
    x = comp(sat(shape(out, ARC(0.3)), 0.6), 0.35, 2)
    x = x + sine_under(env(x, 60) * (np.arange(len(x)) / SR > 0.3), 48, 34, 0.35)
    takes.append(room(fade(hp(x, 45), 0.002, 0.3), 1.6, 0.24))
    # C. A screamer: an elephant's roar and a pig's squeal, both slowed right down, on a lion, with the alligator under
    ele = speed(src(819668, 6.12, 1.6), 0.62)
    pig = speed(src(233177, 0.14, 0.9), 0.42)
    lion = speed(src(437980, 10.9, 1.0), 0.64)
    gator = speed(src(527844, 4.4, 2.4), 0.75)
    out = np.zeros(int(4.5 * SR))
    put(out, fade(eq(lion, 600, 3), 0.004, 0.35), 0.05, 0.9)
    put(out, fade(eq(ele, 1500, 3), 0.05, 0.4), 0.22, 0.85)
    put(out, fade(eq(lp(pig, 4500), 1100, 2), 0.06, 0.5), 0.3, 0.55)
    put(out, fade(lp(gator, 2200), 0.3, 0.6), 0.6, 0.7)
    x = comp(sat(shape(out, ARC(0.05)), 0.55), 0.35, 2)
    x = x + sine_under(env(x, 60), 56, 40, 0.32)
    takes.append(room(fade(hp(x, 45), 0.002, 0.3), 1.4, 0.22))
    return [trim_tail(t) for t in takes]

def trim_tail(x, floor=0.003):
    a = np.abs(x); k = np.nonzero(a > floor * a.max())[0]
    return fade(x[: k[-1] + 1], 0.001, 0.08)

# ============ Engines. Each is four loops, from ticking over to flat out, crossfaded and repitched by the game ============
# rev: where on the way up it's at its own speed (0 ticking over, 1 flat out)
def engine(parts):
    loops = []
    for sid, at, long, r, tone in parts:
        x = src(sid, at, long * r + 0.5)
        x = speed(x, r) if r != 1 else x
        x = hp(x, 35)
        if tone: x = eq(x, *tone)
        loops.append(loop(x, long, 0.3))
    return loops
ENGINES = {
    # A. A bulldozer's diesel: a tractor ticking over close up, the same working, a dump truck pulling away loaded, a tank flat out
    'a': dict(parts=[(637883, 6, 4.0, 0.8, (180, 3, 0.8)), (718409, 4, 4.0, 0.85, (250, 3, 0.9)), (406194, 9.5, 4.0, 0.85, (400, 2, 0.9)), (187676, 0.2, 4.0, 0.85, None)], rev=[0, 0.33, 0.66, 1]),
    # B. A tank's: an armoured carrier ticking over, a tank's engine held up, a diesel truck working up a hill, the tank flat out
    'b': dict(parts=[(405086, 1.0, 4.0, 0.85, (200, 3, 0.8)), (572294, 15.0, 4.0, 0.9, (300, 3, 0.9)), (637914, 3.0, 4.0, 0.9, (500, 2, 0.9)), (187676, 0.2, 4.0, 0.8, None)], rev=[0, 0.33, 0.66, 1]),
    # C. A's, and something alive in it: an alligator's growl, low, that comes up with the throttle
    'c': dict(parts=[(637883, 6, 4.0, 0.78, (180, 3, 0.8)), (718409, 4, 4.0, 0.82, (250, 3, 0.9)), (406194, 9.5, 4.0, 0.82, (400, 2, 0.9)), (187676, 0.2, 4.0, 0.82, None)], rev=[0, 0.33, 0.66, 1], alive=True),
}
def gator_breath():
    x = np.concatenate([src(527844, 0.4, 3.6), src(527844, 4.4, 2.4), src(527844, 7.2, 2.6)])
    x = lp(hp(speed(x, 0.6), 60), 1800)
    return loop(x, 6.0, 0.6, 0.5)

# ============ Tracks and skids ============
def tracks():
    # A. light clanks (tracks moving) with a big chain over them; B. a heavy tracked vehicle, and the squeal of construction plant
    a = speed(src(849062, 0, 3.6), 0.8); a = loop(hp(a, 60), 4.0, 0.3)
    ch = speed(src(124397, 20, 8), 0.7); ch = loop(bp(ch, 300, 6000), 4.0, 0.3)
    A = a + 0.45 * ch
    b = speed(src(121531, 0.3, 8.5), 0.8); b = loop(hp(b, 50), 4.0, 0.3)
    sq = loop(bp(src(88422, 6, 6), 700, 5000), 4.0, 0.3)
    B = b + 0.35 * sq
    C = 0.6 * b + 0.6 * a + 0.35 * ch
    return [A, B, C]
def skid():
    m = loop(hp(speed(src(534853, 2.7, 3.2), 0.8), 200), 3.0, 0.3)
    g = src(637161, 0.15, 0.8); g = np.concatenate([g, g[::-1], g, g[::-1], g]); g = loop(lp(g, 6000), 3.0, 0.3)
    return [m + 0.8 * g]

# ============ The chaingun: each round (15 a second), its tail, and what goes round ============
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
def chain_rounds(kind):
    if kind == 'a':   # a .50 calibre, a bit lower, with a thump under every round
        rs = shots_from(160355, 0.7, 1.5, 4, 0.07, 0.85, (180, 4, 1))
    elif kind == 'b':  # a heavy machine gun, heavier still
        rs = shots_from(396324, 1.0, 2.0, 4, 0.09, 0.8, (120, 5, 1))
    else:
        rs = shots_from(160355, 1.2, 1.0, 4, 0.07, 0.75, (140, 5, 1))
    out = []
    for s in rs:
        t = np.arange(len(s)) / SR; thump = np.exp(-t * 40) * np.sin(2 * np.pi * (70 * t + 30 * (1 - np.exp(-t * 30)) / 30))
        out.append(comp(sat(s + 0.4 * thump, 0.4), 0.4, 4))
    return out
def chain_tail(kind):
    x = src(160355 if kind != 'b' else 396324, 2.25 if kind != 'b' else 7.2, 0.8)
    x = shape(x, [[0, 0], [0.004, 1], [0.8, 0.6]])
    return room(fade(lp(x, 5000), 0.001, 0.2), 1.8, 0.6)
def gatling():
    """C only: a real gatling's roar, as a loop, for as long as it's firing"""
    x = speed(src(675620, 1.0, 4.4), 0.8); return loop(x, 4.0, 0.2)
def whirr():
    x = src(723999, 0.2, 8.5); return loop(bp(x, 150, 7000), 4.0, 0.3)
def casings():
    x = src(210102, 0, 6); e = env(x, 3); out = []
    for j in np.argsort(-e)[::2000][:60]:
        if len(out) >= 4: break
        s = x[max(0, j - 200): j + int(0.35 * SR)]
        if all(abs(j - k) > SR * 0.4 for k, _ in out): out.append((j, fade(s, 0.0005, 0.1)))
    return [s for _, s in out]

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
    rr = rex_roars()
    add('roar 0', rr, -16, mouth=[mouth(t) for t in rr])
    for k, e in ENGINES.items():
        add('engine 0 ' + k, engine(e['parts']), -22, True, rev=e['rev'], alive=e.get('alive', False))
    add('breath 0', [gator_breath()], -22, True)
    add('tracks', tracks(), -24, True)
    add('skid', skid(), -24, True)
    for k in 'abc': add('chain ' + k, chain_rounds(k), -17)
    for k in 'ab': add('chain tail ' + k, [chain_tail(k)], -22)
    add('gatling', [gatling()], -18, True)
    add('whirr', [whirr()], -26, True)
    add('casing', casings(), -30)
    add('shift', shifts(), -24)
    add('air', air(), -28)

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
