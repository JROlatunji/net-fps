# Level 4 · Bridezilla · Draft playtest

In the main game, open the level picker at the bottom of the title screen and select Level 4, or open [the main game with Level 4 selected](https://jrolatunji.github.io/net-fps/?level=4). Choose **Play**, pick a guest and choose **Solo** or **Co-op**.

- **Level 4's start, in the game itself (his, Jan 2): from the end of level 3, the way down to Wellington, and the fight out of the Beehive.** Level 3's scorecard goes on to it, or **Start from › Level 4 · Wellington** (`?level=4&cp=28`; `cp=29` is straight into the Beehive). The way down is a 43 s scene nobody talks in (`js/descent.js`): the rocket heading home past Yog-Sausoth, wound round the Earth; it roars and spews toxic hotdog asteroids, curled-up Fran-Kthulus in green fire; down through the air dodging them; they come down on Wellington (Codex's, `js/eastbourne.js`) and Franks and Fran-Kthulus come out of them, after the people in the street, with the buildings burning; the landing jets, a clip from one of them, the spin, and into the Beehive through its roof. Then the fight (`js/beehive.js`, `js/beehiveview.js`): the Beehive's round ground floor, with the rocket nose down through it and the ceiling open above it, and everybody in their armour with their gun from level 3's last fight. Three lots of level 1's hotdogs (Franks, Wiener Dogs, then Bruisers and Shieldbearers) come out of the hole, the two corridors and the wreck; once they're all dead the front doors open, and the eight dinotanks are waiting on the forecourt in two rows, unpainted, as in the white room, and three of them roar. A Shieldbearer's shield is knocked aside by enough gunfire, or one go of the gauntlet. Nothing happens at the tanks yet (his: the link to driving them is another session). Only the inside of the Beehive is new; everything else is the repo's own (his: “Don't make any new assets for this except for the inside of parliament”). The shots, numbers and look are Claude's, NOT approved.
- **The beginning is a white room** with the eight dinotanks in a line, unpainted (the Groom, Jan 2). Run up to one and jump in (Space, or the Jump button), and it turns into yours. You see it through your own eyes, with your gun, and everybody's in their armour from level 3's last fight (his); once you're in, it's from outside, to see it change. On your own, the rest of the party takes the others, and it goes on to the combine and the fight in the seat you chose. In co-op it's where you wait: friends turn up in it as they join, you can get out and change your mind, and whoever hasn't picked when the host presses **Play** gets what's left. `js/hangar.js`, `js/berths.js` (who gets which), `js/plain-tanks.js`, `scripts/test-hangar.mjs`.
- **You can drive them round it** (his, Jan 2: “be heavily inspired by the warthog from halo 3 and make the controls and handling as close to that as possible”). The room's 260 m by 230, with hills, ramps, a washboard, and targets that break and stand up again. On your own, **Play** (or Enter) is what sends everybody else to their tanks and starts the combine. The numbers and the weapons are Claude's, NOT approved.

  | | Keys | Phone | Pad |
  |---|---|---|---|
  | Throttle, and back | W, S | Left thumb | Left stick |
  | Steer: it goes round to where you're looking | Mouse (or A, D) | Drag | Right stick |
  | Handbrake | Space | Brake | Left trigger |
  | Fire | Left button | Fire | Right trigger |
  | Roar (the horn) | Q, right button | Roar | B |
  | In and out (it pulls up first) | E | Jump, Out | X |

  Three guns, as a Warthog has: a chaingun (T. rex, Spinosaurus, Dilophosaurus), a gauss cannon (Triceratops, Stegosaurus) and six rockets (Brachiosaurus, Ankylosaurus, Parasaurolophus). Nobody's hurt; a rocket shoves you. **Each of them's got its own voice** (his, Jan 2), and its jaw goes with it: T. rex, a ragged bellow; Triceratops, two snorts and a bull; Brachiosaurus, a long song; Spinosaurus, a crocodile's rattle that tears open; Ankylosaurus, three grunts; Stegosaurus, a bray; Dilophosaurus, hoots, a scream and a hiss; Parasaurolophus, two notes on a horn. And an engine each, with gears. All worked out in code, no files: `js/tank-voices.js` what they are, `js/tank-sound.js` plays them; `node scripts/test-voices.mjs <folder>` writes every one as a .wav. `js/hog.js` how it drives, `js/proving.js` where, `js/tank-guns.js`, `js/tank-sound.js`; `scripts/test-hog.mjs`.
- **Wellington to Eastbourne** is a separate part of it (his, Jan 2), in **Start from**: the dinotanks stand side by side across the road outside Wellington Station, and you drive the 4.3 km of road round the harbour, past Petone and Seaview. On your own, the party gets into the rest and follows you. With other people it goes by what the host picked. **The road's three times as wide as it really is** (his, Jan 2: “even though it's not accurate”), from 60 m across at Wellington to 32 m round the bays, because there'll be eight of you going down it at once, running from destruction; its bends are eased to suit, and there's no barrier up the motorway. **Nothing goes on this road that isn't really there** (his, Jan 2): it's for his best friends, who all live in Wellington, so a made-up tunnel, or a container yard, is “bad”. Look it up first. Widths and distances can stretch; what there is, and where, can't be invented. **Petone and its beach are the arena** (his), the only one: the Esplanade, Jackson Street, and the real streets between them (Te Puni, Victoria, Nelson, Bay, Buick, Cuba, William), Petone Wharf to drive along, and the sand. Where everything is comes from OpenStreetMap; what the buildings look like, and which shops are named, is Claude's from written descriptions, NOT approved. The urupā on Te Puni Street is left out on purpose: there are trees there, with a hedge round them that you can't drive through. `js/petone.js` has all of it; `js/harbour-course.js` makes it solid. **Nothing happens at the end of it, yet** (his: it's a draft), and there's no Play: it's only a drive. The scenery's Codex's (`js/eastbourne.js`, `js/harbour-road.js`; `node scripts/build-eastbourne.mjs` for the tour of it by itself); what's solid, who follows who and where you start, `js/harbour-course.js`; `scripts/test-harbour.mjs`. The road's adapted from OpenStreetMap's (ODbL), so there's a credit for it in the Esc menu (his, Jan 2), and none on the screen while you're driving.
- Solo can also start at the boss fight, combine replay or walking and jumping tutorial.
- For co-op, one person selects **Host a game** or **Host as observer (TV)**. Friends enter the four-letter code in the usual Co-op menu, even if they have a different level selected. The host selects **Play** when ready. Up to eight people pilot Bridezilla, with bots in empty seats.
- This draft covers the combine and beach fight. The journey through Wellington and the transition from Level 3 are still undecided.

The old playtest link forwards to the main game. The separate practice builds below are development tools.

## The Covenant · eight-player walking practice

Open `combine.html` for the playable prototype. It runs separately from the campaign. Each player gets a 15-second transformation sequence of their own powered suit folding into a limb, sword or shield. After the personal crest, all eight pieces hover apart around the suspended chassis. The thighs, boots, arms and equipment lock in pairs before the machine lands. Tap or press a key as the offline sequence starts to enable sound. The TV camera follows the Groom into the right shoulder.

### Bridezilla

Open `combine.html?boss` for solo play or `combine.html?lan&boss` for a room. Grace sits in the helmet and calls in eight tank pilots. Each dinosaur head and pair of tracks travels with its cockpit into the finished machine. The knees absorb the landing, the skirt panels open and the camera turns into the fight. In solo play you start on shield. Tap a seat or a numbered badge to change roles. Use WASD, the arrow keys or the movement stick on the left.

`js/bridal-rig.js` builds the rigid shells in joint space. `js/bridal-fold.js` moves tank parts onto the arm, leg and weapon mounts. `js/bridal-train.js` articulates the skirt. The boss keeps the existing physics, seat mapping and weapon reach. `js/brawl-view.js` blends the landing and salute back to the simulated pose before control starts at 15 seconds.

Build the portable version with `node scripts/build-practice.mjs boss Bridezilla.html`. Run `node scripts/test-bridal-rig.mjs` to check pivots, boot contact and reach, then `node scripts/test-bridezilla.mjs Bridezilla.html` for the offline reveal, touch and keyboard controls.

### Walking practice

The white practice arena has a flat starting circle, rolling hills in both directions and markers ten metres apart. The counter tracks signed displacement from the start. There are no enemies, damage or time limits.

### Playing together

Run `npm ci` and `npm run brawl` on one computer. On a trusted local network, open the address printed by the server on each device. The root redirects to `/combine.html?lan`. Use **Host a game** for a playing host or **Host as observer (TV)** for a shared screen with eight separate controllers. Join using the four letters on the host screen, then the host presses **Play**. Keep the host tab visible. On a static build, `combine.html` without `?lan` uses PeerJS and the game's relay configuration.

Players get the next vacant seat in join order. The highlighted portrait shows your role. Vacant seats have dim portraits and basic helpers. Solo defaults to the right hip. All eight human seats stay under their owners' control even when they let go. Disconnecting frees the seat.

| Order | Role | Up / down | Left / right |
| --- | --- | --- | --- |
| 1 and 3 | Right and left hips | Swing thigh forward / back | — |
| 2 and 4 | Right and left knees | Bend / straighten | Tilt foot |
| 5 | Right arm | Swing shoulder forward / back | Extend / curl elbow |
| 6 | Sword | Raise / lower blade | Draw back / thrust |
| 7 | Left arm | Swing shoulder forward / back | Extend / curl elbow |
| 8 | Shield | Aim high / low | Pull in / push out |

Each arm pilot moves the whole arm and hand. The sword pilot controls angle and reach relative to the right hand. The shield pilot sets the direction of the guard independently of the left hand. The weight of each piece and its contact with the ground feed back through the arm. Try lifting the sword arm while your partner lowers the blade for a level thrust.

The shield is 8.25 metres tall. Release the stick to guard straight ahead. Hold up or down to cover high or low, or push diagonally forward for a 45° guard. Push right to extend or left to pull in. The two cyan arrows show the actual direction of the shield as it moves under load. Only the shield pilot sees them.

In Solo, pause with Escape or the existing pause button. Use left and right or swipe horizontally while paused to switch roles. Resume with Escape or **Resume**. The standalone HTML opens on your transformation. To replay it, pause, quit to the menu and choose **Solo**.

To try a role on your own, open `/combine.html?lan&seat=sword` and choose **Solo**. Replace `sword` with `shield`, `right-arm` or `left-arm` to switch roles. The legs wait for a leg pilot, so you can practise the arm movements standing still. Multiplayer uses join order regardless of the link.

Use Level 1's movement stick, WASD or arrow keys. To step, bend one knee and swing that thigh forward while the opposite foot stays planted. Straighten the knee before shifting weight. Swap sides. In Solo, try a four-count rhythm on the right hip. Push forward for one beat, release for one beat, then pull back for two beats. Aim for one beat every 0.9 seconds (about 67 BPM). The helpers start when you move a leg. A fall cuts joint power for about two seconds before the machine stands up on the slope.

The host runs the 17 rigid bodies, 14 hinges and two sliding joints at 90 Hz in the vertical plane. Gravity is 10 m/s², with limited drive torque and a slower swing for each joint. A strong boot contact sends its time, position and strength to each screen for the low thud, dust and camera reaction. Traction and collisions move the machine. The ground mesh and contact surface share the same height samples in `js/hills.js`. Open `combine.html?practice` to go straight to solo walking for testing.

Build a standalone offline copy with `node scripts/build-practice.mjs shield dist/Shield.html` after installing dependencies and building. The first argument is the initial seat, for example `right-arm`. Open the resulting file in a current browser with WebGL 2. All eight pilots and their textures are embedded. The network lobby is only available in the regular build. Run `node scripts/test-practice-html.mjs dist/Shield.html` to check keyboard and touch input with networking disabled.

After building, run `node scripts/test-ragdoll.mjs` for physics and `node scripts/test-brawl-room.mjs` for the eight-seat LAN room, including keyboard and touch. Browser tests use Playwright and accept `CHROMIUM` for a local executable.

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
