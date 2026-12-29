"""The wedding cake's three lines (js/ambush.js, amb8 and amb13; js/doomed.js, doom2; the Groom, Dec 28: more reverb, and angelic): Kokoro's, sung through by a choir of itself, somewhere enormous.
    <the venv scripts/placeholder-voices.py says how to make, with scipy and pedalboard in it too>/bin/python scripts/cake-voice.py <folder with kokoro-v1.0.int8.onnx and voices-v1.0.bin>
Makes audio/grace/amb8.mp3, amb13.mp3 and doom2.mp3 (or only the ones you name, after the folder: he's chosen the first two, so leave them alone). One of her's plain, so you can follow it; the rest are a fifth and an octave over her, breath, and a cathedral with its own octave up in it (so it goes up as it dies away).
"""
import json, os, subprocess, sys, tempfile
import numpy as np
import pedalboard
import soundfile as sf
from kokoro_onnx import Kokoro
from scipy.signal import butter, fftconvolve, sosfilt

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 24000
rng = np.random.default_rng(8)
# a bit at a time, since it's verse: which line: [what, s of nothing after it], and s that it goes on for after her last word
LINES = {'amb8': ([('I was made to be divided.', 0.5), ('You were not.', 0)], 1.7), 'amb13': ([('I cannot rise', 0.35), ('but by the hands I raise.', 0)], 1.2), 'doom2': ([('None held me up.', 0.6), ('So all shall have their share.', 0)], 1.9)}
said = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', f"import {{ LINES }} from 'file://{ROOT}/js/grace.js'; console.log(JSON.stringify(LINES))"], text=True))
tts = Kokoro(os.path.join(sys.argv[1], 'kokoro-v1.0.int8.onnx'), os.path.join(sys.argv[1], 'voices-v1.0.bin'))
filt = lambda x, kind, hz, order=2: sosfilt(butter(order, hz, kind, fs=SR, output='sos'), x)
rms = lambda x: np.sqrt((x ** 2).mean()) + 1e-9
def read(voice, speed):
    return np.concatenate([x for b, gap in bits for x in (piece(b, voice, speed), np.zeros(int(gap * SR)))])
def piece(text, voice, speed):
    x, _ = tts.create(text, voice=voice, speed=speed, lang='en-gb' if voice[0] == 'b' else 'en-us')
    x = np.squeeze(x).astype(float)
    loud = np.where(np.abs(x) > 0.01)[0]
    x = x[max(0, loud[0] - 240):loud[-1] + 1200]
    return x / rms(x)
def shift(x, semis, slow=1.0):
    y = pedalboard.time_stretch((x / np.abs(x).max() * 0.5).astype('f4'), SR, stretch_factor=1 / slow, pitch_shift_in_semitones=semis, high_quality=True, preserve_formants=True)
    y = np.squeeze(y).astype(float)
    return y / rms(y)
def fit(x, n):
    return np.pad(x, (0, max(0, n - len(x))))[:n]
def breath(x):  # the shape of the words, with air where the note was
    n, h, w = 512, 128, np.hanning(512)
    o = np.zeros(len(x) + n)
    for i in range(0, len(x) - n, h):
        m = np.convolve(np.abs(np.fft.rfft(x[i:i + n] * w)), np.ones(7) / 7, 'same')
        o[i:i + n] += np.fft.irfft(m * np.exp(2j * np.pi * rng.random(len(m))), n) * w
    o = filt(o, 'high', 1500)[:len(x)]
    return o / rms(o)

for line, (bits, rest) in LINES.items():
    if sys.argv[2:] and line not in sys.argv[2:]: continue
    assert ' '.join(b for b, _ in bits) == said[line][1].replace('\u2019', "'"), f'{line}: her words have changed, so LINES has to as well'
    one = shift(read('bf_emma', 0.84), 1.5, 1.18)
    n = len(one)
    two = fit(shift(one, 0.0), n)
    dry = np.zeros((n, 2))
    def put(x, g, pan, late=0.0):
        i = int(late * SR)
        x = np.pad(x, (i, 0))[:n]
        dry[:, 0] += g * x * np.cos(pan * np.pi / 2) * 1.414
        dry[:, 1] += g * x * np.sin(pan * np.pi / 2) * 1.414
    put(one, 1.0, 0.5)
    choir = np.zeros((n, 2))
    for semis, g in ((7, 0.3), (12, 0.34), (-5, 0.16), (19, 0.12)):  # (over her and under her)
        for e in (-1, 1):
            x = fit(shift(one if e < 0 else two, semis + 0.09 * e), n)
            i = int((0.018 + 0.02 * rng.random()) * SR)
            x = np.pad(x, (i, 0))[:n]
            p = 0.5 + 0.38 * e
            choir[:, 0] += g * x * np.cos(p * np.pi / 2) * 1.414
            choir[:, 1] += g * x * np.sin(p * np.pi / 2) * 1.414
    air = 0.16 * breath(one)
    wet_in = dry + 1.5 * choir + air[:, None]
    long = 4.6  # s it takes to die away
    tail = int(rest * SR)
    out = np.pad(dry + choir + air[:, None], ((0, tail), (0, 0)))
    m = np.pad(wet_in, ((0, tail), (0, 0)))
    up = np.stack([fit(shift(m[:, c] + 1e-6 * rng.normal(size=len(m)), 12), len(m)) * rms(m[:, c]) for c in (0, 1)], 1)
    t = np.arange(int(long * SR)) / SR
    for c in (0, 1):
        # (it swells, and then it goes; and it's the top of it that goes on longest)
        ir = rng.normal(size=len(t)) * np.exp(-6.9 * t / long) * np.minimum(1, t / 0.12)
        ir = np.pad(filt(filt(ir, 'low', 7500), 'high', 260), (int(0.035 * SR), 0))
        a, b = (fftconvolve(x, ir)[:len(m)] for x in (m[:, c], filt(up[:, c], 'high', 900)))
        out[:, c] += 0.95 * a * rms(m[:, c]) / rms(a) + 0.42 * b * rms(m[:, c]) / rms(b)
    out_wet = out - np.pad(dry, ((0, tail), (0, 0)))
    k = int(0.09 * SR)
    env = np.sqrt(np.maximum(np.convolve(np.pad(one, (0, tail)) ** 2, np.ones(k) / k, 'same'), 0))
    env = np.minimum(1, env / (0.7 * rms(one)))
    k = int(0.12 * SR)
    env = np.convolve(env, np.ones(k) / k, 'same')
    out_wet *= (1 - 0.62 * env)[:, None]  # (out of the way of the words, and up between them)
    w = env > 0.8
    print(f'words over everything else: {20 * np.log10(rms(np.pad(dry, ((0, tail), (0, 0)))[w]) / rms(out_wet[w])):.1f} dB')
    out = np.pad(dry, ((0, tail), (0, 0))) + out_wet
    fade = np.ones(len(out)); k = int(1.1 * SR); fade[-k:] = np.linspace(1, 0, k) ** 1.5
    out *= fade[:, None]
    out /= np.abs(out).max() * 1.1
    path = os.path.join(ROOT, 'audio', 'grace', f'{line}.mp3')
    with tempfile.NamedTemporaryFile(suffix='.wav') as tmp:
        sf.write(tmp.name, out, SR)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp.name, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11,aresample=24000', '-b:a', '80k', path], check=True)
    print(f'{line}: {n / SR:.1f} s of words, {len(out) / SR:.1f} s in all')
