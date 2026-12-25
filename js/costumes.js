// The guests in costume in the bride's stomach (the Groom, Dec 25: what they've got on is what you shout, and nothing else in there counts). Rules, with no
// three.js, for horde.js and stomach.js: how each of them comes at you, so you can tell which it is by the way it moves. js/costume-clips.js
// is what that looks like. (In the Interns' office they're all the same: h.wear's only filled in for the bride.)
//
// h.wear: { a guest's id: what it's got on (level2.js COSTUMES: 1 top hat, 2 veil, 4 flowers, 8 party hat, 16 bow tie, 32 balloons) }

// run: m/s, on the whole; beat: s, once through its steps (costume-clips.js goes by it). All Claude's numbers, NOT approved
export const STEPS = {
  1: { run: 5.2, beat: 1 }, // struts; and once it's near enough, charges
  2: { run: 4.4, beat: 3 }, // glides, dead straight, and never slows down
  4: { run: 6, beat: 0.9 }, // skips from side to side
  8: { run: 5.2, beat: 1.6 }, // a conga: three steps and a kick
  16: { run: 6.2, beat: 2.4 }, // waltzes round and round, with nobody
  32: { run: 5, beat: 1.5 }, // long slow hops: the balloons nearly have it off the floor
};
export const wearing = (h, i) => h.wear?.get(h.id[i]) ?? 0;

// How fast it's going, and which way: [m/s, x, z]. (x, z): straight at you; best: m to you; t: s, its own clock
export function steps(fit, x, z, best, t) {
  const { run, beat } = STEPS[fit];
  const u = (t / beat) % 1;
  const turn = (a) => [x * Math.cos(a) - z * Math.sin(a), x * Math.sin(a) + z * Math.cos(a)];
  const near = Math.min(1, Math.max(0, (best - 1.4) / 2)); // (no dancing about, once it's on you)
  if (fit === 1) return [best < 5 ? run * 1.55 : run, x, z];
  if (fit === 4) return [run, ...turn(0.75 * near * Math.sin(u * Math.PI * 2))];
  if (fit === 8) return [u < 0.75 ? run * 1.2 : run * 0.4, x, z];
  if (fit === 16) return [run, ...turn(1.15 * near * Math.sin(u * Math.PI * 2))];
  if (fit === 32) return [run * (0.5 + 0.9 * Math.sin(Math.PI * u)), x, z];
  return [run, x, z];
}
