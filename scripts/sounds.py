#!/usr/bin/env python3
"""Every sound effect in the game, made here and packed into audio/sounds.bin (js/audio.js plays it).

Each is layers of free recordings (FD: Freedoom, SK: SFX Kit, FS: Freesound; audio/CREDITS.txt) and
synthesis, then the PlayStation's own treatment: mono, about 22 kHz, 4-bit ADPCM. The mix is set here,
in LEVEL: how loud each sound's loudest fifth of a second is (K-weighted dB). js/audio.js adds distance.

  python3 scripts/sounds.py <sources dir> [names...]    (needs numpy, scipy, ffmpeg)
  With names, only checks those. --wav <dir> also writes each one out to listen to.

The sources dir holds fd_*.wav (freedoom2.wad's DS lumps, Freedoom 0.13.0), sk_*.flac (npm
@fastmotion/sfx 0.7.0, sounds/) and fs_*.ogg (npm com.mavrodiev.asset-library 1.4.0, the CC0
Freesound files under Sounds/, in lower case).
"""
import json, os, struct, subprocess, sys, wave
import numpy as np
from scipy.signal import butter, sosfilt, resample_poly, fftconvolve

SR = 44100
SRC = sys.argv[1] if len(sys.argv) > 1 else ''
_cache = {}
rng = np.random.default_rng(1)

def raw(name):
    if name not in _cache:
        path = next(os.path.join(SRC, name + e) for e in ('.wav', '.flac', '.ogg') if os.path.exists(os.path.join(SRC, name + e)))
        x = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
        x = np.frombuffer(x, np.float32).astype(float)
        x = flt(x, hp=25)
        # (cut the silence before it, so it starts when it's told to)
        k = np.argmax(np.abs(x) > 0.02 * np.abs(x).max())
        x = x[max(0, k - 40):]
        _cache[name] = x / (np.abs(x).max() + 1e-9)
    return _cache[name]

def flt(x, lp=None, hp=None, n=2):
    if hp: x = sosfilt(butter(n, hp, 'hp', fs=SR, output='sos'), x)
    if lp and lp < SR / 2: x = sosfilt(butter(n, lp, 'lp', fs=SR, output='sos'), x)
    return x

def bp(x, f, q=4):
    return sosfilt(butter(1, [f * (1 - .5 / q), min(f * (1 + .5 / q), SR * .49)], 'bp', fs=SR, output='sos'), x)

def fade(x, a=.002, r=.01):
    x = x.copy(); n = min(len(x), int(a * SR)); m = min(len(x), int(r * SR))
    if n: x[:n] *= np.linspace(0, 1, n)
    if m: x[-m:] *= np.linspace(1, 0, m) ** 1.5
    return x

def pitch(x, semis):
    if not semis: return x
    k = 2 ** (semis / 12)
    i = np.arange(0, len(x) - 1, k)
    if k > 1: x = flt(x, lp=SR / 2 / k * .9, n=4)
    return np.interp(i, np.arange(len(x)), x)

def bend(x, a, b):  # its pitch sliding from a to b semitones
    n = len(x); k = 2 ** (np.linspace(a, b, n) / 12)
    pos = np.cumsum(k); pos = pos[pos < n - 1]
    return np.interp(pos, np.arange(n), x)

# A layer: a recording's name or an array, at `at` seconds and `g` loud, `p` semitones up, from
# `a` seconds in for `d`, filtered (lp, hp), faded in and out (fi, fo), driven, reversed
def L(x, at=0, g=1, p=0, a=0, d=None, lp=None, hp=None, fi=.001, fo=None, drive=0, rev=False, b=None, decay=None):
    x = raw(x) if isinstance(x, str) else np.asarray(x, float)
    x = x[int(a * SR):]
    if b: x = bend(x, *b)
    x = pitch(x, p)
    if d: x = x[:int(d * SR)]
    if rev: x = x[::-1]
    x = flt(x, lp, hp)
    if drive: x = np.tanh(x * (1 + drive)) / np.tanh(1 + drive)
    if decay: x = x * np.exp(-np.arange(len(x)) / SR / decay)
    x = fade(x, fi, fo if fo is not None else min(.06, len(x) / SR / 3))
    return at, x * g

def mix(*layers, drive=0, lp=None, hp=None, room=0, size=.5):
    n = max(int(at * SR) + len(x) for at, x in layers)
    out = np.zeros(n)
    for at, x in layers: i = int(at * SR); out[i:i + len(x)] += x
    if drive: out = np.tanh(out * (1 + drive)) / (1 + drive * .5)
    out = flt(out, lp, hp)
    if room:  # a short tail of its own
        t = np.arange(int(size * SR)) / SR
        ir = np.random.default_rng(7).normal(size=len(t)) * np.exp(-t * 6 / size); ir = flt(ir, lp=3800, hp=150)
        ir /= np.sqrt((ir ** 2).sum())
        out = np.pad(out, (0, len(ir) - 1)) + room * fftconvolve(out, ir)
    return out

# --- synthesis ---
T = lambda d: np.arange(int(d * SR)) / SR
def tone(f0, f1=None, d=.2, k=None, shape='sin', curve='exp'):
    t = T(d); f1 = f1 or f0
    f = f0 * (f1 / f0) ** (t / d) if curve == 'exp' else f0 + (f1 - f0) * t / d
    ph = 2 * np.pi * np.cumsum(f) / SR
    y = np.sin(ph) if shape == 'sin' else 2 * ((ph / 2 / np.pi) % 1) - 1 if shape == 'saw' else np.sign(np.sin(ph)) if shape == 'sq' else 2 / np.pi * np.arcsin(np.sin(ph))
    return y * np.exp(-t / (k or d / 4))
def hiss(d, lp=None, hp=None, k=None):
    y = flt(rng.normal(size=int(d * SR)) * .35, lp, hp)
    return y * np.exp(-T(d) / k) if k else y
def bubble(f, d=.09):  # one bubble: a ring that rises as it shrinks
    t = T(d); return np.sin(2 * np.pi * np.cumsum(f * (1 + 1.6 * (t / d) ** 2)) / SR) * np.exp(-t / (d / 4)) * np.minimum(1, t / .003)
def bubbles(n, d, lo=180, hi=900, seed=0):  # recorded bubbles, each at its own pitch
    r = np.random.default_rng(seed); out = np.zeros(int((d + .5) * SR))
    for _ in range(n):
        f = lo * (hi / lo) ** r.random()
        name, base = ('sk_pop-large-bubble', 330) if f < 480 else ('sk_pop-medium-bubble', 700) if f < 1100 else ('sk_pop-small-bubble', 1500)
        b = pitch(raw(name), 12 * np.log2(f / base))[:int(.35 * SR)] * r.uniform(.25, 1); i = int(r.random() * d * SR)
        b = fade(b, .001, .02)[:len(out) - i]; out[i:i + len(b)] += b
    return out / (np.abs(out).max() + 1e-9)
def squish(d=.25, seed=0, f=700, wet=1):  # meat: a clutch of short, sticky, sweeping resonances
    r = np.random.default_rng(seed); out = np.zeros(int((d + .1) * SR)); n = int(18 * wet + 10 * d)
    for _ in range(n):
        dd = r.uniform(.012, .05); i = int(r.random() ** 1.4 * d * SR); f0 = f * 2 ** r.uniform(-1.3, 1.5)
        g = fade(bp(r.normal(size=int(dd * SR)), f0, 3) + .5 * tone(f0, f0 * r.uniform(.5, 1.6), dd, dd / 3), .002, dd / 2)
        g = g[:len(out) - i]; out[i:i + len(g)] += g * r.uniform(.3, 1) * (1 - .6 * i / len(out))
    return out / np.abs(out).max()
VOW = {'a': (730, 1090, 2440), 'o': (450, 800, 2500), 'u': (320, 850, 2240), 'e': (530, 1840, 2480), 'i': (300, 2200, 2950), 'r': (420, 1250, 1600)}
def voice(f, vowels, d, rough=.3, size=1, breath=.15, seed=0):
    # a throat: a buzzy source through a mouth that moves; f is a list of pitches along the way
    r = np.random.default_rng(seed); n = int(d * SR); t = np.linspace(0, 1, n)
    f0 = np.interp(t, np.linspace(0, 1, len(f)), f)
    jit = flt(r.normal(size=n), lp=30) ; jit /= np.abs(jit).max()
    f0 = f0 * (1 + .06 * rough * jit)
    ph = np.cumsum(f0) / SR
    src = (1 - 2 * (ph % 1)) + breath * r.normal(size=n)
    src *= 1 - rough * .8 * (np.sin(np.pi * ph) > .3)  # (every other beat of the cords weaker: a growl)
    out = np.zeros(n); W = 1024; win = np.hanning(W)
    vs = np.array([VOW[v] for v in vowels], float) / size
    for i in range(0, n - W, W // 2):
        k = i / n * (len(vs) - 1); a = int(k); m = vs[a] + (vs[min(a + 1, len(vs) - 1)] - vs[a]) * (k - a)
        X = np.fft.rfft(src[i:i + W] * win); fr = np.fft.rfftfreq(W, 1 / SR)
        H = sum(g / (1 + ((fr - F) / (55 + F * .06)) ** 2) for F, g in zip(m, (1, .6, .25))) + .01
        out[i:i + W] += np.fft.irfft(X * H) * win
    env = np.minimum(1, t / .08) * np.minimum(1, (1 - t) / .25)
    return out * env / (np.abs(out * env).max() + 1e-9)
def trem(x, f, depth=.6, f1=None):
    t = np.arange(len(x)) / SR; ff = np.linspace(f, f1 or f, len(x)); return x * (1 - depth * (.5 + .5 * np.sin(2 * np.pi * np.cumsum(ff) / SR)))
def loop(x, d, xf=.4):  # a seamless loop of d seconds
    n = int(d * SR); m = int(xf * SR); x = np.resize(x, n + m) if len(x) < n + m else x[:n + m].copy()
    w = np.linspace(0, 1, m); y = x[:n].copy(); y[:m] = x[:m] * np.sqrt(w) + x[n:n + m] * np.sqrt(1 - w); return y
def env(x, *pts):  # (seconds, level) points
    t = np.arange(len(x)) / SR; return x * np.interp(t, [p[0] for p in pts], [p[1] for p in pts])

S = {}      # name -> [takes]
LEVEL = {}  # name -> dB
RATE = {}   # name -> Hz, if not 22050
LOOPS = set()
def add(name, level, takes, rate=None, looped=False):
    S[name] = takes; LEVEL[name] = level
    if rate: RATE[name] = rate
    if looped: LOOPS.add(name)

def meat(i, p=0, g=1):  # the body of every hit on a hotdog: sausage, not flesh: a firm slap and a wet edge
    return [L('fd_punch', g=.8 * g, p=p + (0, 1.5, -1.5, 3)[i % 4]), L(('sk_impact-heavy-soft', 'sk_impact-medium-soft')[i % 2], g=.8 * g, p=p),
            L(squish(.12, 40 + i, 900), at=.012, g=.5 * g), L('sk_click-clap-soft', g=.35 * g, p=p - 3 + i % 3)]

def build():
    # ---------------------------------------------------------------- the player's hands
    add('swing', -27, [mix(L('sk_whoosh-fast-' + k, p=p)) for k, p in (('medium', -2), ('hard', -4), ('soft', -1))])
    add('swingHeavy', -23, [mix(L('sk_whoosh-fast-hard', p=-8), L('sk_whoosh-medium-hard', g=.6, p=-3, a=.12)), mix(L('sk_whoosh-fast-hard', p=-10), L('sk_whoosh-medium-medium', g=.7, p=-5, a=.1))])
    add('swingSword', -26, [mix(L('sk_swish-' + k, p=p), L('sk_foley-glass-slide', at=.02, g=.18, p=9, d=.22)) for k, p in (('hard', -3), ('medium', -4))], 32000)
    add('swingClaw', -26, [mix(*[L('sk_swish-hard', at=k * .028, g=.8 - k * .15, p=j + k * 2) for k in range(3)]) for j in (0, 3)])
    add('swingFlowers', -28, [mix(L('sk_whoosh-fast-soft', p=-2), L('sk_foley-paper-touch', at=.03, g=.5, p=p, d=.2)) for p in (2, 5)])
    add('throw', -25, [mix(L('sk_whoosh-medium-medium', p=2, a=.1, d=.35), L('sk_foley-fabric-touch', g=.4))])
    add('daisy', -25, [mix(L('sk_zip-out-soft', g=.8, p=p), L('sk_pop-small-out', g=.7), L('sk_foley-paper-touch', g=.25, p=6, d=.12)) for p in (0, 2, 4)])
    add('flash', -25, [mix(L('sk_mechanical-shutter-light', p=p), L('sk_zip-out-hard', at=.03, g=.45, p=5), L(tone(1900, 3400, .16, .05), at=.03, g=.18)) for p in (0, 1.5)], 32000)

    bottle = lambda p: L(mix((0, tone(410 * 2 ** (p / 12), d=.3, k=.05) * .6), (0, tone(1130 * 2 ** (p / 12), d=.3, k=.035) * .35), (0, tone(2570 * 2 ** (p / 12), d=.2, k=.02) * .2)), g=.55)
    add('hitBottle', -19, [mix(*meat(i), bottle(p), L('sk_impact-medium-hard', g=.6, p=2)) for i, p in enumerate((0, -2, 1.5, -1))])
    add('hitBeer', -19, [mix(*meat(i, 1), bottle(p), L('sk_foley-glass-touch', g=.35, p=2, d=.2)) for i, p in enumerate((7, 5, 8.5))])
    add('hitShield', -19, [mix(*meat(i, -2), L('sk_foley-plastic-touch', g=.9, p=-5 - i), L('sk_impact-heavy-hard', g=.8, p=i)) for i in range(3)])
    add('hitSauce', -20, [mix(*meat(i, 1, .8), L('sk_transform-stretch', g=.5, p=5 + i * 2, d=.13), L(squish(.16, 60 + i, 1300), g=.6)) for i in range(3)])
    add('hitMic', -19, [mix(*meat(i, 0, .7), L('sk_bass-808-short', g=.7, p=5 + i * 2, d=.22), L('sk_click-rocker-firm', g=.7), L(tone(2900, 2950, .1, .03), at=.02, g=.08)) for i in range(3)])
    add('hitBouquet', -21, [mix(*meat(i, 2, .6), L('sk_foley-paper-touch', g=.9, p=i * 2, d=.25), L('sk_foley-fabric-touch', g=.7)) for i in range(3)])
    add('hitDaisy', -22, [mix(*meat(i, 4, .55), L('sk_pop-medium-in', g=.8, p=i * 2), L('sk_foley-paper-touch', g=.35, p=6, d=.12)) for i in range(3)])
    add('hitSword', -19, [mix(L('sk_impact-medium-hard', g=.4), L('sk_props-scissors', g=.6, p=-3 + i), L(squish(.2, 70 + i, 1500), g=.8), L('fd_claw', g=.45, p=i, d=.2), L('sk_foley-glass-touch', g=.18, p=7, d=.3)) for i in range(3)], 32000)
    add('hitClaw', -20, [mix(*[L('fd_claw', at=k * .03, g=.7, p=2 + i + k * 1.5, d=.09) for k in range(3)], L(squish(.18, 80 + i, 1400), g=.8), L('fd_punch', g=.4, p=4)) for i in range(3)], 32000)
    add('hitLight', -21, [mix(L('fs_spark-zap-short', g=.7, p=i), L(tone(2400, 700, .1, .03, 'tri'), g=.35), *meat(i, 3, .5)) for i in range(3)], 32000)
    add('heavy', -18, [mix(L('sk_impact-deep-hard', g=.9, d=.45, decay=.14, p=p), L('fd_punch', g=.7, p=-5), L(squish(.18, 90 + int(p), 500), g=.5)) for p in (0, 2, -2)])
    add('box', -22, [mix(L('sk_impact-heavy-firm', p=p), L('sk_props-box-open', g=.9, p=p + 2, d=.18), L('sk_foley-paper-touch', g=.5, p=-4, d=.15)) for p in (3, 5, 1)])
    add('boxBreak', -19, [mix(L('sk_impact-heavy-hard'), L('sk_props-box-open', g=.9, p=-2), L('sk_foley-paper-touch', at=.08, g=.5), L('sk_props-tape', at=.05, g=.3, p=3, d=.3))])

    # ---------------------------------------------------------------- hotdogs bursting
    # (the skin snaps, the insides follow)
    add('kill', -18, [mix(L('sk_pop-large-in', g=.9, p=-2 + i), L('fd_slop', g=.8, p=4 + i * 1.2, a=.02 * i, d=.5, decay=.2), L(squish(.3, 100 + i, 650), at=.01, g=.7), L('sk_impact-heavy-soft', g=.6), L('sk_props-splash', at=.05, g=.25, p=-2 + i, d=.35)) for i in range(5)])
    add('killBig', -15, [mix(L('sk_impact-deep-hard', g=.8, d=.6, decay=.2), L('fd_slop', g=1, p=-3 + i), L('fd_rxplod', g=.35, p=2, d=.5, lp=1800), L(squish(.55, 110 + i, 450, 2), g=.8), L('sk_props-splash', at=.1, g=.5, p=-5)) for i in range(2)])
    add('gulp', -21, [mix(L(squish(.22, 120 + i, 420), g=.8), L('sk_pop-large-bubble', at=.08, p=-6 + i * 2), L(bubble(150 + 20 * i, .2), at=.12, g=.7)) for i in range(3)])

    # ---------------------------------------------------------------- hotdogs' voices
    # Franks: hungry, dim, about your size. Go: the swing's coming. Idle: from the crowd
    wet = lambda i, g=.25: L(squish(.35, 130 + i, 600, .6), g=g)
    add('frankGo', -23, [mix(L('fd_posit3', p=3, d=.45, drive=1), L(voice([120, 190, 150], 'uar', .4, .8, .95, seed=1), g=.5), wet(0)),
                         mix(L('fd_popain', p=0, drive=1), L(voice([150, 230, 170], 'oar', .38, .7, .9, seed=2), g=.7), wet(1)),
                         mix(L('fd_bgsit2', p=4, d=.5, drive=1), L(voice([110, 180, 130], 'eae', .42, .9, 1, seed=3), g=.6)),
                         mix(L('fd_posit2', p=5, a=.1, d=.45, drive=1), L(voice([140, 210], 'ra', .36, .8, .9, seed=4), g=.6), wet(2))])
    add('frankDie', -23, [mix(L('fd_podth3', p=3, drive=.5), wet(3, .4)), mix(L('fd_podth2', p=4, drive=.5), wet(4, .4)), mix(L('fd_podth1', p=1), wet(5, .4)),
                          mix(L(voice([260, 210, 90], 'eao', .7, .5, .9, seed=5)), wet(6, .5)), mix(L('fd_mandth', p=5, d=.6), wet(7, .4))])
    add('frankIdle', -29, [mix(L(voice([90, 105, 80], 'uou', 1.1, .9, 1.05, .3, 11))), mix(L('fd_posact', p=2)), mix(L(voice([100, 80, 95, 70], 'orur', 1.3, 1, 1.1, .3, 12))),
                           mix(L('fd_posit1', p=-1, lp=1600, fi=.08)), mix(L(voice([115, 95], 'au', .9, .8, 1, .4, 13)), wet(8, .15))])
    # the Bruiser: two of them deep
    add('bruiserGo', -18, [mix(L('fd_mansit', p=-2, d=1.1, drive=1), L('fd_flamst', g=.4, p=-6)), mix(L('fd_manatk', p=-3, d=1.1, drive=1.2))])
    add('bruiserDie', -17, [mix(L('fd_mandth', p=-4, drive=1), L('sk_impact-deep-soft', at=.45, g=.9), L(squish(.5, 140, 350, 2), at=.4, g=.5))])
    add('bruiserIdle', -26, [mix(L('fd_dmact', p=-3)), mix(L('fd_brsdth', p=-5, a=.1, d=1.3, fi=.1))])
    # the Corn Dog: dry batter, a stick, and a shield
    add('cornGo', -22, [mix(L('fd_kntsit', p=3, d=.5, drive=1), L('sk_impact-medium-firm', at=.05, g=.6)), mix(L('fd_skesit', p=5, a=.05, d=.5, drive=.6), L('sk_foley-wood-touch', at=.12, g=.6))])
    add('cornDie', -21, [mix(L('fd_kntdth', p=3, d=.8), L('fs_wood-crack', at=.08, g=.7, d=.6), L('sk_foley-paper-touch', at=.1, g=.5, p=-6))])
    add('cornIdle', -29, [mix(L('fd_kntdth', p=0, a=.3, d=1, fi=.15), L('sk_mechanical-ratchet-heavy', at=.3, g=.2, p=-6))])
    add('clang', -19, [mix(L('fs_metal-hit', g=.7, p=p + 2, hp=500), L('sk_cinematic-metal-big', g=.9, p=p + 10, d=.6, decay=.2, hp=400), L('sk_click-clip-firm', g=.7, p=p - 7), L('sk_impact-medium-hard', g=.35)) for p in (0, 2, -2)], 32000)
    add('shieldBreak', -17, [mix(L('fs_wood-crack', g=1, d=1), L('fs_metal-hit', g=.6, p=-4), L('sk_impact-deep-hard', g=.6, d=.5), L('sk_money-coin-drop', at=.2, g=.2, p=-7))])
    # the Lasso: a string of links, whirling, then round you
    links = lambda n, d, p=0: [L('sk_click-clip-firm', at=k * d, g=.5 - .3 * (k % 2), p=p - 6 + (k * 5) % 4) for k in range(n)]
    add('lassoGo', -22, [mix(L('fd_vilact', p=2, d=.8, g=.7), *[L('sk_swish-medium', at=k * .19, g=.5 + k * .12, p=-5 + k) for k in range(4)])])
    add('lassoDie', -23, [mix(L('fd_sgtdth', p=5, d=.8), *links(5, .05), wet(9, .4))])
    add('lassoIdle', -29, [mix(L('fd_bspact', p=-5, lp=3000), *links(4, .11, -3))])
    add('lassoed', -17, [mix(L('sk_whoosh-fast-hard', p=-3), L('sk_transform-stretch', at=.09, g=.9, p=-5), *[(at + .1, x) for at, x in links(6, .035)], L(squish(.2, 150, 500), at=.1, g=.6), L('fd_punch', at=.1, g=.7))])
    # the Wiener Dog: a dog, but wrong
    add('wienerGo', -21, [mix(L('fd_sgtatk', p=6, d=.5), L('fd_pepain', p=8, d=.35, g=.6)), mix(L('fd_pepain', p=5, d=.45), L(voice([300, 480, 250], 'ae', .18, .8, .7, seed=21), g=.5))])
    add('wienerDie', -22, [mix(L('fd_pepain', p=9, b=(3, -5), d=.6), L(voice([700, 900, 350], 'iea', .4, .2, .65, seed=22), g=.4), wet(10, .4))])
    add('wienerIdle', -28, [mix(L('fd_spisit', p=5, a=.2, d=1, fi=.1)), mix(L('fd_bgact', p=5, d=.8))])
    add('pinned', -16, [mix(L('fd_sgtatk', p=4), L('fd_spisit', at=.15, p=4, a=.4, d=1, g=.8), L('sk_impact-heavy-soft', g=1), L('sk_foley-fabric-touch', at=.05, g=.5))])
    # the Bomber: it's full, and it's coming up
    add('bomberIdle', -27, [mix(L(bubbles(22, .9, 110, 420, 31), g=.9), L('fd_posact', p=-3, g=.4)), mix(L(bubbles(16, .8, 90, 350, 32)), L('sk_transform-empty', p=-7, g=.4))])
    add('bomberFuse', -17, [mix(L('sk_transform-inflate', p=-3, d=1.05), L(trem(hiss(1.05, 5200, 900), 9, .7, 26), g=.5, fi=.5), L(bubbles(40, .95, 200, 1300, 33), g=.5), L('sk_transform-stretch', at=.5, g=.6, p=-2))])
    add('bomberBurst', -14, [mix(L('sk_pop-large-out', p=-4), L('fd_barexp', g=.8, p=1, d=.8), L('fd_slop', g=.9, p=-2), L(squish(.7, 150, 500, 2.4), g=.8), L('sk_props-splash', at=.12, g=.7, p=-4), L(hiss(1.3, 7000, 2500, .5), at=.15, g=.3))])
    # the Dog Father: the size of him, and he knows it
    add('fatherGo', -14, [mix(L('fd_mansit', p=-5, d=1.2, drive=1.2), L('fd_mandth', at=.05, g=.6, p=-3)), mix(L('fd_manatk', p=-5, a=.1, d=1.3, drive=1.5, fi=.05), L('fd_flamst', p=-8, g=.5))])
    add('fatherCall', -14, [mix(*[L(voice([170, 120], 'ao', .2, .7, 1.25, seed=40 + k), at=k * .21, g=1 - k * .09) for k in range(5)], L('fd_mansit', at=1, p=-4, d=1, drive=1), room=.35, size=.7)])
    add('fatherDie', -12, [mix(L('fd_cybdth', p=-2), L('fd_spidth', at=.8, p=-1, g=.7), L('sk_cinematic-slam-big', at=1.6, g=.8))])

    # ---------------------------------------------------------------- specials: twelve people, twelve sounds
    fizz = lambda d, k: hiss(d, None, 4200, k)
    add('pop', -14, [mix(L('sk_celebration-popper', g=.4), L('sk_pop-large-in', p=-1, g=1.2), L(tone(820, 160, .07, .03), g=1), L('fd_pistol', g=.6, p=2, lp=3000), L(fizz(1.1, .3), at=.03, g=.7), L('sk_props-splash', at=.12, g=.4, p=2)),
                     mix(L('sk_pop-large-in', p=-3, g=1.2), L(tone(700, 140, .08, .03), g=1), L('fd_pistol', g=.6, lp=3000), L(fizz(1.1, .32), at=.03, g=.7), L('sk_props-splash', at=.1, g=.5))], 32000)
    add('popBig', -12, [mix(L('sk_pop-large-in', p=-5, g=1.2), L('fd_dshtgn', g=.8), L('sk_boom-hit-medium', g=.7, d=.9), L(fizz(1.8, .5), at=.03, g=.8), L('sk_props-splash', at=.1, g=.6, p=-3), L('sk_shimmer-short-bright', at=.12, g=.25))], 32000)
    add('bottleBurst', -12, [mix(L('fs_switch-breaker-household', g=1, p=1), L('fs_switch-breaker-heavy', a=1.5, d=.9, at=.05, g=1.1), L('fs_glass-break-bottle', g=.8), L('fd_dshtgn', g=.3, p=2), L('sk_pop-large-in', p=-4, g=.6), L(fizz(1.4, .35), at=.02, g=.5), L('sk_money-coins-pour', at=.22, g=.35, p=8), L('sk_foley-glass-touch', at=.3, g=.3, p=5), L('sk_props-splash', at=.08, g=.4))], 32000)
    add('fizzing', -25, [loop(mix(L('fs_bed-wind', a=10, d=3, g=.8, hp=3200), L('fs_mid-rain-on-canopy', a=6, d=3, g=.6, hp=2600), L(hiss(3, None, 5200), g=.5)), 2)], 32000, True)
    add('glare', -14, [mix(L('sk_reverse-whoosh-short-strong', g=.6), L('sk_cinematic-metal-big', at=.38, p=-5, g=.7, d=1.4), L('fs_light-tube-flicker-on', at=.4, g=.35, p=5, a=2.6, d=.7), L('sk_transform-stretch', at=.42, g=.5, p=-9), L(tone(58, 44, 1.2, .5), at=.38, g=.9))])
    add('grenade', -13, [mix(L('fs_switch-breaker-household', g=.9), L('fs_switch-breaker-heavy', a=1.5, d=.8, at=.06, g=.8), L('fs_glass-break-bottle', g=.5), L('fd_barexp', g=.8), L('sk_boom-hit-strong', g=.45, d=1.1), L(fizz(1.2, .3), at=.08, g=.45), L('sk_props-splash', at=.12, g=.5))], 32000)
    add('trap', -16, [mix(L('sk_mechanical-shutter-heavy', p=-3, g=1.1), L('sk_mechanical-ratchet-light', at=.12, g=.6, p=3), L('sk_mechanical-ratchet-light', at=.42, g=.5, p=5), L('sk_whoosh-medium-hard', g=.5, p=2), L('sk_mechanical-latch-heavy', at=.75, g=.8))], 32000)
    add('squirt', -15, [mix(L('sk_transform-deflate', g=.9, p=-4, d=.8), L('fs_bed-stream', a=2, d=.7, p=4, g=.9, fo=.3), L(squish(.7, 160, 900, 2), g=.3), L(hiss(.7, 6000, 900, .3), g=.9), L('sk_transform-empty', g=.7, p=3, d=.6), L('fd_bgdth2', g=.3, p=2))])
    add('bassDrop', -12, [mix(L('sk_writing-eraser', g=.5, p=5, d=.22), L('sk_zip-in-hard', g=.6, p=-5), L('sk_bass-sub-drop-medium', at=.2, g=1.3), L('sk_bass-808-long', at=.2, g=1, d=1.4, p=-3, drive=2), L('sk_cinematic-drum-big', at=.2, g=.8, d=1.2), L(trem(tone(110, 42, 1.1, .5, 'saw'), 11, .8, 4), at=.24, g=.3, lp=900))])
    add('bouquet', -17, [mix(L('sk_foley-paper-touch', p=-3), L('sk_foley-fabric-slide', g=.6), *[L('sk_tone-step-%d' % n, at=.06 + k * .08, g=.5, p=12) for k, n in enumerate((1, 3, 5))], L('sk_shimmer-medium-bright', at=.1, g=.45), L('sk_whoosh-slow-soft', g=.5, a=.3))], 32000)
    add('petals', -17, [mix(L('sk_whoosh-medium-hard', g=.8, p=3, a=.08), L('sk_shimmer-medium-sparkle', at=.08, g=.7), *[L('sk_tone-step-%d' % n, at=.05 + k * .06, g=.5, p=19) for k, n in enumerate((1, 2, 3, 5))], L('sk_foley-paper-touch', at=.05, g=.4, p=7))], 32000)
    add('vanish', -17, [mix(L('sk_reverse-whoosh-medium-soft', g=.8, d=.7, p=3), L('fs_bell-tibetan-bowl', at=.3, g=.6, p=7, d=1.6, fo=1), L('sk_appear-dissolve', at=.35, g=.6, p=2))], 32000)
    add('appear', -21, [mix(L('sk_appear-materialise', p=3, d=.8), L('fs_bell-tibetan-bowl', at=.25, g=.4, p=12, d=.9, fo=.7))], 32000)
    glug = lambda k, at: [L('sk_pop-large-bubble', at=at, p=-5 + k, g=1), L(bubble(190 + 25 * k, .14), at=at + .01, g=.8)]
    add('skull', -17, [mix(*sum([glug(k, .02 + k * .17) for k in range(4)], []), L('sk_transform-empty', g=.4, p=-4, d=.7), L('sk_foley-glass-touch', at=.78, g=.5, p=-3), L('fd_flamst', at=.95, g=.9, p=-1))])
    add('scream', -12, [mix(L('fd_pdiehi', p=2, drive=1.5), L('fd_pdiehi', at=.02, p=.5, g=.8, drive=1.5), L('fd_pdiehi', at=.42, p=3, a=.12, g=.9, drive=1.5, fi=.05), L('fd_pdiehi', at=.75, p=0, a=.2, g=.6, drive=1.5, fi=.05), L('fd_vildth', at=.1, p=4, g=.35, d=1.2), L('sk_whoosh-slow-hard', g=.4, a=.2), L(tone(2600, 3300, .8, .4), at=.15, g=.04), room=.35, size=.9)], 32000)
    add('ready', -22, [mix(L('sk_tone-step-3', p=5), L('sk_tone-step-5', at=.09, p=7), L('sk_shimmer-short-bright', at=.12, g=.4))], 32000)
    add('full', -20, [mix(L('sk_tone-step-3', p=5), L('sk_tone-step-5', at=.07, p=5), L('sk_tone-step-5', at=.14, p=9), L('sk_shimmer-short-sparkle', at=.15, g=.6))], 32000)
    add('nope', -25, [mix(L('sk_notification-failure-knock', p=-3))])

    # ---------------------------------------------------------------- you
    add('stepHard', -35, [mix(L(hiss(.05, 4200, 500, .012), g=.9), L('sk_impact-light-soft', g=.9, p=p), L('sk_impact-light-hard', g=.16, p=p - 5)) for p in (0, 2, -2, 1, -1)])
    add('stepWood', -33, [mix(L('sk_impact-light-firm', g=.6, p=p - 6), L('sk_impact-light-soft', g=1, p=p - 3), L('sk_foley-wood-slide', g=.1, a=.1, d=.08)) for p in (0, 2, -2, 1)])
    add('stepMetal', -33, [mix(L('fs_metal-hit', g=.4, p=p + 3, d=.18), L('sk_impact-light-soft', g=.9, p=p)) for p in (0, 2, -2)])
    add('stepWet', -31, [mix(L(squish(.12, 170 + i, 900), g=.8), L('sk_impact-light-soft', g=.8)) for i in range(3)])
    add('jump', -31, [mix(L('sk_foley-fabric-touch', p=2), L('sk_whoosh-fast-soft', g=.5, p=-3))])
    add('land', -24, [mix(L('sk_impact-medium-soft', g=1, p=-2), L('sk_foley-fabric-touch', g=.5), L('sk_impact-light-soft', at=.02, g=.6))])
    # hurt: the blow, and the breath knocked out of you (low and high voices)
    blow = lambda i: [L('sk_click-clap-soft', g=.5, p=-5 + i), L('fd_punch', g=1, p=-3 + i), L('sk_impact-heavy-soft', g=1, p=i), L(squish(.1, 180 + i, 700), g=.3)]
    add('hurt', -17, [mix(*blow(i), L(voice(f, v, .22, .5, 1.05, .4, 70 + i), at=.02, g=.45)) for i, (f, v) in enumerate((([170, 120], 'ou'), ([190, 130], 'eo'), ([150, 110], 'uo')))])
    add('hurtHigh', -17, [mix(*blow(i), L(voice(f, v, .2, .3, .85, .4, 75 + i), at=.02, g=.45)) for i, (f, v) in enumerate((([330, 240], 'oa'), ([360, 250], 'eo'), ([300, 230], 'ao')))])
    add('burn', -21, [mix(L(hiss(.45, 9000, 2200, .15), g=.8), L(bubbles(18, .35, 400, 1600, 80 + i), g=.5), L(squish(.2, 190 + i, 1200), g=.4)) for i in range(3)])
    add('down', -14, [mix(L('sk_impact-deep-soft', g=1), L('sk_transform-deflate', at=.12, g=.35, p=-8), L('sk_faller-1s-strong', g=.4, p=-9), L('sk_boom-drop-soft', at=.1, g=.7, d=1.8), L(tone(155, 77, 1.4, .5), at=.05, g=.4))])
    add('mateDown', -21, [mix(L('sk_impact-deep-soft', g=.9, d=.6), L('sk_notification-failure-fall', at=.1, g=.5, p=-5, d=.9))])
    add('revive', -17, [mix(L('sk_transform-inflate', p=-4, g=.5), L('sk_riser-1s-soft', g=.5, d=1.1), L('sk_tone-step-1', at=.55), L('sk_tone-step-3', at=.65), L('sk_tone-step-5', at=.75), L('sk_impact-medium-soft', at=.55, g=.6))])
    add('heal', -21, [mix(L('sk_tone-step-1', p=12, g=.7), L('sk_tone-step-3', at=.08, p=12, g=.7), L('sk_shimmer-short-soft', at=.05, g=.5), L('sk_transform-fill', g=.3, p=5, d=.4))], 32000)
    add('heart', -23, [loop(mix(*[L(tone(62, 40, .16, .05), at=k * .86 + o, g=g) for k in range(4) for o, g in ((0, 1), (.21, .7))], *[L('sk_impact-deep-soft', at=k * .86, g=.25, d=.2) for k in range(4)], L(np.zeros(int(SR * 3.6)))), 3.44, .02)], 11025, True)
    add('free', -18, [mix(L('sk_transform-stretch', g=.8, p=-3), L('sk_props-tape', at=.05, g=.4, d=.25), L('sk_whoosh-fast-hard', at=.25, p=-3), L('sk_pop-large-out', at=.24))])
    add('knocked', -15, [mix(L('sk_impact-deep-hard', g=1, d=.6), L('fd_punch', p=-6), L('sk_whoosh-medium-hard', at=.05, p=-5, g=.7))])
    add('grab', -24, [mix(L('sk_foley-plastic-touch', g=.8), L(bubbles(6, .2, 300, 700, 90), at=.04, g=.6), L('sk_foley-fabric-touch', g=.3))])

    # ---------------------------------------------------------------- the cart, the cake, the sauce
    rattle = mix(*[L('sk_click-clip-soft', at=.045 * k + .012 * ((k * 7) % 3), g=.12 + .1 * ((k * 5) % 4) / 3, p=-9 + (k * 3) % 5) for k in range(60)], *[L('sk_foley-plastic-touch', at=.31 * k + .04 * (k % 3), g=.3, p=-7 + (k * 5) % 4) for k in range(9)],
                 L(trem(flt(hiss(3, 700, 60), lp=420), 7.5, .5), g=1.6), L('sk_mechanical-slider-heavy', g=.15, p=-6), *[L('fd_stnmov', at=k * .5, g=.10, p=2) for k in range(5)], L(trem(tone(640, 660, 3, 99), 2.4, .95), g=.02))
    add('cartRoll', -27, [loop(rattle, 2.4, .2)], None, True)
    add('cartShake', -20, [mix(*[L('fs_metal-hit', at=k * .075, g=.5 + .2 * (k % 2), p=-2 + (k * 5) % 4, d=.2) for k in range(6)], L('sk_foley-glass-touch', at=.1, g=.3), L('sk_foley-plastic-touch', at=.2, g=.6, p=-5)), mix(*[L('fs_metal-hit', at=k * .09, g=.6, p=1 - k % 3, d=.2) for k in range(4)], L('sk_foley-glass-touch', at=.16, g=.3, p=2))])
    add('cartGreen', -16, [mix(L('sk_digital-interference', g=.5, p=-7), L(bubbles(50, 1.2, 120, 600, 91), g=.8), L(voice([70, 95, 60], 'uou', 1.6, 1, 1.4, .3, 92), g=.8), L('sk_riser-1s-strong', g=.4, p=-5), L('sk_impact-deep-hard', at=1.1, g=.8))])
    # it seizes up (rattle, pressure), then it goes
    add('sauceRattle', -17, [mix(*[L('fs_metal-hit', at=.05 * k, g=.35 + .06 * k, p=-3 + k * .8, d=.12) for k in range(9)], L('sk_transform-inflate', g=.6, p=4, d=.45), L(hiss(.46, 8000, 2500), g=.35, fi=.4))])
    add('sauceBlow', -13, [mix(L('fd_barexp', g=.7, p=3, d=.6), L('sk_cinematic-metal-big', g=.45, p=3, d=.6, decay=.2), L('sk_pop-large-in', p=-5), L('sk_transform-deflate', at=.05, g=.6, p=-6, d=.6), L(squish(.6, 200, 700, 3), at=.03, g=.9))])
    add('sauceHit', -15, [mix(L('sk_props-splash', g=1, p=-3), L('sk_impact-heavy-soft', g=.9), L(squish(.5, 201 + i, 800, 2.5), g=1), L('sk_props-drip', at=.4, g=.3, p=-4, d=.9)) for i in range(2)])
    add('bell', -19, [mix(L('sk_tone-ding-mid', p=4), L('sk_tone-ding-mid', at=.16, p=4, g=.8), L('sk_money-register', g=.12, p=3, d=.2))], 32000)
    add('cakeHit', -19, [mix(L(squish(.18, 210 + i, 500), g=.9), L('sk_impact-medium-soft', g=.9, p=-2 + i), L('sk_foley-plastic-touch', g=.4, p=-6), L('fs_metal-hit', g=.2, p=-3, d=.15)) for i in range(3)])
    add('cakeLost', -16, [mix(L('fd_slop', p=-2), L('sk_impact-deep-soft', g=.7, d=.5), L(squish(.5, 215, 420, 2), g=.7), L('sk_notification-failure-fall', at=.12, g=.55, p=-3))])
    add('crash', -13, [mix(L('fs_rubble-debris-crash', g=.9, d=2), L('fs_door-metal-slam', g=.8), L('sk_cinematic-metal-big', g=.5, d=1.2), L('fs_switch-breaker-household', at=.05, g=.5, p=-3), L('sk_money-coins-pour', at=.4, g=.3, p=-4))])
    add('washed', -21, [mix(L('sk_transform-empty', g=.7), L('sk_props-splash', g=.5, p=3), L('sk_shimmer-short-soft', at=.5, g=.4))])

    # ---------------------------------------------------------------- acid and mustard
    add('acid', -28, [loop(mix(L(bubbles(70, 3.6, 130, 800, 95), g=.9), L(bubbles(26, 3.6, 80, 200, 96), g=.8), L('fs_bed-stream', a=4, d=4, g=.45, p=-5, lp=3000), L('fs_bed-wind', a=20, d=4, g=.12)), 3.4)], 16000, True)
    add('splat', -23, [mix(L(squish(.3, 220 + i, 800, 1.5), g=.9), L('sk_props-splash', g=.5, p=-2 + 2 * i, d=.4), L(hiss(.6, 8000, 3000, .2), at=.05, g=.25)) for i in range(3)])
    add('flood', -13, [mix(L('sk_props-splash', p=-8, g=.9), L('sk_transform-empty', p=-8, g=.6), L('fs_wind-gust-corridor', a=9, d=1.6, g=.4, lp=1200), L(bubbles(90, 1.6, 90, 700, 97), at=.15, g=.8), L(hiss(2, 7000, 2400, .7), at=.2, g=.25), L('sk_impact-deep-soft', g=.9))])
    add('mustard', -17, [mix(L('sk_foley-plastic-touch', g=.7, p=-3), L('sk_transform-deflate', at=.02, g=.6, d=.4), L(squish(.45, 230, 900, 2), at=.03, g=.9), L('sk_props-splash', at=.05, g=.4))])
    add('turned', -14, [mix(L('sk_props-splash', p=-4, g=.7), L(bubbles(60, 1, 150, 1200, 98), g=.8), L('sk_transform-morph', g=.9, p=-3), L('sk_tone-step-1', at=.25, g=.5), L('sk_tone-step-4', at=.35, g=.5), L('sk_tone-step-5', at=.45, g=.5, p=4))])
    add('greened', -24, [mix(L('sk_transform-morph', p=-5), L(bubbles(8, .3, 200, 600, 99), g=.6)), mix(L('sk_transform-morph', p=-2), L(bubbles(8, .3, 250, 700, 100), g=.6))])

    # ---------------------------------------------------------------- Shub-Dogoth
    big = lambda x, at=0, g=1, p=-5, **k: L(x, at=at, g=g, p=p, **k)
    # its throat: the biggest of the recorded ones, most of an octave down, two at once and a little apart
    THROAT = {'roar': ('fd_mansit', 'fd_manatk'), 'grunt': ('fd_mandth', 'fd_flamst'), 'growl': ('fd_dmact', 'fd_brsdth'), 'groan': ('fd_posit1', 'fd_brsdth'), 'howl': ('fd_cybdth', 'fd_kntdth')}
    def maw(kind, d=None, at=0, g=1, p=-9, a=0, b=None):
        one, two = THROAT[kind]
        m = mix(L(one, a=a, d=d, p=p, b=b, drive=.3, fi=.02, fo=.2), L(two, at=.03, a=a, d=d, p=p - 1, g=.4, b=b, fi=.02, fo=.2))
        return at, m * g
    add('sdRumble', -14, [mix(L('sk_bass-rumble-long', g=1, d=3.6), L('fs_rubble-debris-crash', at=.6, g=.35, p=-4, d=2.5, lp=1200), L(bubbles(70, 3, 60, 260, 300), at=.4, g=.6), maw('growl', 2.4, .8, .5))])
    add('sdPeek', -14, [mix(L('fs_wood-crack', p=-5), L('fs_door-metal-slam', g=.8), L('sk_props-splash', p=-8), maw('groan', 1.8, .15, .9), L(squish(1, 303, 350, 3), g=.6))])
    add('sdErupt', -10, [mix(L('sk_boom-drop-strong', g=1, d=3), L('fd_rxplod', g=.5, p=-4, d=1.6), L('sk_props-splash', p=-10, g=1), L('fs_rubble-debris-crash', g=.6), L(squish(1.2, 304, 300, 4), g=.7), maw('howl', 2.2, .4, .7))])
    add('sdCrash', -15, [mix(L('fs_door-metal-slam', g=1, p=-2), L('sk_cinematic-metal-big', at=.03, g=.5, d=1.2), L('sk_money-coins-pour', at=.25, g=.3, p=-6), L('fs_metal-hit', at=.4, g=.5, p=-3), L('fs_metal-hit', at=.62, g=.3))])
    add('sdEat', -12, [mix(*[L(squish(.35, 306 + k, 420, 2.5), at=k * .34, g=1 - .1 * k) for k in range(3)], *[L('sk_impact-heavy-soft', at=k * .34, p=-4, g=.9) for k in range(3)], *glug(-4, 1.05), big('fd_flamst', 1.25, .9, -8))])
    add('sdBlock', -12, [mix(L('fs_rubble-debris-crash', g=.8, p=-2), L('sk_bass-rumble-short', g=1), L(squish(1.3, 310, 380, 4), g=.8), L('sk_transform-stretch', at=.2, g=.5, p=-12), L('sk_transform-stretch', at=.5, g=.5, p=-10))])
    add('sdLand', -12, [mix(L('sk_cinematic-drum-big', g=.9, d=1.4), L('sk_impact-deep-hard', g=1, p=-4), L(squish(.5, 311, 320, 3), g=.8), L('sk_props-splash', at=.03, g=.5, p=-7))])
    add('sdRoar', -10, [mix(maw('roar', 2.6, 0, 1.3, -6), maw('howl', 3, .5, .5, -7), L('sk_bass-rumble-medium', g=.3), room=.2, size=.9)])
    add('sdRear', -14, [mix(maw('growl', 1.6, 0, 1, -8, b=(-3, 5)), L('sk_transform-inflate', g=.7, p=-12), L('sk_riser-1s-soft', g=.5, p=-7), L(bubbles(50, 1.1, 80, 500, 315), g=.6))])
    add('sdVomit', -12, [mix(maw('roar', 1.3, 0, 1, -7), L('sk_transform-empty', p=-9, g=.8), L(squish(1.2, 317, 600, 8), g=1), L('sk_props-splash', at=.35, g=.8, p=-6), L('fd_cacdth', g=.5, p=-7))])
    add('sdGag', -14, [mix(*[maw('grunt', .34, k * .33, .9, -7 + k, b=(0, 5)) for k in range(3)], L(squish(.9, 319, 500, 3), g=.6), L('sk_transform-stretch', at=.1, g=.4, p=-9))])
    add('sdSick', -12, [mix(maw('roar', 2.4, 0, 1.3, -6, b=(2, -5)), L('sk_impact-deep-soft', at=.25, g=1), L(bubbles(70, 1.7, 90, 600, 321), g=.7), L('sk_faller-1s-strong', g=.4, p=-10), L('fd_cacdth', at=.5, g=.5, p=-9))])
    add('sdGloat', -14, [mix(*[L('fd_manatk', at=k * .3, a=.12, d=.36, p=-6 - k * .8, g=1 - .08 * k, b=(2, -4), fi=.04, fo=.14) for k in range(5)], L(squish(1, 323, 400, 2), g=.3), room=.25, size=.8)])
    add('sdSlurp', -18, [mix(L('sk_reverse-whoosh-short-strong', g=.5, p=-4), L(squish(.45, 325 + i, 700, 3), g=.9), L('sk_transform-stretch', at=.08, g=.6, p=-4 + i), L('fd_podth2', at=.05, g=.35, p=6, b=(0, 5))) for i in range(3)])
    add('sdHeal', -15, [mix(maw('growl', 1.2, 0, .9), L('sk_transform-fill', g=.7, p=-10), L(bubbles(30, .8, 100, 500, 331), g=.6), L('sk_tone-step-1', p=-12, g=.6), L('sk_tone-step-2', at=.12, p=-13, g=.6))])
    add('sdHealBig', -11, [mix(maw('roar', 2, 0, 1.4, -6, b=(-2, 3)), L('sk_riser-1s-strong', g=.35, p=-8), L('sk_transform-fill', g=.5, p=-12), L(bubbles(80, 1.5, 100, 700, 333), g=.7), L('sk_boom-hit-strong', at=.95, g=1), L('fd_flamst', at=1.15, g=.6, p=-9))])
    add('sdRise', -13, [mix(maw('roar', 1.8, 0, 1.3, -7), L(squish(1, 335, 400, 2.5), g=.6), L('sk_bass-rumble-short', g=.7), maw('growl', 1.2, .5, .5))])
    add('sdJump', -15, [mix(L(squish(.4, 336, 450, 3), g=1), L('sk_transform-stretch', g=.7, p=-8, b=(0, 6)), maw('grunt', .5, 0, .8, -7, b=(0, 5)), L('sk_whoosh-slow-hard', at=.15, g=.8, p=-6, a=.2))])
    add('sdLash', -15, [mix(L('sk_whoosh-medium-hard', p=-7 + i, a=.08), L('fd_punch', at=.13, p=-6, g=1), L('sk_impact-deep-hard', at=.13, g=.8, p=2 * i, d=.5), L(squish(.3, 338 + i, 500, 2), at=.13, g=.8)) for i in range(2)])
    add('sdFlinch', -18, [mix(maw(v, .6, 0, 1, -7 - i), L(squish(.3, 341 + i, 500, 2), g=.6)) for i, v in enumerate(('grunt', 'groan', 'howl'))])
    add('sdStep', -24, [mix(L(squish(.3, 345 + i, 350, 2), g=.8), L('sk_impact-heavy-soft', p=-6 + i, g=.9)) for i in range(3)])
    breath = mix(maw('growl', 1.8, 0, .7, -12), maw('groan', 1.5, 2, .45, -13), L(flt(hiss(3.9, 900, 150), lp=700) * (.3 + .7 * np.abs(np.sin(np.pi * T(3.9) / 1.95))), g=.5), L(bubbles(18, 3.6, 70, 240, 352), g=.5))
    add('sdBreath', -24, [loop(breath, 3.6, .25)], 16000, True)
    # the fight's bed: a drone that's nearly a chord, and something breathing under the street
    dr = lambda d: sum(np.sin(2 * np.pi * f * T(d) + ph) * g * (1 + .3 * np.sin(2 * np.pi * m * T(d))) for f, ph, g, m in ((41, 0, 1, .25), (43.5, 1, .6, .125), (61.75, 2, .5, .375), (87.25, 0, .28, .25), (92.5, 1, .2, .125)))
    add('sdDrone', -30, [loop(mix(L(dr(8.6), g=.4), L('fs_bed-drone-deep-loop', g=.6, d=8.6), L(bubbles(20, 8, 50, 130, 353), g=.25), drive=.5), 8, .5)], 11025, True)
    # its end
    add('sdChoke', -11, [mix(maw('roar', 2.4, 0, 1.3, -4, b=(3, -4)), maw('grunt', .5, .5, .5, -6), maw('grunt', .5, 1.1, .5, -8), L('fd_kntsit', g=.5, p=-8), L(squish(1.8, 361, 500, 4), g=.6), L('sk_transform-stretch', at=.5, g=.4, p=-12))])
    add('sdBlow', -9, [mix(L('fd_rxplod', p=-3, g=.9, d=2.5), L('sk_boom-drop-strong', g=1, d=3), L('sk_props-splash', p=-9, g=1), L(squish(1.6, 362, 450, 6), g=.9), L('sk_transform-deflate', at=.3, p=-12, g=.7), L('fd_bgdth1', at=.5, p=-10, g=.6))])
    add('sdLimp', -15, [mix(L('sk_transform-deflate', p=-10, g=1), maw('groan', 1.8, 0, .9, -10, b=(0, -5)), L('sk_impact-deep-soft', at=.9, g=1), L(squish(.6, 364, 350, 2), at=.9, g=.6))])
    add('sdOpen', -16, [mix(L('sk_bass-rumble-short', g=.8), L(bubbles(80, 1.3, 90, 700, 365), g=.9), L('sk_transform-empty', p=-8, g=.6))])
    add('sdSink', -13, [mix(maw('roar', 2, 0, 1.3, -5, b=(3, -5)), L('sk_transform-empty', p=-11, g=.9), L(bubbles(90, 1.8, 80, 500, 367), g=.8), maw('howl', 1.8, .3, .4, -10))])
    add('sdGrope', -17, [mix(L('sk_props-splash', p=-3), L('sk_transform-stretch', at=.1, g=.8, p=-6), *[L(squish(.14, 368 + k, 700), at=.45 + k * .3, g=.7) for k in range(4)])])
    add('sdUnder', -15, [mix(L('sk_reverse-whoosh-short-strong', g=.5, p=-6), L('sk_props-splash', at=.12, p=-6), *glug(-6, .25))])
    add('sdBurp', -13, [mix(*glug(-5, 0), L('fd_flamst', at=.35, p=-7, g=1), L('fd_bgdth2', at=.5, p=-9, g=.5), L('sk_pop-large-bubble', at=1.15, p=2, g=.6), room=.2)])

    # ---------------------------------------------------------------- what the game tells you
    add('uiMove', -32, [mix(L('sk_click-rocker-soft'))]); add('uiClick', -27, [mix(L('sk_click-rocker-firm', p=-2), L('sk_pop-small-in', g=.4))]); add('uiBack', -29, [mix(L('sk_click-rocker-medium', p=-6))])
    add('uiStart', -18, [mix(L('sk_impact-deep-hard', g=.8, d=.8), L('sk_celebration-popper', g=.5), L('sk_tone-step-1', at=.04, p=0), L('sk_tone-step-3', at=.1), L('sk_tone-step-5', at=.16))])
    pack = ('fd_posit1', 'fd_dmact', 'fd_mansit', 'fd_bgact', 'fd_posit3', 'fd_brsdth', 'fd_kntdth')
    groan = lambda s, d=1.8: [L(pack[(k + s) % 7], at=.11 * k, g=.6, p=-5 + (k * 3 + s) % 7, d=d, drive=.6, fi=.05, fo=.25) for k in range(7)]
    add('horde', -14, [mix(*groan(400), L('fd_dmact', g=.6, p=-2), L('sk_bass-rumble-medium', g=.7, d=2.2), L('sk_cinematic-drum-big', g=.7, d=1.4), room=.25, size=.8), mix(*groan(423), L('fd_brsdth', at=.2, g=.6, p=-1), L('sk_cinematic-drum-big', g=.7, d=1.4), L('sk_bass-rumble-medium', g=.7, d=2.2), room=.25, size=.8)])
    add('special', -17, [mix(L('sk_cinematic-metal-big', p=-7, g=.6, d=1.3), L('sk_reverse-whoosh-short-strong', g=.3), L(tone(196, 185, 1.1, .4, 'saw'), g=.2, lp=1500), L(tone(208, 196, 1.1, .4, 'saw'), g=.2, lp=1500), L('sk_impact-deep-hard', g=.7))])
    add('checkpoint', -18, [mix(L('sk_tone-ding-low', p=0), L('sk_tone-ding-mid', at=.13, p=2), L('sk_tone-ding-high', at=.26, p=3), L('sk_impact-medium-soft', g=.4))], 32000)
    add('title', -14, [mix(L('sk_sting-bold-short', p=-3, g=.9), L('sk_cinematic-slam-big', at=.35, g=.5, p=-2))])
    add('clear', -14, [mix(L('sk_boom-hit-medium', g=.8), L('sk_sting-bright-short', g=.8), L('sk_celebration-popper', at=.1, g=.5))], 32000)
    add('fail', -15, [mix(L('sk_impact-deep-soft', g=.8), L('sk_notification-failure-fall', g=.7, p=-7), L('sk_faller-1s-soft', g=.5, p=-6), L(tone(98, 73, 1.4, .5, 'saw'), g=.25, lp=700))])
    add('wipe', -13, [mix(L('sk_boom-drop-medium', g=1, d=2.6), L('sk_cinematic-slam-massive', g=.6, d=2.2), L('sk_faller-2s-strong', g=.4, p=-10), *[(at + .3, x * .5) for at, x in groan(440, 1.6)])])
    add('demo', -14, [mix(L('sk_sting-bold-long', g=.9), L('sk_celebration-fireworks', at=.9, g=.5), L('sk_celebration-applause-small', at=1.2, g=.35))], 32000)
    add('door', -16, [mix(L('fs_door-metal-slam', g=1), L('sk_mechanical-lock-heavy', at=.32, g=.8, p=-3))])
    add('gate', -18, [mix(L('sk_mechanical-lock-heavy', p=-4), L('sk_mechanical-slider-heavy', at=.2, g=.8, p=-6), L('fs_door-creak-short', at=.25, g=.3, p=-5))])
    add('drink', -18, [mix(L('sk_foley-glass-touch', p=0), L('sk_foley-glass-touch', at=.05, p=3, g=.7), L('sk_transform-fill', at=.15, g=.4, d=.6))], 32000)
    add('cheers', -17, [mix(*[L('sk_foley-glass-touch', at=t, p=p, g=.8) for t, p in ((0, 0), (.04, 4), (.11, 2), (.17, 7), (.26, -2))], L('sk_celebration-applause-small', at=.2, g=.35, d=1.6, fo=.8))], 32000)
    add('confetti', -18, [mix(L('sk_celebration-popper'), L('sk_celebration-confetti', g=.6, d=1.2))], 32000)

    # ---------------------------------------------------------------- the city
    horn = lambda f, d: mix(*[(0, fade(np.tanh(2.2 * sum(np.sin(2 * np.pi * f * r * h * T(d) + h) / h for h in range(1, 7))) * .4, .012, .05)) for r in (1, 1.26)], lp=3400, hp=250)
    add('honk', -17, [mix(L(horn(392, .32))), mix(L(horn(392, .13)), L(horn(392, .4), at=.2)), mix(L(horn(370, .55))), mix(L(horn(415, .1)), L(horn(415, .1), at=.16), L(horn(415, .35), at=.32))])
    add('screech', -17, [mix(L(trem(tone(1350, 1080, .7, 9, 'saw') * .3 + tone(1720, 1390, .7, 9) * .4 + hiss(.7, 3500, 1200), 60, .4), fi=.02, fo=.2), L('sk_impact-heavy-hard', at=.6, g=.5))])
    add('taxiHit', -13, [mix(L('sk_impact-deep-hard', g=1), L('fd_punch', p=-6, g=.9), L('fs_door-metal-slam', g=.6, d=.7), L('sk_whoosh-medium-hard', at=.08, g=.6, p=-4))])
    # (the engine under every cab: a rattling V6 and its tyres)
    eng = trem(np.tanh(3 * sum(np.sin(2 * np.pi * 46 * h * T(2.6) + h * h) / h ** 1.2 for h in range(1, 14))), 23, .35)
    add('taxi', -25, [loop(mix(L(eng, g=.5, lp=900), L(hiss(2.6, 1600, 250), g=.5)), 2.1739, .15)], 16000, True)
    add('trainHorn', -13, [mix(L('fs_train-horn-locomotive', a=11.6, d=3, fi=.05, fo=.9, hp=180), L(np.tanh(1.6 * sum(np.sin(2 * np.pi * f * h * T(1.6) + f) / h ** 1.1 for f in (277, 330, 415) for h in range(1, 6)) * .3), g=.25, fi=.08, fo=.4, lp=2600), room=.3, size=1.2)])
    add('train', -12, [mix(L('fs_train-pass-by-close', a=15.5, d=6, fi=1.4, fo=2, hp=60), L('sk_bass-rumble-long', g=.35), L('sk_transform-stretch', at=3.2, g=.2, p=6, b=(0, -4)))])
    add('boatHorn', -13, [mix(L('fs_train-horn-locomotive', a=11.6, d=2, p=-14, fi=.1, fo=1.2, hp=60), L(np.tanh(3 * sum(np.sin(2 * np.pi * f * h * T(2.8) + h) / h ** .7 for f in (110, 138.6) for h in range(1, 14)) * .3), g=.6, fi=.1, fo=.6, lp=1600), room=.4, size=1.4)])
    # far off, now and then
    far = lambda x, lp=900: mix(L(x, lp=lp), room=.7, size=1.5)
    sir = np.sin(2 * np.pi * np.cumsum(760 + 260 * np.sin(2 * np.pi * T(6) / 3.1 - 1.4)) / SR); yelp = np.sin(2 * np.pi * np.cumsum(820 + 330 * (2 * ((T(3) * 3.2) % 1) - 1) * -1) / SR)
    add('farSiren', -34, [far(env(np.tanh(2 * sir), (0, 0), (2, 1), (4.2, .8), (6, 0)), 1400), far(env(np.tanh(2 * yelp), (0, 0), (1, 1), (3, 0)), 1300)], 16000)
    add('farHonk', -34, [far(horn(349, .5)), far(mix(L(horn(440, .15)), L(horn(440, .5), at=.25))), far(horn(311, .9))], 16000)
    add('farDog', -35, [far(mix(*[L(voice([230, 420, 200], 'aou', .16, .6, .9, .3, 500 + k), at=t) for k, t in enumerate((0, .3, .95))]), 1800)], 16000)
    add('farGroan', -33, [far(mix(*groan(450, 2)), 1000), far(mix(L('fd_mansit', p=-4), L('fd_dmact', at=.5, p=-6)), 900)], 16000)
    add('farBreak', -35, [far(mix(L('fs_glass-break-bottle', a=.4)), 2600), far(mix(L('fs_door-metal-slam', p=-2), L('fs_metal-hit', at=.5, p=-5)), 1300)], 16000)
    n = lambda d, lp, hp: flt(hiss(d, lp, hp), lp=lp)
    slow = lambda d, *c: 1 + sum(a * np.sin(2 * np.pi * k / d * T(d) + k) for k, a in c)
    add('city', -37, [loop(mix(L(n(9, 230, 35), g=2.2), L(n(9, 900, 250) * slow(9, (2, .4), (3, .3), (5, .2)), g=.5), L('fs_wind-gust-corridor', a=8, d=9, g=.35, lp=700), L('fs_mid-ventilation-hum', g=.12, d=9)), 8, .9)], 16000, True)
    add('indoors', -40, [loop(mix(L('fs_bed-room-tone', a=5, g=1, d=7), L('fs_detail-tube-buzz', g=.35, d=7)), 6, .8)], 16000, True)
    add('subway', -35, [loop(mix(L('fs_mid-train-rumble-loop', a=30, g=1, d=9, lp=2500), L('fs_mid-ventilation-hum', g=.3, d=9), L('fs_detail-tube-buzz', g=.25, d=9), L('fs_drip-single', at=2.2, g=.05), L('fs_drip-single', at=6.1, g=.035, p=-3)), 8, .9)], 16000, True)
    add('harbour', -34, [loop(mix(L(n(9, 420, 60) * slow(9, (2, .6), (3, .3)), g=1.6), L('fs_wind-gust-corridor', a=6, d=9, g=.25), L('fs_bed-stream', g=.12, d=9, lp=1500), L(bubbles(26, 8.4, 120, 400, 510), g=.08)), 8, .9)], 16000, True)
    # the horde, when there are a lot of them near: throats and wet feet
    many = ('fd_posit1', 'fd_posact', 'fd_bgact', 'fd_dmact', 'fd_posit3', 'fd_kntdth', 'fd_podth1', 'fd_brsdth')
    cr = mix(*[L(many[k % 8], at=(k * .37) % 5.2, g=.25 + .1 * (k % 4), p=-4 + (k * 5) % 8, lp=1800, fi=.1, fo=.2, d=1.5) for k in range(24)], *[L(squish(.12, 550 + k, 600, .5), at=(k * .193) % 6.2, g=.06) for k in range(30)], L(np.zeros(int(SR * 7))))
    add('crowd', -27, [loop(cr, 6, .7)], 16000, True)

# --- the pack ---
STEP = [7,8,9,10,11,12,13,14,16,17,19,21,23,25,28,31,34,37,41,45,50,55,60,66,73,80,88,97,107,118,130,143,157,173,190,209,230,253,279,307,337,371,408,449,494,544,598,658,724,796,876,963,1060,1166,1282,1411,1552,1707,1878,2066,2272,2499,2749,3024,3327,3660,4026,4428,4871,5358,5894,6484,7132,7845,8630,9493,10442,11487,12635,13899,15289,16818,18500,20350,22385,24623,27086,29794,32767]
IDX = [-1, -1, -1, -1, 2, 4, 6, 8]
def adpcm(x):
    pred, idx, out = 0, 0, []
    for v in np.clip(np.round(x * 32767), -32768, 32767).astype(int).tolist():
        st = STEP[idx]; d = v - pred; c = 0
        if d < 0: c = 8; d = -d
        if d >= st: c |= 4; d -= st
        if d >= st >> 1: c |= 2; d -= st >> 1
        if d >= st >> 2: c |= 1
        q = (st >> 3) + (st if c & 4 else 0) + (st >> 1 if c & 2 else 0) + (st >> 2 if c & 1 else 0)
        pred = max(-32768, min(32767, pred - q if c & 8 else pred + q)); idx = max(0, min(88, idx + IDX[c & 7])); out.append(c)
    if len(out) % 2: out.append(0)
    o = np.array(out, np.uint8); return (o[::2] | o[1::2] << 4).tobytes()

def kweight(x):
    h = flt(x, hp=38); return h + .58 * flt(h, hp=1700, n=1)
def loudest(x, w=.2):
    n = int(w * SR); e = kweight(np.pad(x, (0, n))) ** 2; c = np.concatenate([[0], np.cumsum(e)])
    return 10 * np.log10(((c[n:] - c[:-n]) / n).max() + 1e-12)

def finish(name, x):
    x = flt(x, hp=30) if name not in LOOPS else x
    if name not in LOOPS:
        a = np.abs(x); k = np.nonzero(a > a.max() * .004)[0]; x = fade(x[:k[-1] + 1], .0005, .03)
    x = x * 10 ** ((LEVEL[name] - loudest(x)) / 20)
    # (peaks are rounded off rather than clipped)
    m = .92; over = np.abs(x) > m * .7; x = np.where(over, np.sign(x) * (m * .7 + m * .3 * np.tanh((np.abs(x) - m * .7) / (m * .3))), x)
    r = RATE.get(name, 22050)
    y = resample_poly(x, r, SR) if r != 11025 else resample_poly(x, 1, 4)
    return np.clip(y, -.99, .99), r

if __name__ == '__main__':
    args = sys.argv[2:]; wav = None
    if '--wav' in args: i = args.index('--wav'); wav = args[i + 1]; del args[i:i + 2]
    build()
    names = args or list(S)
    blob = b''; index = {}
    for name in names:
        index[name] = {'r': RATE.get(name, 22050), 't': []}
        if name in LOOPS: index[name]['loop'] = 1
        for k, x in enumerate(S[name]):
            y, r = finish(name, x)
            # (each take is stored as loud as it goes, and turned back down on playing: 4 bits go further)
            g = np.abs(y).max() / .97; data = adpcm(y / g)
            index[name]['t'].append([len(blob), len(y), round(float(g), 4)]); blob += data
            if wav:
                w = wave.open(os.path.join(wav, f'{name}.{k}.wav'), 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(r); w.writeframes((y * 32767).astype('<i2').tobytes()); w.close()
    print(len(names), 'sounds,', sum(len(S[n]) for n in names), 'takes,', len(blob) // 1024, 'KB,', round(sum(t[1] / index[n]['r'] for n in names for t in index[n]['t'])), 's')
    if not args:
        head = json.dumps(index, separators=(',', ':')).encode(); head += b' ' * (-len(head) % 4)
        out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'audio', 'sounds.bin')
        open(out, 'wb').write(struct.pack('<I', len(head)) + head + blob)
