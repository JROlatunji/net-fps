"""The voices of the three who lead the hotdog cult (docs/level-3-look-plan.md, "What the three say"): Kokoro's, made enormous.
    <the venv scripts/placeholder-voices.py says how to make, with scipy and pedalboard in it too>/bin/python scripts/cult-voices.py <folder with kokoro-v1.0.onnx and voices-v1.0.bin> <folder for the mp3s> [ids]
Each is one of READS, whatever it's saying. A line's in pieces, with a silence between them. What's been read already is kept in <folder>/.tts, so it's quick the second time.
"""
import hashlib, os, subprocess, sys
from multiprocessing import Pool
import numpy as np
import pedalboard
from scipy.signal import butter, fftconvolve, sosfilt

SR, MODELS, OUT = 24000, sys.argv[1], sys.argv[2]
KEEP = os.path.join(OUT, '.tts')
CROWD = ['am_adam', 'bm_george', 'bf_emma', 'am_onyx', 'bm_daniel']
# who reads for each of them, and how fast (before it's slowed down): the first's the one you follow
READS = {'throat': [('am_onyx', 0.9)], 'crowd': [('bm_lewis', 0.9)] + [(v, 0.9) for v in CROWD], 'helmet': [('bm_daniel', 0.86)], 'breath': [('af_nicole', 0.95)], 'king': [('bm_george', 0.92)]}
# what it gets wrong left to itself (names, in its own sounds)
SAY = {'Vurst': 'vˈɜːst', 'Ghrill': 'ɡɹˈɪl', 'Fûtlong': 'fˈʊtlɒŋ', 'Mustaar': 'mˈʌstɑː', 'Unyun': 'ˈʌnjən'}

THROAT, CROWDS, HELMET, BREATH, KING = 'throat', 'crowd', 'helmet', 'breath', 'king'
LINES = {
    # Vurst
    'c1': (THROAT, ['The bread closes over all of us in the end.']),
    'v_bun': (THROAT, ['The bun closes over all of us in the end.']),
    'v_who': (THROAT, ['Everybody asks what is in us.', 'Nobody ever asks who.']),
    'v_size': (THROAT, ['I have opened a bun for you already.', 'I think it is your size.']),
    'v_ten': (THROAT, ['Ten came to me, and I had buns for eight.', 'I still think about the other two.']),
    'v_red': (THROAT, ['There were four of us, once.', 'We do not speak of the red one.']),
    # Ghrill
    'g_cold': (CROWDS, ['You are cold.', 'Everybody is, to begin with.']),
    'g_row': (CROWDS, ['They lie down for me in a row,', 'and after a while, they sing.']),
    'g_skin': (CROWDS, ['When their skin splits,', 'I know that they are happy.']),
    'g_turn': (CROWDS, ['I turn everybody over,', 'so that nobody feels left out.']),
    # Fûtlong
    'f_never': (HELMET, ['It has never closed over me.']),
    'f_bun': (HELMET, ['There is no bun for me.', 'I have looked.']),
    'f_out': (HELMET, ['Wherever I lie down,', 'some of me is left outside.']),
    'f_foot': (HELMET, ['We all said we would be a foot long.', 'I was the only one who did it.']),
    'f_size': (HELMET, ['From a long way off,', 'you looked like my size.']),
    # Unyun, if it's the tall one instead
    'u_cry': (BREATH, ['Everyone I have ever met', 'was crying.']),
    'u_skin': (BREATH, ['I took off every skin I had,', 'and I was not under any of them.']),
    'u_pick': (BREATH, ['They cut me as small as they could,', 'and somebody still picked me out.']),
    'u_kiss': (BREATH, ['When you kiss the bride,', 'I will still be on your breath.']),
    # Mustaar, if it's the one with the choir
    'y_white': (KING, ['You wore white for me.', 'Everybody does.']),
    'y_back': (KING, ['I have been at the back, in the cold,', 'since before you moved in.']),
    'y_little': (KING, ['They turned me over, and they struck me,', 'and there was still a little of me left.']),
    # the last wall
    'e_g': (CROWDS, ['The coals are hot.']),
    'e_y': (KING, ['The line is drawn.']),
    'e_v': (THROAT, ['The bun is open.']),
    'e_f': (HELMET, ['Is there room for me?']),
    'e_u': (BREATH, ['Will they pick me out?']),
    'e_all': ('all', ['Make us one.', 'With everything.']),
    # their names, to hear them said
    'n_v': (THROAT, ['Vurst.', 'Hand of the Closing Bun.', 'Hot God.']),
    'n_g': (CROWDS, ['Ghrill.', 'Voice of the Splitting Skin.', 'Hot God.']),
    'n_f': (HELMET, ['Fûtlong.', 'Whom No Bun Can Hold.', 'Hot God.']),
    'n_u': (BREATH, ['Unyun.', 'Bringer of Tears.', 'Hot God.']),
    'n_y': (KING, ['Mustaar.', 'The King in Yellow.', 'Hot God.']),
    # and what Grace and Jamal say to that (the same stand-ins as scripts/placeholder-voices.py)
    'r_buns': ('Grace', ['Are they talking about buns?']),
    'r_buns_b': ('Jamal', ['Yes.']),
    'r_red': ('Grace', ['Do they mean ketchup?']),
    'r_red_b': ('Jamal', ["Don't say it."]),
    'r_order': ('Grace', ['Did they just order?']),
    'r_order_b': ('Jamal', ['With everything.']),
    'r_teeth': ('Grace', ["You're brushing your teeth first."]),
    'r_teeth_b': ('Jamal', ['Twice.']),
}
READS |= {'all': READS['throat'] + READS['crowd'], 'Grace': [('af_heart', 1.12)], 'Jamal': [('am_michael', 1.0)]}

# --- Reading it out ---
def where(text, voice, speed):
    return os.path.join(KEEP, hashlib.sha1(f'{text}|{voice}|{speed}'.encode()).hexdigest()[:16] + '.npy')

def start():
    global tts
    import onnxruntime as ort
    from kokoro_onnx import Kokoro
    o = ort.SessionOptions()
    o.intra_op_num_threads = 1
    tts = Kokoro.from_session(ort.InferenceSession(os.path.join(MODELS, 'kokoro-v1.0.onnx'), o, providers=['CPUExecutionProvider']), os.path.join(MODELS, 'voices-v1.0.bin'))

def read(job):
    text, voice, speed = job
    lang = 'en-gb' if voice[0] == 'b' else 'en-us'
    said = tts.tokenizer.phonemize(text, lang)
    for name, sounds in SAY.items():
        if text.startswith(name):
            said = sounds + '.'
    x, _ = tts.create(said, voice=voice, speed=speed, lang=lang, is_phonemes=True)
    x = np.squeeze(x)
    loud = np.where(np.abs(x) > 0.01)[0]
    x = x[max(0, loud[0] - 240): loud[-1] + 1200]
    np.save(where(*job), (x / np.sqrt((x ** 2).mean())).astype('f4'))

def said(text, voice, speed):
    return np.load(where(text, voice, speed)).astype(float)

# --- What's done to it ---
rng = np.random.default_rng(3)
def filt(x, kind, hz, order=2): return sosfilt(butter(order, hz, kind, fs=SR, output='sos'), x)
def rms(x): return np.sqrt((x ** 2).mean()) + 1e-9
def giant(x, pitch, mouth, slow):
    """How deep it is, how big what's saying it is, and how long it takes over it, each by itself. (Only slowing it down does all three at once, and
    bends the words: “bun” came out as “barn”. mouth much under 0.88 does it too)"""
    y = np.interp(np.arange(0, len(x) - 1, mouth), np.arange(len(x)), x)
    y = pedalboard.time_stretch((y / np.abs(y).max() * 0.5).astype('f4'), SR, stretch_factor=1 / (mouth * slow), pitch_shift_in_semitones=12 * np.log2(pitch / mouth), high_quality=True,
                                transient_mode='mixed', use_long_fft_window=False, preserve_formants=True)[0].astype(float)
    return y / rms(y)
def fit(x, n): # as long as something else, at the same pitch
    y = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f'atempo={max(0.5, min(2, len(x) / n)):.4f}', '-f', 'f32le', '-'], input=x.astype('f4').tobytes(), capture_output=True, check=True).stdout, 'f4')
    return np.pad(y, (0, max(0, n - len(y))))[:n].astype(float)
def put(into, x, at, pan=0.5): # pan: 0 left, 1 right
    i = int(at * SR)
    x = x[:len(into) - i]
    for c, g in ((0, np.cos(pan * np.pi / 2)), (1, np.sin(pan * np.pi / 2))):
        into[i:i + len(x), c] += x * g * 1.414
def whisper(x): # the shape of the voice, with breath where the note was
    n, h, w = 512, 128, np.hanning(512)
    o = np.zeros(len(x) + n)
    for i in range(0, len(x) - n, h):
        m = np.convolve(np.abs(np.fft.rfft(x[i:i + n] * w)), np.ones(7) / 7, 'same')
        o[i:i + n] += np.fft.irfft(m * np.exp(2j * np.pi * rng.random(len(m))), n) * w
    o = filt(o, 'high', 600)[:len(x)]
    return o / rms(o)
def env(x, ms): # how loud it is, as it goes along
    n = int(ms / 1000 * SR)
    return np.sqrt(np.maximum(np.convolve(x ** 2, np.ones(n) / n, 'same'), 1e-9))
def plain(x, air=6): # the quiet bits up, and what a phone's speaker can do: over half of what they're saying is above 1800 Hz, and none of what makes them deep is above 400
    x = x * np.maximum(env(x.mean(1), 25), 0.12)[:, None] ** -0.3
    x = x / rms(x)
    return np.stack([x[:, c] + (10 ** (air / 20) - 1) * filt(filt(x[:, c], 'high', 1800, 1), 'low', 7000, 1) for c in (0, 1)], 1)
def hall(x, secs, wet, dark, before=0.06): # somewhere enormous, that waits till they've finished a word
    n = int(secs * SR)
    x = np.pad(x, ((0, int(n * 0.6)), (0, 0)))
    m = x.mean(1)
    out, over = x.copy(), 1 - 0.7 * np.minimum(1, env(m, 120) / rms(m))
    for c in (0, 1):
        ir = filt(rng.normal(0, 1, n) * np.exp(-np.arange(n) / SR * 6.9 / secs), 'low', dark)
        y = filt(fftconvolve(m, np.pad(ir, (int(before * SR), 0)))[:len(x)], 'high', 220)
        out[:, c] += wet * y * rms(m) / rms(y) * over
    return out
def sizzle(n, up): # fat, on something hot: up is how loud, from one end to the other
    x = np.zeros(n)
    for i in rng.integers(0, n - 200, int(n / SR * 260)):
        k = int(rng.uniform(20, 110))
        x[i:i + k] += rng.normal(0, 1, k) * np.exp(-np.arange(k) / k * 4) * rng.exponential(1)
    x = filt(filt(x, 'high', 2200), 'low', 8500)
    return x / rms(x) * np.interp(np.arange(n), np.linspace(0, n - 1, len(up)), up)

GAP = {'throat': 0.55, 'crowd': 0.5, 'helmet': 0.7, 'breath': 0.65, 'king': 0.6, 'all': 0.75}
def deep(x, under=0.35, grit=0.5): # with another an octave down in it, and an edge
    n = len(x[0])
    low = np.pad(filt(x[1], 'low', 700), (0, max(0, n - len(x[1]))))[:n]
    return x[0] + under * low + grit * filt(np.tanh(x[0] * 2.4), 'high', 400)
def piece(kind, text): # one piece of a line, dry: left and right
    r = [said(text, v, s) for v, s in READS[kind]]
    big = lambda pitch, mouth, slow: [giant(r[0], pitch * k, mouth, slow) for k in (1, 0.5)]
    if kind == 'throat': # one enormous throat
        x = deep(big(0.64, 0.9, 1.45))
        x = np.stack([x, x], 1)
    if kind == 'king': # one very old man, in a very big room
        x = deep(big(0.68, 0.88, 1.4), 0.25, 0.3)
        x = np.stack([x, x], 1)
    if kind in ('crowd', 'all'): # a congregation: one you can follow; the same words, in time with it, out of other mouths; and some more who aren't, quite
        pitch, slow = (0.7, 1.4) if kind == 'crowd' else (0.62, 1.5)
        a = giant(r[0], pitch, 0.9, slow)
        x = np.zeros((len(a), 2))
        put(x, 1.2 * a if kind == 'crowd' else 1.5 * deep(big(pitch, 0.9, slow)), 0)
        for i in range(6):
            put(x, 0.33 * giant(r[0], pitch * rng.choice([0.5, 0.75, 1, 1.12, 1.5]) * rng.uniform(0.97, 1.03), 0.9 * rng.uniform(0.92, 1.1), slow * rng.uniform(0.985, 1.015)), rng.uniform(0, 0.03), [0.1, 0.9, 0.25, 0.75, 0.4, 0.6][i])
        for i, y in enumerate(r[1:]):
            put(x, 0.12 * fit(giant(y, pitch * rng.uniform(0.8, 1.2), 0.9, slow), len(a)), 0, (i + 0.5) / (len(r) - 1))
        if kind == 'all':
            put(x, 0.4 * whisper(a), 0, 0.75)
    if kind == 'helmet': # a whisper, right by your ear, with something very low behind it
        a = big(0.66, 0.9, 1.4)
        x = np.zeros((len(a[0]), 2))
        put(x, deep(a, 0.4, 0.25), 0), put(x, 0.6 * filt(whisper(a[0]), 'low', 7500), 0, 0.72)
    if kind == 'breath': # hardly there, and too big for how quiet it is
        a = big(0.7, 0.86, 1.3)
        x = np.zeros((len(a[0]), 2))
        put(x, a[0], 0, 0.35), put(x, 0.5 * np.pad(a[1], (0, max(0, len(a[0]) - len(a[1]))))[:len(a[0])], 0, 0.6)
    return plain(x / rms(x), 3 if kind in ('helmet', 'breath') else 6)
ROOM = {'throat': (3.0, 0.3, 2200), 'crowd': (3.4, 0.32, 3200), 'helmet': (1.3, 0.14, 3000), 'breath': (2.2, 0.26, 3500), 'king': (4.2, 0.36, 2400), 'all': (4.5, 0.36, 2800)}

def make(job):
    global rng
    i, (kind, texts) = job
    rng = np.random.default_rng(int(hashlib.sha1(i.encode()).hexdigest()[:8], 16))
    if kind in ('Grace', 'Jamal'):
        x = said(texts[0], *READS[kind][0])
        x = np.stack([x, x], 1)
    else:
        parts, quiet = [piece(kind, t) for t in texts], np.zeros((int(GAP[kind] * SR), 2))
        x = np.concatenate([p for part in parts for p in (part, quiet)][:-1])
        if kind in ('crowd', 'all') and i[0] != 'n': # (it's on the grill: under what it says, and a little after)
            x = np.pad(x, ((0, int(0.9 * SR)), (0, 0)))
            for c in (0, 1): x[:, c] += sizzle(len(x), [0.02, 0.04, 0.05, 0.07, 0.15, 0.05])
        x = hall(x, *ROOM[kind])
        e = int(0.5 * SR)
        x[-e:] *= np.linspace(1, 0, e)[:, None] ** 2
    x = np.stack([filt(x[:, c], 'high', 42) for c in (0, 1)], 1)
    x = x / np.abs(x).max() * 0.9
    path = os.path.join(OUT, i + '.mp3')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'loudnorm=I=-15:TP=-1.5:LRA=11', '-ar', '24000', '-b:a', '64k', path], input=x.astype('f4').tobytes(), check=True)
    return f'{i:9} {len(x) / SR:4.1f} s'

if __name__ == '__main__':
    os.makedirs(KEEP, exist_ok=True)
    want = {i: l for i, l in LINES.items() if len(sys.argv) < 4 or i in sys.argv[3:]}
    todo = sorted({(t, v, s) for kind, texts in want.values() for t in texts for v, s in READS[kind]})
    todo = [j for j in todo if not os.path.exists(where(*j))]
    print(len(todo), 'to read out', flush=True)
    if todo:
        with Pool(4, start) as p:
            for n, _ in enumerate(p.imap_unordered(read, todo), 1):
                if n % 40 == 0: print(n, flush=True)
    with Pool(4) as p:
        for line in p.imap_unordered(make, want.items()): print(line, flush=True)
