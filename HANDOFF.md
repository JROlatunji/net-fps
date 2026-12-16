# Handoff: Til Death Do Us Part-y

Written 2026-12-16 07:07 UTC, at the end of a Claude Code cloud session.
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
- `git log claude/m1-solo-combat`: what each commit did.
- `scripts/test-m1.mjs`: what `npm test` checks.

The Groom's full brief is `INSTRUCTIONS.md` (in the repo root since
2026-12-16). Read it in full; the rules below are a reminder, not a
substitute for it.

## State right now

- Branch `claude/m1-solo-combat`, commits on top of `master`: Milestone 1
  (solo combat on the test street), phone controls, then this handoff and the
  `/handoff` skill. **Not pushed.** It's pushed only when the Groom says the
  milestone is OK.
- `gh-pages` on origin holds only the built site (`dist/` + `.nojekyll`) of
  Milestone 1 + phone controls. Target URL https://jrolatunji.github.io/net-fps/
  once the Groom enables Pages (Settings → Pages → branch `gh-pages`). Not
  confirmed live: the cloud session's network didn't allow that host.
- `master` is never touched.
- `npm test`: 38/38 passed (sections 1–5; `ONLY=5` runs one section).
  250 hotdogs headless on a software GPU: ~34 fps, game code ~0.7 ms a frame.
- **Waiting on the Groom:** his playtest of Milestone 1 on his phone, and his
  OK to push the source branch. Don't start Milestone 2 before that.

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
  Never invent one and report it afterwards.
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
  later). Dodge was cut entirely; the Groom's drink deflect is decided in M2.
- Level 1 is 8–10 minutes. Opening: apartment start → intro cutscene (in
  M2) → fight down stairwell/roof/fire escape → the block, then the route:
  bodega, Canal St, subway, ferry, Liberty Island.
- Cocktail weenies dropped. 2–3 Sizzle mini-bosses join the boss halfway.
  Chili Dogfather moves: propose options when M2 reaches the boss, then wait.
- Solo grabs: mash E to escape. Grace: subtitles only until audio exists.
  A small `build.mjs`/`dev.mjs` change for an `audio/` folder is approved.
- Target 30 fps everywhere; the host machine is an ordinary laptop.
- Name "Til Death Do Us Part-y"; keep the NET card and F4 panel; internal
  NET game id stays `net-shooter`.
- Deploy is GitHub Pages (no Vercel account).

## Next, in order

1. Wait for the Groom's Milestone 1 playtest; fix what he reports; push the
   branch only on his OK.
2. Milestone 2: the rest of Level 1, solo (route, full roster, director,
   drink calls, Grace's lines, checkpoints, intro). Ask about every number and
   move the brief doesn't give.
3. Milestone 3: host + 15 players, horde in snapshots, test with 16 headless
   browsers and 250 hotdogs. Snapshots measured 2.3 KB (60 hotdogs) and
   6.7 KB (250) as JSON against NET's 8 KB frame: 16 players will need NET's
   binary codec and interest management. Co-op player cap is still net-fps's
   2–4 and 4 colours.
4. Then confirm the order with the Groom: selfies/classes, other levels
   (phone controls are already done).

## Known problems and gotchas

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
