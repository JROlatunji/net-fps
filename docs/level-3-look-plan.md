# Level 3's jumps: how they'll look and sound (the plan)

Dec 26, 2026. **The colours and the checkpoints are his; the rest isn't approved.** What he's decided is in [the handoff](level-3-visual-handoff.md), at the top. The rest is Claude's, for him to choose from.

## The colours

**The intro's colour scheme, universally** (his, Dec 26). Three other palettes were turned down, and so was one of them with only the intro's blue added. Black space, slate hull, orange solar panels, the amber sun, a blue Earth, the neon blue, and the cult exactly as it is in the opening.

![The jumps in the intro's colours, over the intro](images/level-3/look/0-like-the-intro.jpg)

**Light, not things that glow** (his, Dec 26: glowing ledges were artificial, but plain natural light lost the neon. Thread the needle). So the neon's all from **the cult's candles**, burning cold blue, stood about wherever you can land. The metal's dark, wet and torn, and it's only lit by them. So “land here” is candlelight. Fire and torn metal are the sun's amber. The magnet, and so the checkpoints, are violet.

**The horror** (`js/leapshorror.js`, his: more of it): bodies hung up, adrift and sat against things; blood where they've been dragged; Kneelers along the roofs, more the further you get, and more of them crawling, **all of it where you can never get to** (`js/outofreach.js`), on great extra pieces of the station either side; and the three leaders, a long way off and far too big: the Starer in 3, the Carver over the great wall in 7, and the Choirmaster past the portals in 8, with hundreds of lights round her.

**Live, Dec 26: a second go, and he says it's nowhere near done.** In it: the colours, torn holes for ways in and out, the wall that goes in 3, the chase over the roof in 3, the cult in the machine, the checkpoints. Everything else in the table's still to do: the other bangs, the three leaders' lines, nearly all the sound, and most of the cult.

![A checkpoint](images/level-3/look/checkpoint.jpg)

## Rules for all of it

- **A bang happens once, for everybody, when the first of you gets to a certain checkpoint.** The host says when. Come later and the hole's already there, still burning.
- **Every way through is open before anybody can reach it.** Only the last door's really shut till it goes.
- **Violet's the magnet, so that's the checkpoints; white's a warning,** the candles are only where you can land.
- **A poem starts at a checkpoint too,** at least 60 s after the last one, and never with a bang. If you're slow, one comes after 90 s anyway. It drops under the steam, the blinks and the bangs.

## Section by section

| | What you see | Holes | What goes bang | Who speaks |
|---|---|---|---|---|
| **1. The airlock** | Ours, warm and lit, with everybody getting suited up. Through the porthole: the inside of the station, packed. Then the far wall goes, and it's your first go with the jets: over a pit, that does no harm. Out through the rend, and there's nothing under you but the Earth | The far wall | **The far wall,** at the end of the scene | |
| **2. The blocks** | One light, far off, that goes out. In the corridor, something goes over the roof. An astronaut's glove, drifting | Both ends of the corridor | Nothing | **The Carver**, at the end, before the big emptiness |
| **3. Out and down** | The first chase: tiny, along a roof, against the light | One old one, still glowing | **The first bang:** the wall across from the thin one. One astronaut out, five after him. They drag him back in | |
| **4. The squeeze** | Nearly black. Only the ledge and the steam. Fingers over the edge of the roof, then gone | The way in | Nothing. You hear one, a long way off | |
| **5. The lift** | They're going up the shaft next to you, the same way as you, faster. A Watcher's beam goes across a long way off | The far module, torn right open | **The module under the lift,** as it gets to the top. Two astronauts | **The Choirmaster**, at the corner after |
| **6. The machine** | The walls move with light behind them. They're all over the ceiling, and drag one past over your head | Way in, way out, and the whole torn side | **A slab of the ceiling,** far end, as the first of you gets in | |
| **7. The shafts** | Up all four shafts, and away from you round the back of them. The three who shoot, as now | The tiny one: the only thing lit in that wall | **The side of the big wall,** away from the tiny hole, before anybody's leapt | |
| **8. The portals** | Quiet. The biggest view in it, and the whole sky's full of small lights, all still. The full room: they turn, the light dies, you're back | In, and out over the chasm | Nothing | **The Starer**, when the first of you's in front of the portals |
| **9. The garden** | Calm, soft light, a suit sat on the bench with nobody in it. They're on the outside of the walls: you see the shapes go by | The way in, and the one behind the hedge | Nothing | |
| **10. The leap** | They're all over the drum, over and under your ledge, all going down the same way you are | The way out, and the speck of light at the bottom | **The drum, above you,** once the first of you's at the end of the ledge. Astronauts fall past, and they go after them | **The Carver** again, before the leap |
| **11. The staging area** | Through the window, the whole station's moving. The lights go one at a time | The way in | **The last door,** when the host opens it. It goes outwards, down the corridor, away from you | **All three** at once, just before it goes |

**How many of them:** 3, 5, 12, 2, 20, 30, 40, 100 (lights, far off), 6, 80, everywhere.

**The garden:** the grass is grey and moonlit, and only the way on's got candles.

## What the three say

**Their names and their voices are settled** (his, Dec 27), after Destiny 2's “Xol, Will of the Thousands, Worm God”: **the Carver is Vurst,** Hand of the Closing Bun (his); **the Choirmaster is Ghrill,** Voice of the Splitting Skin; **the Starer is Fûtlong,** Whom No Bun Can Hold. **Never “Hot God”** (his). A third part for each, Claude's, NOT approved: “the Last and the Vurst”, “the Oldest Flame”, “the Fût in Every Grave”. `scripts/cult-voices.py` makes the voices: don't change how they sound.

**The words are to be like Xol's in the Whisper** (his). What Xol says is four things, a few words each: a verdict, or what's going to happen to you. “You shall…”, or a flat fact. Hardly any words, a capital on the one that matters, and nobody answers. Take that, and none of its sentences. **Turned down by him, so don't go back to them:** anything that needs explaining (lamps, warm water, sausages nobody's heard of), and little stories with a punchline, them being hurt or chatty, and Grace and Jamal joking back. Say the Bun or the Flame, not bread, or pass sentence. Puns on their names, hotdogs and sausages (his, Dec 27), **and not on weddings: he didn't ask for that.**

**His** below are kept by him (Dec 27). The rest are Claude's, NOT approved. The poems and the spares are in `LINES`, `scripts/cult-voices.py`. Each speaks where you can see it, or nearly. (This is instead of “Who speaks”, above.)

| Where | |
|---|---|
| **2,** the first big jumps | **Vurst:** “The last shall be Vurst.” |
| **3,** with the Starer in front of the Sun | **Fûtlong:** “The Bun ends. I do not.” *(his)* |
| **4,** the squeeze | **Vurst:** “Ashes to ashes. Crust to crust.” |
| **5,** off the lift | **Ghrill:** “Every side shall face the Flame.” *(his)* |
| **7,** the leap at the tiny hole, with the Carver over it | **Vurst:** “Soft is the Bun, and deep.” *(his)* |
| **8,** the portals, with the Choirmaster past them | **Ghrill:** “You shall blister. You shall sing.” *(his)* |
| **10,** before the leap | **Fûtlong:** “You have one Fût in the grave.” |
| **11,** as the last wall goes | **Ghrill:** “Well done, good and faithful servant. Well done.” · **Fûtlong:** “Life is short. I am not.” · **Vurst:** “The Vurst is yet to come.” · **All three:** “You shall be one with everything.” |
| Spare | **Vurst:** “No hand opens what I close.” *(his)* · “You have made your Bun. Now lie in it.” · **Ghrill:** “The wages of Skin is death.” · “You came in rare. You shall leave well done.” · **Fûtlong:** “Give him an inch. I shall take a Fût.” |

Names for the rest of the cult, Claude's, NOT approved: all of them, the Wurstshippers; the Kneelers, Underdogs; the ones on all fours, Downward Dogs; the Bearer, the Coldcutter; the Watcher, the Dogwatch; the Choir, the Choirizo; the astronauts once they've turned, Frankonauts.

None of it's in the game yet.

## Still to ask him

- Which section to finish first. Claude would do 3: it has the big leaps, a chase and the first bang.
