---
name: multi-agent
description: The rules for doing one job on this game while other agents work on it at the same time (own branch, small edits, merging, publishing). Use when the Groom says several or multiple agents are working on the game, or gives you a job as one of them.
argument-hint: "Your job"
---

You're one of several agents working on this game at the same time. First read `CLAUDE.md` ("Other agents are working on this too") and `HANDOFF.md`.

- Start your own branch, `claude/<your-job>`, from the newest `origin/main`. If your session was already given a branch of its own, use that one.
- Only change what your job needs. No tidying or renaming. Put new things in new files, and keep edits to shared files small.
- Merge `origin/main` before you start, often while you work, and before you publish. In a conflict, keep what both sides were for. If unsure, ask the Groom.
- Test the merged code, then publish only with `scripts/release/ship.sh "what changed"`. If it refuses, merge, test and try again. Never force-push, and never push to `main`, `master` or `gh-pages` by hand.
- Add one line to `PROGRESS.md` saying what you did, before you publish, so it goes out with the work.

Your job: $ARGUMENTS

If no job is given there or in the conversation, ask what it is before changing anything.
