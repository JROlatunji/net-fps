// The Ring Bearer's own paint for the last fight (the Groom, Dec 31: he's Frodo; the gun's Second Breakfast; “Don't remesh just a new texture”). So every shape's as it was, and only what's
// drawn on it is his. On him: the dark lord's black iron, with fire in the cracks, the shirt of mail, the ring's own gold with the writing lit up on it, and a leaf-green cloak. On his gun: bacon, a cast-iron
// pan with a yolk in it, and the three hoops that go round the barrel are bagels. What's on it is Claude's, NOT approved.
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
// Rashers: wavy, streaked with fat, and crisp at the edges
const bacon = (x, y) => {
  const v = (y + 1.6 * Math.sin(x * 0.42) + 32) % 16;
  return v < 1.2 ? 0x4a120c : v < 3 ? 0xf6cfa8 : v < 6.5 ? 0xc23a28 : v < 8 ? 0xffe2c0 : v < 9.6 ? 0xe58a68 : v < 14 ? 0xa82a1e : 0x74180f;
};
// The pan: black, a bit of a shine on it, and pitted
const pan = edged(0x73737e, 0x050507, (x, y) => (some(x * 31 + y * 7, 5) < 0.1 ? 0x14141a : Math.abs(x + y * 0.7 - 24) < 2.6 ? 0x4d4d58 : 0x282830));
// Bagels: brown on top, pale underneath, and seeds all over. And one with cream cheese on
const seed = (x, y) => some((x >> 1) * 13 + (y >> 1) * 57, 7) < 0.11;
const crust = (x, y) => (seed(x, y) ? (some((x >> 1) + (y >> 1) * 9, 4) < 0.3 ? 0x2a1a14 : 0xfff0c4) : y < 5 ? 0xf0b45c : y < 15 ? 0xd98a34 : y < 25 ? 0xb8651f : 0x8a4514);
const cheese = (x, y) => { const drip = 17 + 4 * Math.sin(x * 0.6) + 2 * Math.sin(x * 1.7); return y < drip ? (some(x * 5 + y * 17, 6) < 0.06 ? 0x5f9a3e : y < 5 ? 0xffffff : 0xf3ead8) : y < drip + 1.5 ? 0xa8875c : crust(x, y); };
const yolk = (x, y) => (Math.hypot(x - 10, y - 9) < 4 ? 0xfffbe0 : y < 20 ? 0xffd21c : 0xffa80c);
const white = (x, y) => ((x + y) % 9 === 0 ? 0xffe9a0 : 0xfffaf0);
// Your hands and arms are in the same picture as it, and they're in his armour: so the gun's is in the squares nothing else on it uses. [what it's made of, where that is instead, how it looks]
const MENU = [
  [PURPLE, CRYSTAL, lit(bacon, 0.42)],
  [DEEP, RUBBER, lit(pan, 0.32)],
  [BLACK, WEAVE, lit(pan, 0.28)],
  [SILVER, SHIRT, lit(cheese, 0.42)],
  [GOLD, FOIL, lit(crust, 0.42)],
  [GLOW, SATIN, lit(yolk, 1)],
  [CORE, CORK, lit(white, 1)],
];
const GUN = { ...ARMOUR, key: 'breakfast', ...Object.fromEntries(MENU.map(([, at, how]) => [at, how])) };

// Whoever's got paint of their own. By who they are
export const PAINTS = { ring: { armour: ARMOUR, gun: GUN } };
// The gun, and not the arms: onto its own squares. Which corner goes where on the picture is all that changes
export function plated(geometry, who) {
  if (!PAINTS[who]) return geometry;
  const { uv, limb } = geometry.attributes;
  const to = new Map(MENU.map(([from, at]) => [from, at]));
  for (let i = 0; i < uv.count; i++) {
    if (limb?.getX(i)) continue;
    const [col, row] = [Math.floor(uv.getX(i) * 4), Math.floor((1 - uv.getY(i)) * 4)];
    const at = to.get(col + 4 * row);
    if (at !== undefined) uv.setXY(i, uv.getX(i) + ((at % 4) - col) / 4, uv.getY(i) - ((at >> 2) - row) / 4);
  }
  return geometry;
}
