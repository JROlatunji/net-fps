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

**About six spoken lines in the whole level, and no more** (his, Dec 27; and then he asked for new ones for Ghrill, on her palm: `js/palmed.js`), and they're the wedding vows, gone wrong. He'd told me he hadn't asked for weddings, then read them and liked them better than anything else. Short, slow, like Xol's in the Whisper. **If one needs explaining, it's out** (“As long as you both shall live. And longer.” was; so were lamps, warm water, and sausages nobody's heard of).

**The six are done** (his, Dec 27: “we call it there”). **In the game** (`js/vows.js`; he said to publish, having seen where they go). Section numbers are the ones above:

| When (the first of you, once, for everybody) | Who | What | Why there |
|---|---|---|---|
| **1.** Your first landing outside, about z -12, once Grace and Jamal have finished about the bang | **Vurst** | “Dearly beloved, we are ground together here today.” | Nobody's in sight, so it could be anybody |
| **2.** The ledge before the massive leap down to 3, about (6, -21, -110) | **Fûtlong** | “In thickness, and in length.” | It's dead ahead, 100 m off, in front of the Sun |
| **5.** Off the lift, on the platform with nothing round it, about (103, -33, -200) | **Ghrill** | “Speak now, or for ever hold your grease.” | The longest quiet stretch. Still nobody to see |
| **7.** The platform on the last shaft, about (146, -42, -18) | **Vurst** | “For better, for Vurst.” | It's stood on the wall over the tiny hole you're about to jump for |
| **8.** In front of the portals, after `chk8b` | **Ghrill** | “'Ghrill death do us part.” | It's right there with its arms up, and you're stood choosing |
| **11.** Everybody's in the last room | **Fûtlong** (not all three: his) | “The two shall become Bun.” | Then the wall goes. The door waits till it's been said |

(This is instead of “Who speaks”, above.) One never talks over Grace or Jamal: it waits. If you fall and come back, it doesn't say it again.

**Grace answers the first one, and nobody answers the rest** (his, Dec 27; he cut the other two replies). After “Dearly beloved…”: **Grace:** “Jamal, who was THAT?” · **Jamal:** “Not our priest.”

**While one speaks, their portrait's up** (his, Dec 27), in Grace's panel, top right, facing in. **None of them's on a phone** (his): they come through on cosmic, ethereal frequencies, so it's a signal breaking in: Vurst's rings, Ghrill's strings, Fûtlong's one flat line. The portraits are his, `images/cult/`; the blue round Fûtlong's head is an ethereal glow, not something he's unwrapping (his). **Their whole name, every time one speaks, on the portrait and not in the subtitle** (his): that's just “Vurst:”. How the panel looks and moves is Claude's, NOT approved. `js/cultcall.js`, `css/cultcall.css`.

Names for the rest of the cult, Claude's, NOT approved: all of them, the Wurstshippers; the Kneelers, Underdogs; the ones on all fours, Downward Dogs; the Bearer, the Coldcutter; the Watcher, the Dogwatch; the Choir, the Choirizo; the astronauts once they've turned, Frankonauts.

None of it's in the game yet.

## Still to ask him

- Which section to finish first. Claude would do 3: it has the big leaps, a chase and the first bang.
