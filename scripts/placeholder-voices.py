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
import json, os, re, subprocess, sys, tempfile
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
    'Cart guy': ('am_adam', 'en-us', 1.0, ''),
    'Cabbie': ('am_fenrir', 'en-us', 1.1, ''),
    # the concoction: small, in a jar, and it bubbles
    'Deformed concoction': ('bm_george', 'en-gb', 1.08, 'asetrate=24000*0.84,aresample=24000,vibrato=f=4:d=0.6,aecho=0.8:0.8:38|71:0.6|0.45,'),
    # the wedding cake, just the once (js/ambush.js): a long way off, and all round you
    'The cake': ('bf_isabella', 'en-gb', 0.8, 'aecho=0.8:0.75:70|130|210|340:0.4|0.32|0.24|0.16,'),
    'Concoction': ('bf_lily', 'en-gb', 0.9, 'asetrate=24000*1.32,aresample=24000,vibrato=f=7:d=0.25,aecho=0.8:0.6:12:0.35,'),
}
# He's there himself from the wedding on, and not on a speakerphone (js/audio.js muffles him once he's been eaten)
MET = re.compile(r'(wed\d|dance2|plan1|sweep2|pipes2|fling2|belly\d|out1|cut\d|quench2|flux(2|7|11)|who2|back\d|spat\d|plus1|spent2|hug\d)$')
IN_PERSON = 'asetrate=24000*0.93,aresample=24000,'
# What the voice gets wrong left to itself: it spells some words in capitals out (E, A, T), and Jamal comes out as “Jamol”
CAPS = re.compile(r"\b[A-Z]{2,}\b")
NAME = re.compile('dʒ[ɐə]mˈ(ɒ|ɑː)l')
# And one line at a time, in its own sounds: [what it says, what it should]. (“It's a magnet now”, he said: the Groom. It's HER magnet)
SAY = {'wed4': ('hɜː mˈaɡnɪt', 'hˈɜː mˌaɡnɪt')}
lines = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', f"""
import {{ LINES, START2, roomFor }} from 'file://{ROOT}/js/grace.js';
const all = Object.entries(LINES).map(([id, [who, text]]) => [id, who, text, roomFor(id)]);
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
    if MET.match(i): fx = IN_PERSON
    now[i] = [text, voice, speed, fx] + (['said right'] if CAPS.search(text) or 'Jamal' in text else []) + ([SAY[i][1]] if i in SAY else [])
    path = os.path.join(OUT, i + '.mp3')
    if was.get(i) == now[i] and os.path.exists(path):
        continue
    tts = tts or Kokoro(os.path.join(sys.argv[1], 'kokoro-v1.0.int8.onnx'), os.path.join(sys.argv[1], 'voices-v1.0.bin'))
    said = CAPS.sub(lambda m: m[0].lower(), text.replace('\u2019', "'"))
    said = NAME.sub('dʒəmˈɑːl', tts.tokenizer.phonemize(said, lang))
    if i in SAY:
        assert SAY[i][0] in said, f'{i}: its words have changed, so SAY needs another look'
        said = said.replace(*SAY[i])
    audio, rate = tts.create(said, voice=voice, speed=speed, lang=lang, is_phonemes=True)
    # (no longer than its subtitle's up for)
    pitch = re.search(r'asetrate=24000\*([\d.]+)', fx) # (higher's shorter, too)
    long = len(audio) / rate / (float(pitch[1]) if pitch else 1)
    hurry = max(1, min(1.35, long / max(0.5, limit)))
    with tempfile.NamedTemporaryFile(suffix='.wav') as tmp:
        sf.write(tmp.name, audio, rate)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp.name, '-af', f'{fx}atempo={hurry:.3f},loudnorm=I=-15:TP=-2:LRA=7,aresample=24000', '-ac', '1', '-b:a', '48k', path], check=True)
    print(f'{i:12} {who:10} {long / hurry:5.1f} s of {limit:4.1f}' + (f', hurried {hurry:.2f}' if hurry > 1 else ''), flush=True)
json.dump(now, open(book, 'w'), indent=1, ensure_ascii=False)
print(len(now), 'placeholders')
