"""Generate Grace's voice lines for Til Death Do Us Part-y with Qwen3-TTS voice cloning.

Run it through generate-grace.ps1, which sets up the Python environment. To run it by hand:

    python generate_grace.py --normal-ref refs/normal.mp4 --normal-text refs/normal.txt \
                             --stress-ref refs/stress.mp4 --stress-text refs/stress.txt

Each line in grace-tts-lines.json says which reference voice it uses: "normal" (calm,
determined, relieved) or "stress" (panicked, exasperated, shocked). The output is
out/grace/<id>.mp3, the name and format the game loads from audio/grace/. A file that
already exists with the same words and voice is skipped (out/made.json keeps what each one
says), so you can stop and rerun at any time; change a line's words and only that line is made
again. At the end everything goes into grace-lines.zip.

API used, from the official Qwen3-TTS README (github.com/QwenLM/Qwen3-TTS) and the
qwen-tts 0.1.1 package: Qwen3TTSModel.from_pretrained(model_id, device_map=..., dtype=...),
model.create_voice_clone_prompt(ref_audio=..., ref_text=..., x_vector_only_mode=False) and
model.generate_voice_clone(text=..., language="English", voice_clone_prompt=...) -> (wavs, sr).
"""

from __future__ import annotations

import argparse
import csv
import json
import shutil
import subprocess
import sys
import tempfile
import time
import zipfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
MODELS = {
    "1.7B": "Qwen/Qwen3-TTS-12Hz-1.7B-Base",
    "0.6B": "Qwen/Qwen3-TTS-12Hz-0.6B-Base",
}
VOICES = ("normal", "stress")
# Plain punctuation for the model; the words stay exactly the game's.
TEXT_FIXES = {"\u2019": "'", "\u2018": "'", "\u201c": '"', "\u201d": '"', "\u2014": ", ", "\u2013": ", "}


def tts_text(text: str) -> str:
    for a, b in TEXT_FIXES.items():
        text = text.replace(a, b)
    return text


def load_lines(path: Path) -> list[dict]:
    """The lines file: JSON ({"lines": [...]}) or CSV with id, file, voice, text columns."""
    if path.suffix.lower() == ".json":
        lines = json.loads(path.read_text(encoding="utf-8"))["lines"]
    else:
        with path.open(encoding="utf-8-sig", newline="") as f:
            lines = list(csv.DictReader(f))
    seen = set()
    for line in lines:
        for key in ("id", "file", "voice", "text"):
            if not str(line.get(key, "")).strip():
                raise SystemExit(f"Lines file: a line is missing '{key}': {line}")
        if line["voice"] not in VOICES:
            raise SystemExit(f"Lines file: {line['id']} has voice '{line['voice']}', expected normal or stress")
        if line["id"] in seen:
            raise SystemExit(f"Lines file: {line['id']} is listed twice")
        seen.add(line["id"])
    return lines


def read_ref_text(value: str) -> str:
    """The reference transcript: a path to a .txt file, or the words themselves."""
    p = Path(value)
    if p.suffix.lower() == ".txt" and p.is_file():
        value = p.read_text(encoding="utf-8-sig")
    value = " ".join(value.split())
    if not value:
        raise SystemExit("A reference text is empty. It must be exactly what she says in that clip.")
    return tts_text(value)


REF_RATE = 24000  # the rate Qwen3-TTS's speaker encoder works at; mono wav


def extract_audio(src: Path, dst: Path) -> None:
    """Any audio or video file (mp4, m4a, mp3, wav, mov...) to a mono 24 kHz wav: with ffmpeg if
    it's installed, otherwise with PyAV (the av package, which carries its own ffmpeg)."""
    if shutil.which("ffmpeg"):
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(src), "-vn", "-ac", "1",
                        "-ar", str(REF_RATE), "-c:a", "pcm_s16le", str(dst)], check=True)
        return
    try:
        import av
    except ImportError:
        raise SystemExit(f"{src.name}: I need ffmpeg (winget install ffmpeg) or the av package (pip install av) to read it.")
    import numpy as np
    import soundfile as sf

    chunks = []
    with av.open(str(src)) as box:
        if not box.streams.audio:
            raise SystemExit(f"{src.name} has no sound in it.")
        resampler = av.AudioResampler(format="flt", layout="mono", rate=REF_RATE)
        for frame in box.decode(audio=0):
            for out in resampler.resample(frame):
                chunks.append(out.to_ndarray().reshape(-1))
        for out in resampler.resample(None):
            chunks.append(out.to_ndarray().reshape(-1))
    sf.write(str(dst), np.concatenate(chunks).astype("float32"), REF_RATE, subtype="PCM_16")


def ref_audio_path(value: str, tmp: Path, name: str) -> str:
    """The reference clip as a mono 24 kHz wav, extracted from whatever she recorded."""
    p = Path(value)
    if not p.is_file():
        raise SystemExit(f"Reference clip not found: {p}")
    out = tmp / f"{name}.wav"
    extract_audio(p, out)
    import soundfile as sf

    secs = sf.info(str(out)).duration
    print(f"  {name} clip: {p.name}, {secs:.1f} s of audio")
    if secs < 3:
        raise SystemExit(f"{p.name} has only {secs:.1f} s of audio; Qwen3-TTS needs at least 3 s, and 5 to 10 s is best.")
    if secs > 20:
        print(f"  {p.name} is long. 5 to 15 s works best, and the reference text must cover every word in it.")
    return str(out)


def tidy(wav, sr: int):
    """Trim the silence at each end (the game wants half a second at most), keep a short
    pad, and set every line to the same peak level."""
    import numpy as np
    import librosa

    wav = np.asarray(wav, dtype="float32").reshape(-1)
    if wav.size == 0:
        return wav
    trimmed, _ = librosa.effects.trim(wav, top_db=40)
    if trimmed.size > sr * 0.2:
        wav = trimmed
    pad = np.zeros(int(sr * 0.08), dtype="float32")
    wav = np.concatenate([pad, wav, pad])
    peak = float(np.max(np.abs(wav))) or 1.0
    return (wav * (0.89 / peak)).astype("float32")  # about -1 dBFS


def write_audio(path: Path, wav, sr: int) -> None:
    import soundfile as sf

    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_name(path.stem + ".part" + path.suffix)
    if path.suffix.lower() == ".mp3":
        # About 80 kbps mono: clear speech, small files for phones (libsndfile's own MP3 encoder, no ffmpeg needed)
        sf.write(str(tmp), wav, sr, format="MP3", bitrate_mode="CONSTANT", compression_level=0.5)
    else:
        sf.write(str(tmp), wav, sr, format="WAV", subtype="PCM_16")
    tmp.replace(path)  # only a finished file gets the real name, so a rerun never skips a broken one


CHECK_MODEL = ("https://github.com/k2-fsa/sherpa-onnx/releases/download/speaker-recongition-models/"
               "wespeaker_en_voxceleb_resnet34_LM.onnx")  # 26 MB; tells voices apart


class Likeness:
    """How much a line sounds like her clip, from about 0 (somebody else) to 1. Cloning
    drifts now and then, most of all in the high-stress voice, and only listening for whose
    voice it is catches that: a drifted line is as long, as loud and as clear as a good one."""

    def __init__(self, refs: dict, folder: Path):
        import sherpa_onnx

        file = folder / "voice-check.onnx"
        if not file.exists():
            import urllib.request

            print("Fetching the voice check (26 MB, once)")
            part = file.with_suffix(".part")
            urllib.request.urlretrieve(CHECK_MODEL, part)
            part.replace(file)
        self.ex = sherpa_onnx.SpeakerEmbeddingExtractor(
            sherpa_onnx.SpeakerEmbeddingExtractorConfig(model=str(file), num_threads=2))
        self.ref = {}
        for voice, path in refs.items():
            wav, sr = self.read(path)
            self.ref[voice] = self.of(wav, sr)
            half = len(wav) // 2
            same = float(self.of(wav[:half], sr) @ self.of(wav[half:], sr))
            if same < 0.55:
                print(f"  The {voice} clip changes voice partway ({same:.2f} alike). One steady stretch of her, 8 to 12 s, "
                      "with no music and nobody else in it, clones much better.")
        self.usual = {}  # voice -> how alike its lines usually are

    @staticmethod
    def read(path):
        import librosa

        return librosa.load(str(path), sr=16000, mono=True)

    def of(self, wav, sr: int):
        import numpy as np
        import librosa

        wav = np.asarray(wav, dtype="float32").reshape(-1)
        if sr != 16000:
            wav = librosa.resample(wav, orig_sr=sr, target_sr=16000)
        stream = self.ex.create_stream()
        stream.accept_waveform(16000, wav)
        stream.input_finished()
        e = np.array(self.ex.compute(stream))
        return e / (np.linalg.norm(e) or 1)

    def score(self, wav, sr: int, voice: str) -> float:
        return float(self.of(wav, sr) @ self.ref[voice])

    def learn(self, scores: dict) -> None:
        """What's usual, from the lines there are: a clip and a line never match perfectly,
        and by how much depends on the clip."""
        import numpy as np

        for voice, got in scores.items():
            if len(got) >= 6:
                self.usual[voice] = float(np.median(got))

    def good(self, voice: str) -> float:
        return self.usual.get(voice, 0.6) - 0.02

    def poor(self, voice: str) -> float:
        return self.usual.get(voice, 0.6) - 0.12


def oddness(secs: float, text: str) -> str:
    """Bad takes are mostly too long for their words (mumbling, a loop) or cut short."""
    if secs > 3 + 0.12 * len(text):
        return "long"
    if secs < 0.3 + 0.03 * len(text):
        return "short"
    return ""


def main() -> None:
    ap = argparse.ArgumentParser(description="Generate Grace's voice lines with Qwen3-TTS voice cloning.")
    ap.add_argument("--lines", default=str(HERE / "grace-tts-lines.json"), help="lines file (.json or .csv)")
    ap.add_argument("--normal-ref", required=True, help="her normal-voice clip: mp4, m4a, mp3, wav or any file with sound")
    ap.add_argument("--normal-text", required=True, help="what she says in it: the words, or a .txt file")
    ap.add_argument("--stress-ref", required=True, help="her high-stress clip, in any of those formats")
    ap.add_argument("--stress-text", required=True, help="what she says in it: the words, or a .txt file")
    ap.add_argument("--out", default=str(HERE / "out"), help="output folder (default: out)")
    ap.add_argument("--model", default="1.7B", help="1.7B, 0.6B, or a model id / local folder")
    ap.add_argument("--device", default="auto", help="auto, cuda, cuda:0, or cpu")
    ap.add_argument("--only", nargs="*", default=None, help="only these line ids")
    ap.add_argument("--new-only", action="store_true", help="only lines the game has no recording of yet")
    ap.add_argument("--force", action="store_true", help="redo lines that already have a file")
    ap.add_argument("--takes", type=int, default=1, help="extra takes per line, to pick the best (default 1)")
    ap.add_argument("--tries", type=int, default=6, help="tries at a line until it sounds like her; the best is kept (default 6)")
    ap.add_argument("--recheck", action="store_true", help="also make again the finished lines that don't sound like her")
    ap.add_argument("--seed", type=int, default=1234)
    ap.add_argument("--wav", action="store_true", help="also keep a .wav of each line in out/wav")
    ap.add_argument("--dry-run", action="store_true", help="check the inputs and list the work, without the model")
    args = ap.parse_args()
    for stream in (sys.stdout, sys.stderr):
        try:
            stream.reconfigure(errors="replace")  # a Windows console can't print every character
        except AttributeError:
            pass

    lines = load_lines(Path(args.lines))
    if args.only:
        wanted = set(args.only)
        unknown = wanted - {l["id"] for l in lines}
        if unknown:
            raise SystemExit("Not in the lines file: " + ", ".join(sorted(unknown)))
        lines = [l for l in lines if l["id"] in wanted]

    if args.new_only:
        lines = [l for l in lines if l.get("new") in (True, "new")]

    out = Path(args.out)
    grace_dir, takes_dir, wav_dir = out / "grace", out / "takes", out / "wav"
    # What each finished file says: one from an earlier kit isn't in here, or has other words, and is redone
    made_file = out / "made.json"
    made = json.loads(made_file.read_text(encoding="utf-8")) if made_file.exists() else {}
    # ("again": a line to be made again though its words are the same: a number, one more each time)
    says = lambda l: {"text": l["text"], "voice": l["voice"], **({"again": l["again"]} if l.get("again") else {})}
    is_done = lambda l: (grace_dir / l["file"]).exists() and made.get(l["id"]) == says(l)
    todo = [l for l in lines if args.force or not is_done(l)]

    def pack() -> None:
        ready = [l for l in load_lines(Path(args.lines)) if is_done(l)]
        with zipfile.ZipFile(HERE / "grace-lines.zip", "w") as z:
            for l in ready:
                z.write(grace_dir / l["file"], l["file"])
            z.writestr("made.json", json.dumps({l["id"]: made[l["id"]] for l in ready}, ensure_ascii=False, indent=1))
        print(f"{len(ready)} lines are in {HERE / 'grace-lines.zip'}: that's the file to send back.")

    texts = {"normal": read_ref_text(args.normal_text), "stress": read_ref_text(args.stress_text)}
    print(f"{len(lines)} lines, {len(lines) - len(todo)} already done, {len(todo)} to make "
          f"({sum(l['voice'] == 'normal' for l in todo)} normal, {sum(l['voice'] == 'stress' for l in todo)} stress).")
    for v in VOICES:
        print(f"  {v} reference text: {texts[v]}")
    if args.dry_run:
        with tempfile.TemporaryDirectory() as tmpdir:
            for v in VOICES:
                ref_audio_path(getattr(args, f"{v}_ref"), Path(tmpdir), v)
        for l in todo:
            print(f"  {l['id']:<20} {l['voice']:<7} {grace_dir / l['file']}  {tts_text(l['text'])}")
        return
    if not todo and not args.recheck:
        pack()
        print("Nothing to do. Delete a file, or use --only ID --force, to redo a line.")
        return

    tmpdir = tempfile.mkdtemp(prefix="grace")
    refs = {v: ref_audio_path(getattr(args, f"{v}_ref"), Path(tmpdir), v) for v in VOICES}
    scores = {v: [] for v in VOICES}
    try:
        ear = Likeness(refs, HERE)
    except Exception as e:  # (no internet, or the package is missing: it can still make the lines)
        ear = None
        print(f"The voice check isn't available ({e}). Lines are made without it: listen to all of them.")
    if ear:
        # The lines there are already say what's usual, and which of them drifted
        finished = [(l, ear.score(*ear.read(grace_dir / l["file"]), l["voice"]))
                    for l in load_lines(Path(args.lines)) if is_done(l)]
        for l, got in finished:
            scores[l["voice"]].append(got)
        ear.learn(scores)
        drifted = [(l, got) for l, got in finished if got < ear.poor(l["voice"])]
        if drifted:
            print(f"{len(drifted)} finished lines don't sound much like her: " + ", ".join(l["id"] for l, _ in drifted))
            if args.recheck:
                have = {l["id"] for l in todo}
                todo += [l for l, _ in drifted if l["id"] not in have]
                print("Making those again too.")
            else:
                print("(-Recheck makes them again.)")
    if not todo:
        pack()
        print("Nothing to make.")
        return

    import torch
    from qwen_tts import Qwen3TTSModel

    device = args.device
    if device == "auto":
        device = "cuda:0" if torch.cuda.is_available() else "cpu"
    elif device == "cuda":
        device = "cuda:0"
    if device.startswith("cuda") and not torch.cuda.is_available():
        raise SystemExit("No CUDA GPU is visible to PyTorch. Run again with -Device cpu (slow), or check the NVIDIA driver.")
    model_id = MODELS.get(args.model, args.model)
    if device == "cpu":
        dtype = torch.float32  # bfloat16 isn't for CPU
        if args.model == "1.7B":
            print("On the CPU the 0.6B model is much faster; pass -Model 0.6B to use it.")
    else:
        dtype = torch.bfloat16 if torch.cuda.is_bf16_supported() else torch.float16
    kwargs = {"device_map": device, "dtype": dtype}
    try:
        import flash_attn  # noqa: F401  (optional: less GPU memory, per the Qwen3-TTS README)
        if device != "cpu":
            kwargs["attn_implementation"] = "flash_attention_2"
    except ImportError:
        pass
    print(f"Loading {model_id} on {device} ({str(dtype).replace('torch.', '')}). The first run downloads it.")
    model = Qwen3TTSModel.from_pretrained(model_id, **kwargs)

    # Built once per voice and reused for every line (README: create_voice_clone_prompt)
    prompts = {
        v: model.create_voice_clone_prompt(ref_audio=refs[v], ref_text=texts[v], x_vector_only_mode=False)
        for v in VOICES if any(l["voice"] == v for l in todo)
    }

    report = []
    start = time.time()
    for i, line in enumerate(todo, 1):
        text = tts_text(line["text"])
        for take in range(1, max(1, args.takes) + 1):
            t0 = time.time()
            best = None  # (sensible length, how much like her, wav, sr, seconds, what's odd)
            for attempt in range(max(1, args.tries)):
                torch.manual_seed(args.seed + 1000 * take + 7919 * attempt + int(line.get("n") or i))  # same try, same result
                # (the first tries are free to act; after that it's held closer to the clip)
                heat = 0.9 if attempt < 3 else 0.7
                wavs, sr = model.generate_voice_clone(text=text, language="English", voice_clone_prompt=prompts[line["voice"]],
                                                      temperature=heat, subtalker_temperature=heat)
                wav = tidy(wavs[0], sr)
                secs = len(wav) / sr
                suspect = oddness(secs, text)
                like = ear.score(wav, sr, line["voice"]) if ear else 0.0
                got = (not suspect, like, wav, sr, secs, suspect)
                if best is None or got[:2] > best[:2]:
                    best = got
                if not suspect and (not ear or like >= ear.good(line["voice"])):
                    break
            _, like, wav, sr, secs, suspect = best
            drift = bool(ear) and like < ear.poor(line["voice"])
            if ear and not suspect:
                scores[line["voice"]].append(like)
                ear.learn(scores)
            why = f"{suspect} for its words" if suspect else "not much like her" if drift else ""
            if take == 1:
                write_audio(grace_dir / line["file"], wav, sr)
                made[line["id"]] = says(line)
                made_file.write_text(json.dumps(made, ensure_ascii=False, indent=1), encoding="utf-8")
                if args.wav:
                    write_audio(wav_dir / (Path(line["file"]).stem + ".wav"), wav, sr)
            if args.takes > 1:
                write_audio(takes_dir / f"{Path(line['file']).stem}_take{take}.mp3", wav, sr)
            report.append({"id": line["id"], "take": take, "voice": line["voice"], "seconds": round(secs, 2),
                           "like_her": round(like, 2), "tries": attempt + 1, "check": f"LISTEN: {why}" if why else "", "text": line["text"]})
            print(f"[{i}/{len(todo)}] {line['id']} ({line['voice']}) take {take}: {secs:.1f} s, {like:.2f} like her, "
                  f"{attempt + 1} tries in {time.time() - t0:.1f} s" + (f"   <- listen to this one, it's {why}" if why else ""))

    shutil.rmtree(tmpdir, ignore_errors=True)
    rep = out / "report.csv"
    if rep.exists() and "like_her" not in rep.read_text(encoding="utf-8-sig").splitlines()[0]:
        rep.replace(out / "report-old.csv")  # (an earlier kit's, with other columns)
    new = not rep.exists()
    with rep.open("a", encoding="utf-8-sig", newline="") as f:
        w = csv.DictWriter(f, fieldnames=["id", "take", "voice", "seconds", "like_her", "tries", "check", "text"])
        if new:
            w.writeheader()
        w.writerows(report)
    print(f"Done: {len(todo)} lines in {(time.time() - start) / 60:.1f} min. Files are in {grace_dir}")
    pack()
    worst = [r["id"] for r in report if r["check"]]
    if worst:
        print("Listen to these first: " + ", ".join(worst))


if __name__ == "__main__":
    main()
