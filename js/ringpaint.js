// The Ring Bearer's own paint for the last fight (the Groom, Dec 31: he's Frodo; the gun's Sting Operation, and Sting's what it looks like; “Don't remesh just a new texture”). So every shape's as it
// was, and only what's drawn on it is his. On him: the dark lord's black iron, with fire in the cracks, the shirt of mail, the ring's own gold with the writing lit up on it, and a leaf-green cloak. On his
// gun: the sword it was, pale steel and a brown handle, and glowing blue. (Bacon, and then the ring's gold with the writing on, he didn't want.) How he's painted is Claude's, NOT approved.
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
// Big plain blocks, and no patterns: it's got to be plain what it is from across the room (his, Dec 31: the ring's writing all over it wasn't legible).
// The blade: pale steel, with one bright edge along the top and a darker one along the bottom, and its light on it
const blade = (x, y) => (y < 5 ? 0xffffff : y < 18 ? 0xc9dcec : y < 27 ? 0x9fbad2 : 0x5f7f9f);
const silver = (x, y) => (y < 10 ? 0xf4f9ff : y < 22 ? 0xb9c8d8 : 0x74869a);
const steel = (x, y) => (y < 4 ? 0x5a6880 : y < 24 ? 0x2b3444 : 0x1b2230);
// The handle
const handle = (x, y) => (y < 4 ? 0xa8683e : y < 24 ? 0x7a4528 : 0x55301c);
// The three hoops round the barrel: gold rings (his, Dec 31), and nothing written on them
const band = (x, y) => (y < 7 ? 0xfff0a8 : y < 20 ? 0xffc432 : y < 27 ? 0xe09a1c : 0xa8690e);
// What it does when there's trouble about
const blue = (x, y) => (y > 8 && y < 23 ? 0xd8f6ff : 0x4dbcff);
// Your hands and arms are in the same picture as it, and they're in his armour: so the gun's is in the squares nothing else on it uses. [what it's made of, where that is instead, how it looks]
const SQUARES = [
  [PURPLE, CRYSTAL, lit(blade, 0.42)],
  [DEEP, RUBBER, lit(handle, 0.4)],
  [BLACK, WEAVE, lit(steel, 0.36)],
  [SILVER, SHIRT, lit(silver, 0.42)],
  [GOLD, FOIL, lit(silver, 0.42)],
  [GLOW, SATIN, lit(blue, 1)],
  [CORE, CORK, lit(blue, 1)],
];
const GUN = { ...ARMOUR, key: 'sting', ...Object.fromEntries(SQUARES.map(([, at, how]) => [at, how])), [TRIM]: lit(band, 0.6) };

// Whoever's got paint of their own. By who they are
export const PAINTS = { ring: { armour: ARMOUR, gun: GUN } };
// The hoops that turn round the barrel (arsenal.js `wheel`) are made of the same as the rest of the trim: his are given a square of their own, so they can be gold and it isn't. Before it's joined up
export function ringed(it, who) {
  if (PAINTS[who]) for (const o of it.root.children[0].children) if (o.make && Math.abs(o.rotation.y - Math.PI / 2) < 1e-6) o.material = TRIM;
  return it;
}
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
