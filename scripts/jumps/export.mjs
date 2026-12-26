// The whole of level 3's jumps as one compressed string, for anybody who's drawing it: node scripts/jumps/export.mjs. Writes docs/level-3-layout.b64 (gzip, base64) from
// js/leaps.js, so it's never out of date for long: run it again after moving anything. `--json` prints what's in it
import { gzipSync } from 'node:zlib';
import { writeFileSync } from 'node:fs';
import { leaps } from '../../js/leaps.js';
const J = leaps();
const r = (v) => (typeof v === 'number' ? Math.round(v * 100) / 100 : Array.isArray(v) ? v.map(r) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, q]) => [k, r(q)])) : v);
const run = J.run({ way: 3 });
const NAMES = ['', 'The hole', 'The blocks', 'Out and down', 'The squeeze', 'The lift', 'The machine', 'The slanted shafts', 'The portals', 'The garden', 'The leap of faith', 'The staging area'];
const path = NAMES.map(() => []);
for (let t = 0; t < run.long; t += 0.25) { const { p, s } = J.where(run, t); const l = path[s.sec].at(-1); if (!l || Math.hypot(p[0] - l[0], p[1] - l[1], p[2] - l[2]) > 0.8) path[s.sec].push(r(p)); }
const solid = J.B.filter((b) => b.m !== 'cap' && b.m !== 'can');
const kinds = [...new Set(solid.map((b) => b.m ?? 'floor'))];
const all = {
  about: 'Level 3 jumping puzzle. Metres. x, y (up), z; right-handed, as in three.js: at yaw 0 you look down -z. y is where feet go. Times in s. From js/leaps.js',
  player: { ...J.P, note: 'g gravity, jump and push m/s up, walk run air float m/s, lift/sink m/s the jets start and end at, fuel s, r radius, tall height, step climbs, grace s you can still jump after an edge', furthest_flat: J.reach(0) },
  standable: [...J.SAFE].filter(Boolean),
  sections: NAMES.slice(1).map((name, i) => ({ n: i + 1, name, starts: run.starts[i], path: path[i + 1] })),
  jumps: run.jumps.map((j) => ({ section: j.sec, name: j.name, from: j.from, to: j.to, far: j.d, up: j.dy, air: j.T, of_furthest: j.d / j.reach, push: j.push, float: j.float })),
  boxes: { kinds, columns: 'kind, x0, y0, z0, x1, y1, z1', rows: solid.map((b) => [kinds.indexOf(b.m ?? 'floor'), b.x0, b.y0, b.z0, b.x1, b.y1, b.z1]) },
  round_backs: { columns: 'x, y (its flat underside), z, half width, height, length, axis (0 x, 2 z)', rows: J.CAPS.filter((c) => c.on).map((c) => [c.x, c.y, c.z, c.half, c.high, c.long, c.along]) },
  round_things: J.DRESS.map(([what, a, b, k]) => ({ what, from: a, to: b, size: k })),
  drum: J.CYL, ledge_round_drum: J.RING,
  doorways: J.FRAME.map(([at, w, h, way]) => ({ at, w, h, faces: ['-z', '+x', '+z'][way] })),
  handrails: J.RAILS.map(([x, y, z, yaw, section]) => ({ at: [x, y, z], yaw, section })),
  moves: {
    pushing_blocks: J.PUSH.map((o) => ({ at: o.c, out: o.n, along: o.a, wide: o.w, high: o.h, comes_out: o.far, steam: o.blow, steam_up: o.up, steam_down: o.down, every: o.every, stays: o.hold, late: o.late })),
    lift: J.LIFT, slopes: J.TILT, machine: J.MACH, machine_platforms: J.FLAP, gates: J.GATE, shaft_platforms_that_blow: J.BLAST, shafts: J.SHAFT.map(([at, lean]) => ({ at, lean })),
    portals: J.PORTAL.map((o) => ({ at: o.c, stand: o.i, cult: o.cult })), last_door: J.DOOR,
  },
  places: { cult: J.CULT, shooters: J.GUN, cult_room: J.DEN, garden_way_in: J.BEHIND, waiting_spots: J.PADS, end: J.GOAL },
};
const text = JSON.stringify(r(all));
if (process.argv.includes('--json')) console.log(text);
else {
  const b = gzipSync(text, { level: 9 }).toString('base64');
  writeFileSync(new URL('../../docs/level-3-layout.b64', import.meta.url), b.replace(/(.{160})/g, '$1\n') + '\n');
  console.log(`${text.length} characters of JSON, ${b.length} of base64`);
}
