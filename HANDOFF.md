# Handoff: Til Death Do Us Part-y

Written 2026-12-21 at about 19:30 UTC, at the end of a day of Claude cloud sessions.
Every claim below was true then and may have moved on. Before acting on any of it,
check the live state: `git fetch` and look at every branch and its log, open PRs and
issues on GitHub, the `gh-pages` deploy, and anything the Groom (Jamal) has said since.

The previous handoffs (Dec 16 milestone notes, Dec 19 asset review) are in git history:
`git show 66ada22:HANDOFF.md`.

## What this is

A co-op horde game for the Groom's bachelor party on Feb 14, 2027, built on top of
net-fps (this repo, a three.js browser FPS with peer-to-peer co-op over NET). PS1-style
3D, zombie hotdogs, the Groom plus up to 15 friends as wedding guests. The person you
work for is "the Groom" in every doc. He playtests everything himself and decides what
is approved.

Read these, in this order; this file doesn't repeat them:

- `DESIGN.md` (root): the current design. It supersedes `INSTRUCTIONS.md` where they differ.
  Part 1 is how to build (hard rules, testing, the GAME.md working method, order of work).
- `PROGRESS.md` (root): milestones, where each file lives, every approved number, and what
  is built but NOT approved.
- `docs/level1-squad-objectives.md` (rev 41): the cart run and Franken-Mass design, now built.
- `INSTRUCTIONS.md`: the Groom's original brief. `docs/GAME.md`: a game-dev working brief
  (reference). `docs/core-objective-based-team-gameplay.md`: the Groom's own objectives note.
- `git log origin/claude/m2-level1`: one commit per change, with the why in the message.

## Branches and the live site

| Branch | What it is |
|---|---|
| `claude/m2-level1` | **The game.** All current work, and the branch deploys build from. Commit here, then fast-forward `master` to it. |
| `gh-pages` | The built site only, served at https://jrolatunji.github.io/net-fps/ . Head `ff51401` = build of `773c743`, `version.json` `5cbb796ebf6a`. Also holds `party/`, the party minigame test build: keep it on every deploy. |
| `master` | GitHub's default branch. Since Dec 21 (the Groom's call) it holds the game: fast-forwarded to `claude/m2-level1` at `d2dbaf5`, replacing upstream net-fps. Keep it level with `claude/m2-level1` (fast-forward only); deploys still build from `claude/m2-level1`. |
| `main` | One doc commit (`2d5304b`, the objectives note), already on `claude/m2-level1` with the same content. Nothing to bring over. |
| `claude/m1-solo-combat` | Milestone 1 as approved (Dec 16). History only. |
| `claude/party-the-usual` | Party minigame "The usual?" (Dec 18), test only, NOT approved. Its build is the `party/` folder on gh-pages. |
| `prototype/nyc` | The Groom's own Dec 19 prototype: Mott Street with `?nyc=1`, Liberty and Empire State framing. Not merged; ask before using it. |

Deploy (no GitHub Actions): `npm ci`, `npm run build`, copy `dist/` over a clone of
`gh-pages` keeping `party/` and `.nojekyll`, commit "Deploy <sha>: <what>", push with
`git -c push.negotiate=true push`. The page reloads itself when `version.json` changes.
In this project `npm ci` and each deploy have been asked for and approved by the Groom
case by case; ask before installing or publishing unless he has just said to.

## State on Dec 21

Milestone 1 approved. Milestone 2 (Level 1) is built and live, and keeps changing from
the Groom's playtests; he hasn't signed it off. Milestone 3 (host plus 15 players) not
started. What changed most recently, all live on the main link:

- **Cart run and Franken-Mass** (`a2283f7`, `f899337`): push the cake cart up Broadway,
  sauce stands are the checkpoints, Sauced players lure ketchup and mustard Franks, the
  Franken-Mass blocks the shut Canal Street gate and eats hotdogs to heal. Its health
  (5,000 per clean player) is NOT approved. Solo has no stands and no feeders (the Groom:
  the game isn't meant to be played solo; bots stand in for testing).
- **Cart steering** (`7511441`): the pusher steers with movement keys or the stick; taxis
  crash into the cart for 3 tiers of damage; phone Use cart is a tap toggle.
- **Use cart button** (`2f952fc`, `999e713`): the only way to take the cart.
- **Revive button and meter** (`ba8b3fa`, `5b32437`): shows only next to a downed teammate.
- **Bots leave the cart** (`3e20fb6`): Maid of Honour and Flower Girl bots don't push
  unless nobody else can, so the Groom can.
- **Chest skin texture** (`773c743`): Maid of Honour, Ex-Girlfriend, Flower Girl. Texture
  only, via `scripts/guests/atlas.py` and `scripts/guests/swap-texture.py`; models, rig and
  animations byte-identical.
- Earlier today: block, push, Liquid Courage and I Do removed, room code in the pause menu
  (`6f3fbaa`); no power cut storyline, lights stay on (`32fa4bf`); Grace's new opening and
  cart-run lines (`890dcdd`); 64 recorded Grace lines in `audio/grace` (`b2c33f6`).
- Drinking is switched off since Dec 20: `DRINKING = false` in `js/drinks.js`.

## Decisions the Groom has made (keep to them)

- The Flower Girl is 19, an adult: same age and proportions as the other women, adult
  treatment. Her model already shares the Maid of Honour's rig and height.
- Fixes to the characters' look are texture-only unless he asks for model changes.
- No power-outage storyline, and don't lower the lighting.
- The boss's spit is plain acid: it hurts and slows, never Sauces. The Franken-Mass eats
  hotdogs only, never players. Rounding of Sauced counts is down, extras stay clean. With
  2 players, one pushes the whole street.
- He has rejected and had reverted: the PS2-style models (Dec 17), the midnight-neon look
  (Dec 19, recoverable at `6f96807`), and the Maid of Honour first-person rework (Dec 20).
  Don't bring these back without his ask.
- Soundtrack is his own MP3 (`audio/titan-maw.mp3`), played whole on a loop, only during
  fighting. No loop points.
- Squads are out of co-op for now: one team (Dec 20).
- Stop asking him small questions on the objectives design; settle them with sensible
  defaults and note them as not approved (his words on Dec 21).

## Waiting on the Groom

Nothing below should be built further until he answers. Check whether he has.

1. **Milestone 2 playtest and sign-off.** `?cp=0` to `?cp=8` jump to checkpoints. Checkpoint 9
   (at the Franken-Mass) exists in `js/level1.js` but `js/main.js` clamps the URL at 8.
2. **Franken-Mass health** (5,000 per clean player) and the other cart-run numbers.
3. **Weapon pick and two-route test** (Dec 17): confetti cannon or bouquet, street or
   roofs. Numbers in `js/loadout.js` (`TEST`) and `js/level1.js` (`ROOF`, `ROOF_WAVES`).
4. **Readable horde** (`?readable=1`, Dec 17): whether it becomes the default.
5. **Grace's voice, round 2:** 22 new or reworded lines have text in `js/grace.js` but no
   recording yet. He records them with the Qwen3-TTS kit and sends the MP3s; they go in
   `audio/grace/<id>.mp3` (52 recorded now). The kit's line list already has the Dec 21
   wording of `tipAcid`.
6. **Bartender's drunk sway and the phone "Cheers" label:** keep or remove, now drinking is off.
7. **Title screen sharpness** (Dec 20): last fix `d7be8be` renders the title at the screen's
   pixels; he hasn't said whether it's sharp now. Phone frame rate at that size not measured.
8. **GAME.md combat upgrade pick** (Dec 17): the options offered were perfect block, shove into
   things, cork headshots, team cheers. Block, push and Liquid Courage have since been cut,
   so two of those no longer fit; offer a fresh list if he comes back to it.
9. **The Dec 19 asset review workbook** (`Net-FPS-Asset-Review-v2.xlsx`, shared in chat,
   not in the repo): see the old handoff.

## Known gaps

- Nothing from these sessions was seen in a real browser or on a phone: the containers had no
  Chromium (`npm test` = `scripts/test-m1.mjs` can't run there) and couldn't reach
  github.io. Checks were node scripts in `scripts/` (`test-cartrun.mjs`, `test-team.mjs`,
  `test-room.mjs` and others), `npm run test:sim`, and headless-gl frames.
- `npm run test:sim` with a mortal bot still wipes a lot around Canal Street and the subway
  hold; a god-mode bot gets through. The bot fights poorly, so this says little about people.
- With block and push gone, a Corn Dog's shield only drops to cork pops and Venue Manager hits.
- Co-op over NET is untested since Dec 16, when NET's public anchor answered "deployment not
  found". Milestone 3 needs NET's binary codec for 16 players (snapshot sizes in the old handoff).
- The Wiener Dog's feet still slide about 27% (gait work, Dec 17).

## Outside the repo

Sessions in this project kept work files in a shared project folder (`/mnt/project-files`)
that only exists inside that project's Claude sessions: per-task working notes
(`.task-notes/`), character sheets (`characters/`), the Grace TTS kits (`grace/tts/`,
`grace/tts-v2/`), test probes and before/after images. Grace's script and the squad
objectives also live as Claude Docs there. If you're outside that project, ask the Groom.

## Suggested skills

- `handoff` (`.claude/skills/handoff/SKILL.md`): write the next handoff. In this project,
  save it as `HANDOFF.md` in the repo on the game branch, not in a temp folder.
- `run`: start the game and check a change in the real app where a browser is available.
- `code-review`: before any milestone commit or a deploy of a large change.
