# Til Death Do Us Part-y: progress

A co-op horde game for the Groom's bachelor party (Feb 14, 2027), built on net-fps.
One page (index.html), one sim (js/sim.js). Solo is the same code path a co-op
host runs, with one player.

## Milestones

- [x] Checkpoint 0: reuse map and design questions (all answered).
- [x] Milestone 1: solo combat on the test street. The Groom approved it on Dec 16, 2026.
- [x] Phone controls (moved ahead of Milestone 2 by the Groom). Approved with Milestone 1.
- [ ] **Milestone 2: the rest of Level 1, solo** (route, full roster, director, drink calls, Grace, checkpoints, intro). Built Dec 16 on `claude/m2-level1` and on gh-pages; waiting for the Groom's playtest.
- [ ] Milestone 3: host + 15 players, horde in snapshots, 16-browser test.
- [ ] Then: confirm order (phone controls, selfies/classes, other levels).

## Where things live (Milestone 2)

| File | What |
|---|---|
| js/level1.js | Level 1 as data: every box, ground, stage, checkpoint, spawn, lamp, the cart path, the train, the boss arena |
| js/geo.js | Collision over level1.js's boxes, with gates (barriers, canal gate, subway gate, train) that open and close |
| js/nav.js | Walk graph and flow fields so hotdogs path round buildings, up stairs and down manholes |
| js/horde.js | Every hotdog kind: states, chasing, attack slots (3 on a player at once), the spawner |
| js/specials.js | Lasso, Wiener Dog, Bomber, Sniper, Sizzle and the Chili Dogfather's moves |
| js/director.js | Stages, objectives, peaks and lulls, the cart, taxis, train, ferry, boss, checkpoints, wipes |
| js/drinks.js, js/grace.js | Solo drink calls and their reasons; Grace's lines (all DRAFT) |
| js/combat.js | Groom kit, plus mash-E escapes, Liquid Courage (C) and I Do (Q) |
| js/sim.js | Shared world: players, horde, combat, director, hazards, snapshots (solo = a co-op host with one player) |
| js/game.js | Rendering, viewmodel, effects, input, HUD, events → sounds. Hotdog walk clips run at each dog's drawn ground speed (GAIT, Dec 17: not a Groom-approved number) |
| docs/GAME.md | PJ Accetturo's game-dev working brief (reference; how it applies is in DESIGN.md, Working method) |
| js/scenery.js | Level 1 drawn from level1.js (textures, lamps, cars, carts and the cart guy, hazards, safe-room doors) |
| js/models.js | Hotdog kinds, bottle, cork gun, pixel textures |
| js/hud.js | HUD: objective and bar, subtitles, drink banner and tally, title cards, Cheers, letterbox, fade, skills |
| js/touch.js | Phone controls, now with Cheers (Liquid Courage) and Skill (I Do) |
| js/loadout.js | The weapon-pick test (Dec 17): confetti cannon or bouquet in place of the cork gun, taken with a sip at the cooler. Its numbers (`TEST`) are Claude's, NOT approved |
| js/bot.js | Test bot (`?bot=1`), testing only | (`?pick=`, `?route=` drive the weapon-pick test)
| scripts/test-sim.mjs | `npm run test:sim`: headless sim test (250-hotdog timing, the bot plays Level 1) |
| scripts/test-m1.mjs | `npm test`: browser checks (needs Playwright Chromium; written for M1) |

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
- Look: midnight neon, the Groom's pick (Dec 18): 480 tall (360 on phones, lower if a phone falls behind), glow and grade. Target 30 fps.
- Retro pixels setting: the old PS1 look (240 tall, dithering, texture warping that fades out within 6 m and is gone within 1.5 m).

## Approved for Milestone 2 (Dec 16, 2026)

Questions 1–7 (Bruiser, Shieldbearer) answered one by one; the Groom then said
"use Claude's pick for all remaining questions", so the rest are the picks below.

- Pace: each section 3–5 min, so Level 1 is about 20–25 min (replaces 8–10).
- Intro: replaced by the Groom's change below (Dec 16 playtest).
- Fade to black only for the train → ferry and ferry → Liberty Island; the rest is one walk.
- Checkpoints (9): the start of each section, plus just before the breaker,
  the platform hold, the ferry defence and the boss. Since Dec 16 the section starts are safe rooms (below).
- Cart: rolls at walking pace while you're within 6 m, stops otherwise; 1000 HP;
  destroyed = objective fails, sip, back to the checkpoint.
- Subway: hold the platform 90 s (countdown). Ferry: the cure cooks 2 min.
- Starting area: walk-up on moving day, JANDALS / MARMITE / DO NOT OPEN (GRACE)
  moving boxes as dummies (just boxes, no hotdog statues), cooler. No Bryce in solo (his couch only).
  Photo booth waits for selfies.
- Bratwurst Bruiser: 400 HP, 3 m/s, slam 75 with a 1 s wind-up; two heavies crack
  the bun, light hits do 25% until then.
- Corn Dog Shieldbearer: 250 HP, 5 m/s, hits 12; shield blocks the front 120°;
  a push drops it 1.5 s.
- Link Lasso: 120 HP, throws from 12 m, drags 2 m/s; 6 presses of E (or killing it) frees you.
- Wiener Dog: 80 HP, pounces from 8 m, pins, 5 dmg/s while pinned; 6 presses of E frees you.
- Sauerkraut Bomber: 100 HP; bursts near you or when killed: cloud 4 m wide, 6 s, 10 dmg/s.
- Mustard Sniper: 80 HP, rooftops, 2 s laser then 40 dmg and a 1.5 s knockdown (not a down).
- Sizzle: 1200 HP, fire patches 3 m wide, 5 s, 15 dmg/s; only with the boss (2–3 join halfway).
- Enemies by section: walk-up Franks only; block adds Foot-longs, Bombers, Wiener Dogs;
  Canal St adds Snipers, Lassos, Shieldbearers; subway adds Bruisers; ferry has everything.
- Solo director: peaks ~60 from 2–3 directions, 20–40 s lulls, 2–3 min cycles,
  15 alive between peaks, 1 special at a time (2 at a peak), 1 elite a peak from the subway on.
- Breaker (14 s hold of E): surge to 90 in solo; the every-24 s rush is 20 in solo.
- Solo drink calls: you go down = shot (you're the Groom); objective fails, grabbed or
  pinned, Grace says "hotdog" = sip; boss signature attack = shot; 10 s Cheers break
  after each objective. Token shop, vote wheel, awards, friendly fire: co-op (M3).
- Liquid Courage: 20 s of double damage and 25% faster, once per section; C key, phone Cheers button.
- Deflect: decided in Milestone 3 (it needs token drinks).
- Drink banner: placeholder face for now, whistle cue.
- Grace: subtitles; ~25 Level 1 lines drafted by Claude, marked DRAFT, for the Groom and Grace to rewrite.
- I Do: in M2, Q or a phone Skill button, once per level, clears everything within 12 m and throws the rest back.
- Pickups: health packs +50, cork crates on side routes, no health regen.
- Jaywalking: a "JAYWALKER" callout only. Taxis: moving taxis on the block that honk
  and send you and hotdogs flying.
- Modules: level1.js replaced by the route; new director.js, nav.js, drinks.js, grace.js (cutscene.js was removed Dec 16: the intro is played).
- Chili Dogfather moves (Claude's pick): ladle swipe 20 (0.6 s wind-up, every 2.2 s, close), ground slam 35 in 7 m
  with a knockdown (1.2 s wind-up, every 8 s), chili spray of 5 blobs 12 each (every 20 s), and the signature
  hot-sauce torch: a 2 s warning ring, then 80 in 5 m and a shot (every 25 s). Summons 20 Franks every 30 s.
  2 Sizzles at half health. 6000 HP.

## The Groom's changes after his first M2 playtest (Dec 16, 2026)

Beyond the brief (the brief has a safe starting area and holdouts only):

- Safe house to safe house, like Left 4 Dead. Closed safe rooms with red doors;
  a section starts when someone steps out, and the next safe room ends it
  (doors shut, everyone inside is healed and revived). Checkpoints: 0 apartment,
  1 the apartment again (the block; it's on the ground floor since Dec 17), 2 the bodega (before the breaker), 3 laundromat
  (Canal St), 4 dim sum place (subway), 5 the platform (before the hold),
  6 ferry cabin (ferry), 7 ticket booth (Liberty Island), 8 before the boss.
  The safe rooms are 0, 1, 3, 4, 6 and 7. A wipe restarts at the last checkpoint.
- The intro is played, not watched: Grace sends you out for a hotdog, the squad
  walks out the front door to the regular cart guy (no stairs: the
  apartment is on the ground floor, the Groom's call, Dec 17), he says "The usual?", the cart
  shakes, the hotdogs come out of it and up the manholes, the power goes.
  No cutscene, no window view, no Liberty Island exposition. The yellow ready
  circle went too: stepping out of the apartment starts it.

## Solo tuning (Claude's picks while building M2)

- Party size scales the horde: 1 player 0.5×, 2 0.7×, 3 0.85×, 4 1×, 5 1.1×, 6+ 1.2× (peak sizes, boss HP, summons).
- Hits from hotdogs: 0.6× solo, 0.8× for 2, 0.9× for 3, full from 4.
- At most 3 hotdogs wind up on one player at once; the rest circle.
- Cart: hotdogs do half damage to it, and 20% of spawns go for it.
- Solo boss: 3000 HP, 10 Franks a summon, one Sizzle.

## The weapon-pick and two-route test (Dec 17, 2026: built, NOT approved)

The Groom's "Build the test": in the apartment, by the cooler (the start, and again after a wipe on the block), you take a confetti cannon or a bouquet, with a sip; from the apartment there are two ways to the bodega: the street, or through the stairwell door (open from the block on) and up the walk-up's stairs and across the roofs (green neon marks it) and down a fire escape. Every number is in `js/loadout.js` (`TEST`) and `js/level1.js` (`ROOF`, `ROOF_WAVES`) and waits for his OK. Test: `/mnt/project-files/routes/route-test.mjs` (scripted inputs, no browser).

## The readable-horde test (Dec 17, 2026: built, NOT approved)

`?readable=1`: hotdogs waiting for one of the 3 attack slots circle at a shamble; at most one of the 3 swings from out of view (`FLANK`, `VIEW` in `js/horde.js`); a wind-up within 4 m is heard, panned to its side (`windup` in `js/audio.js`). Off by default. Since Dec 17 (default, a fix): a hotdog holds its slot through the whole swing, so a crowd lands about 3 hits per 1.2 s, not 5 a second. Test: `/mnt/project-files/horde/fight.mjs`, `npm run test:sim -- --readable`.

## Phone controls (approved)

- Landscape only; upright shows "Turn your phone sideways". Fullscreen + landscape lock where the browser allows (Android).
- Twin-stick: move stick appears under the left thumb, pushed all the way forward = sprint; full speed past the dead zone (same as keyboard).
- Drag on the right half to look: a swipe across the right half turns about 90° at 1.0× sensitivity (Settings slider scales it).
- Attack like the mouse: tap = light, hold 0.6 s = heavy, Block + Attack = push. Dragging from Attack or Block also turns the view.
- HUD moves to the top on phones; pause button at the top middle; switching apps pauses.

## Party minigame test: "The usual?" (Dec 18, 2026: built, NOT approved; branch `claude/party-the-usual`)

The Groom asked for objective-based party games, still FPS, mixed screens, "winner hands out" drinks plus Groom extras, and the PS1 golden-hour look (mock-up B). This is one minigame as a playable test; every number is Claude's pick (`TEST` in `js/usual.js`).
- Menu: Play → The usual? → Practice solo (vs a CPU team), Host a party room, or join by code. `?party=1` starts practice directly.
- Rules: two teams (Tomato Sauce, Mustard). The cart flings bun, sausage and toppings into the air; each team has an order of 3 and must shoot its next item. A wrong item knocks off the last one added; shooting the other team's next item steals it. 75 s rounds. Hotdogs walk in and slime you (1.5 s, no shooting); 2 squirts drop one for 4 s.
- Drinks: the winning team's best shot (hits − half the wrong ones) picks who drinks 2 sips, with 10 s to pick; the Groom is listed first. A tie: everyone sips 1. The Groom's team loses: the Groom sips 1 more. Solo: "hand out 2 sips to anyone in the room".
- Files: `js/usual.js` (rules, no three.js; `sim.js` hands a world with `mode: 'usual'` to it, so solo and host run the same code), `js/party.js` (the renderer and HUD for party modes), small hooks in `game.js`, `sim.js`, `p2p.js`, `main.js`, `ui.js`, `index.html`, `style.css`.
- Checks (Dec 18, cloud container): `npm run test:usual` (4 scripted players, 4 rounds: orders, steals, wrong shots, slimes, ties, hand-outs all ran; tick 0.004 ms). Browser (headless Chromium): menu → practice → a scripted round → results with no console errors, desktop and Pixel 7. Level 1 unchanged (`npm run test:sim` same result, starts from the menu). Not run: a real two-browser room (PeerJS's server is blocked in the container), real frame rate, people playing it.

## Testing

```sh
npm install
npm run test:sim    # headless sim: 250-hotdog timing + the bot plays Level 1 (--god, --from N, --seed N, --minutes M)
npm run test:usual  # headless "The usual?" with scripted players (--players N, --rounds R, --skill 0..1)
npm test            # browser checks; needs Playwright + Chromium (not updated for M2)
npm start           # https://localhost:8081/ ; ?bot=1 test bot, ?horde=250 stress horde, ?cp=N start at checkpoint N (0–8)
```

Milestone 2 checks (Dec 16, cloud container, no Chromium): sim tick with 250 hotdogs 0.54 ms average, 4.5 ms worst;
game.js frame (rendering stubbed) with 250 hotdogs 0.44 ms average; the bot finished Level 1 on 8 of 8 seeds when it can't
go down (8–9 min game time after the safe-room change); the real game.js (DOM and WebGL stubbed in Node) ran the whole level with no errors; a mortal bot wiped in Canal St over and over (Dec 17: with Courage and I Do refilling after a wipe and the train scaled to the party, it finishes the level in 31 min with 19 wipes). Not run: browser screenshots, console
errors, real frame rate.

## Notes

- Deployed build: GitHub Pages from the `gh-pages` branch (built site only).
- Dec 16, 2026: NET's public anchor (anchor.ai2070.net) answered "deployment not found", so co-op can't connect through it at the moment.
  Co-op is Milestone 3; the host's snapshot was measured at 2.3 KB with 60 hotdogs and 6.7 KB with 250 (NET frame limit 8 KB).
  16 players will need NET's binary codec.
