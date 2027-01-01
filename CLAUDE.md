# Til Death Do Us Part-y

## Dialogue

The Groom loves level 2's dialogue as of Dec 25: “Remember this tone throughout!” Before writing or changing any line, in any level, read “The tone” and “What everybody knows” in `docs/level-2.md`, and match them.

**What he says is direction, not script** (Dec 25: “another example of you taking something I said verbatim instead of in general”). When he describes a line, a mood or a sound (“mwahahaha”), work out what he's after and write it fresh, in that character's voice. Never paste his words in. And every line gets read out by a voice: no written-out laughs, groans or noises.

**No little explainer texts on the screen** (Dec 27: “annoying as fuck”). Don't caption what's just happened, count things down or tell people what to do (“Not that one”, “The cult's been let out. 8 left”). Show it, or let them work it out.

## Other agents are working on this too

Several at once, since Dec 26. `main` is what everybody shares, and it's what's live.

- **Your own branch,** from the newest `origin/main`: `claude/<what it's for>`. Never work on, push to or rewrite anybody else's. Never force-push.
- **Stay in your lane.** Change the files your job needs and no others: no tidying, renaming, reformatting or moving things about. These are shared by everything, so make small edits in them, next to what's related: `js/game.js`, `js/sim.js`, `js/director.js`, `js/level2.js`, `js/grace.js`, `js/audio.js`, `css/style.css`. New things go in a new file.
- **Commit small, and merge often:** `git fetch origin && git merge origin/main` before you start, every hour or so, and before you publish. In a conflict keep what both sides were for. If you can't tell, ask the Groom; don't guess.
- **Lists that travel in the snapshot go by position** (`ACTS`, `MOVES`, `KINDS`, `CHECKPOINTS`, `LINES`' ids): add to the end, never in the middle, and never use a number or a name that's there already.
- **After any line of dialogue changes,** run `scripts/placeholder-voices.py`. If `audio/placeholder/` conflicts, take either side and run it again.
- **For small changes only run the tests that matter** (the Groom, Jan 1): the ones covering what you changed, and after a merge, what the merge touched too. The whole suite's for big changes.
- **Publish only with** `scripts/release/ship.sh "what changed"`, after merging `origin/main` and with the tests passing on the merged code. It refuses if `main` has moved on: merge, test, and go again. Never push to `gh-pages` or `main` by hand.
- **Say what you did** in one line at the end of `PROGRESS.md`. Both sides added one? Keep both.
