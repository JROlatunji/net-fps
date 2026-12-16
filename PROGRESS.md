# Til Death Do Us Part-y: progress

A co-op horde game for the Groom's bachelor party (Feb 14, 2027), built on net-fps.
One page (index.html), one sim (js/sim.js). Solo is the same code path a co-op
host runs, with one player.

## Milestones

- [x] Checkpoint 0: reuse map and design questions (all answered).
- [x] Milestone 1: solo combat on the test street. The Groom approved it on Dec 16, 2026.
- [x] Phone controls (moved ahead of Milestone 2 by the Groom). Approved with Milestone 1.
- [ ] **Milestone 2: the rest of Level 1, solo** (route, full roster, director, drink calls, Grace, checkpoints, intro). Started Dec 16: design questions sent to the Groom.
- [ ] Milestone 3: host + 15 players, horde in snapshots, 16-browser test.
- [ ] Then: confirm order (phone controls, selfies/classes, other levels).

## Where things live (Milestone 1)

| File | What |
|---|---|
| js/level1.js | Test street layout: buildings, alleys, manholes, cork crate, spawn points, colliders |
| js/horde.js | Hotdogs (Franks, Foot-longs): states, chasing, wind-up and hit, separation, spawner |
| js/combat.js | Groom kit: bottle light/heavy/block/push, cork gun, stamina, crate refill |
| js/sim.js | Shared world: players + horde + combat, wipe and restart at checkpoint, snapshots |
| js/game.js | Rendering, PS1 look, viewmodel, effects, input, HUD updates |
| js/ps1.js | PS1 pass: 240-tall render, vertex snap, affine textures, dithering |
| js/models.js | Hotdog, bottle, cork gun meshes and pixel textures |
| js/touch.js | Phone controls: move stick, drag to look, Attack/Block/Jump/Swap/Use/pause buttons |
| js/bot.js | Test bot (`?bot=1`), testing only |
| scripts/test-m1.mjs | `npm test`: headless checks, screenshots in test-results/ |

## Approved numbers (Milestone 1)

- Groom: 150 HP, jog 5.5 m/s, sprint (Shift) 8.5 m/s, jump on Space. No dodge.
- Stamina 100; block 15 per hit; push 25; regen 20/s after 1 s.
- Light: 0.35 s, up to 2 targets, 70°, 2.2 m, 50 dmg, stagger 0.4 s / 0.5 m.
- Heavy: fires by itself at 0.6 s hold, 0.5 s swing, 120°, 2.6 m, 100 dmg, stagger 0.8 s / 2 m.
- Push: 120°, 2.5 m, 4 m back, stagger 1 s. Block: 55% speed, front 180°.
- Hit-stop 75 ms on your own screen only.
- Cork gun: 6 corks, 100 dmg, 1 a second, R swaps, no reload; crate refills once per checkpoint.
- Frank: 100 HP, hits 8. Foot-long: 150 HP, 7 m/s, 1.8 m reach, hits 10. About 1 hit / 1.2 s, wind-up 0.45 s.
- Spot 15 m, shamble 1.2 m/s.
- Solo spawner: steady 30, rush of 30 from one alley every 24 s, Foot-long pack of 5 every second rush, cap 60. Hard cap 250.
- Solo down = wipe: back to the checkpoint.
- PS1: 240 tall at screen width, dithering on (Settings toggle). Target 30 fps.

## Phone controls (approved)

- Landscape only; upright shows "Turn your phone sideways". Fullscreen + landscape lock where the browser allows (Android).
- Twin-stick: move stick appears under the left thumb, pushed all the way forward = sprint; full speed past the dead zone (same as keyboard).
- Drag on the right half to look: a swipe across the right half turns about 90° at 1.0× sensitivity (Settings slider scales it).
- Attack like the mouse: tap = light, hold 0.6 s = heavy, Block + Attack = push. Dragging from Attack or Block also turns the view.
- HUD moves to the top on phones; pause button at the top middle; switching apps pauses.

## Testing

```sh
npm install
npm test            # needs Playwright + Chromium; PLAY_SECONDS / PERF_SECONDS adjust lengths
npm start           # https://localhost:8081/ ; add ?bot=1 to watch the test bot, ?horde=250 for the stress horde
```

## Notes

- Deployed build: GitHub Pages from the `gh-pages` branch (built site only).
- Dec 16, 2026: NET's public anchor (anchor.ai2070.net) answered "deployment not found", so co-op can't connect through it at the moment.
  Co-op is Milestone 3; the host's snapshot was measured at 2.3 KB with 60 hotdogs and 6.7 KB with 250 (NET frame limit 8 KB).
  16 players will need NET's binary codec.
