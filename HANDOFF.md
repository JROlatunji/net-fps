# Handoff: Til Death Do Us Part-y

Written 2026-12-25 at 03:51 UTC (the lines about the bride: 2026-12-25 16:45 UTC), for several agents who'll work on it side by side. Every claim below was true then and may have moved on. Check before acting:
`git fetch`, the branches and their logs, the live `version.json`, and whatever the Groom has said since.
**Working at the same time as others: the rules are in `CLAUDE.md`. Read them first.** (The Dec 23 handoff: `git show cd79bab:HANDOFF.md`.)

## Where it's got to

- **Level 1 leads into level 2, and level 2 plays from the train to space**: arrival, the rehearsal, the Interns' office, the stores, the bar, the church, the rocket, the scorecard. All live. Bots can finish it on their own (`scripts/test-bots-only.mjs`).
- **Newest of all: the bride's fight** (`docs/level-2.md` 5; Dec 25, 16:45 UTC). Four cables, so four stages, and the first's a practice. **Everybody can be eaten once, and that's their go, even if they die in there; run out of people and it's a team wipe** (his: never put a reset back in). From inside her you shout out costumes. The right three make the punch, and the pews come down right across the church: somebody in every section, and throw it over, as in the bar. The wrong three make a deformed one, which only gets whoever's inside out. **Since Dec 26 she doesn't stop when she's eaten somebody**: they have to smack Dr Quench out of the flux pump inside her first (`js/fluxpump.js`). Once the last cable's off she fluxes on Dr Quench and goes over backwards, Dr Quench gets his bride, and you pick the magnet up and use it on the great round door. Nobody real has said they've played these rules, and the numbers (`BRIDE` in `js/level2.js`, `SERVICE` in `js/order.js`) are Claude's guesses. `scripts/try-bride.mjs` plays it with pretend party guests; four players is the hardest. The balance is unfinished: bot teammates play like people now (`js/human.js`) and find her harder, and he wants that put right only by how many enemies there are. Measure with `scripts/balance-bots.mjs`, 36 games or more: 12 say anything.
- **The bar** (`&cp=19`, `docs/level-2.md` 2: the rows from “It takes a team” down; Dec 26). He played the first version of the teamwork and said “I like the changes”; since then he's asked for, and got, rats that eat you and slow you down, robots that bring the tables and stay to fight, a practice with no tables, a Breakthrough full of rats and gas, a throw that lands on the floor for somebody to pick up (his words: docs, “The throw”), a concoction that talks (`js/goochat.js`), no bride's and groom's sides in there (you still can't have it twice), and rows of tables that shut while you're carrying it, too high to jump (`js/walls.js`). **He hasn't said he's played those.** With the bride it's the same throw now. He has confirmed that a melted bar clears out every enemy, robots too: “that's a good rule”. Every number, look and line in there is Claude's guess. Balance it on `scripts/test-together.mjs` (a team gets through, loners don't) and `scripts/test-mixed.mjs` (one real person and bots); it's hardest for four to eight clumsy people. The rats and gas are in the bar only: he's been asked if he wants them with the bride too, and hasn't said.
- The wedding cutscene he called “perfect”: leave it alone unless he asks. The church's look is his pick (`js/whitewedding.js`, Dec 25). (He did, once: Interns instead of Peer Review.) Asked and not answered: whether the Breakthrough should go from the pews too.
- **Start anywhere:** `?level=2&cp=10` the train, 21 the rehearsal, 11 the office, 15 the stores, 19 the bar, 20 the church, 22 the ending (her last cable's just gone).
- **Dialogue:** read “The tone” and “What everybody knows” in `docs/level-2.md` before touching a line. What he says is direction, not script.
- **Not started:** the operating theatre and the high current lab. Only when he asks. **Also only when he asks:** the bug under “Known gaps”, taking the old music out of git's history, and making a bots-only game start again after the scorecard.
- **Level 3's three fights are built** (Dec 27; `?level=3&cp=25`, 26, 27; docs/level-3.md, “The fights”, “In the game”), after the jumps and as far as the magnet being on. Nobody real has played them: the numbers, the words and the look are Claude's.
- `scripts/test-m1.mjs` takes over 170 s: run it in parts (`ONLY=1,2`). It has failed 4 checks about timing on a slow machine; every part passed on Dec 25.

## What this is

A PS1-style co-op horde game (three.js) for the Groom's bachelor party on Feb 14, 2027.
The Groom, Jamal, is who you work for: the Groom playtests everything and decides what's approved.
**The game is key milestones in his life, told in a funny way.** Level 1 is moving to New York. Level 2 is his old job.

Read, in this order:

- `PROGRESS.md`: what's built, where each file is, every number and whether he's approved it.
  The newest entries are at the bottom. It is the most reliable of these.
- `DESIGN.md`: how to build (Part 1) and the design. **Parts are out of date**: see "What to ignore".
- `git log`: one commit per change, with the why.

## Where things are

| | |
|---|---|
| Branches | `main` (and `master`, the default, level with it) is the shared one. `claude/random-city` is one agent's; take your own |
| Live | https://jrolatunji.github.io/net-fps/ , served from `gh-pages` (which also keeps `party/`) |
| Publish | `scripts/release/ship.sh "what changed"`: builds, checks in a browser, pushes your branch, `main` and `master`, publishes, waits till it's live. `DRY=1` publishes nothing |
| Checks | `scripts/test-*.mjs` (each says what it covers at the top; run them side by side). `scripts/release/smoke.cjs`: a TV and a guest. `scripts/release/bar.cjs`: the same, in level 2's bar. `scripts/release/ending.cjs`: a TV, a laptop and a phone through the end of Level 1, with screenshots |

`npm run build` before any browser check; serve `dist/`. Playwright and Chromium are
installed in the cloud container. `?map=7&cp=9` starts at Shub-Dogoth in city 7.

**Authorship:** he's the author of commits (his ask, Dec 23), with Claude as co-author:
`git commit --author="Jamal Olatunji <66044203+JROlatunji@users.noreply.github.com>"`. That's GitHub's private address for him; don't use his real one.

**Permission to publish:** on Dec 23, while he was playtesting, he said fixes can go
"straight up" (live, `main`, `master`) once they pass the tests, telling him when to reload.
On Dec 24 and 25 that came to include level 2, once its tests pass. Check first before anything bigger to New York.

## Level 2: the lab

**The plan is `docs/level-2.md`**, with diagrams. It marks what he's agreed to and what's only suggested. He's having it
built a part at a time, and wants each one right before the next. **Built so far: the arrival and the first room,
Quarantine** (both his call, Dec 23), at `?level=2`, or by finishing Level 1. `&cp=11` starts solo in Quarantine (12: in the fight, 13: the airlock open, 14: shut in it with the wrong answer; 15 to 18, the same for the second room, the stores).
**The whole bride phase is built, church to space (`js/bride.js` the rules, `js/bridecut.js` the timing and camera of the scenes, `js/church.js`, `js/herend.js`, `js/belly.js` and `js/rocket.js` what you see, `scripts/test-bride.mjs`, `&cp=20`), straight after the bar, and its fight was replaced on Dec 25 (“Swallowed”: docs/level-2.md 5), which nobody real has played yet.** Level 2 now finishes with the scorecard.

In short: his old lab has been wrecked by the monsters of Dr Quench, who wasn't invited to the wedding and is holding his
own. Four rooms, one raid-style trick each, then the bride: the space magnet is her ring.
Take it and launch. **Space is Level 3, and he's said to ignore it for now.**

**The two monsters' names are in `js/names.js`** (Dec 29): level 1's is **Frankthulhu** now, and it's still Shub-Dogoth in what's written here and in the code; the last one's **Yog-Sausoth**.

**Built already** (the end of Level 1, live): Shub-Dogoth's last burp sends the wedding cake into orbit; Grace sends
everyone down the Canal Street subway; the train leaves; black; the scorecard. Then level 2.
The subway's sign points to the launch pad, which still fits: the rocket's behind the lab.

**Level 1 leads into level 2** (Dec 25, his loading design): the scorecard on the black screen hides the change. A moment after it's up the
host lays the lab out (`layNext`, `js/sim.js`), everybody's machine does the same from the map's number, draws it in the dark (`Game.ride`) and says so
(`rd` in its inputs), and once the drinks are settled and they're all there, or 25 s on, the host gets "Keep going". After level 2 it's "Play again", from
the train, with nothing remembered. The title screen's street, the textures and the models are never let go of.

**How it's built:** its own map, not part of New York's. `js/level2.js` is the layout as plain numbers (map number `LAB`, -2);
`setMap(LAB)` in `js/level1.js` clears New York out and lays it down, on every machine at once (the number travels in the snapshot,
`d.map`). `js/lab.js` draws it, in place of `Scenery`. What happens is `STAGE_STEP.lab` in `js/director.js`. Quarantine's rules are
`js/ward.js` (the Interns' office: which costume is on both sides); one in costume is `DRESSED` in `js/horde.js`. `js/office.js` draws the room, the airlock's floor that opens and the lab under it (its people are `models/level-2/People`), `js/labmaze.js` makes the second room's mazes out of a number and `js/maze.js` draws it (written as if it were where the first is: `DZ` in `js/level2.js` moves it), `js/wedding.js` the decorations. `scripts/test-lab.mjs` and
`scripts/test-ward.mjs` play them, and
`scripts/test-people.mjs` says if clumsy people could: **balance on that, and on `scripts/test-skilled.mjs` for good players, never on the bots.** The first room's the rehearsal (`PRACTICE`, `js/rehearsal.js`), which came last: it's third in `HALLS`, and the office is moved back by `OFFICE_Z` to make room for it. The boxes in `level2.js` are only what's solid; what's drawn is in `lab.js`, so move both.

**How he works on story:** give people a reason for what they do, and don't have anyone surprised by something they
already know. Don't look things up about his old workplace: all that matters is that he used to work there.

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

- **The other side's costumes:** Grace gives them away only when every real person's on one side and the other's all bots, since it can't be won otherwise. With somebody real on each side, never (the Groom's rule, Dec 25; `stepHunt` in `js/ward.js`).
- **The Level 2 models:** he's having them made by a dedicated modeller, who'll put them on the git. They belong in `models/level-2/`
  (its README says what each one needs). They could turn up on any branch or folder, so `git fetch --all` and look. Then
  `node scripts/check-models.mjs`, look at each one, and copy the good ones to `models/roster/`; `CAST_FILES` in `js/cast.js` loads them.
- **Grace's voice:** 43 lines (and all of Dr Quench's and Jamal's) have a computer placeholder (`scripts/placeholder-voices.py`) till he records them, and 11 recorded ones are being made again
  because the cloned voice had drifted (`again` in the lines file; the kit now checks each line against her clip). The kit is `scripts/grace-kit/`
  (he has it, with his voice clips, on his own PC) and he sends back `grace-lines.zip`. Then: level them with
  `scripts/grace-kit/level.py`, copy them to `audio/grace/<id>.mp3`, build, publish. For new lines, add them to
  `grace-tts-lines.json` and `.csv` with the next free `n`, marked `new`, and send him the folder zipped.
  When a line's words change, delete its old recording, so voice and subtitle never disagree.
- **His playtest of the new ending:** do people find the subway; do the launch and the train sound
  right (I can't hear it); is 20 s long enough to wait for stragglers.
- **Not approved, all noted in `PROGRESS.md`:** the numbers for the random cities, the cake's damage and the
  Caterer; the look of the newest hands; the subway's layout.

## The three women (Dec 25; finished, look approved, no branch left open)

The Maid of Honour, the Florist (she was the Flower Girl: only the name players see changed, her id's `flower`) and the Ex.
What was made and why: `PROGRESS.md`. How: `scripts/guests/women/` (`build.py` makes the models, `check.py` looks for legs through skirts); the Ex's
first-person claws: `scripts/guests/ex-atlas.py`, then `ex-view.py`. What it took many rounds to learn about models he'll like:

- As few triangles as the men (about 450), every face flat, few colours, hard pixels. Joined up: no head floating on a neck.
- **Look at it as big as he does**, face on and from the side, in the game's renderer, before you show him. Thumbnails hide everything.
- His concept sheets are guidance only. Never cut a texture out of one.
- They're grown women, 19 (the Florist), 25 and 30, and have to look it.
- Third-person arms are posed in `js/party-view.js` and `js/poise.js`, not by the clips. Change a model: bump its `?v=` in `js/cast.js` and redo its `images/faces/`.

## What to ignore

- `DESIGN.md`: the drinking rules, the six-level table's Level 1 row, and all of Level 2's plan
  ("heat gremlins", the egg hatching into a beast) are older than everything above.
- Stages after `demo` in `js/level1.js` (`canal` to `boss`) still run with `?cp=3` to `8`, but nothing leads
  to them, and the plan has moved on.

- **Done, Dec 28 (docs/level-3.md, “From the jumps to the shooting”; not seen by him yet).** Was: Level 3, only when he asks: a coherent transition between finishing the jumps and transforming into a Destiny 2 style shooter (his, Dec 28: make a note, “but don't make that yet”). docs/level-3.md, “Shooting it”.

## Before the party: take these out

- **Skip cutscene** (K, or tap; `js/skipscene.js`). The Groom asked for it on Dec 25 for playtesting only. How to remove it is at the top of that file; `grep -rn SKIPSCENE js` finds the rest.
- **The bar's recorder** (`js/record.js`). The Groom asked for it on Dec 25, to balance the last run on how he plays it. How to remove it is at the top of that file; `grep -rn BARRECORD js index.html` finds the rest.
- The **Playtest Groom** (`PLAYTEST` in `js/party.js`). Turning that off turns the skip off too.

## Known gaps

- **BUG, live, found Dec 23 and not fixed (the Groom said to leave it for then): Shub-Dogoth can vanish just as the fight
  starts, so it can't be won.** Its position becomes NaN right after it comes up (`w.horde.x` of `w.dir.bossId`), and the
  bots without sauce stand still. Seen twice out of two in a browser: a TV hosting (`?map=25&cp=9`) with seven bots (groom, dj,
  photo, maid, bestman, caterer, flower). The cause isn't known; the test games in node don't show it. Look first at hits on it as
  the cutscene ends with a missing `from` (`damageHotdog`: knockback is NaN then even when `knock` is 0).
- Sauced players often come last for damage to Shub-Dogoth on the scorecard, because their job is luring. He
  knows; if it feels unfair, swap that red for something else.
- With 2 players one person can owe 6 drinks in a run.
- Not tested: a real iPhone since the zoom fix, or 16 real people at once.

## Suggested skills

- `run`: start the game and see a change working.
- `code-review`: before publishing something as big as a level.
- `loop`: he often asks for this himself ("/loop until…").
- `handoff` (`.claude/skills/handoff/SKILL.md`): the next one goes here, in `HANDOFF.md`.
- `party-game` (`.claude/skills/party-game/SKILL.md`): `/party-game <the job>` when several agents are on the game at once.
