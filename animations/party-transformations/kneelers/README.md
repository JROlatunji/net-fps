# Kneeler animations

These editable Three.js scenes use the game's existing Kneeler models. Each MP4 shows the corresponding motion. [Watch all three attacks together](Kneeler-attacks.mp4) or [see Jamal firing into the swarm](../royal-vows/).

| Clip | Editable scene | Seconds |
| --- | --- | ---: |
| [Overrun](Overrun.mp4) | [Fast swarm](overrun.js) | 8 |
| [Pack-attack](Pack-attack.mp4) | [Close rush](pack.js) | 4.5 |
| [Recoil](Recoil.mp4) | [Individual and group hit reactions](recoil.js) | 6.5 |
| [Double-swipe](Double-swipe.mp4) | [Attack 0](attacks.js) | 3 |
| [Leaping-slam](Leaping-slam.mp4) | [Attack 1](attacks.js) | 3 |
| [Frenzy](Frenzy.mp4) | [Attack 2](attacks.js) | 3 |
| [Feral](Feral.mp4) | [Solo movement](feral.js) | 7 |
| [Swarm](Swarm.mp4) | [Group movement](feral.js) | 9 |

Install the repository dependencies with `npm ci` at the root, plus Playwright with Chromium and FFmpeg with libx264. From this folder run `node render.cjs --check` to preview a frame from every scene or `node render.cjs Recoil` to render one animation. Substitute any clip name from the table, preserving case. Output goes to `renders/` at 30 fps. The scenes are standalone studies and do not change live gameplay.
