# Level 3: The Space Station

**Built: its opening scene** (`?level=3`, “The opening” below), **and the jumps** (`?level=3&cp=24`, “The jumps”), in plain blocks with no textures. How they'll look is for somebody else to work out with him: [the handoff](level-3-visual-handoff.md). **And the three fights** (`?level=3&cp=25`, 26 and 27; “In the game” under “The fights”), as far as the magnet being on. Jamal asked for it on Dec 25, 2026.

**His:** it's in space, a spacewalk on the International Space Station. The first part is HEAVILY inspired by the jumping puzzles in Destiny 2's Whisper of the Worm, with the hard fights at the end. The story is getting the space magnet into position so you can pull the cake out of orbit. None of the monsters from levels 1 and 2: a whole new set, drawn from Destiny 2's raids. **Everything else is Claude's suggestion and hasn't been approved**, every number and line included.

**In one line:** the cake's going round the Earth, something out there has started worshipping it, and the only place to grab it from is their altar, at the far end of the space station.

| | |
|---|---|
| **Players** | 1 to 16, bots included, as before |
| **Length** | About 12 minutes for this part: 6 of jumping, 6 of fighting |
| **Starts** | In the airlock, with the magnet |
| **Ends** | The magnet's in its mount and it's on. Pulling the cake in is the second part, and isn't planned yet |
| **Feels like** | Getting lost somewhere enormous with your friends on the radio, and then being jumped |

![The whole route](images/level-3/1-map.png)

## What makes the Whisper work

What the guides agree on, and what we do with it. (Where they came from, and what they couldn't settle: the bottom of this page.)

| In the Whisper | Out here |
|---|---|
| **You drop through a hole and you're on your own** in somewhere huge. No markers | The hatch opens under your feet and there's the Earth. No arrow, no line on the floor |
| **The way on is where you're not looking:** left when it looks like right, down and behind you, round a corner you can't see past | The same, six times. Somebody finds it and shouts |
| **The walls shove you off** | The radiators do |
| **You fall a lot, and you respawn close by.** It only costs you seconds | The same: your tether pulls you back in |
| **A clock over the whole thing:** 20 minutes on hard, 40 on normal | The cake. Every time it goes past, there's less of it |
| **Hidden chests** off to the side | Five slices of your own cake |
| **It goes quiet, and then it's nothing but fighting:** three rooms where the door won't open till everything's dead | Three decks, the same rule |
| **Three bosses, locked up in the last room.** You let them out | Three of them, praying. You choose who to disturb |

**The one thing it got wrong:** players who weren't good at jumping got stuck while their team went ahead and fought the boss without them. At a party, on phones, a few drinks in, that would be half the room. So most of the rules under “Falling” are there to stop it.

## The story

**It explains level 1** (the Groom, Dec 26: “This explains why there were franks on earth too”). The Franks in New York were people. The cult scratches a hotdog into somebody, and that's what they turn into. It had been to New York before you ever got to the cart.

**Then the cake went up.** It's made of hotdogs, it's the biggest there's ever been, and there it is, all lit up, going round and round the Earth. They've come from all over to kneel on the outside of the space station and watch it go by. They're covered in its icing sugar. Every time it passes, they reach up and take a little.

🔸 **Still open:** why the cult was in New York, and whether you ever find out in the game that the Franks were people. Nobody says it in the opening: you see it done, and you can work it out. **In level 1 there are two signs of it** (his, Dec 26): the mark comes up on the cart guy, just before the hotdogs come out of him (`js/spill.js`), and it burns itself into the street under the cart, and Shub-Dogoth comes up through the middle of it. So the cult did that to him, and summoned that too. Nobody mentions either.

**They come from the garden** (the Groom, Dec 27): the other world through the right portal, in section 8 of the jumps. It's their home, not somewhere they've never been.

The far end of the station is where it comes closest. So that's where the magnet has to go, and that's where they've put their altar.

The crew were out on the hull when they came (the opening). They're Franks now. So **Franks can be in this level too:** the ones who used to be astronauts.

**They're not angry with you.** They hardly notice you, to begin with. It's only when they work out what the magnet's for.

## The opening

Built twice (Dec 26). The first one was “bad” (his): you missed the cake, and followed it. **This is his story:**

> The magnet has to be installed outside the space station, on the module for experiments, so we can use it to pull the cake out of the dangerous orbit it's in. We fly past the station and see it overrun with alien shadow creatures. They worship the cake as it flies by, etch hotdog symbols into the station, prostrate themselves and chant loudly. We have to dock at the port, but the module's on the other side of the station. Grace laments that we'll have to get there through the cult.

96 seconds. When each part is: `OPEN` in `js/level3.js`. What you see: `js/opening.js`; the Kneelers are `js/devoted.js`, the rest of the cult `js/cultists.js`, the astronauts `js/spaceman.js`. **His (Dec 26):** the symbols are ethereal blue; you come up on the cake, you don't start on it; the station's much larger and the cultists smaller; every kind of cultist from the concept pictures is in it; astronauts are attacked, and have the hotdog scratched into them, and it turns them into level 1's Franks; and one of them turns its head right round to look at you. The shots, the words and the sounds are Claude's, NOT approved.

| | What happens | Who says what |
|---|---|---|
| **1. Coming up on it** | Quiet, behind the rocket, and a spark a long way ahead. Past the rocket, and all the way to it, in one go | *(Nobody says anything.)* |
| **2. Too low** | It's the cake. It's skimming the air, on fire underneath, and bits are coming off | **Grace:** “Look how low it is! Once more round and it’ll burn up!” |
| **3. The plan** | All of you round the magnet, and one move in, till Jamal's looking at you through the middle of it | **Jamal:** “The magnet can pull it clear. But not from in here.” · **Grace:** “Then where?” · **Jamal:** “Outside the space station. We can integrate it with the experimental module.” |
| **4. Past the station** | It slides by behind the rocket, huge and dark, with Watchers' beams going over it. A sail wipes it away | **Grace:** “Why are all its lights off?” |
| **5. Along it** | In among them, all over the hull, and glowing hotdogs scratched into it everywhere, in time with the chant | *(Nobody says anything.)* |
| **6. One of them scratching** | Its claw on the end of the line, a stroke at a time. It lights up, and they go down on their faces | **Grace:** “Is that a hotdog?” |
| **7. The astronauts** | One's running at you. Another's down, one's come off altogether with a Watcher on him, and there's a Bearer with its knife up. The ones on all fours catch the first, and drag him back the way he came | *(Nobody says anything. His: it's obvious what they're doing.)* |
| **8. What it's for** | Three of them, held up against the hull. The same hotdog's scratched into the front of each suit. His arms and legs go the wrong way, his visor fills with blood, the suit splits down the front, his ribs open, and his insides come out in links. There's something in there pushing its way out, and it's a Frank. Screaming all through it (his: more grotesque, body horror, blood and guts). `js/gore.js` | *(Nobody says anything.)* |
| **9. The ones who lead them** | The Choir, lighting up in turn as each sings, and over them the Carver, the Choirmaster and the Starer | *(Nobody says anything.)* |
| **10. The cake comes up like the Sun** | Behind the three of them. Then from right above; then from in front, every face turned after it, and arms up | **Grace:** “They’re worshipping our wedding cake!” · **Jamal:** “It is made of hotdogs.” |
| **11. One of them looks round** | From right behind it. Its head comes round, a click at a time, till it's looking at you | *(Nobody says anything.)* |
| **12. You dock** | At the port, side on (his: not by the tip), with four Franks stood on the hull waiting; and up, till you can see a violet light at the other end, over all their heads | **Grace:** “There’s only one place to dock. Tell me that module’s right next to it.” · **Jamal:** “It’s on the other side.” |
| **13. Over all of them** | One long shot, over the cult and between the three, to the empty cradle; round it; and back at everything in between. The chant stops dead. They all look up. And there's one right in front of you | **Grace:** “And a whole hotdog cult in between. How are we meant to get through THAT?” |
| **14. Into the airlock** | Out of the flash, straight into the airlock (his, Dec 27), and the rocket's round door rolls shut behind you. You're going straight ahead, till you see through the window in the great round door to the station: it's pandemonium in there (his), and three more of the crew are Franks, right up against the glass. So: helmets on, the magnet in, and right, to the gap. **It goes on in there after you've been given control, and the door out's a round one that you open, with the switch by it, over the gap** (all his). `js/airlock.js`, `js/rounddoors.js`, `js/pandemonium.js`, `LOCK` in `js/level3.js` | **Jamal:** “We’ll go through the inside. It’s straight ahead.” · **Grace:** “Look, there’s still some of the crew left!” · **Jamal:** “Not any more.” · **Grace:** “Then which way do we go?!” · **Jamal:** “Round the outside. Helmets on.” · **Grace:** “And if somebody falls?” · **Jamal:** “That’s what the magnet’s for.” Once the door's open: **Grace:** “That’s a long way down.” · **Jamal:** “It’s all the way down.” |

### What was wrong with it, and what was done (Dec 26, his ask: find everything that stops it being a masterpiece)

| | What was wrong | What was done |
|---|---|---|
| 1 | The Earth was a beach ball: small, round, and still | It's far too big to see round now, goes by underneath, and has a thin bright edge of air |
| 2 | Everything was evenly lit, so nothing stood out | It's night on the station. The light comes from the Sun behind it, the symbols, and them |
| 3 | The cake turned up as a speck, which is the one thing they're all there for | It rises with the Sun behind it, rays and all |
| 4 | The danger didn't read: the fire was pretty, and the rocket was already right there | It's coming to bits, in the edge of the air, and you're a long way back |
| 5 | The plan was a line-up, with the magnet spinning in front of faces | One move, ending on Jamal, through the magnet, on the line that matters |
| 6 | They knelt any old how, on a bare deck | Rings, all facing in, on a circle they've scratched, with a line to each of them |
| 7 | The claw wasn't on what it was scratching, and there was a wall with an edge to it | It follows the line; and the hull goes on |
| 8 | You couldn't tell where you had to get to | A violet light on the module, seen from the port and flown to |
| 9 | Grace said what you could already see, twice | One line cut, two rewritten |
| 10 | It ended on a lot of small lights | It ends on one of them, in your face |
| 11 | Cuts between shots that didn't match: the Sun, the sails, an empty start to the docking | One Sun, a sail to cut on, and the rocket's in from the start |
| 12 | Dead silence under the talking, so the real silence at the end was nothing special | A low hum under all of it, that stops when they do; then a tick for each one that looks up |
| 13 | The scratching was cropped on a phone held upright | Wider there |

| 14 | It began on the cake, from nowhere (his) | You come up on it, from behind the rocket |
| 15 | The station was too small, and they were too big on it (his) | Twice the size next to them, with more of it, and about three times as many of them |
| 16 | There was only one kind of them (his) | All of them: the ones on all fours, Bearers, Watchers, the Choir, the Carver, the Starer and the Choirmaster |
| 17 | They weren't a danger to anybody (his) | They hunt down the astronauts |
| 18 | Nobody noticed you till the very end (his: the head turning was in the first go at it) | One of them looks round, and it's put before you dock |

**Only he can say:** if the chant's clear and the right loudness, and if it's funny. Real voices will do more for it than anything left on this list.

**What it changes in the plan below:** they're a cult, and it's the hotdogs in the cake they worship. The magnet goes on the module for experiments, at the far end, and the great flat deck in the middle of the station is theirs. So the last deck and its altar (“The three”) want moving to go with it. Not done yet: that's for him to say.

**The chant** is one word, two beats, and forty-odd voices: `scripts/chant.py` makes `audio/chant.mp3`, `js/chant.js` plays it, and they bow to it (`CHANT` in `js/level3.js`).

**How you get here:** finish level 2, and “Keep going” on its scorecard (his, Dec 26); or straight there from the picker (“Level 3 · The space station”). It ends on “That's level 3 so far!”, until there's more of it.

To film it, or get stills: `scripts/film-opening.mjs`. To test it: `scripts/test-opening.mjs`.

## Moving in space

You run and jump as you always have, with two changes. You learn both in the airlock.

| | |
|---|---|
| **You weigh less** | You go about twice as high and hang in the air about twice as long |
| **A puff** | Press jump again in the air and your suit gives you one push. You get it back when you land |

**Why you don't float off:** your suit's jets hold you down on the station. No free flying in every direction: it makes people sick, it needs buttons a phone hasn't got, and nobody can fight like that.

**Your suit half holds you up** (his, Dec 26: “their space suits are a good enough explanation as to why they can semi levitate”). Press again in the air for the push, and **keep holding it to float**: the jets lift you a little, less and less, then let you down slowly, till they run out. You get it all back when you land. Slower along, the longer you float, so you can see you're going to miss, and steer.

| | Now | In space |
|---|---|---|
| Gravity | 22 | 9 |
| Jump | 7.2 (1.2 m high) | 6 (2 m high, 3.1 m with the push, a bit more with the jets) |
| Along, in the air | what you ran at | 7 m/s at most, and 5 once you've pushed |
| Jets | | 3.2 s of them |
| Furthest you'd get, on the flat | 5.6 m | 25 m, and about 5 s in the air |

**How far apart things are:** 13 to 23 m on the big ones, between 60 and 93% of the furthest you can go. The numbers, and the step that uses them, are `P` and `step()` in `scripts/jumps/model.js`. Claude's, NOT approved, and none of it's in the game yet.

### Falling

Nobody dies from it. The magnet has you back at your last checkpoint a second later, with all your health.

- **The checkpoints are small magnet holsters,** the same as the one on the module for experiments (his, Dec 26; they were yellow handrails, and nobody calls them that any more). There are 10 (he cut 13 of the 23, Dec 27). Get to it and the space magnet's plugged in there, and that's what pulls you back if you fall. **Everybody has their own** (his, Dec 27): you only see yours, nobody else's getting further does anything for you, and nobody's brought along to the last room. (Its door waits for all of them.)
- **Grace is snarky about it** (his, Dec 27) once you've been pulled back to the same checkpoint 4 times, and every 3 after that, with 45 s between any two. Only you hear it, and the TV. A new checkpoint, and it starts again. In the game: `js/teases.js`, the words are `fell1` to `fell16` in `js/grace.js`. The words and the numbers are Claude's, NOT approved.
- **It costs you time, and it's on the scorecard:** falls get a column. No health lost while you're jumping.
- **Fall three times from the same rail** and you come back at the next one, if one of your friends is already there. They've reeled you in.
- **The door at the end of each section opens once half of you are there.** Twenty seconds later everybody else is pulled in. Nobody waits for ever, and nobody misses the fight.
- **On your own,** three falls takes you on anyway.

### The cake's the clock

It comes past every three minutes, from the moment the hatch opens. You see it rise over the edge of the Earth, and there's a small countdown. That's all there is on screen.

- **As it goes over, every one of them stops and looks up,** for six seconds. Free hits, a breather, or a clear run past. So people start to watch for it.
- **Each time, they take some.** You can see it's got smaller. How much of your cake made it home goes on the scorecard.

So being slow costs you something everybody can see, and it never ends the level.

---

## The jumps

**In 3D, in grey, to look round and to play** (Dec 26): `scripts/jumps/`. `model.js` is where everything is, what you do on it (`ROUTE`), what moves and how you jump; `check.cjs` does every jump and every walk with the same controls you'd have, and stands still on everything that ought to throw you off; `build.mjs <folder>` makes the page. It isn't in the game, and it hasn't been fitted to the station in the opening.

**Eighth go: why wouldn't people just jump on to the space station?** (his). They would, so there's nowhere on it to land. **Two ways, on a switch on the page, for him to choose between:** *round backs*, with nothing to grip, so you slide off the side and can't jump from it; or *solar arrays* (his idea). The first try at those “look like little fences” (his), so they're wings 44 m tall now, along the edge of the modules, with more standing on their own on the far side: a canyon of them, open at the top and the bottom. `check.cjs` tries both (`node scripts/jumps/check.cjs arrays`): it lands on every bit of the outside and tries to stay. Pale and flat with an orange edge is the only thing you can stand on.

**He chose the solar arrays** (Dec 26: “Baseline solar panels as the design choice for barriers”). The switch is gone.

**Fourteenth go: his second log.** On the leap of faith he came in high and landed on top of the wall over the ledge, which is slippery: it's 16 m higher (his), so you hit the face of it and drop on to the ledge. Once a wrong portal had caught you, handrails never counted again, so he went from the leap back to 8: fixed. The slanted shafts are a bit further apart, or you could miss the first one out.

**Thirteenth go: what his first log said.** “Just too far to make it.” On three of his four goes he'd run off the edge a moment before his jump, so it used up his push and he never got the jump. So you've 0.15 s after the edge now, on every jump (Claude's, NOT approved; put it in the real game too). He pushes 0.4 to 0.5 s after he jumps: the leap's 27 m now, 88% of the furthest you can go, and that gets him there, even shot at. Pushing straight away doesn't. Two of the machine's platforms moved a bit, or that extra metre let you miss one out. He got to section 7 in 2:53, with three falls: a lot quicker than the 10 minutes we're after.

**Twelfth go: the leap at the tiny hole, and a log.** The jump at the end of 7, into 8, wasn't hard enough: “much further away and easier to miss, therefore further down so that we reach it near the end of our jets” (his). It's 29 m now and 10 down, 94% of the furthest you can go; push too soon and you can't make it. What to land on is 1.5 m wide. The three shooting are higher up, so you can't land on their ledge, and a hit knocks you about less than half as much (Claude's, NOT approved). The page logs what he does (`scripts/jumps/log.js`): private to him, kept with the page and exported with a button. `read-log.cjs` sums it up. Put `LAYOUT` up whenever anything moves.

**In the game (Dec 26, his: “I'm good with it, let's build it into the game”).** After the opening, everybody's in the hole. `js/leaps.js` is the layout and how you move, and the only copy: his page and the checks use it too. `js/leapsrun.js` is the host's side, `js/leapsview.js` the plain blocks. After the last corridor it's the scorecard, till there's a fight there. **Claude's, NOT approved:**
- **Bots play it** like anybody (his: “human like and run the puzzles like normal”): the same buttons and rules, `js/leapsbot.js`. They know the way, but not which portal's right. They look before they jump, wait for gaps, get it wrong now and then, fall, and have another go: about five minutes, and one to five falls each. More than two sections in front of the first of you, they stop and wait a bit (40 s in all). How good they are is Claude's.
- **Nobody's left behind:** once you're all in the room at the bottom, Fûtlong has his last word, and it's “How far you've got” (below). Not before, and no timer (his, Dec 27). (Bots don't count.) The door in there never opens.
- The words on the screen (“Handrail”, “Shoved”, “Not that one”), and “Get to the far side of the station”.

**Which portal it is** (Dec 27; the Groom asked for a puzzle that's interesting, natural and quick; the details are Claude's, NOT approved). `js/answers.js`, `js/answersview.js`:
- **Ghrill leads the cult's responses.** The portals light up and sing in pairs, one either side of her, from the middle outwards, the lower six and then the upper six. **One never answers:** it's where they come from. She can give orders to the rest, but not to that. It's the way on.
- **No clues** (his, once he'd played it). She does just the same whichever it is and however long you take. (She used to bow to it, turn and light it up, and the music dropped away. Don't put them back.)
- **They only let you through once she's done** (4.8 s of every 9.6). If not, guessing is about as quick as watching: a wrong one at the bottom has you back on your feet in a second. While they're shut you wait on the ledge in front.
- **She's on the beat of the music** (his): his Beneath the Iron Mantle, level 3's song, 150 beats a minute. A pair every other beat, her arms right up on the beat itself, and she never stops keeping time. What you see follows the song as you're hearing it, not the level's clock. **The music starts as Jamal says “Round the outside. Helmets on.”, and goes round and round from then on** (his). It fades for whoever's talking, and nearly right away for Vurst, Ghrill and Fûtlong (his). Through the portal it goes right out, and that place's own music plays by itself; it's back as you leave (his). Another song: `SONGS` (`js/levelsong.js`), and `BEAT` (`answers.js`).
- **A wrong one costs you** (his: “real consequences”). `js/letout.js`. Every portal's shut, and she stops leading, till the cult that comes out of it is dead; after 75 s, or 8 s with nobody there, they go by themselves. **If they get you, you're back at the checkpoint before.** Falling off only pulls you back here, but no healthier. **Then home's another portal,** from the start of the next round, so you can't cross them off. (Those rules are Claude's, NOT approved.) No text on the screen about any of it (his).
- **There are to be three wrong ones** (his). Which is where is different every go (`behind` in `js/leapsrun.js`). To try one, `?level=3&cp=24&wrong=fall` `wrong=palm` or `wrong=ring`: they're all that one, and you start in front of them.
  1. **The fall** (his): down the inside of a tall module, past the crew being slaughtered on every deck by swarms of the cult, with nowhere to land, to a portal at the bottom that spits you back on to the platform. Then about ten of them to fight. `js/plunge.js`, `js/plungeview.js`. 130 m, 8 s. There are bars across every deck, so it's plain you can't get in.
  2. **Her palm** (his): you’re stood on the palm of an impossibly large Ghrill: it’s her left hand, on her own arm, and only the other one’s raised (his). Her head comes down to you while she says a line, till her eye's all you can see, and it all explodes: you're back on the platform, with the Choir to fight. `js/palmed.js`, `js/palmedview.js`. **Her eye's the white light she's always had: don't make her another** (his). Five lines, `w_palm1` to `w_palm5`, in her own voice, to you and nobody else; the words are Claude's, NOT approved. The Choir stand off and sing at you.
  3. **The circle** (his): you're falling through ethereal space with the cult's hotdog marks spinning all round you, closing in to one tight circle; it spits you out over the platform, and **ten Franks come down with you** to fight. `js/ringed.js`, `js/ringedview.js`. The marks are here because he asked: still nowhere else on the jumps. All ten land, but only one of them has a go at a time if you're by yourself, and one more for every two of you.
- **Bots** never go first if any of you is there: they wait till one of you's been through. They fight when the cult's let out. With none of you there they listen to a whole round, and don't always get it right.

**Eleventh go: no barriers at all** (his: “removed as many barriers as possible while still preventing cheating”). The netting and the walls of panels in the ninth and tenth goes are gone, every one, and `cheat.cjs` still can't find a way. What does it instead:
- **Blocks come out as far as the ledge and no further** (his), so there's nothing to stand on. While one's out, steam blows out of the wall with it, 17 m, so there's no going round, over or under (Claude's, NOT approved). If it gets you, your jets are gone.
- **Distance, not walls** (his). From the ledge before the small one in 3 to the ledge after it is 43 m, and the furthest you can go is about 32. The next to nothing in 5, and the corner after it, are further off.
- **The little ledges in 3 and 5 stand on a module, with a neck coming up out of it** (his, Dec 27). They were on the end of an arm out to the side, just under your feet, and people kept trying to walk along it. Never join two things up with something you can't walk on.
- The corridor in 2 goes through a module that's too wide to get round, and the machine has an end wall with a door in it.
- **Two bugs in the jump, that'd have been in the game too:** hit your head on a low ceiling and it put you out of the far end of it, 43 m on; and you got a free push off anything round. Both gone.
- Five solar wings are left, on top of the biggest modules, to look at.

**Tenth go: not solar panels everywhere** (his: in some places the trouble is you can't see through them). Anything across the way, and down both sides of the open stretches, is **debris netting** now: steel mesh on a frame, for catching space junk (Claude's, NOT approved). It stops you just the same, and you can see where you're going. Down the sides there's a wing at every join, turned edge on (his idea). Solar panels only stand along the station itself, and **they're never one big wall** (his): dark cells, an orange edge, a lattice mast down the middle of every pair, and gaps, like his photo of the real ones. The gaps are all too small to get through.

**Ninth go: no shortcuts** (his: “ruthlessly vet the design for shortcuts… Be sneaky and creative”). `scripts/jumps/cheat.cjs` plays by the same rules you do and tries to get out of doing it properly: skipping platforms, round, over and under things, being thrown by a block or a bang, standing on scenery, handrails from the wrong side, and about 90,000 flights at random a go. Run it after any change to the layout or the jump. What it found, and what's been done (these fixes are Claude's, NOT approved):
- **Tapping the jets went a quarter further than holding them.** Once lit, they burn whether you're holding on or not.
- **You could go out and round the blocks, or over them.** Each has a wall of panels either side of it, with a door, and comes out as far as the wall does.
- **You could skid along the slope in the machine.** It only takes you down now, and you can't jump off it. The jaws go right across, the shaft's longer, and the bottom's open right up to the jaws.
- **You could miss out a thin platform by going straight on, or a corridor by going round it.** Walls of panels, with a door only where you're meant to go; and some are further apart.
- **Handrails could be had from 4 m off, through things.** 2.8 m now.

**For the real game:** nobody's melee can hit an enemy in the jump puzzle, so specials never charge (his, Dec 26). That's what stops the Mother of the Groom's Snap (1.4 times as fast) breaking the jumps. Everybody has to start it with nothing charged, or you could bring one in. And it's the same jets for everybody: the guests' own walking speeds mustn't change how far they go in the air. (He approved both, Dec 26.)

**Seventh go:** design only for now, not looks (his). **The hotdog symbol itself is good (his), but smeared all over the hull it looked bad, so there are none on the station for now:** don't put them back till he asks. **In the machine, the platforms are the ground** (his): a piece of the slope swings up on its top edge till it's level, stays, and swings back down to being the slope. All of it goes round every 8 s, slabs and all (Claude's), and `check.cjs` sets off at 32 different moments to see there's always a way through.

**Sixth go, his notes on the fifth:** “why would someone only jump onto the blue path instead of crawling over the space station itself? What's the incentive/blocker?”, and platforms shut up inside the station. The second was a bug: `check.cjs` now looks from the edge of every jump to where you land, and nothing's allowed in the way.

**What stops you walking on it:** see the eighth go. (The first answer was a rule, that the hull's the cult's and it takes you: a rule nobody can see doesn't stop anybody trying.)

**Fifth go, his three notes on the fourth (“a great improvement”):**

- **Side to side, not only forwards:** you line a jump up left and right. The ledges were nearly all on the right; now it's left, right, left nearly all the way.
- **On the space station:** no walls that go up for ever. Modules, girders and sails, stars over you, and the Earth underneath. (Its own layout still: not the station in the opening.)
- **The machine “misses the brief in almost every way”:** so it's the clip's now. A great square shaft stood on its corner, its walls all slabs that never stop moving; the bottom left torn open to the abyss; the bottom right a slope that has you out of there; what you stand on pushes up out of the slope and sinks back in; slabs slide down across the way.

**The fourth was built from his notes** (48 screenshots of the clip, each with what matters about it; the third had been guessed from the video, and missed most of this). **What he said, in order:**

| In the clip | What has to be there |
|---|---|
| 0:00 | Out through a hole in the station into space, to get away from the cult |
| 0:06 | A jump over an abyss to a narrow ledge, between uprights: too far left or right and you miss |
| 0:21 | The first leap down, to a narrow shelf |
| 0:27 | A creepy corridor, barely room for one, never two |
| 0:33 | The first blocks that push you off |
| 0:45 | A massive leap down. Where you land matters: miss, and it's space; land by a block, and it's got you |
| 0:53, 1:07 | Out and down to a thing sticking out; then a very narrow one, further out and further down |
| 1:14 | Across to the next ledge |
| 1:32 to 2:10 | Round a corner: barely wide enough, with a ceiling so you can't jump. Short blocks, then very long ones, about as long as you've got to run past them, so you barely make it |
| 2:14 to 2:20 | Over a chasm to a narrow ledge, and over something tall and slanted that you slide off |
| 2:27 to 2:39 | A lift that runs by itself: time it, ride it up, and jump to a tiny ledge |
| 2:49 | Another narrow corridor, that turns right |
| 2:56 to 3:15 | Inside a machine: close walls and ceiling, jaws, gates that drop, and a floor that comes up to let you by and then tips you left into the abyss |
| 3:28 to 3:46 | Slanted shafts that look like a V, a small platform on each, and soft explosions on every one. Get caught in one and it's into the abyss: no getting back (his, Dec 27) |
| 3:54 | A tiny hole, easy to miss, with the Choir singing at you from a ledge over it (`js/hymns.js`) |
| 3:56 to 4:05 | Tight inside; a leap over a chasm; then breathtaking scenery, and about a dozen portals |
| 4:37 | Trial and error: the wrong ones throw you into the abyss, or it's a room full of the cult |
| 4:45 to 5:09 | A garden that's out of place on a space station; a hidden hole; a narrow corridor again. In the game it's laid out new every go, hole and all (his, Dec 27): `js/garden.js` |
| 5:15 to 5:30 | Out over the abyss, on an EXTREMELY narrow ledge that goes on and on |
| 5:35 | A leap of faith, to a door that's a speck of light way down there |
| after it | A staging area to wait for everybody, then a plain corridor to the first of the three fights |

**Claude's, NOT approved:** every size and timing; the handrails; which portals do which (it's a different right one every go); and in the staging area, the window that looks back up at the leap, a mark on the floor for each of you, and the board over the door (half of you in, then 20 seconds: the rule under “Falling”). A run with no mistakes is 3:23, and it's aimed at 10 minutes (his). **The six written up below are the first go**, to be rewritten once he's happy with this.

**His verdict on the first go (Dec 26): “way too easy and doesn't follow the whisper”.** So the six below want redoing. He sent a video of a run to learn from (the video isn't in the repo. 27 stills from it are, for the visual design, because he asked: `images/level-3/whisper/`. Study them, don't copy them). What it shows:

- **It's cut.** 6:32 long, but the mission's own clock goes from 38:27 to 25:14: 13 minutes, with 7 of them taken out in four places. Three good players, and somebody dies at least eight times on screen.
- **The big jumps last 4 to 6 s.** You float, and steer, and see where you're going to miss. Ours last 2 s at most. His: “Destiny 2 jumping has partial levitation”.
- **Order:** squeeze through a hole → huge dark shaft, ledges round the wall → floating islands, the longest jumps → a slow, black, narrow ledge, waiting for pushers (his) → ledges under great round knockers → a quiet corridor → a square shaft you go down at a slant → pillars, being shot at → a hall of portholes, one of them right → pitch black pipe → a calm green room → bright mist, and a curved ledge → a leap at a far-off lit doorway → narrow concrete shafts, on beams → the fight.
- **Big, then tight, then big.** Every huge space is followed by somewhere small, and there are three quiet bits.
- **Red light is the way on,** and hardly anything else is lit. The next thing to land on is often only a red edge a long way off.

### 1. The way out *(Whisper: the hole in the floor, and “You Are Alone”)*

The airlock's small, dark and crowded. There's one gap in it to try the puff on, with a floor under it. Then the outer hatch opens, down by your feet, and you drop through on to the top of the station.

- **What you see:** a row of lit-up boxes going off to the right, easy to jump along. They go nowhere.
- **The way on:** left, round the curve of the hull. You can't see where you're landing until you've jumped.
- **What it teaches:** jump, puff, handrail. And that the obvious way's wrong.

### 2. The radiators *(Whisper: the ledge with the pistons)*

A ledge about a metre wide, a long way along the side. Folded radiators, one after another, shoot out flat across it and shove you off.

- **You can tell:** each one lets out a puff of frost a second before it goes.
- **The way on:** past the first three, then stop and look down to the left. There's a second ledge underneath. Stay on the top one and there's no way through.
- **Harder later:** the last two go together, so you've got to go between them.

### 3. The arm *(Whisper: the lift)*

The station's robot arm, 17 m long, swinging slowly from down here to up there and back, with a platform on its hand.

- **The way on:** ride it, and step off at the top on to a ledge that's tucked away behind you.
- **It holds everyone who can fit,** and comes back every 12 seconds.
- **For the brave:** get off halfway, on to a beam, and there's a slice of cake.

### 4. The hatches *(Whisper: the wall of portholes)*

Eight round hatches in a wall, two rows of four, and a jump up to each. One goes through. The other seven blow you straight back out into space.

- **How you know which:** seven have ice over the inside of the glass. One's clear. You've got to be up close to see it.
- **It's a different one every game,** so nobody can learn it.
- **For a team:** everybody takes a hatch and shouts. This is the bit that'll be loudest.

### 5. The dark side *(Whisper: the huge dark room)*

![The dark side, and a Watcher](images/level-3/concept/4-the-dark-side.png)

Night. Everything goes black except the lamp on your helmet and the cities underneath you.

- **The way on:** keep the wall on your left, all the way round. Then there's a long jump with nothing under it, towards one small light.
- **Halfway,** two Watchers drift across, one from each end, each with a beam of light. Get behind something till it's gone by. If it sees you it stares, and two seconds later you're off the edge.
- **Everybody's lamp shows where they are,** so whoever's in front is lighting the way for the rest.

### 6. The solar arrays *(Whisper: the green room, and its two ways through)*

![Over the sails, or under them](images/level-3/concept/5-the-solar-arrays.png)

The Sun comes up, everything goes gold, and you see how big this place is: huge golden sails, turning slowly, going up and up. The door's at the top.

| Two ways | |
|---|---|
| **Over** | The big climb. Up from sail to sail as they come round edge on. The best jumping in the level, and the best view |
| **Under** | A low gap beneath the ramp you came in on. No jumping, but it's a run through the dark with Kneelers that never stop coming |

Both come out at the same door. The people who hate jumping have a way through that they'll have to fight for, and the others get to look good doing it.

---

## The Devoted

All new. **What each one does comes out of a raid. What it looks like doesn't:** no Destiny designs, names or symbols.

**The look** (the Groom, Dec 26: “not black enough”, “take inspiration from the Taken”, and nothing white on them, ethereal instead): completely black, no texture and no light on them, like holes cut in the sky. Where a face should be there's one blinding white light. Nothing else on them is white, or solid: their edges, hands and feet come apart into pale blue, whatever they're wearing you can see through, and it all streams off them like smoke. What it is, is icing sugar. They're never funny. What they believe in is.

**What's ours and not the Taken's:** the shapes, the sugar, and the bosses. The Carver wears the ghost of a wedding cake for armour, brightest along the cracks. The Choirmaster's gown has tiers, and its crown's the ghost of a cake with cold flames on it. The Starer's wrapped in bridal veil that frays away to nothing. **The knife has to stand out from all of it,** or nobody can find it: held up in front of the Carver's armour it disappears, so it needs its own colour or a mark over it. To decide when it's in the game.

**It tells you things, too:** the light's where it's looking. In the Choir, the one that's lit is the one that's singing.

![The Kneeler, the Bearer, the Watcher and the Choir](images/level-3/concept/1-the-devoted.png)

![Watching the cake go by](images/level-3/concept/3-watching-the-cake.png)

**You see them long before you fight them.** From the second jump on there are more and more, kneeling along the hull, all facing the same way. They let you walk right past.

| | What it is | What you do | From |
|---|---|---|---|
| **The Kneelers** | The crowd. They get up all at once, and run at you on their hands and feet | Hit them | The Thralls, in King's Fall and Crota's End |
| **The Watcher** | A ring of hands round one blinding light, drifting about with a beam. It's only in the jumps | Don't be seen | The Gorgons, Vault of Glass |
| **The Bearer** | A Kneeler carrying a cake knife as long as you are, made of ice | Kill it and **take the knife.** It lasts 20 seconds, then it melts | The Swordbearer, Crota's End |
| **The Choir** | Five small ones in a row, hooded, their lights out. Each lights up in turn, one to five | **Kill them in the order they lit up.** Get it wrong and they start again, and more Kneelers come | The Oracles, Vault of Glass |
| **The Carver** | Wide, with four arms and a hard shell, the ghost of old icing. Grabs somebody and squeezes | **Only the knife cuts the shell.** One cut at each shoulder, then everybody hit the chest. Hit its arm to make it let go | Crota, and the Tormentors in Root of Nightmares |
| **The Starer** | Very tall, its face wrapped up in veils. It unwraps them for one person, and doesn't look at anything else | **If it's you, keep it looking.** The rest hit its back, the only soft part. Ten seconds and it gets you, unless a friend takes over by hitting the back of its head | Golgoroth's gaze, King's Fall |
| **The Choirmaster** | Never touches you. Stands at the back with its arms up, and nothing hurts it while its Choir's alive | **Its Choir, in order,** and then you've got 12 seconds to hit it | The Templar, Vault of Glass |

**They fit together:** one makes you carry something, one makes you be looked at, one makes you remember. So with all three up there's a job for everybody, and nobody can do two at once.

**On your own, or with only bots:** the Starer looks away by itself every so often, and the Choir lights up three and not five.

## How far you've got

His, Dec 27: people didn't know what they'd just done, or where it had got them. So, once you're all in the room at the bottom of the jumps, there's a scene (19 s, `js/nearly.js`; when is `NEAR` in `js/level3.js`). His: the opening's own station with the cult worshipping on it; to a window, with all of you in it, one module away from the module for experiments; and Grace says you've done it, and you're almost there. The camera, the window and the words are Claude's, NOT approved.

| What happens | Who says what |
|---|---|
| Over all of them, as the cake goes by, and after it, round the side | *(Nobody says anything.)* |
| A window: it's all of you, arms up. All but Jamal, who's looking at the door | **Grace:** “You did it! You got all the way round the outside!” |
| Along a bit, and there's the module, right next door, with the violet light on it | **Grace:** “And there’s the experimental module! You’re one door away!” · **Jamal:** “Three doors.” |

**Then you're in a room just like the one you were in, and it's a new one** (his): there's only that and the fights, and nothing of the jumps. `ROOM` in `js/deckplan.js` is what's solid; `js/anteroom.js` draws the other room again, so change that one and this one's the same. The way on's blown open 1.6 s after you're in it. Start a game at the first deck (`&cp=25`, or from the menu) and you get the scene first (his, so he can see it); it's in this room you start again after you've all gone down, without it.

To film it: `NEAR=1 scripts/film-opening.mjs`.

## After he'd played it (Dec 27): one fight, real armour, better guns

**His (Dec 27, on the live game):** “why is the fight split into three still? There's three stages on the menu. I told you to combine them.” “You didn't make any voices, why not?” “Jamal doesn't visually transform at all, you made no new meshes or animations, and the gunplay is dogshit.”

**One fight.** The menu has one place for it now, **The final fight** (`?level=3&cp=25`, and 26 and 27 go to the same place). After the cake's scene you're straight on to the big deck, in the way on to it, with the way back shut: no first door, no first or second deck. It's the one fight under the five minutes, and it's longer and builds: the crowd from the first second, the Choir at 18 s, the Watchers at 34 s, the first of the three at 48 s and the next every 38 s, and 18 s holding them off the altar. Run out of time, and you start the fight again. Decks 1 and 2 are still in the code, and out of the game. Four clumsy people take about 2½ to 3¾ minutes, first time; two, about the same; eight, about 2. Good bots: about 3½.

**Armour you can see** (`js/battlesuit.js`): plate armour made to measure over everybody's suit, on their own bones, so it moves with them: a breastplate with their mark on it, shoulders three deep, bands round the middle, a belt, plates down the legs, knees, greaves, armoured hands, a gold ring and a crest over the helmet, and wings of light off the pack. **Jamal's is the flag:** navy plates, red and white shoulders with stars on, red and white stripes down the legs, a white star on his chest. Everybody else's is their own colour, with the angel's gold. In the scene it comes on from the feet up, with light at the edge of it, as the burst hits each of you. What you were holding goes.

**A rifle each, made of what you were holding** (`js/riflemesh.js`): Jamal's is the champagne bottle, green glass with gold foil round the barrel and the cork for a muzzle (the Best Man's and the Crasher's too, in their colours); everybody else's is in their own colours. You see your own in your armoured hands; everybody else's is in front of them, where they can fire it, and their shots come out of the end of it.

**Gunplay** (`js/rifles.js`, `js/rifleview.js`, `js/riflesound.js`, the shots in `js/decksview.js`):
- **It hits harder:** the crowd goes down in four from the auto rifle, or one burst from the pulse rifle. A hit high up, in the head, does half again, and ticks higher. Each hit knocks them back.
- **Nothing freezes:** each hit used to hold your screen still for a moment, as a swing does, ten times a second. Not with a rifle (a kill still does, a little).
- **In your hands:** it sways behind where you look and bobs as you walk; each shot kicks it back and up, a little to one side, kicks the camera, and opens the crosshair out. The end of it flares, and lights up round you. The pulse rifle's three lights go out through a burst.
- **Out there:** a streak runs from the end of the rifle to wherever it went, with a white core, and it flashes and sparks where it hits.
- **Sounds of its own,** made on the spot: a crack, a zap and a thump, with a tail of the room; a tick for each hit of yours and a ring for a kill.
- Plasma auto rifle: 10 a second, 26 each, weaker further off (30 m at most). Pulse rifle: three at a press, 36 each, as hard at 50 m as at 4.

**Not checked:** none of it has been seen in a browser (there's none on the machine it was built on). The armour and the rifles were drawn in rough test pictures without the suits' own pictures on them, and every rule was run in node.

**Claude's, NOT approved:** all of it.

## The cake's magic, and its five minutes

**His (Dec 27):** “Change the cut scene into the final fight. Our party has almost made it, but the cake is only 5 minutes from crashing out of orbit (a time limit for the end fight). The worship of the cake from the cultists twinkles and accumulates and the cake transcends into an angelic being. It flares angelic bright light, and poetically instructs the players to rescue it and bestows transformational transcendental space-magic upon the party. Each is levitated in surprise and bursts of light transform each player character into space armour with an in-theme gun.” And the five minutes are for **all three decks** (his pick).

**Built:** the scene after the jumps (“How far you've got”) goes on, 61 s in all (`NEAR` in `js/level3.js`, `js/nearly.js`): you're one door away, as before; then their worship of it twinkles up off the deck and into the cake, it comes down to your window and becomes an angel (wings of light, a ring, rays, a glare), speaks, and gives you its magic. You're all lifted off the floor, arms out, and a burst of light at each of you, one after another, leaves you in gold-lit armour (`js/ascend.js`) with a rifle (“Rifles, on the decks”, below). The lines are `asc1` to `asc7b` in `js/grace.js`; the cake speaks as “The Cake”.

**The five minutes** (`CLOCK` in `js/decks.js`): from the room before the first deck to the magnet going on, over all three. Go down on a deck and you start that deck again, and the time goes on. Grace says how long's left at four, three, two and one minute, and thirty seconds (`tick4` to `tick0`), and a thin line of fire across the top of the screen goes down with it, with no words on it. Run out, and it's burnt up: six seconds, and you're back at the first door with everything there as it was and five minutes again (`burnt`, `burntb`).

**Easier, so it's done in five minutes:** the last deck's three get up sooner (20 s in, then every 30 s) and have half the health, the Choir come at 15 s and the Watchers at 30, and the magnet takes 12 s. Four clumsy people get through all three decks in about 3½ minutes, first time; two in about 3½; eight in about 3. Good bots: under 3.

**Claude's, NOT approved:** the angel's look and words, everybody's lines, the armour's look, the bar, the numbers, and that running out sends you back to the first door rather than ending the game.

## The fights

From here it's decks: wide, flat, and a few edges to be knocked off. You come back at the rail as before, but in a fight it costs you 20 health.

**There's one fight now** (his, Dec 27: “I told you to combine them”): the big deck, below, and nothing before it. Decks 1 and 2 are still in the code. **The rule on all three, when there were three:** the way on's shut till everything on the deck's dead.

**Everything the last fight does, you've met by then.** Nobody has to learn anything in the middle of it.

| Deck | Who | About | What it teaches |
|---|---|---|---|
| **1** | Kneelers, then a Bearer, then a small Carver | 60 s | The knife |
| **2** | Kneelers, a Choir, then a small Starer | 90 s | The order, and being looked at |
| **3** | Everything, in one big fight: the crowd, the Choir, Watchers, and the three | 4 to 5 min | |

### Rifles, on the decks

**His (Dec 27):** plasma auto rifles and pulse rifles, “Level 3 only”, “and not the jumping section”. **Built:** from the room before the first deck to the altar, everybody's bottle is put away and they've got a rifle; the attack button fires it. On the jumps it's the bottle, as before. `js/rifles.js` the rules, `js/rifleview.js` what's in your hands, the shots in `js/decksview.js`. **Claude's, NOT approved:** who has which, the look and every number.

| | Who | How it fires | What it's for |
|---|---|---|---|
| **Plasma auto rifle** | The Groom, the Best Man, the Wedding Crasher, the Bartender, the Mother of the Groom, the Father of the Bride, the Caterer | Hold to fire: 9 a second, 13 each, a bit wild, weaker further off (22 m at most) | The crowd, up close |
| **Pulse rifle** | The Maid of Honour, the Florist, the Ring Bearer, the Photographer, the Wedding DJ, the Ex-Girlfriend | A press fires three, close together: 21 each, steady, as hard at 45 m as at 4 | The Choir on the ledges, the Watchers |

- **Specials (R) are as they were,** and hitting things fills them, a bit at a time.
- **A shot that's nearly on one of them is on it:** they're a bit wider and taller to a rifle than they are, which is mostly for phones.
- **The auto rifle doesn't set the Choir off** on deck 2: spraying the row only hurts the one that's next. The pulse rifle still does, as a swing would.
- The shell, the back of the Starer's head and the rest of decks 1 and 2 work as before; a shot counts as an aimed hit.
- **How hard, with rifles** (`scripts/test-decks-people.mjs`, the test players shooting at whatever's in front of them): four clumsy people get through all three decks in about 6 minutes, starting again twice (it was about 10 with bottles); eight get through the last deck in about 4, two in about 6. Good bots: about 7 minutes for all three. The rules: `rifles` in `scripts/test-decks.mjs`.
- **Since (Dec 27, after he'd played it):** everybody else holds theirs, each has sounds of its own, and the numbers are new: “After he'd played it”, above.

### The last deck: one big fight

**His (Dec 27):** the end of the Whisper, “but not as three stages but as one final big battle”, and “just a straight up tactical fun fight against varied enemy types”, with none of the coordination the other fights have. **Built** (`?level=3&cp=27`): `js/finale.js`, with `COVER`, `NOOKS` and `PERCHES` in `js/deckplan.js`. It replaced the three knelt at the altar with candles going out round the others. **Everything below is Claude's, NOT approved:** the layout, the order, every number and every line.

**What the Whisper's end is like** (from the guides, below): you drop into one big room and it's on. The small ones first; then three big bosses with a lot of health and no tricks, all at once or one at a time; then a giant whose shield goes when you kill the casters round the edges. The bosses can't follow you into the corridors down the sides, and the open middle's where you die. We take the feel and none of the stages.

**The deck:** the same size, edges and altar, with things to hide behind: seven bits of the station dragged out on to it, low ones (you can see and jump over them) and tall ones. A nook down each side, with a way in too narrow for the three, and a wall at the back so the ledges can't see in. Two ledges at the back, 2.2 m up, that the suit's jump gets you on to.

**Who's on it:**

| | What it does | What you do |
|---|---|---|
| **The Kneelers** | Keep coming over the edges the whole time. Fewer while one of the three's up | Hit them |
| **The Choir** | From 30 s in, up on the ledges, singing at whoever they can see: a wailing note that breaks on whatever's in the way | Get behind something, or jump up and hit them |
| **The Watchers** | New down here. From 60 s in, drifting in over the edge: its beam comes round after whoever it can see, and burns once it's on you | Break its line of sight, or knock it down |
| **Vurst** | Swings, and grabs | Hit it anywhere. Hit it to make it let go of a friend |
| **Fûtlong** | Swings up close; and looks at whoever it can see. Look long enough and it burns, and the edges of your view go white | Get behind something, and it cools off you |
| **Ghrill** | Keeps her distance, and sings three at once at you | Catch her: nothing stops you hurting her |

**How it goes:** it never stops building. The crowd from the first second; the Choir at 30 s; the Watchers at 60 s; and at 70 s the first of the three gets up. Nobody chooses which, and hitting one that's still knelt does nothing. The next is a minute after that, dead or not, or 8 s after you've killed all that are up, if that's sooner. So a quick team only ever fights one, and a slow one has two. **The cake still goes over** (35 s in, and every 85 s), and everything stops for six seconds.

**Then:** all three dead, and everything else goes the way they all do. The magnet goes on the altar, and takes 20 s to come on, but only while one of you's within 6 m of it. Everything they've got comes up over the edges at once (8, and 3 more for each of you).

**No Bearers, and no knife, on this deck** (his, Dec 27: “The knife is thematically out of place”). They're still on deck 1. Then it's on, and every one that's left turns round and looks at you.

**Everybody down?** You start this deck again, with fewer of them, as before. The ones you've killed stay dead, **and what you'd done to the one that was up, it's still got.** The first gets up 35 s in, not 70.

**Grace and Jamal** (`fb1` to `fb8` in `js/grace.js`, after `dk31`): when it starts, at the Choir, at the Watchers, at the first of the three and at Fûtlong, and while the magnet's coming on. `dk20`, `dk23`, `dk25`, `dk29` to `dk31` are still said. No placeholder voices for the new ones yet: `scripts/placeholder-voices.py` wants Kokoro, which isn't on the machine it was built on.

**How hard it is,** by `scripts/test-decks-people.mjs` (`CP=27`): four clumsy people get through in about 8½ minutes, starting again three times; eight in about 6, starting again once or twice; two in about 12, starting again six times. One all by themselves, with no bots, can't. Hitting whatever's nearest doesn't get four through. Good bots: about three minutes, without starting again. Set by how many there are (`F` in `js/finale.js`), his rule. The rules: `three`, `ledges`, `knife` (that there isn't one) and `end` in `scripts/test-decks.mjs`. Pictures: `battle`, `ledge`, `watchers`, `nook` and `hold` in `scripts/stills-decks.mjs`.

**What the earlier fights teach** (the knife, the Choir in order, being stared at) isn't needed on this one any more. Decks 1 and 2 are as they were.

### In the game (Dec 27: he asked for the three rooms and the bosses, as planned)

**The last deck isn't this any more:** it's the one big fight, above. What's here is still how decks 1 and 2 work.

![The three, the knife, and the marks on Vurst’s shoulders](images/level-3/decks/the-three.jpg)

`js/deckplan.js` is where everything is, `js/decks.js` what happens, `js/lords.js` what the three and the Choir do, `js/decksbot.js` how bots play it, `js/decksview.js` what you see. It's on after the jumps, and the scene that says how far they've got you. **Everything here that isn't in the plan above is Claude's, NOT approved:**

- **The suit works as it does on the jumps:** the same jump, push and jets.
- **Everybody has to be on a deck, or 8 s go by,** and the door shuts behind you and fetches whoever's hung back. They're all praying till then. Hit one, and they get up.
- **Amber means “hit this”,** and nothing else out there's that colour: the knife, whichever shoulder still wants cutting, and the back of a head. That's how the knife stands out from all the blue.
- **The Carver (Vurst):** hit it from its left and from its right for the two shoulders. It has you till six presses of E, or till a friend's hit it enough. The knife lies 20 s on the floor and lasts 20 s in your hand, and there's another Bearer 3 s after it's gone.
- **The Starer (Fûtlong):** 14 s and it's got you (ten in the plan: it was too quick for four clumsy people to do anything about). Any hit on its back hurts it. **A hit while you're off the ground is the back of its head,** and it looks at you instead.
- **The Choirmaster (Ghrill):** each of the Choir has a place and a note, always the same, so you can hum it. Only a swing or a shot counts: a special can't hit the wrong one by mistake. Nobody's done anything for 9 s, and they sing what's left again.
- **The cake goes over** on the second deck and the last: 35 s in, and every 85 s. All of them stop and look for six seconds, and the candles stop too.
- **Start a deck again and there are fewer of them,** 15% fewer each time, down to 55%, and the bosses have that much less health. As on level 1's street.
- **The three don't speak in here.** He's said six lines in the whole level, and they've had them. It's only Grace and Jamal (`dk1` to `dk31` in `js/grace.js`): what's in the way, and how to get past it.
- **No words on the screen** (his, for the portals): only how much of each boss is left, dull while there's no hurting it. If you're being stared at, the edges of your view go white.
- **Get to the altar** and the magnet's on. Everybody who's left turns round and looks at you, and then it's the scorecard: the second part isn't planned yet.
- **Not in it:** the altar's still at the far end of the last deck, against the module for experiments, and not in the middle of the station; and how much cake's left isn't counted.

**How hard it is,** by `scripts/test-decks-people.mjs`: four clumsy people get through in about ten minutes, starting again two or three times; eight start again once. Hitting whatever's nearest never gets anybody through. Good bots do it in two to four minutes without starting again. One clumsy person all by themselves, with no bots, mostly can't. The rules: `scripts/test-decks.mjs`. Pictures: `scripts/stills-decks.mjs`.

### How hard

As hard as the end of the Whisper: a good team should lose people and only just get through first time, and a clumsy one should take two or three goes. **It's set by how many enemies there are,** his rule for level 2, and measured the same way (`scripts/test-people.mjs`, `scripts/test-skilled.mjs`), not on bots.

---

## Five slices

They've kept bits of it. There are five little shrines on the outside of the station, each with a slice of your cake in it, one in each jump from 2 to 6, always where somebody nosy would look: under a ledge, behind the arm, up past the door in the arrays. Whoever gets one has it on the scorecard.

## What it sounds like

Nothing, outside. Your own breathing, the radio, and thuds through your boots. A radiator going off three metres away is only a shudder. They make no noise at all, till the Choir: that you can hear, and you shouldn't be able to. The first real music is when the Sun comes up in the arrays, and the fights are loud, because by then everybody's shouting.

## Who says what

The tone's in `docs/level-2.md`: people answer each other, Grace says what the players are thinking, Jamal hardly speaks. **Drafts, to show the shape.** Very few of them, because this part's meant to be lonely.

| When | |
|---|---|
| Both ways look wrong | **Grace:** “Are you sure it’s this way?” · **Jamal:** “No.” |
| The knife | **Grace:** “They’ve got a cake knife. Why have they got a cake knife?!” |
| The last deck | **Grace:** “Tell me the magnet doesn’t go there.” · **Jamal:** “It goes there.” |
| The magnet's in | **Grace:** “Does a magnet even work on cake?” · **Jamal:** “It’s on a metal stand.” |

That last one matters: it's what everybody in the room will be thinking, and it needs an answer before the cake starts moving. (The cake we've got is already on a gold plate, under its tablecloth.)

## How it looks

The pictures are concepts (Dec 26, NOT approved): modelled in code and drawn by the game's own PS1 renderer, at the size the game draws (`scripts/concept/level-3/`). They aren't game models: the Kneeler's far more detailed than a crowd can be, and needs to be nearer 450 triangles.

- **Black, white and gold,** and the blue of the Earth. Yellow only ever means a handrail. Violet's still the magnet.
- **The space suits go over the guests we've got:** a glass bowl over the head and a pack on the back, so you can still tell who everybody is.
- **The Devoted are pure black, with cold blue-white light coming off them.** Against space it's the light you see; against the gold sails, the black. How it's done is in `scripts/concept/level-3/creatures.js`: `M.dark`, the ragged `M.shell` round it, and puffs of sugar.
- **Keep it made up:** no real agencies' badges, and nobody real on board.

---

## Building it

### What's new

| | What the game does now | What it needs |
|---|---|---|
| **Weighing less, and the puff** | One gravity for everywhere (`PLAYER`, `js/sim.js`) | Its own numbers per level, and one more thing remembered about each player: whether they've used their puff |
| **Things that move and carry you** | What you stand on never moves (`moveAxis`, `js/sim.js`) | **The biggest job.** The arm, the sails and the radiators go by the clock, so every machine works out the same position for itself and there's nothing to send |
| **Falling** | Too low and you're back at the team's checkpoint, 20 health down | Your own handrail, and no health lost in the jumps |
| **Bots** | They find their way over ground, and jump a ledge if they have to | They can't do any of this. They follow a route walked for them, or get reeled in after the first person |
| **The Devoted** | A list of kinds (`KINDS`, `js/horde.js`), and how each moves and hits | Seven new kinds, added at the end. The crowd can run on the code that's there. The knife, the order and the stare are new, in their own file |
| **Models** | The modeller makes them | Six bodies: the Kneeler (the Bearer's one with a knife), the Watcher, one of the Choir, the Carver, the Starer, the Choirmaster. The small ones on decks 1 and 2 are the big ones, smaller |
| **The map** | A level is its own map, laid out behind the scorecard | The same again: `js/level3.js` for the layout, `js/station.js` to draw it |

### Order

1. **One gap, in grey, on a phone.** Weight, puff, falling, tether. Nothing else until that feels good, because everything here's made of it.
2. **The radiators and the arm, in grey,** with a few people: things that move, over a real connection. If you slide about on the arm, sections 3 and 6 need changing.
3. **The other four jumps, in grey.** Play them with somebody who doesn't play games.
4. **The Carver, the Starer and the Choir, one at a time, in grey.** Then all three. If one isn't fun by itself, change it before it's modelled.
5. **Then** the looks, the voices and the sound.

### How we'll know it works

| | It works if |
|---|---|
| **The jumps** | Somebody shouts “it's over here!”, and nobody's sat out for more than 30 seconds |
| **Somebody who can't jump** | They're at the last fight with everybody else, and they've not been carried through all of it |
| **The three** | People argue about which one to let out first |
| **The Starer** | People shout “take it off me!” |
| **The clock** | Somebody says “wait for the cake” |

**The biggest risk:** first-person jumping on a phone is hard sober. If step 1 doesn't feel good there, phones get help first (a mark where you're going to land), then shorter gaps.

## To decide

1. **Do they worship the cake?** Everything above hangs on it: why they're there, why they fight you, and why they look up.
2. **Is losing cake the right price for being slow?** Falling's settled: you respawn, as in the Whisper (the Groom, Dec 25). Instead of a time limit, they eat a bit every time it goes past.
3. **What happens once the magnet's on?** The second part: pulling the cake in, with everything that worships it coming after you. It wants its own plan.

---

## Where it came from

### The Whisper

The guides' own pages couldn't be opened from here, only what a search brings back from them. **They agree on the pieces but no one of them gives the whole route in order,** so the order here's ours, and it's worth him checking it against what he remembers.

| What | From |
|---|---|
| The drop past the Centurion and the blight; “You Are Alone”, left and not right, the blind jump, the moving platform, the door tucked into the wall; 40 minutes on normal and 20 on hard | [Prima Games, the jumps](https://primagames.com/gaming/how-to-beat-every-jump-puzzle-in-the-whisper-exotic-quest-in-destiny-2) |
| The red ledge: past three pistons, then look down and left; the green room and its lift | [Orcz](http://orcz.com/Destiny_2:_Traverse_Deeper_into_the_Anomaly_-_The_Whisper) |
| Ledges with wall knockers and two Vandals that turn up halfway; two rows of portholes with one way through; the basement of endless Thralls; three rooms with a door that opens when everything's dead | [Destiny 2 Wiki](https://d2.destinygamewiki.com/wiki/The_Whisper) |
| The dark room with the wall on your left, and the jump to a small light; the push walls | [GameSkinny](https://www.gameskinny.com/tips/how-to-complete-the-whisper-mission-in-destiny-2/) |
| Skipping the green room by going under the ramp | [TheGamer](https://www.thegamer.com/destiny-2-the-whisper-exotic-mission-walkthrough-oracle-locations/) |
| The five chests | [Shacknews](https://www.shacknews.com/article/106316/how-to-get-the-enigmatic-exotic-ship-blueprint-in-destiny-2-whisper-quest) |
| Three bosses locked in the last room, let out by you | [lfcarry](https://lfcarry.com/guides/destiny-2-whisper-of-the-worm) |
| People who couldn't jump getting left behind | [Game Rant](https://gamerant.com/destiny-2-whisper-worm-zero-hour-mission-development/) |

**They don't agree on the bosses.** Some say you let all three out, some that the second and third come when the first dies. The 2024 version adds an Ogre behind a shield. Ours is the first.

### The raids

| What | From |
|---|---|
| The Gorgons spot you and it's over (ours only costs the one it saw). Oracles, killed in the order they come | [Shacknews](https://shacknews.com/article/124508/vault-of-glass-raid-guide-destiny-2), [Windows Central](https://www.windowscentral.com/destiny-2-vault-glass-raid-guide) |
| The gaze: one person takes it, which opens up the weak spot, and somebody else takes over by shooting its back | [Game Rant](https://gamerant.com/destiny-2-kings-fall-golgoroth-guide-walkthrough-raid/), [Sportskeeda](https://www.sportskeeda.com/esports/destiny-2-king-s-fall-raid-golgoroth-encounter-guide) |
| Tormentors: break the outer weak spots, then the second stage, and a grab that kills | [GamesRadar](https://gamesradar.com/destiny-2-tormentors-how-to-kill) |
| Crota's sword, and the Thralls | General knowledge, not looked up |

More raid ideas, matched to level 2's rooms: `docs/decks/destiny-2-encounters.pptx`.

### The station

The arm's 17.6 m ([NASA](https://www.nasa.gov/international-space-station/mobile-servicing-system/)), and the long truss is made of pieces about 14 m each, 94 m in all ([Wikipedia](https://en.wikipedia.org/wiki/International_Space_Station)). The hour and a half between sunrises, the yellow handrails, the radiators that fold and the sails that turn are from general knowledge, not looked up.
