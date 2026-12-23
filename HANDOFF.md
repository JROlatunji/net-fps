# Handoff: Til Death Do Us Part-y

Written 2026-12-23 at about 13:15 UTC, for a new chat that will **build Level 2**.
Every claim below was true then and may have moved on. Check before acting: `git fetch`,
the branches and their logs, the live `version.json`, and whatever the Groom has said since.
(The Dec 21 handoff: `git show 548b7d7:HANDOFF.md`.)

## What this is

A PS1-style co-op horde game (three.js) for the Groom's bachelor party on Feb 14, 2027.
The Groom, Jamal, is who you work for: he playtests everything and decides what's approved.
**The game is key milestones in his life, told in a funny way.** Level 1 is moving to New York.

Read, in this order:

- `PROGRESS.md`: what's built, where each file is, every number and whether he's approved it.
  The Dec 23 entries at the bottom are the newest. It is the most reliable of these.
- `DESIGN.md`: how to build (Part 1) and the design. **Parts are out of date**: see "What to ignore".
- `git log`: one commit per change, with the why.

## Where things are

| | |
|---|---|
| Working branch | `claude/random-city`. `main` and `master` (the default) are level with it |
| Live | https://jrolatunji.github.io/net-fps/ , served from `gh-pages` (which also keeps `party/`) |
| Publish | `scripts/release/ship.sh "what changed"`: builds, checks in a browser, publishes, pushes all three branches, waits till it's live. `DRY=1` publishes nothing |
| Checks | `scripts/test-*.mjs` (each says what it covers at the top; run them side by side). `scripts/release/smoke.cjs`: a TV and a guest. `scripts/release/ending.cjs`: a TV, a laptop and a phone through the end of Level 1, with screenshots |

`npm run build` before any browser check; serve `dist/`. Playwright and Chromium are
installed in the cloud container. `?map=7&cp=9` starts at Shub-Dogoth in city 7.

**Authorship:** he's the author of commits (his ask, Dec 23), with Claude as co-author:
`git commit --author="Jamal Olatunji <{"message":"This GitHub API path is not available: sessions are bound to their configured repositories. Use repository-scoped endpoints (repos/{owner}/{repo}/...).","documentation_url":"https://docs.anthropic.com/en/docs/claude-code/github-actions"}+JROlatunji@users.noreply.github.com>"`. That's GitHub's private address for him; don't use his real one.

**Permission to publish:** on Dec 23, while he was playtesting, he said fixes can go
"straight up" (live, `main`, `master`) once they pass the tests, telling him when to reload.
I promised to check first before publishing anything bigger. Level 2 is bigger.

## Level 2: what's agreed, and what isn't

It's about **Hēki**, the superconducting magnet that went to the space station; he was its tech
lead at his last job. Source he gave: https://www.wgtn.ac.nz/robinson/research/space-research/applications/heki-mission

**Agreed and built** (the end of Level 1, live): Shub-Dogoth's last burp sends the wedding cake into
orbit; Grace sends everyone down the Canal Street subway to the launch pad; the train leaves; black;
the scorecard. It still ends at "Demo over!" with "Play again".

**His loading design, half built:** the scorecard on the black screen is what hides the change of
level. While it's up, New York is thrown out of memory and Level 2 loads; "Keep going" then replaces
"Play again", and only appears when the drinks are settled and everyone's machine has loaded.
Today New York's meshes are let go of there (`Game.ride` in `js/game.js`), but the title screen's street
(about 15 MB, `this.block`), the textures and the models aren't, and nothing loads.

**Suggested and never answered:** ask him about these before building on them.
1. The goal is to turn on the magnet, because it's the only thing that can pull the cake back.
   (The real one couldn't; the joke is that he turns it on anyway.)
2. You go up as cargo, in your wedding clothes, because there are no seats.
3. The burp also launched every hotdog it ate, and they're all over the space station.
4. The ending: it works, and now a wedding cake is coming at you at 17,000 mph.

I also asked him for what really went wrong or drove him mad on the project, to turn into
objectives. He hasn't said yet. Worth asking again: true stories are the point.

**Turned down:** Mission Control, and any phone call from them. A train driver or announcer. Dancing
hotdogs on the train. Building a new cake on Canal Street is no longer the plan (they get this one back).

**True details that could be used:** it went up on a cargo ship (Cygnus NG-23, Falcon 9, Cape Canaveral,
Sept 2025) whose engine shut down early on the way; it had an unexpected power loss in orbit; it has to
be cold before it works, and is powered up slowly by a "flux pump"; it's the size of a small doughnut and
sits outside the station. Hēki means egg in te reo Māori: use the names as the mission does, never as
the joke, and don't name colleagues.

**What Level 2 will need in the code:** `js/level1.js` is the only level, and the sim, paths, drawing
and stages all read it. `setMap`/`growCity` there show how to swap the world for another on every
machine at once; the stage list, checkpoints and sections are in the same file, what happens in
each stage is `STAGE_STEP` in `js/director.js`. The host's city number travels in the snapshot (`d.map`).

## What he likes and doesn't

- **Plan first when he says so**, and don't code till he says. When he says build, build it.
- **Every piece of on-screen text must fight for its existence.** Never say one thing twice.
- **Dialogue:** plain and natural. He called jokey one-liners "terrible", and didn't want his own words
  handed back verbatim either. In the end he wrote Grace's two main lines himself.
- **No new mechanic during a fight.** It's already busy (he turned down two drinking games for it).
- No first drafts, half-tested ideas, hidden rules, or ideas you already think are bad. Work it out
  privately, test it, bring one good answer. Don't ask for permission he's already given.
- Ignore the old notes on drinking entirely: he didn't like them. **The scorecard is the drinking game.**
- Not the Dec 17 PS2-style models or the Dec 19 neon look. No two players the same character.
- $0 on generating anything; no keys in the repo.

## Waiting on

- **Grace's voice:** 43 lines are silent subtitles till he records them, and 11 recorded ones are being made again
  because the cloned voice had drifted (`again` in the lines file; the kit now checks each line against her clip). The kit is `scripts/grace-kit/`
  (he has it, with his voice clips, on his own PC) and he sends back `grace-lines.zip`. Then: level them with
  `scripts/grace-kit/level.py`, copy them to `audio/grace/<id>.mp3`, build, publish. For new lines, add them to
  `grace-tts-lines.json` and `.csv` with the next free `n`, marked `new`, and send him the folder zipped.
  When a line's words change, delete its old recording, so voice and subtitle never disagree.
- **His playtest of the new ending:** do people find the subway; do the launch and the train sound
  right (I can't hear it); is 20 s long enough to wait for stragglers.
- **Not approved, all noted in `PROGRESS.md`:** the numbers for the random cities, the cake's damage and the
  Caterer; the look of the newest hands; the subway's layout.

## What to ignore

- `DESIGN.md`: the drinking rules, the six-level table's Level 1 row, and Level 2's plan in detail
  ("heat gremlins", the egg hatching into a beast) are older than everything above. Only his facts about the
  project there are safe to use.
- Stages after `demo` in `js/level1.js` (`canal` to `boss`) still run with `?cp=3` to `8`, but nothing leads
  to them, and the plan has moved on.

## Known gaps

- **BUG, live, found Dec 23 and not fixed (the Groom said to leave it for then): Shub-Dogoth can vanish just as the fight
  starts, so it can't be won.** Its position becomes NaN right after it comes up (`w.horde.x` of `w.dir.bossId`), and the
  bots without sauce stand still. Seen twice out of two in a browser: a TV hosting (`?map=25&cp=9`) with seven bots (groom, dj,
  photo, maid, bestman, caterer, flower). The cause isn't known; the test games in node don't show it. Look first at hits on it as
  the cutscene ends with a missing `from` (`damageHotdog`: knockback is NaN then even when `knock` is 0).
- The DJ is the only one left with the old blocky first-person hands.
- Sauced players often come last for damage to Shub-Dogoth on the scorecard, because their job is luring. He
  knows; if it feels unfair, swap that red for something else.
- With 2 players one person can owe 6 drinks in a run.
- Not tested: a real iPhone since the zoom fix, or 16 real people at once.

## Suggested skills

- `run`: start the game and see a change working.
- `code-review`: before publishing something as big as a level.
- `loop`: he often asks for this himself ("/loop until…").
- `handoff` (`.claude/skills/handoff/SKILL.md`): the next one goes here, in `HANDOFF.md`.
