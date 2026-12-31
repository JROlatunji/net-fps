// The Ring Bearer's own paint for the last fight (the Groom, Dec 31: he's Frodo; the gun's Second Breakfast; “Don't remesh just a new texture”). So every shape's as it was, and only what's
// drawn on it is his. On him: the dark lord's black iron, with fire in the cracks, the shirt of mail, the ring's own gold with the writing lit up on it, and a leaf-green cloak. On his gun: the ring again, with the writing
// burning down the side, dark wood, black iron, and the Eye. (It was bacon, bagels and a frying pan, and he wasn't sure about that.) What's on it is Claude's, NOT approved.
// Each: the picture's square (forge.js) and what colour each of its 32 × 32 pixels is, from the top left; lit: how much of that shines by itself
import { BLACK, CLOTH, CORE, CORK, CRYSTAL, DEEP, FOIL, GLOW, GOLD, PURPLE, RUBBER, SATIN, SHIRT, SILVER, TRIM, WEAVE } from './forge.js';

const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const lit = (paint, shine) => Object.assign(paint, { lit: typeof shine === 'number' ? () => shine : shine });
// (a bright edge up and left, and a dark one down and right)
const edged = (hi, lo, paint) => (x, y) => (x === 0 || y === 0 ? hi : x === 31 || y === 31 ? lo : paint(x, y));

// --- On him ---
// The writing on the ring: strokes, hooks and dots, along the middle. Not anybody's real letters
const MARKS = ['..#...#....##..#..#...#....#..#.', '.#.#.#.#..#..#.#..##.#.#..#.#..#', '.#.#.#.#..#....#..#..#.#..#.#..#', '.#..##..#.#..#..##...#..#.#..##.', '.#.......#.##..#....#....##.#...', '#..#..#........#.#......#....#..'];
const written = (x, y, top) => MARKS[y - top]?.[x] === '#';
const iron = edged(0x6b6a78, 0x08080c, (x, y) => (some(x * 57 + y, 3) < 0.03 ? 0x55546a : y < 9 ? 0x3a3a47 : y < 20 ? 0x2b2b36 : 0x1e1e27));
// (a crack down through it, that wanders)
const crack = (x, y) => Math.abs(x - 16 - Math.round(5 * Math.sin(y * 0.45) + 2.5 * Math.sin(y * 1.3)));
const cracked = (x, y) => (crack(x, y) === 0 ? 0xff7a1a : crack(x, y) === 1 ? 0x6e2410 : iron(x, y));
const gold = (x, y) => (written(x, y, 13) ? 0xfff0a0 : written(x - 1, y, 13) || written(x + 1, y, 13) || written(x, y - 1, 13) || written(x, y + 1, 13) ? 0xff6a10 : y < 3 ? 0xffe9a0 : y > 28 ? 0x7a4410 : y < 11 ? 0xe9b03a : y < 21 ? 0xc78a22 : 0xa56a18);
// (coarse, and not much between the light and the dark of it: any finer and it's a snowstorm from where you're stood)
const mail = edged(0xeef3ff, 0x59637a, (x, y) => {
  const u = (x + (Math.floor(y / 6) % 2) * 4) % 8, v = y % 6;
  return v === 5 || u === 0 ? 0x828da6 : v < 2 && u < 5 ? 0xd3dbea : 0xaeb9ce;
});
const ember = (x, y) => { const k = Math.abs(y - 15.5) + 3 * some((x >> 1) * 7, 2); return k < 6 ? 0xfff2b8 : k < 11 ? 0xffc21a : 0xff7a10; };
// (leaves, one over another, each with a pale vein; and gold down the sides)
const leaf = (x, y) => {
  if (x < 2 || x > 29) return 0xd9a02c;
  const row = y >> 3, u = (x + (row % 2) * 4) % 8, v = y % 8, d = Math.abs(u - 3.5);
  return d > 3.8 - v * 0.42 ? 0x17351d : d < 1 ? 0x86b85a : v < 3 ? 0x47803c : 0x33652f;
};
const ARMOUR = {
  key: 'lord',
  [PURPLE]: lit(iron, 0.34),
  [DEEP]: lit(cracked, (x, y) => (crack(x, y) === 0 ? 0.9 : 0.3)),
  [SILVER]: lit(mail, 0.32),
  [GOLD]: lit(gold, (x, y) => (written(x, y, 13) ? 1 : 0.42)),
  [TRIM]: lit(gold, (x, y) => (written(x, y, 13) ? 1 : 0.42)),
  [GLOW]: lit(ember, 1),
  [CORE]: lit(ember, 1),
  [CLOTH]: lit(leaf, 0.42),
};

// --- On his gun ---
// The ring itself, down the side of it: polished, and the writing burning, twice as tall as it is on him
const tall = (x, y) => written(x, 13 + ((y - 9) >> 1), 13);
const near = (x, y) => tall(x - 1, y) || tall(x + 1, y) || tall(x, y - 1) || tall(x, y + 1);
const band = (x, y) => (tall(x, y) ? (y < 15 ? 0xfff6b8 : 0xffc84a) : near(x, y) ? 0xd8480c : y < 2 ? 0xfff2b8 : y < 6 ? 0xf2be4a : y < 24 ? (Math.abs(x + y * 0.6 - 25) < 2 ? 0xe2a83a : 0xb87a1e) : y < 29 ? 0x8f5614 : 0x5e340c);
// The hoops, and all the trim: the same gold, plain
const ringGold = (x, y) => (y < 4 ? 0xfff0b0 : y < 12 ? 0xf0b840 : y < 21 ? 0xc98a24 : y < 28 ? 0x99601a : 0x6a3c10);
// Dark wood, out of an old forest: the grain, and a knot in it
const wood = edged(0x8a5a34, 0x1c0f08, (x, y) => {
  const knot = Math.hypot((x - 21) * 0.6, y - 18), v = knot < 5 ? knot * 1.6 : y + 1.8 * Math.sin(x * 0.24) + 0.8 * Math.sin(x * 0.7);
  return ((v % 5) + 5) % 5 < 1.3 ? 0x2e190d : ((v % 5) + 5) % 5 < 3 ? 0x5a3520 : 0x6e4428;
});
// The Eye: a black slit, and fire round it
const eye = (x, y) => { const d = Math.abs(x - 15.5) / (1 + 3.4 * Math.max(0, 1 - Math.abs(y - 15.5) / 13)); return d < 0.5 ? 0x1a0502 : d < 1.4 ? 0xfff0a0 : d < 2.8 ? 0xffb020 : 0xff5a0c; };
// Your hands and arms are in the same picture as it, and they're in his armour: so the gun's is in the squares nothing else on it uses. [what it's made of, where that is instead, how it looks]
const SQUARES = [
  [PURPLE, CRYSTAL, lit(band, (x, y) => (tall(x, y) ? 1 : near(x, y) ? 0.7 : 0.4))],
  [DEEP, RUBBER, lit(wood, 0.4)],
  [BLACK, WEAVE, lit(iron, 0.32)],
  [SILVER, SHIRT, lit(mail, 0.36)],
  [GOLD, FOIL, lit(ringGold, 0.42)],
  [GLOW, SATIN, lit(eye, 1)],
  [CORE, CORK, lit(ember, 1)],
];
const GUN = { ...ARMOUR, key: 'ring', ...Object.fromEntries(SQUARES.map(([, at, how]) => [at, how])) };

// Whoever's got paint of their own. By who they are
export const PAINTS = { ring: { armour: ARMOUR, gun: GUN } };
// The gun, and not the arms: onto its own squares. Which corner goes where on the picture is all that changes
export function plated(geometry, who) {
  if (!PAINTS[who]) return geometry;
  const { uv, limb } = geometry.attributes;
  const to = new Map(SQUARES.map(([from, at]) => [from, at]));
  for (let i = 0; i < uv.count; i++) {
    if (limb?.getX(i)) continue;
    const [col, row] = [Math.floor(uv.getX(i) * 4), Math.floor((1 - uv.getY(i)) * 4)];
    const at = to.get(col + 4 * row);
    if (at !== undefined) uv.setXY(i, uv.getX(i) + ((at % 4) - col) / 4, uv.getY(i) - ((at >> 2) - row) / 4);
  }
  return geometry;
}
