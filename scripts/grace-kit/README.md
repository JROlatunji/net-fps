# Grace's voice lines, fourth kit (Dec 23: it checks every line sounds like her)

It makes 54 lines: 43 that are new or reworded, and 11 that didn't come out sounding like her last time. Everything else you've made is kept.

**What was wrong:** every line was given her clip, but the model sometimes drifts into somebody else's voice, mostly in the high-stress one, and the old script kept whatever came out first. This one compares each line with her clip, tries again (up to 6 times) until it matches, and keeps the best. Lines it still isn't sure of are listed at the end.

## Steps

1. **Unzip this over your old `grace-tts` folder** and let it replace the files. Your clips in `refs` and the Python setup stay, so there's little to download: a small package and a 26 MB voice check, once.
2. **Read the lines** in `grace-tts-lines.csv`. To change one, edit its `text` in `grace-tts-lines.json` (not the CSV, that's only for reading).
3. Type `powershell` in the folder's address bar in File Explorer, press Enter, and run:

   ```powershell
   powershell -ExecutionPolicy Bypass -File .\generate-grace.ps1
   ```

   In a new folder, it makes all 103.
4. **Listen** in `out\grace`, first to the lines it names at the end. `out\report.csv` has how much like her each one is (`like_her`).
5. **Send back `grace-lines.zip`** from this folder.

You can stop with Ctrl+C and run it again: it carries on where it stopped. A line whose words or voice you changed is made again by itself; so are old recordings with old words.

**Starting from scratch instead?** You need Python 3.12 from python.org ("Add python.exe to PATH" ticked), an up-to-date NVIDIA driver, about 10 GB free, and in `refs`: `normal.mp4` with `normal.txt`, and `stress.mp4` with `stress.txt`. Each `.txt` is exactly what she says in that clip. `.m4a`, `.mov`, `.mp3` and `.wav` work too.

## A line you don't like

```powershell
powershell -ExecutionPolicy Bypass -File .\generate-grace.ps1 -Only mass2 -Force -Takes 3 -Seed 99
```

The takes are in `out\takes`. Copy the best one over `out\grace\mass2.mp3`, then run the script once more with no options to put it in the zip.

## If lots of lines still don't sound like her

It's her clip. The high-stress one matters most:

- **8 to 12 seconds of only her**, in one steady stretch: no music, no echo, nobody else, no laughing or whispering partway.
- **The `.txt` has to be exactly what she says**, every word, or the model learns the wrong sounds.
- The script says so if a clip changes voice partway.

Change the clip, then make her high-stress lines again with `-Only` and `-Force`, or let `-Recheck` find the ones that don't match.

## Options

| Option | What it does |
|---|---|
| `-NewOnly` | Only the 43 new or reworded lines. |
| `-Only sauce1,mass2` | Only these lines. |
| `-Recheck` | Also make again any finished line that doesn't sound like her clip. |
| `-Tries 10` | More goes at each line before it settles for the best (6). |
| `-Force` | Make them again even if they're done. |
| `-Takes 3` | Three takes of each, in `out\takes`. |
| `-Seed 99` | A different read of the same words. |
| `-Model 0.6B` | The smaller model: less memory, faster, a bit less like her. |
| `-Device cpu` | Without the NVIDIA card. Slow. |
| `-Wav` | Also keep a `.wav` of each line. |
| `-DryRun` | Check the clips and list the lines without making any. |
| `-TorchIndex cu126` | For an older NVIDIA driver (with `-Reinstall`). |
| `-Reinstall` | Set Python up again. |

## If something goes wrong

- **"SoX could not be found"**: ignore it.
- **Out of memory**: `-Model 0.6B`.
- **"No CUDA GPU is visible"**: update the NVIDIA driver, or `-TorchIndex cu126 -Reinstall`.
- **A clip won't read**: `winget install ffmpeg`, then open a new PowerShell window.
