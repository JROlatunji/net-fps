# Til Death Do Us Part-y: design

Dec 16, 2026 · for the Groom (Jamal)

This is the current design document. It **supersedes `INSTRUCTIONS.md` wherever they differ**. `INSTRUCTIONS.md` stays in the repo unchanged, as the record of the first brief (Dec 13, 2026). This file folds in every decision the Groom has made since: in the chat, in `HANDOFF.md`, in `PROGRESS.md` and in the git log.

The biggest change: **the visual style is open.** The first brief fixed a PS1 look. That is no longer settled, and every rule that depended on it has been taken out. See [Visual style: open](#visual-style-open). Until the Groom picks a direction, the build keeps the PS1 look as a placeholder.

Read this whole file before doing anything. Part 1 is how to build; Part 2 is the game. If they conflict, or anything is unclear, ask the Groom; don't guess.

---

# Part 1: How to build

You're building "Til Death Do Us Part-y", a co-op horde drinking game for the Groom's bachelor party on **February 14, 2027**.

**Getting started:**
- The repo is `jrolatunji/net-fps`, the Groom's fork of net-fps. If it isn't in the session, attach it.
- If GitHub refuses a clone or a push, tell the Groom straight away and stop.
- Read `PROGRESS.md` (where things live, every approved number) and `HANDOFF.md` (the last session's state) before you start.

## The rule that matters most: build on net-fps

net-fps is a three.js browser FPS with peer-to-peer co-op over NET (WebRTC, one browser hosts). It was chosen so you would not write a game engine. Every feature goes into net-fps's existing files, or into a module those files import.

| File | What it is | What happens to it |
| --- | --- | --- |
| `js/main.js` | entry point, game states, pointer lock | extend |
| `js/game.js` | scene, camera, controls, the Groom's kit, horde rendering | extended; net-fps's rifle and targets were swapped out (M1) |
| `js/sim.js` | the shared world: players, horde, combat, director, snapshots | extended; the arena was swapped for Level 1 |
| `js/net.js` | lobbies, host/join, netcode | keep; extend for horde snapshots (M3) |
| `js/ui.js`, `js/servers.js`, `index.html`, `css/style.css` | menus, server browser, HUD markup | keep and extend |
| `js/hud.js`, `js/audio.js`, `js/toast.js`, `js/netdebug.js` | HUD, sounds, toasts, the F4 debug panel | keep and extend |
| `scripts/build.mjs`, `scripts/dev.mjs` | build and dev server | keep (a small change for an `audio/` folder is approved) |

**Modules added so far (approved):**

| Module | Imported by | What |
| --- | --- | --- |
| `js/level1.js` | sim, nav, director, scenery | Level 1 as data: boxes, floors, stages, checkpoints, spawns, the cart path, the train, the boss arena |
| `js/geo.js` | sim | collision over the level's boxes, with gates that open and close |
| `js/nav.js` | horde, bot | walk graph and flow fields, so hotdogs use stairs, floors and manholes |
| `js/horde.js` | sim | every hotdog kind, attack slots, the spawner |
| `js/specials.js` | sim | Lasso, Wiener Dog, Bomber, Sniper, Sizzle, the Chili Dogfather |
| `js/director.js` | sim | stages, objectives, peaks and lulls, the cart, taxis, train, ferry, boss, checkpoints |
| `js/combat.js` | sim | the Groom's kit, escapes, Liquid Courage, I Do |
| `js/drinks.js`, `js/grace.js` | sim, director | drink calls; Grace's lines (all DRAFT) |
| `js/scenery.js`, `js/models.js`, `js/cutscene.js` | game | drawing the level, models and textures, the intro camera |
| `js/ps1.js` | game | the PS1 look: **placeholder until the visual style is chosen** |
| `js/touch.js` | game | phone controls |
| `js/bot.js` | game, scripts | the test bot (`?bot=1`) and bot teammates (pause menu, `BotTeam`), testing only |

## Hard rules

1. **No parallel game.**
   - No second entry point, second page, or folder of replacement systems (no `js/l1/`, `js/newgame/` or similar).
   - Never rename, move or replace `index.html`, and never move net-fps's menus to another page.
2. **New files only as modules that existing files import.** Each new module needs the Groom's OK first.
3. **Ask the Groom before deleting or rewriting more than about a third of any existing file.** Swapping net-fps's arena, rifle and targets, and the `game.js` rewrite, are already approved.
4. **Single player is net-fps's solo mode, on the same code path a co-op host runs.**
   - Hotdogs live in the shared sim, so adding players later is wiring, not a rewrite.
   - If something can't go through that path, stop and say why before working around it.
5. **Ask before every design decision this document doesn't settle.** Examples: boss moves, solo adaptations, numbers that aren't here, and anything about the look. Give the options and wait; never invent one and report it afterwards. (For Milestone 2 only, the Groom said "use Claude's pick for all remaining questions"; those picks are recorded below. Ask again from Milestone 3 on.)
6. **Git:**
   - Work on a `claude/<topic>` branch. Never touch `master`.
   - Commit at the end of each milestone. Push only after the Groom says the milestone is OK.
   - The built site to `gh-pages` at each checkpoint is the approved exception, so he can playtest.
   - For Milestone 2 the Groom gave the push in advance ("you have permission to build milestone 2 and push to the git after building it").
   - If a hook or tool says to push before then, tell the Groom instead.
7. **Stop at every checkpoint and wait for the Groom.** He playtests each milestone.
8. **Wording:** never call anything fun; the Groom decides that. Bots are only for testing.
9. **Code:** keep it modular, with a short comment at the top of each file and on anything non-obvious, so a smaller local model can help later. Keep `PROGRESS.md` short and current.
10. **Every piece of on-screen text must fight for its existence** (the Groom, Dec 22). Cut anything the player can already see or hear, never say one thing twice, and keep Grace's lines short: they're subtitles too.

## Testing

Test everything yourself before each checkpoint:
- headless runs with Playwright, screenshots and console errors
- frame rate with 250 hotdogs
- a test bot playing through (`npm run test:sim`: the sim with 250 hotdogs, and the bot playing Level 1)

Environment notes:
- Playwright is installed globally. Run scripts with `NODE_PATH=/opt/node22/lib/node_modules` and use `createRequire`.
- Chromium flags for WebGL: `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader`.
- Some cloud machines block the Chromium download on purpose. Don't work around that: say at the checkpoint which checks didn't run.
- `npm start -- --local-anchor` runs net-fps's local NET anchor for co-op tests. `?cp=N` starts solo at checkpoint N; `?horde=250` is the stress horde.

**Deploy:** GitHub Pages, from the `gh-pages` branch (built site only), at https://jrolatunji.github.io/net-fps/. Build, copy `dist/` into a clone of `gh-pages`, add `.nojekyll`, push. (The first brief said Vercel; there is no Vercel account.) Each milestone ends with a deploy and a link for the Groom.

## Working method (from GAME.md)

`docs/GAME.md` is a game-dev working brief by PJ Accetturo that the Groom added on Dec 17, 2026. It's reference material: where it and this file differ, this file wins (for example, GAME.md says "no public deployment", but the gh-pages deploy at each checkpoint is the Groom's approved exception). The parts that apply to this game:

- **Each pass starts from play.** Find the first thing that feels wrong when playing, show its cause, try the cheapest fix, then test it twice: the intended route, then a deliberately wrong one from the same start (`?cp=N`). Change one cause per pass.
- **Diagnose by symptom** before adding or replacing assets: GAME.md's table maps what you notice to what to inspect. The rows that fit here so far: "the hero slides" (feet against ground speed), "everything feels weightless" (the frame before, during and after a hit), "the player misses an exit" (Level 1's route), "movement stutters" (profile the same route twice) and "fails on another machine" (open the gh-pages build, not the dev server).
- **Spend $0 on generation.** fal (or any paid service) only after the Groom names a price ceiling, the service and the inputs; give him the endpoint, the worst-case price and the shot that would decide whether to keep the result. Never put a key in the repo or the build.
- **Keep the last playable version.** `master` stays untouched, each deploy is a commit on `gh-pages`, and experiments go on a `claude/` branch.
- **After two attempts that fail the same way, stop.** Keep the last good build launchable, isolate the smallest broken case and report it.
- **Say what actually ran, and label it.** Node runs of the sim or of `game.js` with the browser stubbed are "scripted inputs, no browser". Only the Groom's own play is "live input". Frame rate claims need the target device (his phone): median and 95th-percentile frame times over the same route, plus the worst hitch.
- **Every report** leads with the link and one line of controls, then what was verified, what wasn't, any money spent, and the next test.
- **The door exercise** maps onto the safe-room doors (`ROOMS` in `js/level1.js`): one press opens or seals, the gate blocks when shut, and the seal sound plays once.
- **Doesn't apply (yet):** the Unreal notes, the city generator (Level 1 is hand-authored data) and the first-hour plan for an empty project. The ferry wave-fitting test may help if the ferry section ever rocks on water.
- **Five lines, drafted for the weapon-pick test (Dec 17, not approved):** fantasy: grab a wedding prop from the cooler, sip for it, fight with it. Decision: confetti cannon or bouquet, and the street or the roofs to the bodega. Signal: the prop in your hand and its name on the HUD, the drink banner naming the pick, green neon along the roof route. Recovery: a wipe puts you back in the apartment, where both props are, so you can pick again and take either route. Proof: the same seed played four ways (street or roofs, confetti or bouquet), comparing time to the breaker, damage taken and wipes.

### Passes so far

- **Dec 21, 2026, the old controls are gone on a laptop too, and the room code is in the pause menu.** The Groom: "I tried play testing on PC and all the old controls are there such as blocking and saying I do. Remove them (I already asked you to remove them)". The phone's buttons were already down to Attack, Special, Jump and pause, but the keyboard still had right click to block, right + left click to push, C for Liquid Courage and Q for I Do, and the game still ran them. All four are out of the input (`game.js sampleInput`, `touch.js`), the sim (`combat.js`: no blocking, pushes, Liquid Courage's double damage and speed, or I Do's blast; the Wiener Dog's pounce can't be blocked away), the HUD (the C and Q tags, "right click to block"), Grace's lines (start2 no longer says right click blocks; the blocking tip is gone), the Controls screen and the hidden phone buttons. What's left: move, look, light and heavy, R for the special, E to interact or escape, skip the intro, sprint, jump, pause, F4. The test bot fights without them: heavies into a crowd, circling a Corn Dog Shieldbearer, stepping back from the boss's ladle. A Shieldbearer's shield now drops only to the Groom's or Best Man's cork pop (and the Venue Manager's hits); other guests have to get round it. Also, his ask the same evening: the pause menu shows the room code big (`main.js showRoomCode`), for the host with "friends type this to join", and for a guest who joined by code; a game from the server browser has none.

- **Dec 20, 2026, Grace on the phone.** The Groom sent a HUD concept (a call from Grace in the top right corner, a waveform while she talks, her line at the bottom as "GRACE (VIA CELL)") and her six-mood emotion sheet, and asked for the art as it is, not a 3D model of her. The six portraits are cut straight from the sheet, without its text or badges (`images/grace/`: calm, panicked, determined, angry, shocked, relieved). Each line in `js/grace.js` now carries a mood, and `hud.js grace()` opens the call with that portrait: a small panel top right under the hotdog count (Call: Grace (Wife), signal, the sheet's comms tag, a call clock, her face, a waveform) with the line as a subtitle; on a phone, or a small or upright window, the same panel smaller, under the phone's meter and below the objective. Her portraits show mirrored, so she faces in toward the middle of the screen (the Groom picked the panel over a strip under the objective, and asked for her to speak toward the left, Dec 20; the files stay as cut). It's up only while she talks (about 2.5 to 5 s), fades out, never shows two calls (a line that comes mid-sentence waits; panicked or shocked lines cut in) and takes no input. The director fires a line at every objective (the detours too: breaker, market-roof giant, lift, train cab, engines, horn, north stair), when one is done, on a horde (at most every 90 s), the last one standing, a wipe and the cake lost; the lines are host events, so everyone in co-op gets the same call. Her voice: the Groom asked to have Grace record her lines, so a recording at `audio/grace/<line id>.mp3` (or .m4a, .wav) plays with its line and the call stays up until she's done; a line with none stays silent (the build lists them in voices.json, `js/audio.js voice()`). The recording script, made from `js/grace.js` so the words match: `/mnt/project-files/grace/grace-recording-script.md` and `grace-lines.csv` (`make-script.mjs` remakes them). The spoken lines name no keys (the HUD prompts do). The Groom also asked for Grace to explain the game better: each guest hears how their own special works in the apartment (`START2`), and 12 tips (`TIPS`: the cake only moves with someone next to it, hotdogs on the cake, detours, blocking, a special charged, champagne bursting past ten, being lassoed, a teammate down, you down, checkpoints, safe rooms, bot teammates in solo) come once a game, the first time each comes up, to that player only. Checked headless: the bot play-through hears every stage's line (`/mnt/project-files/grace/say-probe.mjs`), both guests in a co-op room get the same lines (`coop-call-test.mjs`), and the call's queueing, hang-up and compact switch run against a stand-in page (`hud-call-test.mjs`). The look is checked only as a mock-up drawn from the CSS over a game frame (`call-frame.py`: grace-call-desktop.png, grace-call-phone.png), since the browser here has no WebGL; not seen on a phone. On a phone held upright the game shows its rotate screen, so the call only needs to fit sideways.
- **Dec 20, 2026, bot teammates for playtesting co-op.** The Groom asked for bot teammates. In a game you host (solo, or Host a game by room code), the pause menu has Bot teammates: "+ Add a bot as…" picks a guest, tapping a bot's name removes it. Up to 7 bots (8 players with you; the game takes 16, so a room with 7 bots takes 8 guests). They're kept with the settings and join your next hosted game too. Each is the test bot playing that guest as an extra player in the host's world (`BotTeam` in `js/bot.js`): it works the objective, fights, uses its guest's special (R) once charged, revives anyone down within 25 m, stays within about 12 m of you, and steps off teammates on its spot. Their figures are drawn like a guest's, and guests in the room see them. Not in the NET server browser (`?net=1`). Bots are for testing only, against "they never carry a fight": they do fight, so a run with bots isn't a difficulty test. Scripted inputs, no browser: the test bot plus 3 bots (Best Man, Maid, Photographer) went from the start to the ferry in 10 min with 1 wipe; with you standing still from checkpoint 2, 3 bots got 352 kills in 3 min and got you up 9 times; bots cost about 0.03 ms a bot a step. Not tried on a phone.
- **Dec 17, 2026, hotdogs hit about five times a second in a crowd.** The Groom: "the enemy behaviour of the hotdogs is not fun". Measured with `/mnt/project-files/horde/fight.mjs` (a scripted player who sees only what's on screen, turns at a human pace, blocks a wind-up it has seen for 0.25 s and taps lights; 30 hotdogs, 3 seeds; scripted inputs, no browser). Cause: an attack slot (`SLOTS`, 3 per player) was freed the moment the blow landed, so a hotdog waiting beside you stepped straight in. A crowd landed a hit every 0.13 to 0.23 s (about 275 a minute, against "about 1 hit every 1.2 s" each with 3 at once), so blocking and hitting first stopped mattering; about half the wind-ups started out of view, with no sound; and a third to a half of the hotdogs next to you stood still (this file says "the rest circle"). Fix (`js/horde.js`): a hotdog keeps its slot through its whole swing, wind-up and recovery. After: about 115 hits a minute, 0.37 s apart, damage 1500 to 640 a minute. Bot play-throughs (seeds 7 to 12): finished 4 of 6 before and after. **Not approved, off unless the link has `?readable=1`:** hotdogs waiting for a slot circle round you at a shamble, at most one of the three swings from out of view (more than 50° off where you look), and a hotdog within 4 m winding up is heard, from its side, louder when it's out of view (`FLANK`, `VIEW`, `audio.js windup`). With it: hotdogs standing still next to you 44% to 20%, wind-ups started in view 42% to 55%; the bot finished 6 of 6 (15 to 18 wipes). Not heard or seen in a browser.
- **Dec 17, 2026, the start: an empty yard out the back.** The Groom: "Why is there still a back room with nothing in it?" The old lobby's back door was an open doorway in the apartment's back wall onto a fenced, empty yard, kept only as a spawn for hotdogs that follow you up the stairs on the roof route. The doorway is walled up, so the apartment has one way out, the front door, and that spawn moved to the foot of the stairs, behind the apartment's stairwell door (`js/level1.js`). Scripted inputs, no browser: the intro numbers are unchanged; the roofs route still passes with both props (the bouquet wiped once per seed, as it did before).
- **Dec 17, 2026, the intro: no stairs before it.** The Groom: "I don't like having to go up or down stairs either at the introduction it's confusing". His call: the apartment moves to the ground floor. It is now the walk-up's ground floor west of the stairwell (x -7.7..3.8), with the cooler and both props in it, and you walk straight out the front door to the cart (`js/level1.js`, `Y1 = 0`). The old lobby is gone: checkpoints 0 and 1 are the same room (0 at the start, 1 after a wipe on the block), sharing the front door's gate; the mailbox props went with the lobby. The apartment's stairwell door is shut until the intro is over and open from the block on, for the roof route (`js/director.js`, `STAIRS_SHUT`). Same numbers as the pass below (scripted inputs, no browser): the cart in sight 100% of the intro, the risen hotdogs 47 to 91% of their frames; waiting inside for 60 s starts nothing; the street and roofs routes pass from both checkpoints with both props.
- **Dec 17, 2026, the intro: the things it's about happened out of sight.** The Groom: "the introduction is very bad". Measured with `/mnt/project-files/intro/intro-probe.mjs` (scripted inputs, no browser), two causes. The intro started while you were still inside the lobby, 4.4 m from the cart but with the wall between you (so the cart guy asked "The usual?" through a wall, and Grace's "There he is" never showed). And the police barriers across the street were 2.6 m tall, a wall above eye height between the cart and the manholes, so the hotdogs Grace says are "coming up out of the manholes" were in sight in only 1 to 10% of their frames. Fix: the intro starts once everyone is out on the sidewalk by the cart, 3 s after "There he is" (`js/director.js`, `OUT_FRONT`, `WALK1_READ`); the barriers are 1.4 m, under eye height and over a hotdog's 1.3 m climb, so you see them come up and pile against the barriers, and they still can't get over (`js/level1.js`); the cart guy vaults the barriers when he runs (`js/scenery.js`); "You went out for ONE hotdog" gets its full 3 s. After: the cart in sight 100% of the intro, the risen hotdogs 46 to 91% of their frames. Wrong ways: waiting inside the lobby no longer starts it; you can jump the 1.4 m barriers into the street during the intro and fight there (a wipe goes back to the lobby). Not seen in a browser: how dark it is after the power cut.
- **Dec 17, 2026, the weapon-pick and two-route test (the Groom's "Build the test").** Safe rooms stay; inside, a prop replaces the cork gun for a sip: the confetti cannon (a short cone, 4 charges that reload) or the bouquet (thrown out in a line, hits on the way out and back). The walk-up and block now fork after the lobby: the street as before, or up the stairs, over the roof and three neighbours' roofs (a plank, rooftop clutter leaving one lane, two waves of hotdogs climbing up) and down a fire escape to the bodega's back. Bot runs, 3 seeds each, from the apartment: the street was quicker and cheaper either way; on the roofs the confetti took much less damage than the bouquet (99 vs 143 average), on the street the bouquet took a little less (71 vs 83). Code: `js/loadout.js`, `js/level1.js` (roof route), `js/director.js` (roof spawns and waves), `js/bot.js` (`?pick=`, `?route=`). Not yet played in a browser.

- **Dec 17, 2026, hotdogs' feet slid.** Symptom: "the hero slides". The rigged hotdogs played their walk clip at a fixed pace per state (1.35x chasing, 0.75x shambling), whatever their real speed, so a Frank's feet moved at about a sixth of its 6 m/s chase, Foot-longs pumped their legs at a sprint while shambling at 1.2 m/s, and a hotdog held back from a full set of attack slots walked on the spot. Fix (`js/game.js`, `GAIT` and `walkGait`): each kind's walk clip is measured once (ground its planted foot covers per second); the clip then runs at the dog's actual drawn ground speed, capped at 3 leg cycles a second, past which the stride widens up to 2x (thighs at most 0.9 rad); under 0.3 m/s it plays idle. Measured with `/mnt/project-files/gait/gait-test.mjs` over three 5-minute bot runs: average foot slip went from 60 to 93% (every kind) down to 2 to 14% for Franks, Foot-longs, Bruisers, Lassos, Bombers on the move and the Dogfather, and walking on the spot (up to 80% of the boss fight's Bomber and Dogfather frames) went to 0 to 3%. Corn Dogs (about 33%) and Wiener Dogs (about 45%) still slide when running, because their short, quick clips hit the caps. Not yet seen in a browser.
- **Dec 17, 2026, Corn Dogs and Wiener Dogs still skated; backing off moonwalked.** Cause: their quick clips hit the leg-speed cap, and a hotdog shoved backwards walked its clip forwards. Fix (`GAIT`, `GAIT_KIND`): strides may widen to 3x (Wiener Dogs: 4 leg cycles a second, thighs to 1.05 rad), and a dog moving backwards runs its walk clip backwards. Corn Dog slip 34% to 5%, Wiener Dog 48% to about 27% (still the worst; its tiny legs can't reach further without looking wrong).
- **Dec 17, 2026, hotdog swings landed late or early.** Cause: the attack clip ran at its own pace while the hit lands at the end of the wind-up, so a Frank's fist was 0.16 s short of its punch when you were hurt, a Bruiser's slam 0.44 s. Fix (`HIT_AT`): during the wind-up the clip is paced so its blow lands on the hit, for the Frank, Foot-long, Bruiser and Corn Dog. Measured with `swing-test.mjs`: all four now land on the hit.
- **Dec 17, 2026, teammates' feet skated and they moonwalked.** Cause: a teammate's legs ran at a fixed step rate for any speed, and backing up walked forwards. Fix (`PC_HIP`, `STEP_MAX`, `updateRemotePlayers`): strides are paced to the ground they cover, and backing up walks backwards. Slip while blocking 37% to 1%, jogging 42% to 0%, sprinting 21% to 3% (`teammate-test.mjs`).
- **Dec 17, 2026, the crowd round you shook and its legs flickered.** Cause: a chasing hotdog walked into the one ahead and was pushed back every tick, so about half its moves reversed and its walk clip flipped forward, back and idle 8 times a second. Fix (`js/horde.js`, `CROWD`; separation push 0.5 to 0.35; `GAIT.HOLD`): a hotdog eases off by how far the crowd shoved it last tick, and a drawn hotdog keeps its step for 0.35 s. With 120 hotdogs round a blocking player (`crowd-jitter-test.mjs`): reversals 48% to 34%, back-and-forth turns 8.6 to 3.8 a second, overlap 19 to 16 cm, clip changes 8.3 to 2.0 a second. The bot play-through is the same before and after. These are sim numbers, not Groom-approved.
- **Dec 17, 2026, the bot lost at the canal over and over.** Not a snag: after a wipe the retry started with Liquid Courage and I Do still used, so every retry was harder than the first (the same run got the cart 75% of the way first, 53 to 69% after). The Groom's call, Dec 17: both refill after a wipe (`restartAtCheckpoint` in `js/sim.js`). The bot now gets through the canal on its fourth try and reaches the subway.
- **Dec 17, 2026, the solo bot then lost in the train over and over.** About 30 hotdogs were left from the hold and 25 more waited in the cars, whatever the group's size. The Groom's call, Dec 17: the hotdogs in the cars scale with the party like the rest of the horde (`party()`: 13 solo, 18 for two, 21 for three, 25 for four, up to 30 for six or more). The solo bot now gets through the train on its fourth try and finishes the whole level for the first time (31 minutes, 19 wipes). Three bots get through the train on the first try, in 17 s rather than 24 s.
- **Dec 19, 2026, the Sauerkraut Bomber, and what the game no longer uses taken out.** The Groom sent Sauerkraut-Bomber.zip (`models/roster/SauerkrautBomber.glb`) for the bomber, and: "Remove assets that aren't actually in the game anymore like the footlong". The bomber walks on its Walk, paced to its feet; when it goes off, its Burst is paced so the cloud leaves on the sim's burst (0.75 s into the clip), and the rest of the Burst plays where it stood, then it's gone. Swell isn't used (the sim has no swelling stage). Not changed: the sheet's 2.5 m/s against the game's 4. Removed: the old hotdog and player figures (`js/hdmodels.js`, `js/pcmodels.js`, the bake helper and box styles in `js/models.js`), the Foot-long, Sniper and Sizzle (their kinds, rules, spawns, the Sniper's lasers and perches, Sizzle's fire, Grace's lines about them; `KINDS` keeps 1, 7 and 8 empty so the other numbers stay), and the old box cart and cart guy. With no fallback left, a roster model that fails to load is simply not drawn. The practice dummy keeps its box. Bot play-throughs, seeds 7 to 9: all three reach the hold (39 to 43 wipes, 24 to 34 bomber bursts), as before; with nothing able to down it the bot finishes in 7:51. Checked headless (`cast-test.mjs`, `lineup.mjs`), not on a phone.
- **Dec 19, 2026, the Walk-Up's cart guy and cart.** The Groom: "Replace the hotdog man and cart" (The-Walk-Up.zip: `models/roster/CartGuy.glb`, `HotdogCart.glb`). The cart guy stands beside his cart out front, both facing the street you walk up from, as the models' notes place them; on the intro's own beats (`js/director.js`, unchanged) he plays TheUsual from its start ("The usual?" at 0.4 s), Startle when the cart starts shaking (2.2 s), and walks off up the street at 4.8 s, his Walk paced to 5 m/s, still vaulting the barriers. The cart shakes from 2.2 s and plays Outbreak from 4.2 s, so its green band lights as the first hotdog climbs out (4.6 s), then stays green. The same cart is the one you escort, its Escort clip's wheels paced to its speed (pi m per 2 s cycle), Idle when it stops, tinted red as it's chewed (`js/scenery.js`). The old box figures stay as the fallback. Checked headless (frames from the game's renderer through the intro, the escort's facing against its motion), not on a phone.
- **Dec 19, 2026, Bruisers cut to 1 in 16, the Sniper's place to the Lasso, Sizzle gone.** The Groom picked 1 in 16 Bruisers (from a quarter): `HEAVY_SHARE`, the train's cars and the menu crowd. "Sniper swapped for lasso and the lasso does lasso. Remove sizzle": the canal's and the ferry's special turns that were the Sniper's go to the Link Lasso, which does its own cast and reel; the Dogfather no longer brings two Sizzles at half health (nor Grace's line about them). Nothing spawns the Sniper or Sizzle now; their rules stay in `js/specials.js`, unused. Bot play-throughs, seeds 7 to 9: all three reach the hold (39 to 43 wipes); with nothing able to down it the bot finishes the level in 7:51.
- **Dec 19, 2026, Bruisers in place of Foot-longs.** The Groom: "Footlongs can be replaced with bruisers" (the Wedding Roster has no Foot-long). Every Foot-long spawn is now a Bratwurst Bruiser: a quarter of the generic horde from the block on (`HEAVIES`, `HEAVY_SHARE` in `js/director.js`), one in six of the hotdogs waiting in the train, a fifth of the menu's crowd; the rush alert says Bruisers. The Foot-long stays defined in `KINDS` but nothing spawns it. Bot play-throughs, seeds 7 to 9 (`npm run test:sim`): before, 2 of 3 finished the level (5, 28 and 9 wipes); after, none got past the canal or the hold (66 to 77 wipes). With a Bruiser share of 6% instead of 25% the bot reached the hold (40 to 45 wipes); with none at all, the hold (26 to 27). Not played by a person.
- **Dec 19, 2026, the Groom's bubbles and cork pop, and his first-person arm.** The Groom: "The gameplay for the groom is: hit the bottle against enemies to build up bubbles, then pop the cork for a shotgun like effect. Use these models and animations" (Last-Call-First-Person.zip: `models/roster/FirstPerson.glb`, his right arm, champagne bottle and brass cork gun, with Idle, BottleAttack, CorkSpray and PopGun). Playing as Jamal the Groom only (the sim now knows each player's character; everyone else keeps the kit as it was): every hotdog his bottle hits adds bubbles (a light 1, a heavy 2, up to 10, shown as the HUD's pips). R pops the cork once there are 3 or more: a spray of champagne out to 8 m in a 60° cone, up to 8 hotdogs, 30 + 15 a bubble each (180 with all 10, half that at 8 m), staggered and thrown back; all the bubbles go. With fewer, R fires one cork from his cork gun without putting the bottle away (6 corks, crates refill them), or swaps to a picked prop. Shields still block a pop from the front. **TEST numbers (`FIZZ` in `js/combat.js`), not yet approved.** His first-person view is the new arm (`FP_MOVES` in `js/game.js`), each clip paced so its moment lands on the sim's (the bottle's sweep on the hit, the cork leaving on the pop, the gun's shot on the shot), drawn with its own camera (near 5 mm, 62°) as its notes ask; blocking raises the arm (no clip for it). The phone's Swap button reads Pop or Cork for him. Teammates still see his third-person figure use the Best Man's borrowed swing and cork shot. Checked headless (`/mnt/project-files/roster/groom-kit-test.mjs`, `lineup.mjs --fp`), not on a phone.
- **Dec 19, 2026, the Wedding Roster models.** The Groom sent Wedding-Roster.zip: "Replace game models and animations with these". Thirteen rigged, animated glTF models (`models/roster/*.glb`, loaded by `js/cast.js`; the .blend sources, atlases and viewer weren't added). The Frank, Bratwurst Bruiser, Corn Dog Shieldbearer, Link Lasso, Wiener Dog and Dog Father replace their hotdog figures, skinned on the GPU in one draw call per kind (`CAST_DOGS` in `js/game.js`): walk clips paced to their feet, wind-ups paced so the blow lands on the sim's hit, the Lasso's Windup and cast, the Wiener's leap and pin, the Corn Dog's Block when a hit clangs off its shield, the Dog Father's ShotCall when he calls for backup. The roster has no death clips, so a killed one topples over. The Dog Father is drawn at the old 3.8 m, not his model's 6 m, to match where he's hit. The seven playable characters replace the teammates' figures in co-op, each of the game's moves playing that character's closest clip (`CAST_MOVES`); the Groom borrows the Best Man's bottle swing and cork shot (same rig). The Foot-long, Bomber, Sniper, Sizzle and the dummy keep their old figures (none in the roster), and so does everything if the models don't load. Not changed: the sheet's speeds and health where they differ from `KINDS` (Frank 1.2 to 5.5 m/s vs 6, Lasso 5.5 vs 4.5, Wiener 6.5 vs 8, Dog Father 3000 solo / 6000 co-op HP vs 6000, 80 a hit vs 20 to 80 by move) and the players' (everyone has the Groom's 150 HP and `PLAYER`'s 5.5 m/s; the sheet has 100 to 170 HP and 4.6 to 5.6 m/s). Unused clips: Toast, The Speech, Canapé Round. Checked headless (`/mnt/project-files/roster/cast-test.mjs`, `lineup.mjs`: real frames from the game's renderer), not on a phone.
- **Dec 19, 2026, midnight neon taken back out.** The Groom, after playing it: "Revert back this is terrible". Commit 6f96807 (Level 1 in midnight neon, Dec 18) is reverted, so the level is back to the PS1 placeholder; the Dec 17 camera, light and sound pass stays. The visual style is open again. The neon work is still in git history at 6f96807.

## Order of work

- [x] **Checkpoint 0:** the reuse map and design questions.
- [x] **Milestone 1, solo combat:** the test street, Franks and Foot-longs, the Groom's kit. Approved Dec 16, 2026.
- [x] **Phone controls:** moved ahead of Milestone 2 by the Groom. Approved with Milestone 1.
- [ ] **Milestone 2, the rest of Level 1 solo:** the whole route, the full roster, the director, drink calls, Grace, checkpoints, the intro. Built Dec 16 and in the Groom's playtest. Being reworked now: the played intro at the cart, safe house to safe house, no hotdog figures indoors (see Level 1).
- [ ] **Visual style:** settle the direction with the Groom (see below). It can run alongside Milestone 3.
- [ ] **Milestone 3, co-op with the horde:** host plus 15 players in a star, the horde in net-fps's snapshots, tested with 16 headless browsers and 250 hotdogs. Snapshots measured 2.9 KB (60 hotdogs) and 7.3 KB (250) as JSON against NET's 8 KB frame, so 16 players will need NET's binary codec and interest management.
- [ ] **After that,** confirm the order with the Groom: selfies and classes, then the other levels.

---

# Part 2: The game

## Overview

Til Death Do Us Part-y is a drinking game first: a chaotic co-op horde game in low-poly 3D, played in the browser by the Groom and up to 15 friends, once, live, at the bachelor party on February 14, 2027.

- **Drinking:** the game tells people when to drink. Deaths, friendly fire, failed objectives and the end-of-level awards all hand out drinks, and drinking gives you an in-game power-up.
- **Format:** six objective-driven levels against hordes of hundreds, played one or two levels at a time across the night. Level 1 runs about 20–25 minutes (3–5 minutes a section).
- **Players:** the Groom plus about 15 friends in one room. Some will be drinking and many don't play games.
- **Hook:** each chapter is a real moment from the Groom's life. Every character wears a player's own selfie as its face.
- **Success looks like:** the room yelling at each other, screenshots of friends' squashed faces in the group chat the next day, the Groom roasted with affection and Grace coming off as the hero.

## Design pillars

Every feature is tested against these rules, and the first one wins any tie. If it doesn't serve at least one of them, it's cut.

1. **It's a drinking game.** Drinking is built into the rules: the game decides who drinks and when, and drinking makes you stronger. Every mechanic is judged on whether it produces a moment where the room yells "DRINK."
2. **Readable in a loud room.** Whatever the look ends up being, a tipsy player on a phone can tell at a glance what's a hotdog, what's a mate and what the objective is. (The first brief's pillar here was "PS1 low-poly 3D"; the look itself is now open.)
3. **Hordes in the hundreds.** 200–400 enemies on screen at peak. One swing or blast should send dozens flying.
4. **Classes that need each other.** Each class is fine alone but strongest in combos. A team of mixed classes beats a team of one class.
5. **Friends' faces are the joke.** Selfie faces are big, always visible on teammates, and they squash, stretch and ragdoll.
6. **Chaos over skill.** Someone who doesn't game, holding a drink, can still matter. Friendly knockback and slapstick are features.
7. **Every level is an inside joke, and Grace is the hero.** Each level needs a real detail only this group would get. The Groom gets roasted; Grace is never the butt of the joke.
8. **Always an objective.** Every moment the team has one clear goal on screen: escort it, carry it, defend it, reach it or destroy it. Levels are routes from safe house to safe house through goals, never open areas to wander.

## Core gameplay

All players run one co-op mission at a time. They push from safe house to safe house through a horde, finish a chain of objectives, and each level ends in a set-piece finale.

1. **Join (1 min):** scan a QR code, take a selfie, then pick a class and a drink strength (sips or gulps).
2. **The first safe house (2–3 min):** a closed, safe room where everyone walks around before any action. There are training dummies to try attacks on (plain props, never hotdog figures), a cooler to practise a Cheers, and a photo booth that shows your own face in the game (waits for selfies). The level starts when everyone stands in the yellow circle.
3. **The intro, played:** not a cutscene to watch. The squad walks out to the place where the trouble starts, and it starts around them. In Level 1 that's the walk to the regular cart guy's hotdog cart (see Level 1).
4. **Mission:** the route runs from safe house to safe house. Each section has an objective (escort, carry, defend, reach or destroy), and the horde keeps coming the whole time, with surges at each objective.
5. **Finale (1–2 min):** a boss or last stand themed on the level's inside joke.
6. **Results (30 s):** a Cheers break, then silly awards like Most Friendly Fire, Revived the Groom 6 Times or First to Die. Then on to the next level.

**Safe house to safe house** (the Groom, Dec 16). Each section starts in a closed safe room with a door and ends in the next one. Nothing spawns inside a safe room; the next section starts when the team leaves. Each safe room is a checkpoint. In Level 1 there are also checkpoints just before the breaker, the platform hold, the ferry defence and the boss (about 9 in all). Open details are in the questions at the end.

**Players:** up to 16 in one mission, all on one big team with no squads. Enemy count, objective health and boss health scale with player count.

**Squads, later** (the Groom, Dec 20). Squads (condiment-named tables of up to 4, picked on rugs in the apartment, each sent on its own detour) were built and then taken out for now: the first four players all landed in one squad, so a 2-player game showed "Tomato Sauce" for no reason. Co-op is one team again: any player can do a detour (breaker, market-roof Bruiser, lift, train cab, engines, horn, the north stair), the cake waits safe while the team is out, and everyone regroups at the cake. When squads come back:
- Players are split evenly across squads, not the first four into one: 4 players = 4 squads of 1, 8 = 4 squads of 2, 12 = 4 squads of 3, and so on.
- Players choose their own squad.
The old code is in git history (js/squads.js, before this change).

**Solo** (for building and testing): net-fps's solo mode, played as the Groom, on the same sim as co-op.
- Going down in solo is a wipe: back to the last checkpoint.
- Specials that grab or pin you: mash E to escape (6 presses), or kill the special.
- The horde is scaled to one player (peaks of about 60). Hard cap 250.

**Dying (co-op):** a downed player can be revived by anyone. If nobody does, they respawn after 15 seconds at the team's location, so nobody sits out long at a party.

**Controls (laptop):** WASD to move, Shift to sprint, mouse to look, Space to jump, left click to attack (hold for a heavy), R for your special, E to interact, revive or escape a grab (and skip the intro), Esc to pause, F4 for the network panel. Dodge was cut, and so were block, push, Liquid Courage (C) and I Do (Q) (the Groom, Dec 21: the laptop now matches the phone).

**Controls (phones):** most players will be on phones, so touch comes first.
- Landscape only; upright shows "Turn your phone sideways". Fullscreen and landscape lock where the browser allows (Android).
- Twin-stick: the move stick appears under the left thumb, all the way forward is a sprint. Drag on the right half to look (a swipe across the right half turns about 90° at 1.0×; a Settings slider scales it).
- Attack like the mouse: tap for a light, hold 0.6 s for a heavy. Dragging from Attack also turns the view.
- Buttons: Attack, Special, Jump and pause (Use is there only while exploring; otherwise Attack interacts). No Block, Cheers or Skill (cut Dec 21). The HUD moves to the top on phones; switching apps pauses.
- Planned, not built yet: tapping Attack lunges you to the nearest hotdog in a 60° cone within 3 m, and strong aim assist for guns.

## Combat

Fights are first person and melee-first, and built to overwhelm: every two or three minutes the team should be close to wiping, and only teamwork gets them out. The yardstick is Darktide's horde, not a shooting gallery.

**Melee is the main weapon.** Every class carries a melee weapon and a ranged one. Melee never runs out; ammo does. Every hit has weight: hit-stop, knockback and a stagger, with screen shake on heavies and kills bursting into bun, sausage and condiment chunks. Every attack shows on screen even when it misses, the crosshair flashes on a hit and phones vibrate.

**The Groom's kit (approved, Milestone 1).** A champagne bottle and a cork gun.
- The Groom: 150 health, jog 5.5 m/s, sprint 8.5 m/s, jump on Space. No dodge.
- Light: 0.35 s, up to 2 targets, 70°, 2.2 m, 50 damage, stagger 0.4 s and 0.5 m.
- Heavy: fires by itself at a 0.6 s hold, 0.5 s swing, 120°, 2.6 m, 100 damage, stagger 0.8 s and 2 m.
- (Push and block were cut on Dec 21, 2026.)
- Hit-stop 75 ms, on your own screen only.
- Cork gun: 6 corks, 100 damage, 1 a second, R swaps, no reload; a cork crate refills once per checkpoint.

**Enemy roster.** Each special pins, splits up or punishes a team that bunches or wanders off, so mates have to save each other. Cocktail weenies were dropped.

| Enemy | Type | What it does | Numbers (approved) |
| --- | --- | --- | --- |
| Frank | Horde | Shambles until it spots you (15 m), then sprints. Climbs out of manholes, windows and fire escapes | 100 health, hits 8, shamble 1.2 m/s, about 1 hit every 1.2 s, 0.45 s wind-up |
| Foot-long | Horde | Faster, longer reach, comes in packs of five | 150 health, 7 m/s, 1.8 m reach, hits 10 |
| Bratwurst Bruiser | Elite | Armoured bun; slow overhead slam | 400 health, 3 m/s, slam 75 with a 1 s wind-up; two heavies crack the bun, light hits do 25% until then |
| Corn Dog Shieldbearer | Elite | Blocks every hit from the front | 250 health, 5 m/s, hits 12; shield covers the front 120°; a push drops it for 1.5 s |
| Link Lasso | Special | Throws a chain of links, ties you up and drags you away | 120 health, throws from 12 m, drags at 2 m/s; a mate hits the chain, or 6 presses of E in solo |
| Wiener Dog | Special | Pounces and pins you | 80 health, pounces from 8 m, 5 damage a second while pinned; a mate pushes it off, or 6 presses of E in solo |
| Sauerkraut Bomber | Special | Waddles in and bursts into a bubbling acid pool | 100 health; bursts near you or when killed: pool 4 m wide, 6 s, 10 damage a second |
| Mustard Sniper | Special | Sits on rooftops, shows a yellow laser line, then knocks you down | 80 health, 2 s laser, then 40 damage and a 1.5 s knockdown (not a down) |
| Sizzle | Mini-boss | Flaming hotdog that sets the floor alight | 1200 health, fire patches 3 m wide, 5 s, 15 damage a second; only with the boss |
| The Chili Dogfather | Boss | Level 1 boss on Liberty Island | See Level 1 |

**Horde director.** The game paces the fight like Left 4 Dead's AI director, not as fixed waves.
- It builds pressure, peaks, then gives a 20–40 second lull, in cycles of two to three minutes.
- At a peak, a horde of 60–120 arrives from two or three directions at once, never only from in front, plus one or two specials.
- Specials keep coming between peaks: at most 3 at once, 5 with 10 or more players.
- Up to 250 hotdogs on screen. Numbers, specials and elites scale with how many players are in.
- Lulls come before the Cheers breaks, so the drinking happens while nobody is under attack.

**Solo director and tuning** (approved for Milestone 2, partly Claude's picks under the Groom's delegation):
- Peaks of about 60 from 2–3 directions, 15 alive between peaks, 1 special at a time (2 at a peak), 1 elite a peak from the subway on.
- Party size scales the horde (peaks, boss health, summons): 1 player 0.5×, 2 0.7×, 3 0.85×, 4 1×, 5 1.1×, 6+ 1.2×.
- Hits from hotdogs: 0.6× solo, 0.8× for 2, 0.9× for 3, full from 4.
- At most 3 hotdogs wind up on one player at once; the rest circle.
- The cart takes half damage from hotdogs, and 20% of spawns go for it.

**Difficulty target.** Each player gets downed at least once a level. A team wipe sends everyone back to the last checkpoint, and everyone drinks. Bots are only for testing; they never carry a fight.

## Level layout

Every level is a route through a small neighbourhood, never a single road: four to six sections, each from one safe house to the next, with branching paths, at least one interior, some height, and at least one holdout.

- **Safe houses:** each section starts and ends in a closed safe room with a door. They are the checkpoints and the natural place for Cheers breaks.
- **Branching:** each section has a main path plus one or two side routes (alleys, shopfronts you cut through, a fire escape). Side routes hold cork crates, health packs, drink tokens and the odd secret.
- **Interiors:** at least one per level. Tight corridors and stairwells where hordes squeeze in from both ends.
- **Height:** stairs, fire escapes and rooftops. Snipers sit up high and hordes climb up and drop down.
- **Holdouts:** at least one per level: a spot you hold until something happens (power back on, train arrives, cure cooks).
- **Spawns:** hordes come out of side streets, windows and manholes, behind and beside the team, never only from in front, and never inside a safe room.
- **Pace:** each section takes 3–5 minutes with fighting, so a level takes 20–25 minutes.
- **Pickups:** health packs give 50 health, cork crates sit on side routes, and health doesn't regenerate.

## Drinking rules

The game is the referee. It calls drinks out loud and shows them on every screen with the player's face, so nobody has to keep track and everybody sees who owes.

**Drink calls.** Each drink shows up as a banner with the player's face and a sound cue (for now a placeholder face and a whistle). A normal call is a sip of beer. The big moments call a shot: the Groom going down, a boss's signature attack and the finale toast.

| Event | Who drinks | Amount |
| --- | --- | --- |
| You go down | You | Sip |
| You hit a teammate with friendly fire | You, once per level per victim | Sip |
| The Groom goes down | Everyone except the Groom | Shot |
| An objective fails or its timer runs out | The whole team | Sip |
| You're grabbed or pinned by a special | You | Sip |
| You free a grabbed or pinned mate | You hand out a sip | Sip |
| A boss hits you with its signature attack | You | Shot |
| End-of-level awards (Most Friendly Fire, First to Die, Did Nothing) | The award winner | Sip |
| Top damage for the level | Hands out 3 sips to anyone | 3 sips |
| The vows land in the finale | Everyone | Shot |

**In solo** (Milestone 2): you going down is a shot, since you're the Groom; a failed objective, getting grabbed or pinned, and Grace saying "hotdog" are sips; the boss's signature attack is a shot. The token shop, the vote wheel, awards and friendly fire wait for co-op.

**Liquid Courage** (cut Dec 21, 2026, with I Do, block and push: the Groom asked for the old controls to go).

**Cheers breaks.** After every objective there's a 10-second pause where the horde freezes and the whole room drinks together, so nobody dies mid-sip.

**No sober option.** Everyone playing drinks.

**Make the Groom drink.** Friends get two in-game ways to force extra drinks on the Groom, capped at 3 forced drinks per level. Ordinary calls, like going down, don't count toward the cap.
- **Drink Tokens shop.** Players earn tokens in play: 1 for every 10 kills, 2 for a revive and 2 for finishing an objective. Spend 3 tokens to send the Groom a sip or 10 to send a shot. Everyone's screen shows "SENT BY DAVE" with the sender's face. Once the cap is hit, the shop closes for that level.
- **End-of-level vote.** On the results screen everyone votes on a punishment wheel: sip, shot, finish your beer, or give a toast. The Groom spins it, and the result counts toward the cap.
- **The Groom can deflect one per level.** An incoming token drink flashes "INCOMING" for 3 seconds. The first brief deflected it with a dodge, but dodge was cut, so how he deflects is decided in Milestone 3.

**Per-level rules.** Each level adds one twist on top of the base rules.

| Level | Level drink rule |
| --- | --- |
| Hotdog Apocalypse | Hit by chili, or Grace says "hotdog": drink |
| Hēki | The magnet quenches: everyone drinks. Pulled into the magnet: you drink |
| Team Rocket: Reunion Tour | Drink every time the chorus of a band song kicks in |
| Escape from Palmerston North | Blown over by the wind: drink. Trampled by sheep: double |
| The Ex-Files | Every red flag that hits you: drink |
| The Altar | Final toast to Grace and the Groom when the vows land |

**Pacing.** About 15 drink calls per player per hour of play, mostly sips, with no more than 3–5 shots an hour for anyone but the Groom.

## Classes and characters

There are 16 friend classes, wedding and Kiwi themed, in four roles, plus the Groom. Classes in the same role share a base kit and an upgrade tree. Each class has its own outfit, weapon and one signature ability, and one prop you can spot from across the street. Anyone can pick any class at login, so five Bogans is allowed. How the classes look is part of the open visual style; what they wear and carry below is settled.

| Role | Health | Speed | Main attack | Role passive |
| --- | --- | --- | --- | --- |
| Tank | 170 | Slow | Wide melee swing with big knockback | Takes 30% less damage; nearby enemies go for him first, after the Groom |
| Damage | 100 | Fast | Long-range, high single-target damage | Triple damage on stunned or marked enemies |
| Control | 115 | Medium | Mid-range area attack that slows or knocks back | Abilities recharge 25% faster |
| Support | 125 | Medium | Short-range attack | Revives in 1 s instead of 1.5 s; heals friends nearby by 2 health a second |

| Class | Role | Outfit and weapon | Signature ability |
| --- | --- | --- | --- |
| Father of the Bride | Tank | Suit and tie, a giant chequebook used as a shield | Disapproving Glare: freezes every hotdog in front of him for 4 s |
| Tradie | Tank | Hi-vis, stubby shorts, steel-cap boots, sledgehammer | Smoko Barricade: builds a timber wall that holds the horde for 8 s |
| Bogan | Tank | Mullet, singlet, jandals, swings a chilly bin | Ute Burnout: drives through the horde leaving a smoke cloud that slows it. Liquid Courage lasts twice as long for him |
| Jock | Tank | Black rugby jersey, throws rugby balls | Hit-Up: charges in a straight line, launching everything in the way |
| Bushwhacker | Damage | Bush shirt and gumboots, hunting rifle | Pig Dogs: two pig-hunting dogs maul hotdogs for 10 s |
| Photographer | Damage | Vest, camera on a strap, piercing camera shots | Flash: blinds the horde in front and marks enemies for double damage |
| Drunk Uncle | Damage | Loosened tie, throws bottles | Dance Floor: a 5 s spinning flail. Gets 10% stronger per drink taken this level, up to 50% |
| Surfer | Damage | Wetsuit, boogie-board boomerang | Big Wave: a wave washes one lane clear, knocking the horde back 15 m |
| Wedding Planner | Control | Headset and clipboard, throws place cards | Seating Chart: drops three rope pens that trap hotdogs for 6 s |
| Wedding DJ | Control | Headphones and a speaker, bass blasts | Bass Drop: pulls nearby hotdogs into a pile, then launches it |
| Scientist | Control | Lab coat and goggles, tesla gun that chains to 3 targets | Big Magnet: pulls the horde into one pile and holds it for 4 s |
| Farmer | Control | Swanndri and gumboots, throws gumboots | Sheepdog: his dog herds the horde into a pile away from the team |
| Best Man | Support | Rented suit, champagne bottle | The Speech: a cringe stun on enemies in front, plus healing and +25% damage for friends nearby for 8 s |
| Caterer | Support | Chef whites, hot soup grenades | Canapé Round: trays of food that heal everyone in a circle |
| Celebrant | Support | Robes and a ring binder | Speak Now: everything within 10 m freezes for 3 s and friends can't be hurt |
| Fisherman | Support | Oilskin and bucket hat, a net that slows | Reel In: hooks a downed or cornered friend, pulls them over and revives them |

**Upgrades.** After each level, every player picks 1 of 2 upgrades from their role's tree. The Groom can pick from any role.

| After level | Tank | Damage | Control | Support |
| --- | --- | --- | --- | --- |
| 1 | Wider swings, or +25% health | Shots pierce 2 more, or +20% fire rate | Bigger area, or longer stuns | Bigger heals, or faster revives |
| 2 | Swings launch enemies, or take 40% less damage | Ricochet shots, or explosive final shot | Ability recharges 25% faster, or a second charge | Bigger healing aura, or friends deal +15% damage |
| 3 | Taunt shout pulls aggro, or heal on kills | Crits on marked enemies, or longer range | Abilities also damage, or also slow | Revived friends get a shield, or self-revive once |
| 4 | Shrug off one knockdown, or bigger knockback | Double-tap, or reload-free burst | Pulls are stronger, or last longer | Signature ability twice as big, or recharges twice as fast |
| 5 | Signature ability lasts longer, or recharges faster | Signature ability lasts longer, or hits harder | Signature ability lasts longer, or hits harder | Team-wide heal on level start, or a revive aura |
| 6 | Last stand: can't go down for 10 s, once | Final-act damage +50% | Freeze the whole screen for 2 s, once | Revive everyone at once, once |

**The Groom** sits outside the four roles, in a suit and veil. He swings a champagne bottle at anything close and pops champagne corks at anything further away. (His old ability, I Do, was cut on Dec 21, 2026; his special is the cork pop.) The horde targets him first, so everyone has to guard him.

**Selfie faces.** Every character's head wears the player's real face, for everyone to see. At login the player lines the photo up on a guide for eyes, nose and mouth, with zoom and drag, so the features land on the head. Faces squash when hit and wobble when ragdolled. How the face is treated (resolution, colour, how it sits on the head) follows the visual style. Placeholder faces are only for test bots.

**Grace** is the voice of mission control in every level, in the style of Darktide's briefer, and the hero who meets the team at the altar in the finale. Her lines (about 60) will be voiced with Qwen3-TTS voice cloning from a recording of her voice. Until then they're subtitles on a phone call with her portrait for the mood (Dec 20: `images/grace/`, cut from her emotion sheet), and Level 1's 25 or so lines in `js/grace.js` are DRAFT for the Groom and Grace to rewrite. Grace can see the game before the party and help with the jokes.

**The ex** is a fictional villain with an invented name and look. A few general in-jokes the group will get are fine, but no real name, photo or identifying details.

**Tone.** A proper roast: savage about the Groom, kind about Grace and both families. Slapstick and physical comedy come first, and jokes are seen or heard, never read in text boxes. Grace's voiced lines carry the story.

**Camera.** First person, like Darktide: you see your own hands and weapon. Your own face shows in the HUD portrait, the line-up, the photo booth, mirrors, the results screen, and when you go down (the camera swings round to your face). How the camera feels is open (see Visual style).

## Levels

Six levels, each a route through objectives to a finale. The later levels reuse enemies from the earlier ones, and the Altar throws everything at once. Each level needs real details from the Groom, listed in the last column. His details are raw material, not script: they get exaggerated, combined and reshaped into objectives, enemies and jokes, and he approves each level's design.

| # | Level | Objectives | Finale | Horde | Real detail needed |
| --- | --- | --- | --- | --- | --- |
| 1 | **Hotdog Apocalypse** (New York) | Restore power at the bodega → escort your regular cart down Canal Street → hold the subway platform → defend the cart on the Staten Island Ferry while it cooks the cure | The Chili Dogfather on Liberty Island, with Sizzles from home | Franks, Foot-longs and the full roster | Done: moved from New Zealand to Manhattan in 2025 with Grace and Bryce; street-hotdog addict |
| 2 | **Hēki** (Lower Hutt to the ISS) | Keep the magnet cold in the Lower Hutt lab → carry "the egg" to the rocket at Cape Canaveral → hold the line on a spacewalk while the flux pump ramps up | The egg hatches: a magnetic beast that drags players and debris around | Heat gremlins, space junk, stray-field sparks | Done: the Groom was lead thermal and EM design engineer on Hēki |
| 3 | **Team Rocket: Reunion Tour** (a gig) | Carry the gear through the crowd → defend the stage while the set plays → crowd-surf the Groom to the mic | The Sound Guy, who has cranked every amp to 11 | Zombie moshers, crowd surfers, security guards | Band members, songs and the worst gig story |
| 4 | **Escape from Palmerston North** (New Zealand) | Pack the car → escort it through a gale and a sheep stampede → reach the departure gate before boarding closes | A mountain of sheep that merges into one giant sheep | Sheep, tumbleweeds, gusts that blow players around | Why he left and which local landmarks to use |
| 5 | **The Ex-Files** | Get the Groom's stuff back from her place → dodge a storm of red flags → delete the old texts at three terminals | The ex (fictional), who throws red flags and guilt trips | Red flags, exes' exes, passive-aggressive voicemails | General in-jokes the group would get (no real details) |
| 6 | **The Altar** | Find the rings → escort the Groom down the aisle through every enemy so far → hold the line while he says his vows | All the bosses at once, with Grace fighting alongside the team | Everything from levels 1–5 | Venue, wedding date and any vow in-jokes |

### Level 1 in detail: Hotdog Apocalypse

This is the Groom's first year in New York. He's a Kiwi who moved to Manhattan in 2025 with Grace and his best mate Bryce, and fell hard for street hotdogs. The Empire State Building sits on the skyline for the whole level.

**The first safe house: your walk-up on moving day.**
- Moving boxes marked JANDALS, MARMITE and DO NOT OPEN (GRACE) are the training dummies. They are plain moving boxes. **No hotdog figures or hotdog statues indoors**; the zombie hotdogs don't exist yet when the level starts (the Groom, Dec 16).
- A New Zealand flag hangs in the window, a cooler for a practice Cheers, the yellow ready circle. The photo booth waits for selfies.
- Bryce's couch sits on the sidewalk. In co-op Bryce plays himself; in solo he's left out (only his couch).
- Grace welcomes the squad on the radio.

**The intro, played** (the Groom, Dec 16; replaces the first brief's 30 s cutscene and the Milestone 2 window-and-camera-pans intro).
1. Grace, as subtitles: you've had a hotdog every day since we landed, so go get one, and bring Bryce.
2. The squad walks out of the walk-up, at midnight, to the regular cart guy's hotdog cart, to get a hotdog. No window shot and no Liberty Island exposition.
3. The cart guy says "The usual?"
4. Nothing's wrong yet (the Groom, Dec 26: no hotdogs till the cart's been moved). Somebody takes the cart, the barriers go down, and the cart guy walks along with you.
5. **5 m up the street** is when it starts, and it's a cutscene: he opens up, and the hotdogs spill out of him and all round you (`js/spill.js`).
6. A title card, and the first objective.

**The route.** Each section runs from one safe house to the next, 3–5 minutes with fighting.

| Section | Layout | Objective |
| --- | --- | --- |
| 1. The walk-up | Interior: four floors of stairwell and apartments, then out across the roof and down the fire escape | Get out of the building; the first horde pours up the stairs (Franks only) |
| 2. The block | Branching: main street plus two alleys; the bodega and its basement; moving taxis | Restore power at the breaker in the bodega basement (adds Foot-longs, Bombers, Wiener Dogs) |
| 3. Canal Street | Branching: market street, side alleys and a shortcut through a covered market; Mustard Snipers on rooftops | Escort the hotdog cart; hordes flank from the alleys (adds Snipers, Lassos, Shieldbearers) |
| 4. Canal St subway | Interior and holdout: stairs down to the platform | Hold the platform 90 s until the train to South Ferry arrives, then fight through the carriages (adds Bruisers) |
| 5. Staten Island Ferry | Height and holdout: lower deck, upper deck and the cabin | Defend the cart while the cure cooks for 2 minutes; hotdogs climb up the hull (everything) |
| 6. Liberty Island | Boss arena: the plaza, the pedestal stairs and the balcony | Beat the Chili Dogfather |

- **Moving between sections:** only the train to the ferry and the ferry to Liberty Island fade to black; everything else is one continuous walk.
- **The breaker:** hold E for 14 s. Solo surges to 90 alive during the hold, and the rush every 24 s is 20 (co-op as the brief: 70 a rush, more Foot-longs at the surge). When the lights come back, the Empire State Building lights up mustard yellow and ketchup red, and a shockwave clears the block.
- **The cart:** your regular guy's, the last clean one in the city, past knock-off bag and fake-watch stalls; its punch card is one stamp off a free hotdog. It rolls at walking pace while you're within 6 m and stops when you leave it. 1000 health, and hotdogs can wreck it: the objective fails, everyone sips, back to the checkpoint. On the ferry it's the same cart, cooking the cure.
- **The finale:** the Chili Dogfather has swapped the Statue of Liberty's torch for a chili dog. Halfway through, Sizzles that followed the Groom from New Zealand join (2 in co-op, 1 in solo).
- **The Chili Dogfather** (Claude's pick under the Groom's delegation): 6000 health (3000 solo). Ladle swipe 20 up close (0.6 s wind-up, every 2.2 s); ground slam 35 within 7 m with a knockdown (1.2 s wind-up, every 8 s); chili spray of 5 blobs at 12 each (every 20 s); and the signature hot-sauce torch, a 2 s warning ring then 80 within 5 m and a shot (every 25 s). Summons 20 Franks every 30 s (10 solo).

**Kiwi-in-New-York gags:**
- The HUD calls ketchup "tomato sauce", and New Yorkers keep correcting you.
- Jaywalking: crossing against the lights shows a "JAYWALKER" callout.
- Taxis honk at you constantly, and moving taxis on the block send you and hotdogs flying.
- Level drink rule: drink whenever Grace says "hotdog".

### Level 2 in detail: Hēki

This is the Groom's career highlight. He was the lead thermal and electromagnetic design engineer on [Hēki](https://www.wgtn.ac.nz/robinson/research/space-research/applications/heki-mission), Robinson Research Institute's high-temperature superconducting magnet. It's about the size of a small doughnut and launched to the ISS on 15 September 2025. Hēki means "egg" in te reo Māori, and the level is built on that.

| Part | Where | What happens |
| --- | --- | --- |
| First safe house | The lab in Lower Hutt | Bunny suits, test rigs and a cryostat, with the magnet on the bench. |
| Objective 1 | The lab | Keep it cold: heat gremlins swarm the cryostat, and every touch raises the temperature gauge. If it passes the critical temperature, the magnet quenches and the objective fails. |
| Objective 2 | Launch pad, Cape Canaveral | Carry the payload, "the egg", to the rocket through the horde and get it aboard. |
| Objective 3 | Outside the ISS | A zero-gravity spacewalk to the mounting point. Hold the line while the flux pump ramps up the magnet's current, as space junk swarms in. |
| Finale | Outside the ISS | The egg hatches into a magnetic beast whose field drags players and debris around the arena. |

- **Roast the nerd:** only the Groom can run the final thermal and EM checks. The team defends him while he does maths under fire, and the HUD shows his "calculations" as nonsense equations.
- **Level drink rules:** everyone drinks if the magnet quenches, and you drink if you get pulled into the magnet.
- **Jokes must land without lab context:** friends don't know the project team, so no colleagues are named. Every bit of science gets one plain line on screen, like "quench: the magnet stops being super and gets very hot".
- **Te reo names** (Hēki, Kōkako) are used as the mission uses them, and never as the joke.

---

## Visual style: open

**Nothing about the look is decided.** The first brief fixed a PS1 look (about 320×240, vertex wobble, warping textures, fog, gritty realistic characters in the style of 1998 survival-horror games). That is no longer settled, and this section replaces the first brief's Art direction section, its PS1 pillar and its PS1 render rules.

**What the build does meanwhile.** The current build keeps the PS1 look as a placeholder (`js/ps1.js`: drawn 240 pixels tall at the screen's width, dithering, texture warping that fades out up close, Settings toggles for dithering and "PS1 texture wobble"). Models and textures are made in code (`js/models.js`, `js/scenery.js`). Nothing new should be built that only works with the PS1 look until the Groom picks a direction.

### What's undecided

- **Rendering look:** resolution, shading (flat, smooth, cel, textured), lighting, fog, post effects such as outlines, dithering or bloom.
- **Palette:** per level or one for the whole game; how saturated; which accents carry the jokes (mustard and ketchup are content, not a palette decision).
- **Characters:** how realistic or cartoony the friends' bodies are, proportions, how they animate, how readable each class's prop is from across the street.
- **Selfie faces:** how a real photo sits on a head in that look (crushed to low-res, painted over, flat sticker, big-head caricature).
- **Enemies:** how the zombie hotdogs look: cute, gross, or somewhere between; how the specials and the boss stand out from the horde.
- **UI style:** the HUD, the drink banner with a face, title cards, Grace's subtitles, menus, and the TV's Drinks Owed board.
- **Camera feel:** field of view, head bob, screen shake, how the hands and weapon sit in view. (First person is settled.)
- **Art reference:** the first brief's mock-up shows the PS1 look and no longer counts as the reference. A new one is needed once a direction is picked.

### What constrains it

- **30 fps on an ordinary laptop and on phones**, with 250 hotdogs on screen. The host laptop also runs the sim and the networking.
- **three.js in the browser.** No engine change, no install, no server-side rendering.
- **Hordes are instanced meshes.** Each hotdog has to stay cheap (the PS1 budget was 40–150 triangles); hundreds of them must fit. Player characters can cost more, since there are at most 16.
- **Readable in a loud room on a small screen** (pillar 2): hotdogs, mates, specials and the objective tell apart at a glance, also in the dark sections (midnight streets, the subway).
- **Selfie faces must read** on teammates at a distance (pillar 5), whatever the look.
- **No asset pipeline yet.** Everything is made in code today. A look that needs modelled or painted assets needs a plan for who makes them and how they get into the repo, with nine weeks to February 14.
- **No sprites for characters and hotdogs** was part of the PS1 pillar. Whether that still holds is one of the questions below.
- **Original work only.** The look can borrow a genre or a feel, but never recreates a specific existing game's characters, art or look.

### Some directions to choose from

These are starting points to react to, not a pick. Each could also be mixed.

1. **Keep the PS1 look (the placeholder).** Low-res, wobble, fog, gritty people with real faces fighting hotdogs, played straight. It's built and cheap, and the fog hides the far horde. On the other hand, low resolution makes small enemies hard to read on a phone, and the warping already caused one playtest glitch.
2. **Bright flat-shaded cartoon.** Clean low-poly shapes, flat colours, chunky proportions, big heads that make selfie faces the biggest thing on screen. Cheap to draw and easy to read on phones; the comedy comes from the slapstick rather than the contrast.
3. **Comic-book ink.** Cel shading with thick outlines, halftone shadows, and hits and drink calls drawn as comic-panel words (SPLAT, DRINK!). Selfie faces sit inside the ink like photo cut-outs. Outlines cost a little more to draw, and the style carries most of the UI with it.
4. **Midnight neon grime.** Dark, wet New York streets lit by sodium lamps, bodega signs and the glowing green cart, with saturated mustard and ketchup accents. Closest to a horror film. Lighting is the expensive part, so it needs care to hold 30 fps on phones, and readability in the dark needs strong silhouettes or rim light.

### Questions to settle with the Groom

1. Which direction, or which two or three should be mocked up first so you can compare them side by side?
2. One look for the whole game, or one per level (for example New York, space and Palmerston North each in their own palette)?
3. How grotesque should the zombie hotdogs be: cute, gross, or in between?
4. How should a friend's selfie sit on their character: realistic, caricature with a big head, or a flat photo cut-out?
5. Is "no sprites" still a rule, or are flat sprites fine for things like effects, gore chunks or crowds?
6. Should the HUD and drink banners match the game's look, or stand apart as a loud party overlay that's readable on the TV across the room?
7. Camera feel: a wide field of view with a little head bob and shake, or calmer for players who've been drinking?
8. Where do models come from: made in code as now, or modelled and painted by someone (and if so, who)?

---

## Tech and party logistics

The game is built on **net-fps** (https://github.com/jrolatunji/net-fps, a fork of ai-2070/net-fps): a three.js browser FPS with peer-to-peer co-op over NET (WebRTC). There is no custom engine and no game server.

- **One codebase:** every feature extends net-fps's modules. Single player is net-fps's solo mode, running on the same shared sim a co-op host runs. The name is "Til Death Do Us Part-y"; the F4 panel stays (the NET card left the title screen on Dec 20 for the flyby, js/attract.js); the internal NET game id stays `net-shooter`.
- **Hosting the game:** the host laptop's browser runs the horde, objectives and damage, and sends snapshots to players over WebRTC. Players predict their own movement with the shared `sim.js` rules. Co-op is net-fps's 2–4 players today; Milestone 3 takes it to 16.
- **Hosting the page:** a static site on GitHub Pages. No server to run or pay for, beyond NET's anchor for finding and connecting peers. (NET's public anchor answered "deployment not found" on Dec 16, 2026; check it before co-op work.)
- **Rendering:** three.js. The look is open (see above); horde enemies are instanced meshes, up to 250 on screen; the target is 30 fps everywhere.
- **Players:** up to 16 browsers in a star, with the host at the centre. 250 hotdogs at most.
- **Joining:** a QR code on the host's screen opens the game and joins the host's lobby. Selfies come from the phone or laptop camera and are processed in the browser.
- **Devices:** most players will be on phones, tested on real iPhones and Android phones. Laptops with a mouse also work.
- **Venue:** solid Wi-Fi and a big TV or projector. The TV hosts as the observer: it shows the lobby and the room code (a QR code to join: not built), a spectator view during play, and the Drinks Owed board between levels. Bring a phone hotspot as backup, and run a 16-device test before February 14.
- **Dec 17, 2026, the feel of play: camera, light and sound.** The Groom: "Enhance the cinematic feeling of playing the game massively according to game.md". What made play flat: the eye sat fixed at 1.6 m (no stride, no landing, no change at a sprint) and shake was random jitter each frame; the block stayed lit through the blackout and the breaker paid off with only shake and a sound; every sound was dry, centred and the same loudness wherever it was, over silence. Changed (`js/game.js`, `js/scenery.js`, `js/audio.js`, `js/ps1.js`, Settings): a stride bob with footsteps by what's underfoot, a landing dip, the view widening a little at a sprint, smooth shake, small kicks on swings, the cork and slams, a punch on I Do and the shockwave; the power cut darkens the block, the skyline and the fog (moon and sky light raised so the street's darkest spots stay as lit as with the power on), the cellar lamp stays on by the breaker, and the breaker brings a flash, a ring along the floor and the lamps back in a wave out from it; sounds come from where they happen (quieter, duller and more echoey further off, from their side), an echo by place (the subway and cellar wetter), and a night under it all: the city's rumble, the power's hum (cut in the blackout), water on the ferry, a siren now and then, the horde's murmur from where it is. A Camera motion setting (100% to Calm) scales the bob, shake, kicks and flashes; picks not approved by the Groom. Scripted inputs, no browser: walking eye movement 0.16 cm to 3.2 cm (Calm 0.27), footsteps 0 to 5.3 a second, the sprint view 80 to 87°, shake's direction changes 52% to 31% of frames; the block's light at horde height with the power out: mean 1.47, darkest 1.31 (power on: darkest 1.22); sound to your right pans right at every facing; update cost with 250 hotdogs unchanged (0.70 ms vs 0.72 to 0.92 ms); `npm run test:sim` passes.

## Open questions

These need the Groom's answers.

- [ ] **Visual style:** the questions above.
- [ ] **Level 1's opening:** the intro now ends on the street at the cart, but section 1 is the fight down the walk-up's stairwell, roof and fire escape. Does the squad run back into the walk-up when the hotdogs appear, does section 1 start somewhere else (for example the bodega as the next safe house), or does the walk-up section move or go?
- [ ] **Safe houses:** which rooms they are in Level 1 (the walk-up, the bodega, a Canal St shop, the subway's staff room, the ferry cabin?), whether the door has to be shut behind everyone like Left 4 Dead, and whether the Cheers breaks happen inside them.
- [ ] **Total play time:** at 20–25 minutes a level, six levels is two to two and a half hours of play across the night. Is that the plan, or should later levels run shorter?
- [ ] The real story behind each level (see the last column of Levels).
- [ ] Grace's 60-line voice script, to write with her.

## Schedule to February 14

The game is finished a week before the February 14 party. Every later phase depends on this document being agreed by December 20.
