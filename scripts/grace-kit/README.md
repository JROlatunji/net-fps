# Grace's voice lines, third kit (Dec 23, the dialogue rewrite)

Grace's dialogue was rewritten: 43 lines are new or reworded and need recording. Unzipped over the folder you used last time, it makes just those 43: it knows which of your recordings still have the right words.

## Steps

1. **Unzip this over your old `grace-tts` folder** and let it replace the files. Your clips in `refs` and the Python setup stay, so there's nothing to download again.
2. **Read the lines** in `grace-tts-lines.csv`. To change one, edit its `text` in `grace-tts-lines.json` (not the CSV, that's only for reading).
3. Type `powershell` in the folder's address bar in File Explorer, press Enter, and run:

   ```powershell
   powershell -ExecutionPolicy Bypass -File .\generate-grace.ps1
   ```

   In a new folder, add `-NewOnly` for just the 43.
4. **Listen** in `out\grace`. `out\report.csv` marks any line that came out long or short for its words, usually a bad take.
5. **Send back `grace-lines.zip`** from this folder.

You can stop with Ctrl+C and run it again: it carries on where it stopped. A line whose words or voice you changed is made again by itself; so are old recordings with old words.

**Starting from scratch instead?** You need Python 3.12 from python.org ("Add python.exe to PATH" ticked), an up-to-date NVIDIA driver, about 10 GB free, and in `refs`: `normal.mp4` with `normal.txt`, and `stress.mp4` with `stress.txt`. Each `.txt` is exactly what she says in that clip. `.m4a`, `.mov`, `.mp3` and `.wav` work too.

## A line you don't like

```powershell
powershell -ExecutionPolicy Bypass -File .\generate-grace.ps1 -Only mass2 -Force -Takes 3 -Seed 99
```

The takes are in `out\takes`. Copy the best one over `out\grace\mass2.mp3`, then run the script once more with no options to put it in the zip.

## Options

| Option | What it does |
|---|---|
| `-NewOnly` | Only the 43 lines that need recording. |
| `-Only sauce1,mass2` | Only these lines. |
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
