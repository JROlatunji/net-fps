---
name: fun-design
description: Compares any part of this game (a level, fight, room, weapon, enemy, objective, screen or idea) with the 20 “Game Mechanics That Make Games Fun” cards, says what's missing, then builds the best improvements. Use when the Groom calls /fun-design, or asks what would make something more fun, why it's boring or flat, or how it measures up against the cards.
argument-hint: "What to compare: a level, a fight, a weapon, an idea"
---

Compare this with the cards, and make it more fun: $ARGUMENTS

If nothing's named there or in the conversation, ask what to look at. Don't review the whole game unprompted.

The 20 cards are in [cards.md](cards.md). Read all of them, every time: the useful one is often not the obvious one.

## 1. See what's really there

- Read `CLAUDE.md`, then the part's own plan in `docs/`, its newest lines in `PROGRESS.md`, and anything the Groom has said about it. What he's approved, turned down or called perfect counts for more than any card.
- Read the code that runs it. Docs go stale. Get the real numbers: wind-ups, damage, timers, how many enemies, what a reward's worth.
- See it running if you can: start at its checkpoint (`HANDOFF.md`, “Start anywhere”), use its `scripts/test-*.mjs` or `stills-*.mjs`, and for level 3's last fight `scripts/fun.mjs` (`docs/fun.md` says what that can't tell you). Say what you ran and what you only read.
- If it's an idea that isn't built, judge the idea, and say that's what you did.

Then put in one sentence what a player does there, over and over, and where it sags.

## 2. Compare

Go through all 20 and give each one a verdict:

- **Has it:** it does what the card's for, even if it does it another way.
- **Weak:** it's there, but breaks a “How to build it” point or makes the card's “Common mistake”.
- **Missing, and it would help.**
- **Doesn't fit here,** and why, in a few words.

Back up every “has it” and “weak” with something you found: a `file:line`, a number, or a moment in play. “Doesn't fit” is a proper answer, and most cards won't fit most things. This isn't a checklist, and more ticks don't make a better game.

## 3. Choose

Pick the one to three changes that fix the sag for the least added complication. In this order:

1. Mend a weak one that's there already.
2. Join up two things that are there already (cards 6 and 20).
3. Something new, only if neither of those will do.

Throw out anything that breaks one of the house rules below, or that you already think is a bad idea.

## 4. Tell him

Short, and in plain words:

- What sags, in a sentence.
- A table of only the cards that matter: card, what's there now (with the evidence), what you'd change. Then one line naming the cards it already does well, and one for those that don't fit.
- What you're building, best first, and what each will feel like to play.

## 5. Build it

Calling this skill is him asking for the improvements, so carry on and build the ones you picked. Stop after step 4 and wait only if:

- he asked just for a comparison, suggestions or a plan;
- it would change something he's approved, or go against something he's said;
- it's big: a whole new system, a fight's rules replaced, or a level laid out again. Build the smaller ones, and ask about that one.

While building:

- Follow the `party-game` skill for the branch, small edits, merging, tests and publishing.
- The “Paste this” words on a card are a starting point. Fit them to this game. Its numbers are guesses for some other game, so tune them here.
- Check that it did what the card's for, not only that it runs: measure before and after (time to die, wind-up length, how many take the risky way), and look at it in the browser if it's something you see. Run the part's own tests, and balance on the pretend people, never on the bots.
- In the part's doc and `PROGRESS.md`, note which card it came from, and that the numbers, words and look are Claude's, NOT approved, till he says so.

Finish with what changed, before and after, what you couldn't test, and how to jump straight to it (`?level=…&cp=…`). Whether it's fun is for him to say, not you.

## House rules beat the cards

| Card says | Here |
|---|---|
| Announce, warn, count down, show the gap (3, 10, 12, 16) | No explainer texts or countdowns on the screen. Do it with light, sound, music, a pose or the room itself |
| Add a mechanic | **No new mechanic during a fight.** Teach it before, or do more with one they know |
| Restart at once (14) | Only where the design has a restart. The bride's fight has none, and he's said never to put a reset back in |
| Help whoever's losing (11) | It's co-op, so that's a struggling team, or the player who's down. Never anything that looks like pity. With the bride, he only wants it balanced by how many enemies there are |
| Your best run, your ghost, one in 20, 30 chests (13, 15, 16) | It's for one party, and most people will play it once. It has to pay off the first time |
| Pause to choose (5) | Up to 16 people share the game. Never stop everybody for one person's choice: put it where they're resting anyway |
| Bank it, or lose it all (2), one thing for two uses (8) | Fine if a drunk guest gets it without being told. No hidden rules |
| Rest with no enemies (18) | Yes, but nobody stands still waiting: no objective holds anyone in one spot for more than 10 seconds |

Also:

- It has to work from 1 to 16 players, with bots filling in, on phones and laptops.
- It has to belong to the story of his life and the wedding. A “coin” here is something that would really be there.
- Any line of dialogue follows “Dialogue” in `CLAUDE.md`.
- Nothing that costs money to make.
- If he's said something newer than this table, go with what he said, and correct the table.
