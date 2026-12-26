"""The hotdog cult's chant (audio/chant.mp3, js/chant.js plays it): one word, two beats, and a crowd of Kokoro's voices saying it at once, pitched down.
    <the venv scripts/placeholder-voices.py says how to make>/bin/python scripts/chant.py <folder with kokoro-v1.0.int8.onnx and voices-v1.0.bin>
It's four times through and loops. BEAT here is CHANT.beat in js/level3.js. Needs numpy and ffmpeg."""
import os, subprocess, sys
import numpy as np
from kokoro_onnx import Kokoro

SR, BEAT, TIMES = 24000, 2.4, 4
k = Kokoro(os.path.join(sys.argv[1], 'kokoro-v1.0.int8.onnx'), os.path.join(sys.argv[1], 'voices-v1.0.bin'))
rng = np.random.default_rng(4)
long = int(SR * BEAT * TIMES)
crowd = np.zeros((long, 2))

def slow(x, rate):  # lower and longer, both at once
    return np.interp(np.arange(0, len(x) - 1, rate), np.arange(len(x)), x)

def word(voice, text):
    x, sr = k.create(text, voice=voice, speed=0.72, lang='en-us')
    x = np.trim_zeros(np.where(np.abs(x) < 0.012, 0, x))
    return x / (np.abs(x).max() + 1e-9)

VOICES = ['am_adam', 'am_michael', 'am_fenrir', 'am_onyx', 'bm_george', 'bm_lewis', 'am_echo', 'am_eric', 'bm_daniel', 'bm_fable', 'af_nicole', 'bf_emma']
said = [(word(v, 'Hot!'), word(v, 'Dog!')) for v in VOICES]
for n in range(TIMES):
    for who in range(46):
        hot, dog = said[rng.integers(len(said))]
        rate = rng.uniform(0.56, 0.8)
        pan, far = rng.uniform(0, 1), rng.uniform(0.35, 1)
        for x, at in ((hot, 0.05), (dog, BEAT / 2 + 0.02)):
            y = slow(x, rate) * far
            i = int((n * BEAT + at + abs(rng.normal(0, 0.035))) * SR)
            idx = (i + np.arange(len(y))) % long
            np.add.at(crowd, (idx, 0), y * np.sqrt(1 - pan))
            np.add.at(crowd, (idx, 1), y * np.sqrt(pan))
# a thump under each beat: hands and heads on the hull
t = np.arange(int(0.5 * SR)) / SR
thump = np.sin(2 * np.pi * (46 * t + 5 * (1 - np.exp(-t * 26)))) * np.exp(-t * 9)
for n in range(TIMES * 2):
    idx = (int(n * BEAT / 2 * SR) + np.arange(len(thump))) % long
    crowd[idx] += thump[:, None] * (9 if n % 2 == 0 else 6)
# and somewhere big to do it in: a long tail, wrapped round so it loops
tail = int(1.9 * SR)
wet = np.zeros_like(crowd)
for c in (0, 1):
    ir = rng.normal(0, 1, tail) * np.exp(-np.arange(tail) / SR * 3.1)
    ir = np.convolve(ir, np.ones(9) / 9, 'same')
    f = np.fft.rfft(crowd[:, c]) * np.fft.rfft(np.pad(ir, (0, long - tail)))
    wet[:, c] = np.fft.irfft(f, long)
mix = crowd / np.sqrt((crowd ** 2).mean()) + 0.75 * wet / np.sqrt((wet ** 2).mean())
mix = np.tanh(mix * 0.42) * 0.9
out = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'audio', 'chant.mp3')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-b:a', '80k', out], input=mix.astype(np.float32).tobytes(), check=True)
e = [np.sqrt((mix[int(i * 0.1 * SR):int((i + 1) * 0.1 * SR)] ** 2).mean()) for i in range(24)]
print(os.path.getsize(out) // 1024, 'KB', ' '.join(f'{v:.2f}' for v in e))
