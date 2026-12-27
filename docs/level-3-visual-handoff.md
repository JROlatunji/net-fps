# Level 3's jumps: handoff for the visual design

For whoever's making it look like something. Written Dec 26, 2026, by the agent that designed how it plays. **How it plays is done and the Groom's happy with it. How it looks hasn't been decided, and that's your job, with him.** Right now it's plain blocks in flat colours with no textures, on purpose (his: "basic building blocks and no textures").

Play it: `?level=3&cp=24`, or on the main menu, the line at the bottom: Level 3, The jumps. From the top (`?level=3`) you get the opening scene first, and it goes straight on into this.

![The whole of it, from above and from the side](images/level-3/jumps-map.png)

## In one minute

- It's a jumping puzzle on the outside of a space station, inspired by the Whisper of the Worm in Destiny 2. Eleven sections, 830 m, 51 m of it in one leap. A run with no mistakes is 3:42. For normal people it's meant to be about 10 minutes.
- You jump, push once in the air, and hold on to float on your suit's jets. Falling only costs you the way back to your last handrail.
- There are up to 16 of you, on phones, some of you a few drinks in. **If they can't tell what to jump to, the look's wrong,** however good it is.

## Decided since (Dec 26): it's a horror level

His, and it wins over anything below that says otherwise. The plan, the palettes and the poems: [level-3-look-plan.md](level-3-look-plan.md). Ideas for the body horror, for him to pick from (none built): [level-3-body-horror.md](level-3-body-horror.md).

- **Scary all the way through:** low light, deep shadow, strong contrast from ethereal, glowing colours. Glimpses at first, swarming by the end, and quiet stretches in between.
- **The station's being overrun while you cross it.** They crawl all over it, chase down astronauts and drag them away.
- **No doors.** Every way in or out is a hole blown in the hull, and some go off in front of you. The last door in the staging area's blown open too. A hole's open before anybody can reach it, and torn metal never narrows the way through.
- **The cult can get at you after all, but they come third: it's the station that's trying to kill you** (his, Dec 27; he'd had them all out of reach till then). The ones that can are `js/creepers.js`: they climb up over the edge of the bigger ledges, one or two at a time, rear up, bite and shove, and after two goes they're off. You can hit them or knock them off. **Every one that's only to look at still stays where nobody can get to** (`js/outofreach.js`, `scripts/test-outofreach.mjs`), or it's gone before you could.
- **Every tear in the hull's made by an explosion, as you get to it, and the cult pour out of it, over the wall and out of sight** (his, Dec 27). When: `js/breaches.js` (the host; always open a second or more before anybody's there). Who comes out: `js/pours.js`.
- **Bits of the station fly past all the time, being torn apart by the cult with hotdogs spilling out (**Franks, the enemies: never food, and none of the other kinds**), and crash into things near you** (his, Dec 27). `js/flybys.js`; where: `js/flights.js`, made by `scripts/jumps/flights.mjs`. Run that again if `leaps.js` moves.
- **Nothing that moves is a neat block with a border round it** (his, Dec 27). What shoves you is a lump of the ship's insides jammed in a torn hole (`js/rams.js`): blue light leaks out all round it for a second, and then it goes. What blows out with it is that same ethereal blue, never white steam. The machine's slabs and jaws are torn too (his; `bite` in the same file), with that light in the cracks, and the jaws have teeth.
- **What's through the right portal isn't the station: it's a slice of another world** (his, Dec 27; it was a garden). Beautiful and ethereal, motes of light twinkling, a great **shadow crystal of a hotdog** in the middle; players should be awed, and the hole well hidden but still findable. `js/otherworld.js`. The station's hidden while you're in it (`elsewhere` in `js/leapslook.js`). **What gives the hole away:** the motes stream from the crystal, round behind the rocks, and down it, and there are more of them the longer you take; and small shadow crystals grow bigger the nearer you get. No cult, no blood, no bangs in there: it's the one place that isn't frightening. This hotdog's his; still no hotdog marks anywhere else on the jumps.
- **The bottom of the leap of faith is a tall round module, stood on its end** (his drawing, Dec 27): about 2¾ times as high as it's wide, the ledge you leap from out in front of the top of it, and the door near the bottom. (It was a wall, “out of place”; then a module on its side, far too large.) Jump too far and you hit it, and still get there. The way in's **the same round door you left by, with a platform outside it** (his), and it rolls open as you fall towards it; no bang. **From the ledge, the door's a tiny speck of light in the abyss, the same blue as the candles** (his, with a frame of the Whisper: a small lit doorway, a faint spill falling from it, and dark all round). A big blue V up the face of it was “the bat signal”: never again. No candles down there, no wrecks flying past in front of it, and it's night on the Earth by the time you get to the ledge. `js/hub.js`; `HUB` in `js/leaps.js`.
- **Jets sound like a rocket on your back** (his, Dec 27: they were “tinny”): nearly all of it under 600 Hz. `js/jets.js`. What everybody does in the air, and the flames: `js/flying.js`.
- **Bangs and debris are only for show.** They never look like a platform, or hide the next jump or a warning.
- **The Carver, the Choirmaster and the Starer speak** in deep, booming voices, with subtitles: one cryptic line at a time, about hotdogs, not a verse. Everybody hears them at the same moment. They never drown what you jump by.
- **Light, not things that glow.** Where you land is a ragged, dark, wet piece of the station, lit in neon blue by the cult's candles stood on it. No glowing ledges, and no plain daylight either: he's turned both down. Its edges are only ever bitten in, so all you see is solid.
- **Bangs, chases and poems are the host's to time,** so they're the same for everybody.
- **They're checkpoints, not handrails.** Each is a small one of the magnet holster on the module for experiments. Get to one and the space magnet's plugged in there, and that's what pulls you back when you fall (`js/checkpoints.js`). It's got level 2's purple field lines round it, and they're what pulls you. Grace or Jamal says something each time (`chk1` to `chk11`, `js/grace.js`: as the first of you gets to each of them; and `chk9` as you land at the bottom of the hidden hole). **Nobody ever says how many checkpoints there are, or how many are left: that's a spoiler.** The magnet catching you is fine to talk about (his, Dec 27). Where this page says “handrail” below, or the code says `RAILS`, it's these. So violet means a checkpoint, and nothing's yellow.
- **The colours are the opening's, everywhere** (`js/leapslook.js`). **Everybody's in a spacesuit** (`js/spacesuit.js`): made on each guest's own bones, helmet and pack and all, and on your own hands in first person, with your weapon in them as usual (his).
- **The ways in and out are rends** (his, Dec 26: “tears” that were square with spikes round them were wrong). What's solid is still square; what you see is a ragged gash cut out of the wall itself, running off into cracks, layer after layer of burnt steel. `js/rends.js`. No straight edges, and hot only here and there. **There's only torn metal where there was wall** (his, Dec 27: one was tearing the empty space next to its corridor): `rends.js` asks `leaps.js` how much wall there is, all the way round and all the way in. A thin wall's broken off short.
- **The first jump of all is in the airlock** (his): over a pit that does you no harm, and it has to be done with your jets (his, Dec 27: “It’s a tutorial!!”): too wide without them, and 6.2 m deep, when you can get up 3.4. The stairs back up are on the side you start from, and only there. A hint on the screen. The way out's a round door with a switch by it (his, Dec 27: it was a rend). (So `leaps.js` did change, at the start of section 1, because he asked; both checks were run after.)
- **The jets make a noise** (his): `js/jets.js`.
- **It starts in the rocket's airlock,** straight on from the end of the opening (his, Dec 27). **Its three doors are round** (his; `js/rounddoors.js`): the rocket's, that rolls shut behind you; the station's, straight ahead, with pandemonium through its window for as long as you're in there (his; `js/pandemonium.js`); and the one out into space, to the right, over the gap. **That one doesn't blow up: you open it, with a switch** (his). It's solid till then (`HATCH` in `js/leaps.js`, `hatch` in `js/leapsrun.js`), and the bots leave it to you for 40 s. The words are Claude's.
- Otherwise `leaps.js` isn't touched. No hotdog marks till he asks. (He has, for one place, Dec 27: through a wrong portal, `js/ringedview.js`.)

## What he's said about the look

His words, all on Dec 26. These are directions, not something to quote in the game.

| | |
|---|---|
| **Decided** | On a space station: "the abyss of space above and earth below", no walls that go up for ever |
| **Decided** | You can always see where you're going next. Nothing hidden away inside the station |
| **Decided** | Solar panels are "never one giant wall, always segment them". He sent a photo of the real ones: two dark brown blankets of fine cells with gold lines, ragged orange edges and yellow ends, either side of an open lattice mast, with space showing between them |
| **Decided** | As few barriers as possible. No nets or walls to stop people: distance does it |
| **Decided** | It should be plain why nobody would jump on the station instead of the platforms. At the moment that's because everything else is round on top, and you slide off |
| **Decided** | The cult's hotdog mark is good, and ethereal blue. "Randomly smeared them everywhere" was bad. **Leave it off the jumps till he asks for it** |
| **Decided** | The machine: like the clip. A shaft shaped like a diamond, walls that never stop moving, the bottom left torn open, a slope on the right; and platforms that make themselves by turning a slanted piece of the ground till it's level |
| **Tried, and he didn't like it** | Solar panels as low fences on the roofs; opaque panels across where you're looking |
| **Not decided** | Colours, materials, light, sky, how busy the station is, how dark it is, what any of it's made of |

The cult's look is settled separately ("The look" in [level-3.md](level-3.md)): completely black, one blinding white light for a face, coming apart into pale blue. The opening scene has them, and the station, already built: `js/opening.js`, `js/cultists.js`, `js/devoted.js`, `js/hotdogmark.js`. It'd be good if this looked like the same station. It doesn't have to be the same layout.

## The rules you can't break

1. **`js/leaps.js` is what's solid, what moves, and when.** It's the only copy, and it's what everybody's machine and the host both work out where you are with. Don't move, resize or re-time anything in it for looks. If a look needs it, ask him first, then run both checks (below).
2. **`js/leapsview.js` is only what you see.** Nothing in the game reads it. Throw all of it away if you like.
3. **What you see has to be what's solid.** Don't draw a ledge wider than it is, or something that looks like a ledge where there isn't one. If you can see it and it looks flat, somebody will jump on it.
4. **What you can stand on must never look like what you can't.** At the moment: pale with an amber edge, against dark blue-grey. Keep one thing that always means "land here", that you can pick out from 30 m away, on a phone, in the dark.
5. **What's about to happen has to show:** the puff before a block, a platform blinking before it goes, the glow before a bang. The times are in the table below.
6. **Nothing across the way of a jump.** `check.cjs` looks from every edge to where you land, but it only knows about what's in `leaps.js`. What you add, you check by eye.
7. **Phones.** Everything still is drawn in about a dozen goes now (one `InstancedMesh` a colour). Try to stay under 150 draw calls. The game draws small and scales it up (`js/ps1.js`), so fine detail turns to noise: big shapes and strong light do the work.

## Section by section

The pictures on the left are the Whisper, from the stills he picked out himself, each with why it mattered. The last in each row is ours, in the game now. **Take the feeling from theirs, not the shapes: we make our own.**

**1. The hole.** Getting away from the cult, out through a hole in the station, and straight on to a jump between two uprights. It should feel like bursting out into nothing. Three of the cult are behind you. The room has windows down both sides. Then the first leap down, to a narrow shelf on the left.<br><img src="images/level-3/whisper/01-0-00-way-out.jpg" width="260" alt="01-0-00-way-out"> <img src="images/level-3/whisper/02-0-06-first-gap.jpg" width="260" alt="02-0-06-first-gap"> <img src="images/level-3/whisper/03-0-21-first-leap.jpg" width="260" alt="03-0-21-first-leap"> <img src="images/level-3/blocks/1-hole.jpg" width="260" alt="In the game now: 1-hole">

**2. The blocks.** A corridor through a module, "creepy, barely room for one". Then a ledge 2 m wide, with blocks that shove out of the wall, and steam that blows 17 m out with them. Then a massive leap down, right across to the other side, on to a ledge with three more.<br><img src="images/level-3/whisper/04-0-27-corridor.jpg" width="260" alt="04-0-27-corridor"> <img src="images/level-3/whisper/05-0-33-blocks.jpg" width="260" alt="05-0-33-blocks"> <img src="images/level-3/whisper/06-0-45-massive-leap.jpg" width="260" alt="06-0-45-massive-leap"> <img src="images/level-3/whisper/07-0-49-massive-leap-landing.jpg" width="260" alt="07-0-49-massive-leap-landing"> <img src="images/level-3/blocks/2-blocks.jpg" width="260" alt="In the game now: 2-blocks">

**3. Out and down.** A thing sticking out of the side; then a long way out and down, to something 1.1 m wide; then left, to a corner. The emptiest bit. You should feel how high up you are.<br><img src="images/level-3/whisper/08-0-53-out-and-down.jpg" width="260" alt="08-0-53-out-and-down"> <img src="images/level-3/whisper/09-1-03-thing-sticking-out.jpg" width="260" alt="09-1-03-thing-sticking-out"> <img src="images/level-3/whisper/10-1-07-thin-one.jpg" width="260" alt="10-1-07-thin-one"> <img src="images/level-3/blocks/3-out-and-down.jpg" width="260" alt="In the game now: 3-out-and-down">

**4. The squeeze.** A ledge 1.1 m wide, 57 m long, with a lip over it so low you can't jump. Two short blocks, then three long ones (9, 10 and 9 m) that you've got to run past. Tight, slow and dark, after all that space.<br><img src="images/level-3/whisper/11-2-10-end-of-the-squeeze.jpg" width="260" alt="11-2-10-end-of-the-squeeze"> <img src="images/level-3/blocks/4-squeeze.jpg" width="260" alt="In the game now: 4-squeeze">

**5. The lift.** Over to a ledge on the left; up over a slope that slides you off; a lift that goes by itself (13 m up, every 11 s); then a platform 1.6 m square with nothing round it.<br><img src="images/level-3/whisper/12-2-18-slope.jpg" width="260" alt="12-2-18-slope"> <img src="images/level-3/whisper/13-2-20-over-the-slope.jpg" width="260" alt="13-2-20-over-the-slope"> <img src="images/level-3/whisper/14-2-39-lift.jpg" width="260" alt="14-2-39-lift"> <img src="images/level-3/blocks/5-lift.jpg" width="260" alt="In the game now: 5-lift">

**6. The machine.** The one he's been most particular about. A corridor that turns right, and you're in its belly: a square shaft stood on its corner, 102 m long, 18 m from corner to corner. Its walls never stop moving. The bottom left's torn open to space for 69 m of it. The bottom right's a slope, and four pieces of that slope swing up level, one after another, and swing back. Three slabs slide down across the way. At the end the bottom's shut again, and there's a set of jaws.<br><img src="images/level-3/whisper/15-2-49-corridor-turns.jpg" width="260" alt="15-2-49-corridor-turns"> <img src="images/level-3/whisper/16-2-56-machine.jpg" width="260" alt="16-2-56-machine"> <img src="images/level-3/whisper/17-3-00-machine-slope.jpg" width="260" alt="17-3-00-machine-slope"> <img src="images/level-3/whisper/18-3-15-machine-way-out.jpg" width="260" alt="18-3-15-machine-way-out"> <img src="images/level-3/blocks/6-machine.jpg" width="260" alt="In the game now: 6-machine">

**7. The slanted shafts.** Four shafts lean in from the sides and line up as a V. One small platform on each, 3 m across, and it goes off softly every 6 s. Then the big one: a tiny lit hole in a huge wall, 27 m away and 10 m down, with three of the cult over it, shooting. You get there on the last of your jets. The hole's the only thing in that wall that should catch your eye.<br><img src="images/level-3/whisper/19-3-28-shafts-v.jpg" width="260" alt="19-3-28-shafts-v"> <img src="images/level-3/whisper/20-3-34-shaft-platform.jpg" width="260" alt="20-3-34-shaft-platform"> <img src="images/level-3/blocks/7-shafts.jpg" width="260" alt="In the game now: 7-shafts"> <img src="images/level-3/blocks/7-the-tiny-hole.jpg" width="260" alt="In the game now: 7-the-tiny-hole">

**8. The portals.** In, tight; over a chasm; and then "breathtaking scenery" (his). This is the view of the level. Twelve portals in two rows in front of you. One's right, a different one every game. Three or four are full of the cult, and the rest throw you back out. **They must all look the same,** or it isn't a puzzle.<br><img src="images/level-3/whisper/21-3-56-tiny-hole-inside.jpg" width="260" alt="21-3-56-tiny-hole-inside"> <img src="images/level-3/whisper/22-4-02-portals.jpg" width="260" alt="22-4-02-portals"> <img src="images/level-3/whisper/23-4-17-portals-near.jpg" width="260" alt="23-4-17-portals-near"> <img src="images/level-3/whisper/24-4-37-inside-a-portal.jpg" width="260" alt="24-4-37-inside-a-portal"> <img src="images/level-3/blocks/8-portals.jpg" width="260" alt="In the game now: 8-portals">

**9. The garden.** 24 m square, green, calm, and "out of place on a space station" (his). A hidden hole behind the hedge in the far corner. It should feel wrong that it's so nice.<br><img src="images/level-3/whisper/25-4-45-garden.jpg" width="260" alt="25-4-45-garden"> <img src="images/level-3/blocks/9-garden.jpg" width="260" alt="In the game now: 9-garden">

**10. The leap of faith.** Out over the abyss again, round the outside of a drum on a ledge 65 cm wide that goes "on, and on". And at the end of it, 51 m down: a door that's a speck of light.<br><img src="images/level-3/whisper/26-5-15-out-over-the-abyss.jpg" width="260" alt="26-5-15-out-over-the-abyss"> <img src="images/level-3/whisper/27-5-35-leap-of-faith.jpg" width="260" alt="27-5-35-leap-of-faith"> <img src="images/level-3/blocks/10-leap-of-faith.jpg" width="260" alt="In the game now: 10-leap-of-faith">

**11. The staging area.** Somewhere to wait for the others, with a window that looks back up at the leap. The door opens when you're all in, then a plain corridor, to where the first of the three fights is going to be (not built).<br><img src="images/level-3/blocks/11-staging-area.jpg" width="260" alt="In the game now: 11-staging-area">

**The rhythm matters more than any one of them:** big, tight, big, tight. In the Whisper every huge space is followed by somewhere small. Hardly anything's lit there but the way on, and that's usually red. (Whether ours should be, ask him.)

## Everything, with its dimensions

**[level-3-layout.b64](level-3-layout.b64) is the whole puzzle as data:** every box, round thing, handrail, doorway, portal and moving part with its size, place and timing; the path all the way round, a point every 0.8 m or so; and every jump. JSON, gzipped, in base64 (15 kB, 37 kB opened out).

```bash
base64 -d docs/level-3-layout.b64 | gunzip                  # read it
node scripts/jumps/export.mjs && python3 scripts/jumps/map.py   # make it and the map again, if leaps.js changes
```

Metres. `y` is up, and it's where feet go. Right-handed, like three.js: facing yaw 0 you're looking down `-z`. `boxes.rows` are `[kind, x0, y0, z0, x1, y1, z1]`, and `kind` counts into `boxes.kinds`. The kinds you can stand on are in `standable`. In the game, `import { leaps } from './leaps.js'` and `leaps()` gives you the same things live, and what moves as functions of the time.

**You:** 1.75 m tall, 0.7 m wide, eyes at 1.6 m. Walk 5.5 m/s, run 8.5. The furthest you can go on the flat is 25 m.

**What moves** (`T`: the shared clock, in s; you get it in `LeapsView.update`)

| | How many | Where from | The time you've got to show it |
|---|---|---|---|
| Pushing blocks | 10 | `J.push(i, T)`: `frost` (the warning), `out` 0 to 1 | Warning 1 s before. Out for 0.8 to 1 s, every 4 to 4.6 s |
| The lift | 1 | `J.lift(T)`: how high | Stands 2.8 s, moves for 2.7 |
| The machine's platforms | 4 | `J.flapped(o, T)`: the angle. 0 is level, an eighth of a turn is slope | Level 4.6 s in every 8. Blinks for the last 0.9 |
| The machine's slabs and jaws | 3 and 1 | `J.lifted(o, T)`: 1 is out of the way | They come down in 0.18 s |
| The bangs on the shafts | 4 | `J.blast(o, T)`: `warn`, `bang`. Drawn by `js/puffs.js` | Warning 1.4 s, then a quarter of a second. Every 6 s |
| Shots | up to 12 | The `leap` event, `what: 'bolt'` | 19 m/s |
| The last door | 1 | `d.lp.o` | Once |

**Every jump**

| Section | | Far, m | Up or down, m | Of the furthest you can go |
|---|---|---|---|---|
| 1 | Over the first gap, between the uprights | 13.2 | -0.8 | 51% |
| 1 | The first leap down, over to the left | 18.8 | -8.2 | 64% |
| 2 | The massive leap, right across, down between the blocks | 22.5 | -12.0 | 73% |
| 3 | Out and down, back over to the left | 19.2 | -9.0 | 64% |
| 3 | Way out and way down, to the thin one | 24.2 | -14.3 | 77% |
| 3 | Left again, to the corner | 21.3 | -2.0 | 79% |
| 5 | Across, to the ledge on the left | 20.5 | -1.0 | 78% |
| 5 | Up on to the slope | 3.6 | +2.8 | 19% |
| 5 | And off it, before it has you off | 4.8 | -2.8 | 18% |
| 5 | Right, on to the lift, while it is down | 17.6 | -0.4 | 68% |
| 5 | Left, on to next to nothing | 16.0 | +0.0 | 63% |
| 5 | Right, to the corner | 19.2 | -0.4 | 75% |
| 6 | Out into it, to the one on the left as it comes level | 16.1 | -5.0 | 57% |
| 6 | Past the slab, to the right | 18.6 | +0.2 | 74% |
| 6 | To the next, further down the slope | 12.7 | -1.5 | 48% |
| 6 | And up to the last | 12.0 | +2.5 | 59% |
| 6 | Left, and down, where the bottom is shut again | 19.6 | -5.4 | 69% |
| 7 | To the first shaft | 15.5 | -0.6 | 60% |
| 7 | To the second | 18.8 | +0.4 | 75% |
| 7 | To the third | 16.9 | +0.4 | 68% |
| 7 | To the fourth | 17.2 | +0.6 | 69% |
| 7 | At the tiny hole, a long way down, being shot at | 26.7 | -10.4 | 88% |
| 8 | Over the chasm | 17.3 | -1.0 | 66% |
| 8 | At one of the portals | 15.2 | -2.0 | 57% |
| 10 | The leap of faith | 32.9 | -51.0 | 84% |

## Where things are in the code

| File | What |
|---|---|
| `js/leaps.js` | The layout, the movement, and what moves. Shared with the Groom's test page. Don't touch it for looks |
| `js/leapsrun.js` | The host's side: handrails, falling, portals, shooting, the last room. (Bots play it for real: `js/leapsbot.js`) |
| `js/leapsview.js` | **Yours.** `Station` is what the game asks for level 3's scenery (it's the opening, and then this). `LeapsView` draws the blocks: `still()`, `moving()`, `sky()`, `hud()`, `react()` (what just happened to somebody) and `update()` |
| `js/opening.js` | The opening scene, with a finished station in it, its Earth, its light |
| `js/ps1.js`, `game.lambert()` | How the game gets its look. Make materials with `game.lambert(...)`, so they go through it |

**Things that are drawn but aren't solid, or the other way round:** the steam shoves you, right out to 17 m, 6 m up and 5 m down, so it needs to look as big as it is. Girders and the small gold sails bounce you off. The round backs are made of steps for the sums (`cap`, `can`), and drawn round. The machine's outer walls aren't in `boxes`: they're `moves.machine`, and you can see how to stand them up in `still()`.

**The light** is only `Station.skyLight()` and `air()`: no lamps at all. **Sound:** there isn't any for the jumps yet. The jets, the blocks, the steam, the bangs and the portals all need some.

**The champagne bottle:** you've still got your weapon in your hand, and there's nothing out there to hit. Whether you should see it, ask him.

## Checking you haven't broken it

```bash
node scripts/test-leaps.mjs                 # all the way round in the real game, two of you, and bots (1 s)
node scripts/jumps/check.cjs arrays         # every jump can be done, and you can see where you're going (30 s)
node scripts/jumps/cheat.cjs arrays 40 7    # nothing can be missed out: 90,000 goes at random (50 s. The last number's the luck: change it)
```

If you only change `leapsview.js`, the first one's enough, and look at it on a phone. Everything in `CLAUDE.md` about working alongside other agents goes for this too.

## About the pictures

The 27 stills in `images/level-3/whisper/` are from Destiny 2, which is Bungie's, from [a video of a run with no commentary](https://www.youtube.com/watch?v=kBhFXQzDE7c). The Groom chose them and asked for them to be here, to look at while designing. **They're for reference only: nothing in them goes in the game,** and nothing gets traced from them. Other players' names are blurred out. The number at the front of each name's the order; the next is when it is in his clip.
