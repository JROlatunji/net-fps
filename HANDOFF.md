2026-12-19 22:52 UTC · Level 1 asset review

This snapshot may have changed. Recheck the source branch, deployment, open PRs and the Groom’s latest instructions before acting. The earlier milestone notes below are historical.

## Resume with the asset review

The next input is the Groom’s annotated `Net-FPS-Asset-Review-v2.xlsx`. The workbook was shared in chat. If it is missing from the next session, ask for the annotated copy or a specific item ID. No new asset was approved during this review.

- Read the **Asset review** sheet by stable ID. Columns F–I contain the decision, priority, instructions and notes. Leave blank decisions pending. Work through approved items one at a time in the Groom’s chosen order.
- V2 has 33 open proposals (04–34, U02 and U03). Keep 01–03 retired and U01 complete. See the **History** sheet and [cleanup commit](https://github.com/JROlatunji/net-fps/commit/f8ed4a54339a82ec103238701d701ebf70807dd8). The first remaining target, 04, is the apartment’s stack of moving boxes in `js/models.js`.
- U02 keeps the oversized mobster model and the name **The Dog Father**. Check the remaining chilli references in objectives, dialogue, HUD and attacks. Confirm replacement attacks before changing gameplay.
- U03 concerns the Groom’s third-person clips. See `BORROW` in `js/cast.js` and the action mapping in `js/game.js`. Preserve the fixed-length first-person arm, base-first bottle strike and cork launch from the neck.

## Integration and delivery

At review time, `claude/m2-level1` at `f8ed4a5` and `gh-pages` at `b69a9ab` shared 17 identical GLBs under `models/roster/`. Use the Level 1 source branch for game edits. Check `DESIGN.md`, `PROGRESS.md` and `INSTRUCTIONS.md` for current project constraints.

Keep models lightweight for mobile, with PS1-style flat shading, embedded 128 × 128 pixel textures and nearest filtering. Retain editable Blender sources. For animated assets, verify the GLB rig and clips in game, including textures, timing and mobile performance. Deliver changes through GitHub. Skip ZIPs and standalone HTML viewers unless requested.

### Suggested skills for the next session

Use the Skill tool to invoke `handoff` at the next transfer (see [local instructions](.claude/skills/handoff/SKILL.md)). If available, use `run` for in-game checks and `code-review` before a milestone commit.

---

# Handoff: Til Death Do Us Part-y

Written 2026-12-16 07:07 UTC, updated for Milestone 2 on 2026-12-16, at the end of a Claude Code cloud session.
Every claim below was true then and may have moved on. Check the live state
(branches, the gh-pages deploy, the NET anchor, what the Groom has said since)
before acting on any of it.

## What this is

A co-op horde game for the Groom's bachelor party on Feb 14, 2027: PS1-style
3D, zombie hotdogs, the Groom and up to 15 mates. It's built **on top of**
net-fps (this repo: a three.js browser FPS with peer-to-peer co-op over NET).
The person you work for is called "the Groom" in all docs. He playtests every
milestone himself.

Read these first, don't expect them repeated here:

- `PROGRESS.md`: milestone checklist, where each file lives, every approved
  Milestone 1 number, the phone-control decisions, how to test.
- `INSTRUCTIONS.md`: the Groom's brief (the game design is its Part 2).
- `README.md`: net-fps as it was (running, NET, the anchor, the F4 panel).
- `git log claude/m1-solo-combat` and `git log claude/m2-level1`: what each commit did.
- `scripts/test-m1.mjs`: what `npm test` checks.

The Groom's full brief is `INSTRUCTIONS.md` (in the repo root since
2026-12-16). Read it in full; the rules below are a reminder, not a
substitute for it.

## State right now

Updated 2026-12-16 (Milestone 2 built).

- **Milestone 1 is approved** ("Milestone 1 is good", 2026-12-16), on
  `claude/m1-solo-combat`.
- **Milestone 2 is built and waiting for the Groom's playtest**, on
  `claude/m2-level1` (branched from M1). He gave the go-ahead in advance:
  "you have permission to build milestone 2 and push to the git after
  building it", "Make any changes you want because it's GitHub if something
  is broken I'll revert", and "don't ask permission again until milestone 2
  is finished". So the branch and gh-pages were pushed without a second ask.
- `gh-pages` on origin holds the Milestone 2 build. URL
  https://jrolatunji.github.io/net-fps/ (not reachable from the container).
- `master` is never touched.
- What ran for M2 (no Chromium in the container, so no browser checks):
  `npm run test:sim` (sim tick with 250 hotdogs: 0.54 ms average, 4.5 ms
  worst; the bot finished Level 1 on 8 of 8 seeds when it can't go down, in
  9–11 min game time), and the real `game.js` run in Node with the DOM and
  WebGL stubbed: the whole level start to finish with no errors, 0.44 ms of
  frame work with 250 hotdogs. **Not run:** screenshots, console errors in a
  browser, real frame rate, phone controls, `npm test` (it was written for
  M1 and needs updating for M2's start in the apartment).
- A mortal test bot can't clear Canal St solo (it wipes about every 80 s).
  The bot fights poorly (rarely heavies or kites), so this says little
  about a person; the Groom's playtest decides solo difficulty.
- **Now:** waiting for the Groom's playtest of M2.

## Rules from the brief (keep to them)

- No parallel game: one page (`index.html`, never renamed/moved/replaced),
  menus stay on it, no second entry point or folder of replacement systems.
  New files only as modules that existing files import.
- Ask before deleting/rewriting more than ~1/3 of an existing file (the
  arena, rifle, targets and `game.js` rewrite were approved).
- Solo is net-fps's solo mode on the same code path a co-op host runs; the
  horde lives in the shared sim (`js/sim.js`). If something can't go through
  that path, stop and say why.
- **Ask before every design decision the brief's Part 2 doesn't settle**
  (boss moves, solo adaptations, numbers not in it): give options and wait.
  Never invent one and report it afterwards. (For M2 only, the Groom said
  "use Claude's pick for all remaining questions"; the picks are in
  `PROGRESS.md`. Ask again from M3 on.)
- Git: work on `claude/<topic>`; commit at the end of each milestone; push
  only after the Groom's OK (the built site to `gh-pages` at each checkpoint
  is the approved exception). If GitHub refuses a clone or push, tell the
  Groom straight away and stop.
- Stop at every checkpoint and wait for him.
- Never call anything "fun": the Groom decides that. Bots are for testing only.
- Code: modular, a short comment at the top of each file and on anything
  non-obvious (a smaller local model may help later). Keep `PROGRESS.md` short
  and current.
- Before each checkpoint: headless Playwright runs, screenshots, console
  errors, frame rate with 250 hotdogs, the test bot playing through.

## Design decisions not written down elsewhere

(The Milestone 1 numbers and phone controls are in `PROGRESS.md`.)

- Solo going down = wipe, back to the checkpoint. Solo horde scaled to one
  player (peaks ~60). Hard cap 250.
- The Groom's melee is a champagne bottle (the Best Man class also gets one
  later). Dodge was cut entirely; the Groom's drink deflect is decided in M3 (it needs token drinks).
- Level 1 was 8–10 minutes; for M2 the Groom made it 3–5 min a section
  (about 20–25 min). The bot runs it in 9–11, so real pacing needs his playtest. Opening (changed by the Groom, Dec 16): the apartment safe
  room → walk down and out to the regular cart guy → the hotdogs come out of
  his cart and the manholes → the block, then the route: bodega, Canal St,
  subway, ferry, Liberty Island. He wants safe house to safe house (L4D style),
  which the brief doesn't say: see `PROGRESS.md`.
- Cocktail weenies dropped. Sizzles join the boss halfway (2 in co-op, 1
  solo). Chili Dogfather moves were Claude's pick (see `PROGRESS.md`).
- Phone: no lunge on Attack yet (the brief has one; the handoff's phone
  controls didn't). M2 added phone Cheers and Skill buttons.
- Solo grabs: mash E to escape. Grace: subtitles only until audio exists.
  A small `build.mjs`/`dev.mjs` change for an `audio/` folder is approved.
- Target 30 fps everywhere; the host machine is an ordinary laptop.
- Name "Til Death Do Us Part-y"; keep the NET card and F4 panel; internal
  NET game id stays `net-shooter`.
- Deploy is GitHub Pages (no Vercel account).

## Next, in order

1. The Groom playtests Milestone 2 (`?cp=0`…`?cp=8` jumps to a checkpoint).
   Fix what he finds; then commit and wait for his OK. Grace's lines in
   `js/grace.js` are all DRAFT, for him and Grace to rewrite.
2. Update `scripts/test-m1.mjs` for M2 (the menu text, the apartment start,
   the new HUD) and run it where Chromium is allowed.
3. Milestone 3: host + 15 players, horde in snapshots, test with 16 headless
   browsers and 250 hotdogs. Snapshots measured 2.3 KB (60 hotdogs) and
   6.7 KB (250) as JSON against NET's 8 KB frame: 16 players will need NET's
   binary codec and interest management. Co-op player cap is still net-fps's
   2–4 and 4 colours.
4. Then confirm the order with the Groom: selfies/classes, other levels
   (phone controls are already done).

## Known problems and gotchas

- The container ran `npm install`, which renamed the package in
  `package-lock.json` to match `package.json` (no dependency changed).
- Co-op on M2 is untested: joiners now spawn at the current checkpoint
  (`net.js`), and clients take the gates from the snapshot. One player's
  snapshot as JSON now peaks at 2.9 KB with 60 hotdogs and 7.3 KB with 250
  (was 2.3 / 6.7), against NET's 8 KB frame: M3 needs the binary codec.

- **NET's public anchor was down**: https://anchor.ai2070.net answered
  Vercel `DEPLOYMENT_NOT_FOUND` on 2026-12-16, so co-op couldn't connect.
  Check it again before co-op work; not our code.
- A local anchor (`npm start -- --local-anchor`) needs the NET release's
  `net-mesh-anchor` binary in `.anchor/bin/` (git-ignored) and mkcert. In the
  cloud container there was no mkcert; a self-signed cert got the credential
  through, but headless Chromium's WebRTC handshake with the anchor timed out
  ("rtc handshake timeout"), so live co-op wasn't tested there.
- Playwright in the cloud container: run with
  `NODE_PATH=/opt/node22/lib/node_modules npm test`; Chromium flags
  `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader`.
- Phone test: in fullscreen, Playwright can't resize the viewport; exit
  fullscreen first (the test does).
- Pushing to `gh-pages`: build, copy `dist/` into a separate clone on that
  branch, add `.nojekyll`, push with `git -c push.negotiate=true push`.

## Suggested skills

- `/handoff` (`.claude/skills/handoff/`, in this repo): write the next
  handoff at the end of a session. In this project, save it as `HANDOFF.md`
  in the repo, not `/tmp`, so the Groom can open it.
- `run`: launch the game and screenshot a change in the real app.
- `code-review`: review a milestone's diff before the checkpoint commit.
