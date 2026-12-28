# Wedding party transformations

[Try the 14 signature weapons](arsenal/) · [Offline firing range](arsenal/Wedding-Arsenal.html) · [FPS combat preview](arsenal/Combat-showcase.mp4)

[Full lineup](lineup.jpg) · [Gallery](index.html) · [Reference catalogue](https://www.blueberries.gg/armor/destiny-2-armor-sets/)
[Jamal vs. the Kneelers](royal-vows/) · [Shooting scene source](royal-vows/stage.js) · [Watch the MP4](royal-vows/Jamal-Royal-Vows.mp4)
[Kneeler animations and source](kneelers/) · [Fast swarm](kneelers/Overrun.mp4) · [Hit reactions](kneelers/Recoil.mp4)


![Fourteen final looks](lineup.jpg)

Open `index.html` in a local copy of this folder to play all the videos. On GitHub, select an MP4 below and use **Download raw file** if the player is unavailable.

The game's 13 playable characters wear their own Level 3 suits. The Mother of the Groom appears twice, using the Calm and Rage meshes from the same character file. The armour designs interpret the 14 references with new geometry. Jamal keeps the purple look from the supplied image. The game and its loadouts are unchanged.

| Clip | Player | Armour design | Visual reference |
| --- | --- | --- | --- |
| [01 · MP4](clips/01-groom.mp4) | Jamal the Groom | Royal Vows | Rull |
| [02 · MP4](clips/02-bestman.mp4) | Best Man | Sun Marshal | Shadow of War |
| [03 · MP4](clips/03-manager.mp4) | Father of the Bride | Pride Guard | Nemean |
| [04 · MP4](clips/04-crasher.mp4) | Wedding Crasher | Marrow Gate | War Numen’s |
| [05 · MP4](clips/05-caterer.mp4) | Caterer | Kilnfire | Radiant Breaker |
| [06 · MP4](clips/06-ex.mp4) | Ex-Girlfriend | Afterimage | Epialos Following |
| [07 · MP4](clips/07-ring.mp4) | Ring Bearer | Orbit Keeper | Celestial |
| [08 · MP4](clips/08-bartender.mp4) | Bartender | Last Round | TM-Earp Custom |
| [09 · MP4](clips/09-photo.mp4) | Photographer | Star Surveyor | Empyrean Cartographer |
| [10 · MP4](clips/10-dj.mp4) | Wedding DJ | Echo Temple | Exile |
| [11 · MP4](clips/11-mother.mp4) | Mother of the Groom · Rage | Overtone | Detestation |
| [12 · MP4](clips/12-maid.mp4) | Maid of Honour | Honour Guard | Techeun’s Regalia |
| [13 · MP4](clips/13-mother.mp4) | Mother of the Groom | Hearthkeeper | Steeplechase |
| [14 · MP4](clips/14-flower.mp4) | Florist | Winter Bloom | Meridian Constellation |

## Rendering

The silent clips are 480 × 600, 24 fps and six seconds each. The sequence runs for 84 seconds. `src/transform.js` loads the original GLBs through the roster mapping, calls the game's suit fitter, then animates new plates on each character’s bones. `sets.json` lists the player ID, reference, design name, colour palette and display name in clip order.

Install the repo's npm dependencies, Playwright with its Chromium browser, and FFmpeg with libx264. From this folder, run `node render.cjs` for all clips, `node render.cjs 7` for one clip or `node render.cjs --check` for preview frames in `/tmp/party-check`. The renderer reads the repository's source assets and needs no web server. The gallery works offline with the included files.
