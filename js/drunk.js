// The drunk Interns in the wedding's bar (level 2's chemistry lab; the Groom, Dec 25). They've been at it a while before you get there.
// They never go for anybody. They lean on the bar, wander off and forget why, and are sick, on each other if there's anybody to be sick
// on; and then so is whoever they were sick on. You can hit them. horde.js stepHorde moves them; chem.js puts them there, for the
// practice run only; game.js draws them (Sway, Stagger and Retch: cast.js).

import { solidAt } from './geo.js';
import { CLIMBING, DRUNK, SHAMBLING, STAGGERED, WINDING, spawnHotdog } from './horde.js';

export const RETCH = { long: 2.5, out: 0.9, r: 1.9, every: 10 }; // s of it, s in when it comes up, m it reaches, s at least till that one's next

// Put one at (x, z), facing yaw: where it'll keep coming back to
// roam: it's only learning to walk (ward.js rehearse): never sick, and it goes further, this many m
export function pourOne(h, x, y, z, yaw, rand, roam = 0) {
  const i = spawnHotdog(h, DRUNK, { kind: 'walk', x, y, z, spread: 0, yaw }, false, rand);
  if (i < 0) return -1;
  (h.sots ??= new Map()).set(h.id[i], { post: [x, z, yaw], do: 'lean', t: 1 + rand() * 6, sick: roam ? Infinity : 1 + rand() * 5, roam, to: null, on: 0 });
  return i;
}

const near = (h, i, r) => {
  let best = -1;
  for (let j = 0; j < h.used; j++) {
    if (j === i || !h.on[j] || h.kind[j] !== DRUNK) continue;
    const d = Math.hypot(h.x[j] - h.x[i], h.z[j] - h.z[i]);
    if (d < r) (r = d), (best = j);
  }
  return best;
};

// One tick of i. How fast it's going, and which way: [speed, x, z]; or null, while it's reeling from a hit
export function stepDrunk(h, i, { dt, rand, events }) {
  if (h.state[i] === STAGGERED || h.state[i] === CLIMBING) return null;
  const id = h.id[i];
  const o = h.sots?.get(id);
  if (!o) return [0, 0, -1];
  if (h.state[i] !== WINDING) h.state[i] = SHAMBLING;
  o.t -= dt;
  o.sick -= dt;
  const turn = (want, rate) => (h.yaw[i] += Math.atan2(Math.sin(want - h.yaw[i]), Math.cos(want - h.yaw[i])) * Math.min(1, dt * rate));
  const heave = () => {
    Object.assign(o, { do: 'sick', t: RETCH.long, sick: RETCH.every * (0.8 + rand() * 0.9), out: false });
    h.state[i] = WINDING;
  };
  if (o.do === 'sick') {
    const j = o.on ? h.id.indexOf(o.on) : -1;
    const there = j >= 0 && h.on[j] ? j : -1;
    if (there >= 0) turn(Math.atan2(h.x[i] - h.x[there], h.z[i] - h.z[there]), 5);
    if (!o.out && o.t < RETCH.long - RETCH.out) {
      o.out = true;
      const hit = there >= 0 && Math.hypot(h.x[there] - h.x[i], h.z[there] - h.z[i]) < RETCH.r ? there : -1;
      events.push({ k: 'drunksick', id, to: hit >= 0 ? h.id[hit] : 0, x: h.x[i], y: h.y[i], z: h.z[i] });
      // (and that sets the other one off, right back at them)
      const v = hit >= 0 && h.sots.get(h.id[hit]);
      if (v && v.do !== 'sick') Object.assign(v, { do: 'queasy', t: 1.7 + rand(), on: id });
    }
    if (o.t <= 0) Object.assign(o, { do: 'lean', t: 1 + rand() * 2, on: 0 }), (h.state[i] = SHAMBLING);
    return [0, 0, -1];
  }
  if (o.do === 'queasy') {
    if (o.t <= 0) heave();
    return [0, 0, -1];
  }
  if (o.do === 'lean') {
    turn(o.post[2] + 0.5 * Math.sin(h.clock * 0.6 + h.wob[i]), 1.5);
    if (o.t > 0) return [0, 0, -1];
    // off somewhere: over to a friend, if it's feeling ill; or nowhere much; or back to where it was
    const pal = o.sick <= 0 ? near(h, i, 6) : -1;
    const away = Math.hypot(h.x[i] - o.post[0], h.z[i] - o.post[1]);
    if (pal >= 0) return Object.assign(o, { do: 'to', on: h.id[pal], t: 7 }), [0, 0, -1];
    if (o.sick <= 0) return heave(), [0, 0, -1];
    let to = [o.post[0], o.post[1]];
    if (away < 1.2) for (let k = 0; k < 8; k++) {
      const a = rand() * Math.PI * 2;
      const at = [o.post[0] + Math.sin(a) * (1 + rand() * (o.roam || 2.4)), o.post[1] + Math.cos(a) * (1 + rand() * (o.roam || 2.4))];
      if (!solidAt(at[0], h.y[i] + 0.5, at[1])) { to = at; break; }
    }
    Object.assign(o, { do: 'go', to, t: o.roam ? 8 : 6 });
  }
  if (o.do === 'to') {
    const j = h.id.indexOf(o.on);
    if (j < 0 || !h.on[j]) return Object.assign(o, { do: 'lean', t: 1, on: 0 }), [0, 0, -1];
    o.to = [h.x[j], h.z[j]];
  }
  const [dx, dz] = [o.to[0] - h.x[i], o.to[1] - h.z[i]];
  const r = Math.hypot(dx, dz);
  if (o.do === 'to' && r < 1.15) return heave(), [0, 0, -1];
  if (r < 0.35 || o.t <= 0) return Object.assign(o, { do: 'lean', t: 2 + rand() * 5, on: 0 }), [0, 0, -1];
  // roughly that way: a lurch, a stop, a bit too far to one side
  const a = Math.atan2(dx, dz) + 0.95 * Math.sin(h.clock * 1.7 + h.wob[i] * 3);
  turn(a + Math.PI, 4);
  return [0.35 + 1.15 * Math.max(0, Math.sin(h.clock * 2.6 + h.wob[i] * 5)), Math.sin(a), Math.cos(a)];
}
