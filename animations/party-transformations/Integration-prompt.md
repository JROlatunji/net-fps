# Integrate the Level 3 transformations, FPS combat and stereo sound design

Work in [JROlatunji/net-fps](https://github.com/JROlatunji/net-fps). Integrate the tested Three.js assets into the actual game. Create a new integration branch from the latest `origin/main`. Fetch `claude/party-transformations` and use [the reviewed animation and sound source](https://github.com/JROlatunji/net-fps/tree/claude/party-transformations/animations/party-transformations) as your reference. Selectively port the relevant code so newer work on main survives.

**Keep the corrected death sequence.** Preserve the Kneelers’ hit reactions and knockback. On death, the entire body must be sucked into its own glowing eye. The eye alone remains, flashes white-blue and disappears. A fade or dissolve is a regression.

**Use the new stereo mix.** Verify the source checkout contains `arsenal/mix.js`, `arsenal/arsenal.bin` and `arsenal/sound-check.cjs`. Earlier commits have the old oscillator effects. Preserve the new sound design alongside the animations.

## 1. Play the reference first

Read the repository instructions and the READMEs under `animations/party-transformations/`. All paths in the following table are relative to that folder. Open `arsenal/Wedding-Arsenal.html` in a real WebGL 2 browser. Try the inspector and firing range, including manual aim, firing, reloads and the full melee combo.

| Reference | What to use |
| --- | --- |
| `src/transform.js` and `sets.json` | Original character rigs, armour geometry, colours and transformation timing |
| `arsenal/lab.js` | Weapon meshes, animated decals, firing patterns, sounds and frame loop |
| `arsenal/reload.js` | Armoured hands, fingers, moving weapon parts, melee poses and reload durations |
| `arsenal/combat.js` | Camera, movement, aiming, hit tests, recoil, melee, effects and death handoff |
| `arsenal/layout.html` | Effects canvas and prototype controls |
| `arsenal/mix.js` | Stereo mixer, timing, cue selection, placement, dynamics and volume |
| `arsenal/arsenal.bin` and `arsenal/soundbank.py` | 39 cues and 99 takes, plus their reproducible generator |
| `arsenal/sound-check.cjs` | Offline stereo renders and level checks in Chromium |
| `arsenal/check.cjs` | Chromium regression checks, including the eye implosion |
| `kneelers/` | Feral movement, swarms, attacks and shot reactions |
| `royal-vows/` | Earlier first-person Jamal concept |

Watch `arsenal/Kneeler-implosion.mp4`, `arsenal/Combat-showcase.mp4` and `arsenal/Reload-showcase.mp4`. Compare their visuals and stereo sound. Listen to `arsenal/Weapon-sampler.mp3` in roster order, 1.5 seconds per weapon. Port the editable animation code and geometry. Keep the gallery, videos and standalone test UI out of the gameplay runtime.

## 2. Preserve the level structure

- Keep Levels 1 and 2 unchanged. Preserve the Level 3 jumping section, including its existing equipment.
- Keep one final fight on the menu and one continuous arena in play. Preserve the latest arena, encounter flow and objective work on main.
- Introduce armour, guns and magical melee at the transformation immediately before the final battle. Keep this integration scoped to combat and transformations.
- Preserve character identities, faces and existing models. Show each player levitating, then reveal the armour and signature weapon in a burst of light. Show the transformation and equipped gear to other players as well as the local player.

## 3. Match the 14 looks to the roster

There are 13 playable characters. The Mother of the Groom has two forms sharing one player ID. Select by form as well as ID.

| Character | Armour | Signature weapon |
| --- | --- | --- |
| Jamal the Groom | Royal Vows | Royal Vows |
| Best Man | Sun Marshal | The Toast |
| Father of the Bride | Pride Guard | First Dance |
| Wedding Crasher | Marrow Gate | Uninvited |
| Caterer | Kilnfire | À la Flamme |
| Ex-Girlfriend | Afterimage | Parting Gift |
| Ring Bearer | Orbit Keeper | Perfect Orbit |
| Bartender | Last Round | Last Call |
| Photographer | Star Surveyor | Long Exposure |
| Wedding DJ | Echo Temple | Floor Filler |
| Mother of the Groom · Rage | Overtone | Objection |
| Maid of Honour | Honour Guard | Silk Oath |
| Mother of the Groom · Calm | Hearthkeeper | Home Fire |
| Florist | Winter Bloom | Winter Bouquet |

Keep the original geometry, animated details, materials, firing patterns and individual colours. Jamal’s Royal Vows should retain the gold lion, linked rings, engraved vows, bubbling champagne chamber and cork-pop reload.

## 4. Integrate first-person combat

Use the prototype as the visual quality baseline. Preserve the game's own wedding and orbital setting.

- Carry over weapon draw, breathing, movement sway, sprint, jet movement, landing, focus, recoil and recovery. Keep aiming and hit detection aligned during camera motion.
- Animate the armoured fingers and wrists through each reload. Preserve magazine release, insertion and lockup, paired shells, rotating drums, lever action and the revolver’s swing-out cylinder, ejected casings and speedloader.
- Carry over muzzle flashes, plasma tracers, impact lighting, sparks, damage numbers, precision hits, hit markers and contact sounds. Anchor impacts in world space while the camera moves.
- Use the real game’s collision, cover and damage systems. Resolve pellets individually. Make manual aim reliable and tune touch assistance for mobile. Keep the range’s automatic targeting, infinite respawn lanes and demonstration damage values confined to the test.
- Show correctly attached weapons and readable firing, reload and melee actions on remote players. Prevent duplicate damage when clients receive the same event.

## 5. Preserve the magical melee combo

Bind melee to **F** on desktop and provide a mobile control. Check existing bindings for conflicts. Keep the prototype’s sequence and timing as a starting point.

1. **Palm** releases the foregrip, opens the fingers and strikes nearby enemies.
2. **Arc** extends a faceted energy blade and sweeps across a wider group.
3. **Nova** raises a closed fist and drives it down into a radial blast.

Preserve the lunge, moving rings, lightning, weapon-coloured energy, impact sounds and recovery. The prototype chains strikes 0.73 to 1.68 seconds apart and applies damage once at 217 ms. Keep damage aligned with visible contact and prevent accidental duplicate hits, ammunition use or reload bypasses.

## 6. Restore the exact Kneeler death sequence

Use the existing Kneeler models. Integrate fast feral swarming, double swipes, leaping slams and frenzy attacks. Living enemies should recoil directionally, twist through the shoulders, stagger and recover. Keep the forceful knockback on lethal hits.

For **both gunfire and melee**, follow the corrected handoff in `arsenal/combat.js` and reuse the repository’s `js/implode.js` implementation of `Implosions` and `gulp`.

1. On the lethal hit, remove the enemy from targeting and damage resolution. Pass its last rendered pose, gait, stride ID and knockback velocity to the death effect. Avoid a pose reset or duplicate body.
2. Let the impact throw the Kneeler back. It should struggle, claw towards its face and kick while the body pulls into its own moving eye. Keep the dark body and glowing edges visible as the geometry contracts. The hands and feet go last.
3. Leave the glowing eye visible on its own. Play the rising suction sound and the sharp white-blue flash, then let the eye disappear completely.
4. Keep the effect alive through the flash. Separate gameplay death from visual cleanup. Do not recycle the effect early or play two death sequences for one kill. Check simultaneous kills for audio clipping.

## 7. Integrate the sound design

1. **Use the existing audio engine.** Inspect `js/audio.js` on the integration branch. Pass the game’s unlocked AudioContext and an appropriate effects input to `createMix(ctx, output)`. Honour the game’s mute, volume, pause and voice ducking. Preserve Grace’s intelligibility and avoid stacking two full-strength compressors or room effects. Keep music and dialogue unchanged.
2. **Load the bank once.** The lab uses esbuild’s binary loader for `arsenal.bin`. Adapt that import to the game’s asset pipeline and verify the bank loads on GitHub Pages. Keep the existing `audio/sounds.bin` intact. The new bank uses the same ADPCM layout. Cache decoded takes, retain `audio/CREDITS.txt` and avoid a separate browser audio context per character.
3. **Match the weapon index.** Keep the roster order from `sets.json`, including both Mother forms. Trigger `shot` once per round, with the remaining magazine count and remaining burst count. Preserve the three takes per weapon, pitch variations, mechanical return and low-ammo cue. Keep the glass and cork character of Royal Vows, the heavy report of Last Call and the sharp energy tail of Long Exposure.
4. **Synchronise mechanics.** Pass previous and current normalised reload progress in the order used by `mix.reload(i, progress, previous)`. Fire each crossed contact once, even when a frame is skipped. Preserve the paired shells, cylinder ejection, brass, drum ratchet, magazine seat and lock sounds. Cancel pending cues if the action is interrupted.
5. **Separate combat cues.** Preserve body, precision, lethal and hard-surface hit sounds. Position events relative to the listener, with distance attenuation. Keep the three distinct magical windups and impact sounds for Palm, Arc and Nova. Trigger the strike sound on the contact frame. Preserve the original eye suction and flash sound once per nearby cluster. Check for an existing `gulp` call before adding another.
6. **Keep motion audible.** Match boots to grounded steps, play the jet and landing cues once, and use nearby claw scrapes and breathing to locate the swarm. Bound concurrent voices and retain headroom during sustained fire. Avoid duplicating sounds already emitted by main.
7. **Verify multiplayer audio.** Play a local shot immediately. Deduplicate echoed network events. Attenuate and pan teammates’ actions using their world positions. Do not play a remote player’s low-ammo warning as if it belonged to the listener. Clear stale emitters on round reset and disconnect.

## 8. Engineering and verification

Refactor the prototype into the existing game architecture. Keep the animation comments and document changes to timing, coordinate spaces and multiplayer events. Pool effects, avoid unnecessary per-frame allocations and check performance during dense swarms on desktop and mobile.

- Run the repo’s build and regression tests. Run `node check.cjs` and `node sound-check.cjs` from the source branch’s arsenal folder with Playwright and Chromium installed. That verifies the reference. Add checks for the integrated game too.
- Playtest the actual game in a real browser. Verify all 14 looks, first-person and remote weapons, reloads, melee, damage, enemy recoil and eye implosions. Check a single kill frame by frame and a multi-kill at normal speed.
- Use two browser sessions for co-op. Check that transformations, equipment, damage and deaths agree on both clients. Check respawns and reconnects for duplicated effects or missing gear.
- Verify mobile controls, both Mother forms, the unchanged jumping section and the single final fight. Confirm Levels 1 and 2 still play as before.
- Compare against the reference clips and fix regressions before handoff. If a check cannot run, identify the blocker and what remains unverified.

- Test on headphones and small speakers where available. Check mono compatibility, first-touch audio unlock, volume changes, muted playback, overlapping gunfire and dialogue, and simultaneous deaths. Check for clipping, missing cues and audio that continues after leaving the level.

Commit and push the integration branch. Report the branch, commit, changed files, tests, browser evidence and remaining issues. Leave production deployment for a separate release decision.
