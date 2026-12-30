# Level 4: Yog-Sausoth

The last level of the whole game (his, Dec 29). **There's no level yet: only the two of them, made and put by.** Nothing in the game uses them.

## What he's said

- You fight Yog-Sausoth, **as a team**. (That's its name: his pick. It was Dogithuluru.)
- **All of you combine into one giant to do it**, like the picture he sent: a robot whose limbs are five others, with an animal's head on each fist and foot.
- **It's in the atmosphere, on the way back to Earth.**
- **Level 3 ends with the station turning into Yog-Sausoth.** Combining is the **start of level 4**, and it isn't to be done yet.
- **The fight's gameplay: don't script it.** (There was a scene of it, to look at. He had it out: `git show d74b7cd:js/duel.js`.)
- **Yog-Sausoth's the long one from the end of level 3, not one that stands up like a person** (“less Eldritch”, Dec 29: he saw both and likes this one much better). Whatever makes it easier to fight, it stays that strange. (The other: `git show 15e321d:js/colossus.js`.)
- **No faces floating about in space by themselves** (“illogical”): when you combine, each head comes in on the limb it's part of.

## What he's said since (Dec 30: newer than the above where they differ)

- Yog-Sausoth blows you off course, you crash-land by the wedding in Eastbourne, Wellington, New Zealand, and it goes for the city. **So the fight's on the ground now, not on the way down.**
- **A physics ragdoll fight, with each of you a part of the giant, and hard to walk without working together.** Different people have the leg above the knee and below it, and the same for the arms and hands.
- **The cake's its heart.**

Three looks for it, out of the game's own models (Claude's, NOT approved; `scripts/concept/level-4/`, nothing in the game uses them): `docs/images/level-4/`. A, Royal Regalia; B, Party Pieces; C, the Pile-On.

## What there is (how it looks is Claude's, NOT approved)

| | |
|---|---|
| **The giant** (`js/plusone.js`) | 18 m. Each limb's one of you, in your own armour's plates and colours, with your own head on it: the feet, the left fist, the shoulders. Whoever's first is the body and the head on it (Jamal, if he's in). The cake's in its chest. It's got a cake knife, and somebody's champagne. Called **the Plus One**: Claude's name for it |
| **How many of you** | The first five are the body, two arms and two legs. After that: wings, shoulders, the knife, knees, crest, belt. Fewer than five, and the cake makes up the rest, in icing |
| **Yog-Sausoth** (`js/leviathan.js`) | The same monster as at the end of level 3 (`js/yogsausoth.js`), made to fight: the bun's a hood, like a cobra's, with eyes on the inside of it; more eyes round its jaw; two great arms with forks on the ends |
| **What it does** (`MOVES`) | A fork, down across you. A line of mustard. Every eye at once. A bite, with its mouth open, so you can see down it. And it reels, roars and dies |
| **Where** (`js/falling.js`) | You're both falling. Black, with stars, and burning; then blue; then clouds, coming up past you; and the Earth under all of it |

## How it could play (Claude's idea. He hasn't seen it, and none of it's built)

**The ground's the clock.** You fall the whole time. Win before you hit it.

**Everybody's their own part, all the way through, and does one thing with it:**

| Part | What you do |
|---|---|
| Legs | Get it out of the way: the mustard, the bite |
| Left arm | Hold off the forks. Fire the bottle |
| Right arm | The knife. It only gets through while a fork's stuck, or its mouth's open |
| Body | Look at it, so that everybody else is pointing the right way. Let the light of the cake off when it's ready |
| Everybody after that | Doubles up on a part: two of you on an arm hit harder, if you do it together |

So nobody can do it by themselves: the legs make the opening, the left arm holds it, the right arm uses it.

**Three parts to it, by how far you've fallen:** burning, and it's only the forks; blue, and it's got its eyes open; the clouds, and it's trying to swallow you, and that's when it can be killed.

## To ask him

1. Is everybody a part of the giant for the whole fight? Or do you start as yourselves, and combine when it's nearly got you?
2. What happens when you win: does it end on the ground, at the wedding?
3. The giant's name.
