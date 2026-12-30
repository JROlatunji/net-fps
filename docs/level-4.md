# Level 4: Yog-Sausoth

The last level of the whole game (his, Dec 29). **There's no playable level yet.** The combination scene runs on its own.

## The Covenant · combination study

Run `npm run build`, serve `dist/` and open [combine.html](../combine.html). Tap or press Space to pause, resume or replay. Drag to orbit, use the arrows to step a quarter second and Home to restart.

- `combine.html` plays the 18.5-second eight-player cut. Jamal forms the head and torso, the Best Man and DJ form the arms, and the Ex and Father of the Bride form the legs. The Maid of Honour and Florist deploy the wings. The Ring Bearer locks the chest plate into place. Open `combine.html?t=18.5` to orbit the finished model.
- `combine.html?crew=groom,bestman,dj,ex,ring` plays the five-player formation.
- `combine.html?crew=groom,bestman,dj,ex,ring,maid,photo,manager,caterer,flower,mother,bartender,crasher` shows every character.
- `combine.html?crew=flower&t=16.5` opens on the final solo pose. Any time in seconds works.

This is a new model and rig (`js/covenant.js`). The scene uses the powered suits from level 3. Jamal takes the centre if present. The next four players form the gauntlets and boots. With eight players, the last three seats belong to the two wings and the chest lock. Other party sizes use the fan behind the helmet for additional players. Unoccupied limbs use ivory armour.

For a match roster, import `Combine` from `js/combine.js` and create `const show = new Combine(game)` after the cast loads. Add `show.root` to the scene and call `show.at(seconds)` using the shared clock until `show.duration`. The standalone viewer supplies its own roster and camera. Test one, five, eight and sixteen players with `node scripts/test-combine.mjs` after building.

## Earlier direction

- You fight Yog-Sausoth, **as a team**. (That's its name: his pick. It was Dogithuluru.)
- **All of you combine into one giant to do it**, like the picture he sent: a robot whose limbs are five others, with an animal's head on each fist and foot.
- **It's in the atmosphere, on the way back to Earth.**
- **Level 3 ends with the station turning into Yog-Sausoth.** Combining is the **start of level 4**.
- **The fight's gameplay: don't script it.** (There was a scene of it, to look at. He had it out: `git show d74b7cd:js/duel.js`.)
- **Yog-Sausoth's the long one from the end of level 3, not one that stands up like a person** (“less Eldritch”, Dec 29: he saw both and likes this one much better). Whatever makes it easier to fight, it stays that strange. (The other: `git show 15e321d:js/colossus.js`.)
- **No faces floating about in space by themselves** (“illogical”): when you combine, each head comes in on the limb it's part of.

## Earlier models (unused in the combination study)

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
