// The sides, in level 3's last fight (the Groom, Dec 28: “more enemies and reasons to use the sides”). On each of the first two tiers there's a tear open down the Gallery, and another out on the Boom, and they keep on
// coming out of it for as long as there's somebody stood in it holding it open. You can't shoot him from the Aisle: you've got to go round. Then it slams, on whoever was half way through, and everybody who'd come out of it goes over.
// tiers.js HOLES has where; gunfight.js opens them and waits for them to be shut; tiersview.js draws the tear, and foeposes.js him ('hold'). No three.js. All of the numbers are Claude's, NOT approved.
import { GLUTTON, PALLBEARER, SPACER, USHER, damageHotdog } from './horde.js';
import { add, doing, say, slot, P as FOES } from './foes.js';
import { HOLES } from './tiers.js';
import { armed } from './gunfight.js';

export const H = {
  every: [4.2, 5.6], // s between two lots out of the same one
  franks: [0.5, 0.2], // how many at once: this, and this for each of you (k)
  most: [8, 4], // no more, once there are that many about: this, and this for each of you
  shell: 230, down: 1.5,
};
const r1 = (v) => Math.round(v * 10) / 10;
const at = ({ rift: [x, y, z] }) => ({ x: r1(x), y, z: r1(z) });

// Open one. n: which (HOLES)
export function openHole(world, V, n) {
  const o = HOLES[n];
  const f = add(world, V, USHER, ...o.stand, { yaw: o.yaw, hold: n + 1, shell: H.shell });
  if (!f) return;
  doing(f, 'hold');
  // (and somebody to mind him: a lid, in the Gallery, where it's close; and somebody who shoots, out on the Boom)
  if (V.k > 1.4) { const g = out(world, V, { n, id: f.id }, n % 2 ? USHER : PALLBEARER, 1); if (g) g.from = 0; }
  (V.holes ??= new Map()).set(n, { n, id: f.id, t: 0.8, lots: 0 });
  say(world, 'rift', at(o));
}
export const holesOpen = (V) => V.holes?.size ?? 0;
export function stepHoles(world, V, dt, left) {
  if (!V.holes) return;
  for (const o of [...V.holes.values()]) {
    const f = V.f.all.get(o.id);
    // (dead; or he's one of yours, for as long as the mustard lasts)
    if (!f || f.ally) { if (f) f.hold = 0; shut(world, V, o); continue; }
    if (f.do !== 'hold' || (o.t -= dt) > 0 || left > H.most[0] + H.most[1] * V.k) continue;
    o.t = (H.every[0] + (H.every[1] - H.every[0]) * world.rand()) * (world.players.size > 1 ? 1 : 1.8);
    const many = Math.max(1, Math.round((H.franks[0] + H.franks[1] * V.k) * V.f_));
    // (not all Franks: one of the others with them, every time)
    const who = [USHER, SPACER, GLUTTON, USHER, PALLBEARER][o.lots++ % 5];
    for (let j = 0; j < many + (V.k > 1.4 ? 1 : 0); j++) out(world, V, o, j === 0 ? who : SPACER, j);
    say(world, 'rift', at(HOLES[o.n]));
  }
}
function out(world, V, o, kind, j) {
  const { rift: [x, y, z], yaw } = HOLES[o.n];
  const [s, c] = [Math.sin(yaw), Math.cos(yaw)];
  const [side, on] = [j % 2 ? 0.8 : -0.8, 0.75 + 0.55 * Math.floor(j / 2)]; // (either side of him)
  const f = add(world, V, kind, x + c * side - s * on, y, z - s * side - c * on, { yaw, from: o.n + 1, ...(kind === SPACER ? { boss: o.id, hat: V.bare ? 0 : 1, ...armed(world) } : {}) });
  if (f) doing(f, 'out', 0.5 + 0.16 * j);
  return f;
}
function shut(world, V, o) {
  V.holes.delete(o.n);
  say(world, 'shut', at(HOLES[o.n]));
  // (there's always one)
  const f = out(world, V, o, SPACER, 0);
  const h = world.horde;
  const i = f ? slot(h, f.id) : -1;
  if (i >= 0) damageHotdog(h, i, 1e6, h.x[i], h.z[i] + 1, 0, 0, world.events, null, 'spent', world.time);
  for (const q of V.f.all.values()) if (q.from === o.n + 1 && !q.ally && !['stuck', 'tug', 'reel'].includes(q.do)) q.kind === SPACER ? doing(q, 'trip', H.down) : doing(q, 'reel', FOES.reel);
}
// Time's up for this bit: whoever's still holding one lets go, and gets on with it
export function leaveHoles(world, V) {
  for (const o of [...(V.holes?.values() ?? [])]) { const f = V.f.all.get(o.id); if (f) (f.hold = 0), doing(f, 'go'); shut(world, V, o); }
}
// For the snapshot: which are open
export const packHoles = (V) => { let k = 0; for (const n of V.holes?.keys() ?? []) k |= 1 << n; return k ? { ho: k } : {}; };
