# Royal Vows · Jamal vs. the Kneelers

[Watch the eight-second clip](Jamal-Royal-Vows.mp4) · [Edit the Three.js scene](stage.js) · [See the party transformations](../)

The MP4 is a recording. The editable animation runs in JavaScript and uses the game's Cult and Swarm code. It contains the first-person rifle and gauntlet, rush paths, limb motion, hit reactions, firing schedule, camera and HUD. Search for `reaction`, `lanes`, `shots` and `window.draw` to adjust the sequence. It is a standalone concept with scripted aim and timing. There are no exported skeletal clips or gameplay changes.

## Preview or render

Install the repository dependencies with `npm ci` at the repository root. Run these commands from this folder.

- `node render.cjs --preview` builds a self-contained `preview.html`. Open it in a WebGL 2 browser to play or scrub the silent scene. Rebuild after editing the source.
- `node render.cjs --check` renders four sample frames using Playwright and Chromium.
- `node render.cjs` generates the audio and renders 240 frames at 30 fps to `Royal-Vows-render.mp4`. The included original stays intact.

For the last two commands install Playwright and its Chromium browser. The full render also uses Python 3 with NumPy and SciPy for [sound synthesis](sounds.py) and FFmpeg with libx264 and AAC.
