# The Wedding Arsenal

Download [Wedding-Arsenal.html](Wedding-Arsenal.html) and open it in a WebGL 2 browser. The file contains the scene, character portraits, weapon models and sound effects. It works offline.

Choose a character along the bottom or use the left and right arrow keys. All 13 players are represented, with separate weapons for the Mother of the Groom’s two forms.

- **Inspect** lets you drag to rotate and scroll to zoom.
- **Firing range** puts all 14 weapons against the game's Kneelers. [Watch Royal Vows in the range](Combat-showcase.mp4). The test has no player damage or mission progression.

## Stereo sound

[Listen to all 14 weapons](Weapon-sampler.mp3) in roster order, 1.5 seconds per weapon. Start the range or fire to enable browser audio. The SFX slider controls the entire lab mix. The combat, reload and implosion clips include the new stereo mix.

- [mix.js](mix.js) routes the weapon, movement, nearby enemy and impact cues through stereo panning, deck reflections, short room decay and peak protection. Pass the game’s effects input as the second argument to `createMix` for integration.
- [soundbank.py](soundbank.py) layers original synthesis with the game’s existing effects from `audio/sounds.bin`. See [credits and licences](../../../audio/CREDITS.txt). The checked-in [bank](arsenal.bin) has 39 cues and 99 takes. To regenerate, run `python3 soundbank.py` with NumPy and SciPy installed, then `node build.cjs`. The normal HTML build uses the checked-in bank.
- Run `node sound-check.cjs` with Playwright and Chromium to check the stereo output. An optional directory argument writes raw interleaved 48 kHz stereo float32 previews. The checks cover the three video timelines and all weapon reports.
- [Integration prompt](../Integration-prompt.md) describes the animation and audio handoff.

## Range controls

| Action | Input |
| --- | --- |
| Shoot with target assist | Hold Space or the Fire button. The reticle tracks a nearby enemy. |
| Aim manually | Press the scene and drag to fire. Move the cursor or drag a finger to aim. |
| Free look | Select Free look with a mouse. Aim with the mouse and fire with left click. Escape releases the pointer. |
| Restore assist | Press T or select Firing range again to reset the targets. |
| Focus | Hold right click or E, or toggle Focus. |
| Move | WASD, Shift to run, Q for a jet hop. |
| Cast | F or the melee button. Repeat after 0.73 seconds and before 1.68 seconds to chain Palm, Arc and Nova. |
| Reload | R or Reload. |

The palm catches up to three nearby enemies. The blade sweeps a wider arc across six. The final slam sends a radial pulse through up to thirteen. Each attack takes its colour from the equipped weapon. The three attacks share the same hand rig across the roster.

## Kneeler deaths

[Watch the eye implosion](Kneeler-implosion.mp4). After a lethal hit the Kneeler recoils, claws toward its own eye and gets pulled into it. The hands and feet go last. Only the eye remains, then it flashes and disappears.

The range uses [the game’s Implosions and gulp](../../../js/implode.js) for both bullets and melee. Preserve the runner’s pose, stride, eye anchor and knockback when integrating. Only living runners use the swarm shader. The death effect owns the body and light until the flash finishes. Wait for its `on` flag to clear before replacing the target.

## Animation handoff

- [lab.js](lab.js) builds the weapons. Its frame loop steps the range, poses the gun, animates the arms and projects the current muzzle and palm to the effects layer.
- [combat.js](combat.js) owns the camera, shot and pellet tests, movement, recoil, hit impulses, death animation, casting and effects. The recoil shader uses the existing Swarm geometry with one per-instance reaction attribute. The material edits apply only inside the test. The effects layer uses the second canvas in [layout.html](layout.html).
- [reload.js](reload.js) drives the fingers, gauntlets, magic blade and reloads. The wrist follows the palm while the elbow moves independently with stride, recoil and aim. Pass the full pose from combat.js into animate so both arms stay aligned. The hand releases its foregrip at the start of a cast and returns when the recovery ends. The range applies damage once at 217 ms, in sync with extension.
- [check.cjs](check.cjs) steps the animations deterministically in Chromium, sampling GPU frames during the combo. Run `node check.cjs` here with Playwright and Chromium installed. It checks both modes, every character, manual misses, assisted hits and the body-to-eye-to-flash sequence.

## Weapon assignments

| Character | Weapon | Mechanism |
| --- | --- | --- |
| Jamal the Groom | Royal Vows | Champagne auto rifle with a cork reload |
| Best Man | The Toast | Solar triple burst |
| Father of the Bride | First Dance | Winged heavy rifle |
| Wedding Crasher | Uninvited | Five-shot scattergun |
| Caterer | À la Flamme | Rotary burner |
| Ex-Girlfriend | Parting Gift | Paired crimson bolts |
| Ring Bearer | Perfect Orbit | Three rotating bands |
| Bartender | Last Call | Six-shot hand cannon |
| Photographer | Long Exposure | Precision rifle with rotating iris |
| Wedding DJ | Floor Filler | Equaliser and speaker cones |
| Mother of the Groom, Rage | Objection | Seven crystal shards |
| Maid of Honour | Silk Oath | Twisting ribbons and triple burst |
| Mother of the Groom, Calm | Home Fire | Copper lever rifle |
| Florist | Winter Bouquet | Rotating petals and frost particles |

## Source

Edit the Three.js models, decals, effects and firing logic in [lab.js](lab.js) or the controls and styling in [layout.html](layout.html). Install the repository dependencies with `npm ci` at the root, then run `node build.cjs` in this folder to regenerate the standalone HTML. The build reads the original roster stills, shared palettes and game swarm code. It does not modify the game.

## Reload animation

[Watch the first-person reload preview](Reload-showcase.mp4) featuring Royal Vows, Last Call and Objection.

Use **Firing range** to see both gauntlets and **Inspect** to watch the mechanism unobstructed. Press **R** or select **Reload** even with a full magazine to replay it. The button fills as the reload progresses. Firing resumes when the weapon settles.

[reload.js](reload.js) builds the hand joints and moving parts, drives their poses from the reload clock. [mix.js](mix.js) triggers the corresponding Web Audio contacts. Each weapon has its own duration, from 1.38 to 2.21 seconds. The rifles share a magazine exchange, the scatterguns take two shells, the burner and DJ weapon take drums, and Last Call swings out its cylinder for a speedloader. Royal Vows adds a cork pop and Home Fire cycles its lever.
