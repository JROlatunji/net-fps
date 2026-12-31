# Level 3's space suits: one each

The Groom asked for it (Dec 27): everybody's suit is their own, so the others can tell who's who out there, and so is the colour of their smoke. **His:** Jamal's is the USA's flag and Bryce's is New Zealand's; the rest are puns, or about who they are. The puns, the patterns and the colours are Claude’s, and he loves them (Dec 27).

![Everybody, front and back](images/level-3/suits.jpg)

![All of them, from a way off](images/level-3/suits-far.jpg)

## What makes them easy to tell apart

1. **The colour of the whole suit** is what you see from far away, so no two are alike.
2. **The back of the pack** is what you see most, running along behind somebody. The biggest picture's there.
3. **The smoke** is what you see when you can't see them. It matches the suit, or its trim. Two of them have two colours, one out of each jet.
4. **The box on the chest** has the small print: their name or the joke.

The two flags are the same three colours, so they're kept apart: Jamal is mostly red and white stripes, Bryce is navy from head to foot, and their smoke's nothing alike. The crew that get turned into Franks keep their plain white and orange, so nobody looks like them any more.

Nobody's smoke is white (that's what's about to hit you), pale blue (the cult's) or black (you're running dry).

## Who gets what

| Who | On the back | The suit | Smoke |
| --- | --- | --- | --- |
| **Jamal the Groom** | The Stars and Stripes, hung up | Red and white stripes, blue sleeves and shoulders with stars on, a bow tie | **Red from one jet, blue from the other** |
| **Best Man** (Bryce) | New Zealand's flag | Navy, the Southern Cross on the front, red stars down the arms and legs, pounamu trim | **Pounamu green** |
| **Father of the Bride** | VOID, stamped across a cheque | He's a cheque: pale, lined and signed | **Silver** |
| **Wedding Crasher** | CRASH LANDING, and a crash test mark | Hazard stripes, black and lime | **Lime** |
| **Photographer** | DARK SIDE OF THE ZOOM, round a lens | Black, with film down the arms and legs: each frame's the moon, a bit fuller | **Violet** |
| **Caterer** | ZERO GRAVY, and a hotdog in orbit | Chef's whites, two rows of buttons, checked trousers, and it's been a messy night | **Mustard from one jet, ketchup from the other** |
| **Wedding DJ** | ALL ABOUT THAT SPACE, round a record | Purple, with the levels lit up all round | **Magenta** |
| **Maid of Honour** | MAID IN SPACE, on a big bow | Pink satin, with a sash | **Hot pink** |
| **Florist** | ROSEWELL, and a little green man who's a flower | Leaf green, roses all over | **Peach** |
| **Ring Bearer** | PUT A RING ON IT, under a big gold ring with fire round it | Frodo, in what he set out in (his, Dec 31; the pictures above are from before): a gold waistcoat, cream sleeves, brown breeches, bare feet, and a cloak's green and its silver leaf | **Molten gold** |
| **Bartender** | A big key that says SPACE, over one that says BAR | A keyboard: teal keys all over | **Teal** |
| **Ex-Girlfriend** | I NEED SPACE, and a broken heart | Red and black, stitched up, with mascara running down it | **Red** |
| **Mother of the Groom** | THE MOTHERSHIP, and a flying saucer | Her good tweed, in lilac, with the pearls | **Lilac** |

## How it's made

- `images/suits/<who>.png`: one 256 × 256 picture each, drawn by `scripts/suits.py`. Where each part of the suit is on it: `PARTS` at the top of that, and in `js/spacesuit.js`. They have to match.
- `js/spacesuit.js` puts it on: the shape's still made to measure, and your own sleeves and gloves match.
- `JET` and `JET2` in `js/jetstream.js` are the smoke and the flames. The jump bar's only ever one colour, `JET`'s (his, Dec 27).
- Everybody, front and back: `node scripts/stills-suits.mjs <folder>`.
