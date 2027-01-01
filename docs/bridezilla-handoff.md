# Handoff: Bridezilla (level 4)

Written 2027-01-01 at 21:55 UTC. Every claim below was true then and may have moved on. Check before acting: `git fetch`, the `claude/bridezilla-prep` log, `main`'s log, and whatever Jamal (the Groom) has said since. **Read `CLAUDE.md` first.** Several agents work on this repo at once, and its rules on branches, small edits, merging and publishing apply here too.

Next session's purpose: carry Bridezilla on from the approved control baseline. First close the known gaps below. Then start level 4's "run to Wellington" only when Jamal has answered the open questions, or when he asks for a milestone.

## Where the code is

- **Repo:** `JROlatunji/net-fps`, branch `claude/bridezilla-prep`.
  - The approved baseline is commit `7e9c959`, and its write-up is `f030be0`. This handoff is the commit after that.
  - The branch started from `25d6b83`, which already contained the cockpits, dinotanks and short-front gown from `claude/grace-model` (`9c407e9`).
- **Not merged with `main`:** `main` had moved to `70a44e4` by the time of writing, and `origin/main` is not in this branch.
  - Merge `origin/main` before any publish, as `CLAUDE.md` says.
  - Nothing from this branch is on `main` or live, and Jamal hasn't asked for it to be.
- **Playtest files:** they are in the project's shared folder, `/mnt/project-files/bridezilla-playtest/`.
  - `Bridezilla-Stride-2.html` is the approved one.
  - `Bridezilla.html`, `Bridezilla-Teamwork.html`, `Bridezilla-Teamwork-2.html` and `Bridezilla-Stride.html` are superseded.
  - Stride.html, which Jamal sent as the reference for a proper stride, is the ordinary mech's stride practice (`build-practice.mjs jump`).
- **Build the offline single-file HTML:**
  ```sh
  npm ci && npm run build
  node scripts/build-practice.mjs boss <out.html>
  ```
- **Tests.** All are Node-only. Run from the repo root:
  ```sh
  for t in lesson yog drill sword stride; do node "scripts/test-$t.mjs" || break; done
  node scripts/test-stand-up.mjs
  ```
  - The first five passed on `7e9c959`.
  - `test-stand-up.mjs` was still failing on some hard knock-downs when last run, on the build before the baseline, and wasn't rerun.
  - The browser test is `CHROMIUM=/path node scripts/test-bridezilla.mjs <out.html>`, and it needs the `playwright` package.
  - The last cloud machine had no Chromium and couldn't download one, so the browser test hasn't been run since the cockpit work.

## The approved control baseline

Jamal approved `Bridezilla-Stride-2.html` on Jan 1: "That's the one… this is the control scheme I want to baseline moving forward."

Everything about it is in **`docs/bridezilla-control-baseline.md`**: every seat's stick directions, the stride, the two-knee crouch jump, Grace, the ankles, every tuning value with its file and function, what was removed, and the step-length numbers. A copy is at `/mnt/project-files/bridezilla-playtest/CONTROL-BASELINE.md`. Don't change any of it unless Jamal asks for a change to how she moves.

The short version:
- **Walking:** `followKnee()` in `js/limbs.js` drives the empty leg seats.
  - Each knee stroke swings both thighs through their full range, and the other leg pushes while yours steps.
  - Grace holds the upper body upright while a boot is on the floor (`upright` in `js/ragdoll.js`). This is a balance aid, stronger than the ordinary mech's. Jamal was asked whether to weaken it and hasn't said.
- **Jumping:** there is no shove.
  - A knee only springs when both knees are crouched (`spring` in `js/ragdoll.js`).
  - The whip's cue (`js/yog-view.js`) is Ready, then Bend ↑, then Straighten ↓. The crew straightens in the last second.
  - On the jump call, the empty leg seats copy the person's bend and straighten (`crewLegs(..., true)` in `js/crew-legs.js`).
- **Grace:** a real body on a hinge in the heart (`leanGrace()` in `js/ragdoll.js`). She bends 0.5 rad with the hips when both hip pilots lean the same way, and is drawn that way in `js/bridezilla.js`.

## Jamal's rules

These are from this work and from earlier sessions.

- Joystick only. No extra buttons, and no "press X to do Y" shortcuts.
- The crew must coordinate: walking takes both legs, and jumping takes a shared crouch, then a shared straighten.
- No tap jump, no hidden push, no automatic walking, and no directional leg aiming for players.
- Bots only fill empty seats, and only with inputs a player could send.
- Knee motion ignores sideways thumb drift on touch.
- Grace is not a player seat. She is a bot who bends at the waist.
- The three modes stay separately reachable: 01 combine replay, 02 walk and jump tutorial, 03 boss fight.
- Jamal adds attacks himself, one at a time. Cues are short and strongly telegraphed, with no explainer captions (`CLAUDE.md`).
- **Measure step length, not just distance.**
  - A walk that covers ground can still be tiny steps, and he caught that once ("Are you testing before pushing?").
  - `scripts/test-stride.mjs` compares step length and foot gap with the Stride.html mech. Run it after any leg change.
- **Test before sending.**
  - Build the file, run the tests on it, and say what was and wasn't checked, including that Node isn't a browser.
  - Send a playable file with every gameplay change, and keep messages short. He's impatient with slow turnarounds.

## Known gaps

These need closing before eight-player playtests.

- **Shield seat backward dodge:** from the shield seat, dodging the ground blast backwards no longer clears the column. The check is commented out in `scripts/test-yog.mjs`, marked "Known gap".
- **Stuck after hard falls:** after a hard knock-down the bots sometimes never stand her back up. See `js/stand-up.js` and `scripts/test-stand-up.mjs`. It's worst with an idle human on an arm or hip seat.
- **Online games use old bots:** LAN games still fill empty seats with the old helper bots (`helpers()` and `followKnee` in `js/brawl-play.js`), not the baseline's behaviour. That covers the jump-call crouch and everything in `Drill.freeStep()`.
- **Intro never browser-tested:** the cockpit and dinotank intro (`js/cockpit.js`, `js/saurian.js`, `js/pilot-cockpits.js`) has only been checked in Node and Blender, never in the browser test. Grace's on-screen lean hasn't been seen in a browser either.
- **Thin jump margin:** a two-knee jump lifts the boots to about 2.4 m, against the whip's 2.18 m. If both knees crouch and only one straightens, she can still just clear it.
- **Unused bot settings:** `js/crew-legs.js` still holds an unused walking mode, with the `tune` values `delay` and `lift`. Only its jump mode is live.

## Level 4 plan

The plan is a Claude Doc: [Bridezilla level 4 plan: the run to Wellington](https://claude.ai/artifact/G1YdQZxrqBmUu5xfihF2kZ). Nothing in it is built or approved. It's the level from the rocket coming down over Wellington to the beach fight, in six beats:

1. Coming down and the crash above Wellington.
2. Down into the city, where the dinotanks hook up the Heart.
3. Through the city: the tunnel, the quarter, the waterfront and the flyover.
4. The harbour road and the causeway stop.
5. The combine and Bridezilla's first steps along the broken causeway.
6. The beach fight, in three phases ending on the cake's light.

The doc also covers driving the tanks, enemies on the road, bots, what already exists, a build order and risks. It ends with **seven open questions** for Jamal, all unanswered at the time of writing:
1. Does this replace fighting Yog while falling through the atmosphere?
2. Where do the dinotanks come from?
3. Should there be one tank per seat, each with a trait?
4. Is the Heart the towed nose capsule?
5. Which beach is the wedding, and does the wedding still happen later?
6. Is the finisher the cake's light, fired by a shared pose?
7. Which attack goes on the road first?

`docs/level-4.md` is the older write-up of the combine prototype and the Bridezilla modes.

## Next steps

In order, and checking with Jamal where a step is his call:
1. Verify this state. Fetch, and make sure `7e9c959`'s controls still match `docs/bridezilla-control-baseline.md`. Rebuild, rerun all the tests, and run `test-stride.mjs`.
2. Merge `origin/main` into `claude/bridezilla-prep`, keeping both sides, and rerun the tests.
3. Close the known gaps in this order: LAN bots on the baseline, recovery after hard falls, then the shield's backward dodge. After each one, send Jamal a playtest file, with step length and fight results measured.
4. Get a browser test running (Chromium plus `playwright`) and run `scripts/test-bridezilla.mjs` on the built file, especially for the cockpit and dinotank intro.
5. Level 4: wait for Jamal's answers to the seven questions, or his go on milestone 1 ("the back half joined up").
6. Don't merge to `main`, publish, or add attacks unless Jamal asks.

## Suggested skills

- **`party-game`** (repo, `.claude/skills/party-game`): the rules for working alongside other agents. Use it before branching, merging or publishing.
- **`handoff`** (repo, `.claude/skills/handoff`): for the next handoff.
- **`fun-design`** (repo, `.claude/skills/fun-design`): only if Jamal asks what would make the level or fight more fun.
- **Claude Docs tools:** to read or update the level 4 plan at the link above.
