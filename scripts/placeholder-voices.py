"""Placeholder voices for lines nobody has recorded yet, read out by Kokoro (a small, free
text-to-speech model, Apache 2.0) on this machine: no key, no cost.

    python3 -m venv v && v/bin/pip install kokoro-onnx soundfile
    # kokoro-v1.0.int8.onnx and voices-v1.0.bin, from
    # https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
    v/bin/python scripts/placeholder-voices.py <folder those two are in>

Makes audio/placeholder/<line id>.mp3 for every line in js/grace.js with no recording in
audio/grace, and again for any whose words have changed (lines.json there remembers them).
Takes away the ones that aren't needed any more. scripts/build.mjs ships them, and a real
recording always wins over one of these. Needs node and ffmpeg.
"""
import json, os, subprocess, sys, tempfile
import soundfile as sf
from kokoro_onnx import Kokoro

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT, REAL = os.path.join(ROOT, 'audio', 'placeholder'), os.path.join(ROOT, 'audio', 'grace')
# who: (Kokoro's voice, its language, speed, what's done to it after)
PHONE = 'highpass=f=260,lowpass=f=3600,'
WHO = {
    'Grace': ('af_heart', 'en-us', 1.12, ''),
    'Jamal': ('am_michael', 'en-us', 1.0, ''),
    # an old man on a bad speakerphone, lower than it comes
    'Dr Quench': ('bm_george', 'en-gb', 0.98, 'asetrate=24000*0.93,aresample=24000,' + PHONE + 'aecho=0.8:0.5:28:0.22,'),
    # screamed, through tears: higher than it comes, shaking, driven till it breaks up, and off the walls
    'Ex-Girlfriend': ('af_bella', 'en-us', 0.82, 'asetrate=24000*1.16,aresample=24000,atempo=0.74,vibrato=f=6.5:d=0.22,highpass=f=220,acompressor=threshold=0.05:ratio=9:attack=2:release=60:makeup=6,volume=9dB,asoftclip=type=atan,treble=g=5:f=2800,aecho=0.8:0.6:60|130:0.3|0.18,'),
}
lines = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', f"""
import {{ LINES, START2, lineTime }} from 'file://{ROOT}/js/grace.js';
const all = Object.entries(LINES).map(([id, [who, text]]) => [id, who, text, lineTime(id)]);
for (const [c, text] of Object.entries(START2)) all.push(['start2_' + c, 'Grace', text, 7.5]);
console.log(JSON.stringify(all));"""], text=True))
real = {f.rsplit('.', 1)[0] for f in os.listdir(REAL)}
os.makedirs(OUT, exist_ok=True)
book = os.path.join(OUT, 'lines.json')
was = json.load(open(book)) if os.path.exists(book) else {}
want = {i: (who, text, t) for i, who, text, t in lines if i not in real and isinstance(text, str) and who in WHO}
for f in os.listdir(OUT):
    if f.endswith('.mp3') and f[:-4] not in want:
        os.remove(os.path.join(OUT, f))
now, tts = {}, None
for i, (who, text, limit) in want.items():
    voice, lang, speed, fx = WHO[who]
    now[i] = [text, voice, speed, fx]
    path = os.path.join(OUT, i + '.mp3')
    if was.get(i) == now[i] and os.path.exists(path):
        continue
    tts = tts or Kokoro(os.path.join(sys.argv[1], 'kokoro-v1.0.int8.onnx'), os.path.join(sys.argv[1], 'voices-v1.0.bin'))
    audio, rate = tts.create(text.replace('\u2019', "'"), voice=voice, speed=speed, lang=lang)
    # (no longer than its subtitle's up for)
    long = len(audio) / rate / (float(fx.split('*')[1].split(',')[0]) if 'asetrate' in fx else 1)
    hurry = max(1, min(1.35, long / max(0.5, limit)))
    with tempfile.NamedTemporaryFile(suffix='.wav') as tmp:
        sf.write(tmp.name, audio, rate)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp.name, '-af', f'{fx}atempo={hurry:.3f},loudnorm=I=-15:TP=-2:LRA=7,aresample=24000', '-ac', '1', '-b:a', '48k', path], check=True)
    print(f'{i:12} {who:10} {long / hurry:5.1f} s of {limit:4.1f}' + (f', hurried {hurry:.2f}' if hurry > 1 else ''), flush=True)
json.dump(now, open(book, 'w'), indent=1, ensure_ascii=False)
print(len(now), 'placeholders')
