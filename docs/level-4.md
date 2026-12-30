# Level 4: Yog-Sausoth

## The Covenant · eight-player ragdoll fight

Open `combine.html` for the playable prototype. It runs separately from the campaign. Eight powered guests dock into the two halves of each arm and leg. They stay there for the fight. The chassis carries the helmet and torso.

### Playing together

Run `npm ci` and `npm run brawl` on one computer. On a trusted local network, open the address printed by the server on each device. The root redirects to `/combine.html?lan`. Use **Host a game** for a playing host or **Host as observer (TV)** for a shared screen with eight separate controllers. Join using the four letters on the host screen, then the host presses **Play**. Keep the host tab visible. On a static build, `combine.html` without `?lan` uses PeerJS and the game's relay configuration.

Players get the next vacant seat in join order. The highlighted portrait shows your joint. Vacant seats have dim portraits and basic helpers. In Solo you have the right hip. All eight human seats stay under their owners' control even when they let go. Disconnecting frees the seat.

| Order | Joint | Up / down | Left / right |
| --- | --- | --- | --- |
| 1 and 3 | Right and left hips | Swing thigh forward / back | — |
| 2 and 4 | Right and left knees | Bend / straighten | Tilt foot |
| 5 and 7 | Right and left shoulders | Swing arm forward / back | — |
| 6 and 8 | Right and left elbows | Curl / extend | Tilt hand |

Use Level 1's movement stick, WASD or arrow keys. To step, bend one knee and swing that thigh forward while the opposite foot stays planted. Straighten the knee before shifting weight. Swap sides. To punch, wind up at the shoulder and extend through the elbow. Fists and boots deal damage on impact. A forearm or fist can intercept a shot. A fall costs health and cuts joint power briefly.

The host runs the 13 rigid bodies and 12 hinges at 90 Hz in the vertical plane. The torso gets limited balancing torque. Traction and collisions move the machine. The long boss attacks with lunges and projectiles. `combine.html?fight` goes straight to solo physics for testing.

After building, run `node scripts/test-ragdoll.mjs` for physics and `node scripts/test-brawl-room.mjs` for the eight-seat LAN room, including keyboard and touch. Browser tests use Playwright and accept `CHROMIUM` for a local executable.

### The demo (Dec 30, Claude's, NOT approved)

- **How long, how hard:** about a minute a fight. Yog-Sausoth has 130 health, and below half it attacks a fifth sooner. A shot costs the Covenant 10, a lunge 10, a fall 3 (it falls about nine times a fight, and the fall's own 2 s on the deck is most of the cost). Measured with pretend people, not real ones: eight clumsy people win about one go in five, one or four about half the time, and the vacant-seat helpers alone in 15 s. Every number is `TUNE` in `js/ragdoll.js`; `node scripts/test-brawl-people.mjs` says whether people could still win.
- **Sound** (`js/brawl-sound.js`): the game's own samples (`audio/sounds.bin`) for each guest docking, blows, blocks, footsteps, falls, its shots, lunges and rage, the win and the loss; and Jamal's Hard-Wired Pursuit, from the top as the party combines, then round its metal breakdown, as in level 3's last fight. It's worked out from the snapshots, so every screen hears the same fight; with a TV hosting, the controllers keep quiet. `node scripts/test-brawl-sound.mjs` plays a fight to a pretend speaker.
- **Not seen or heard by anyone yet:** nothing here has been in a browser (the cloud machine can't run one). In Solo you're the right hip and the helpers do the rest, so Solo can be won without touching anything.

## Earlier combination study

Run `npm run build`, serve `dist/` and open [combine.html?film](../combine.html?film). Tap or press Space to pause, resume or replay. Drag to orbit, use the arrows to step a quarter second and Home to restart.

- `combine.html?film` plays the 18.5-second eight-player cut. Jamal forms the head and torso, the Best Man and DJ form the arms, and the Ex and Father of the Bride form the legs. The Maid of Honour and Florist deploy the wings. The Ring Bearer locks the chest plate into place. Open `combine.html?t=18.5` to orbit the finished model.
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

1. What happens when you win: does it end on the ground, at the wedding?
2. The giant's name.
