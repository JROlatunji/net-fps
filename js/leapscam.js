// The TV's camera (game.js observe) on level 3's jumps. The station's not in geo.js: it's leaps.js's, so the ordinary camera went straight through all of it. This one knows what's there,
// moving parts and all. It's third person wherever there's a good angle to be had; and where there isn't, or it'd have to go into something, you see it through their own eyes (the Groom, Dec 27).
import { ways } from './breaches.js';
import { garden } from './garden.js';
import { leaps } from './leaps.js';

// NOT approved. fov: from outside, and from their eyes; back: m, the most and the least, and nearer than that isn't a shot; clear: m the lens keeps from everything; open: how much
// room there's to be round it, to go out to it and to stay (sum of how far it can see each way, 16 at most); stay: s through their eyes at least, and s there's to have been somewhere better;
// again: s from one cut to the next; blind: s it'll put up with not seeing them; swing: rad/s round them; soon: s ahead it looks at what moves; then: and at where they'll be
const SHOT = { fov: [58, 78], back: [5.4, 2.7], clear: 0.32, open: [8, 6.4], stay: 1.6, sure: 0.55, again: 1.6, blind: 0.2, swing: 0.8, soon: 0.45, then: 0.9 };
const HEAD = 1.4; // m up, what it's hung from
const EYE = 1.6;
const SLOPES = [0.32, 0.6, 0.12, 0.95];
const STEP = 0.14;
const NEAR = 12; // m round them that it looks for things in
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const turn = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
const ease = (rate, dt) => 1 - Math.exp(-rate * dt);

// --- What's in the way ---
// What doesn't move, by where it is; and what isn't square: [from, to, half as wide, half as deep]
let kept = null;
const CELL = 12;
function still() {
  const of = garden();
  if (kept?.of === of) return kept; // (another go, another garden)
  const J = leaps();
  const cells = new Map();
  for (const b of J.all) for (let i = Math.floor((b.x0 - NEAR) / CELL); i <= Math.floor((b.x1 + NEAR) / CELL); i++) for (let k = Math.floor((b.z0 - NEAR) / CELL); k <= Math.floor((b.z1 + NEAR) / CELL); k++) {
    const id = `${i},${k}`;
    if (!cells.has(id)) cells.set(id, []);
    cells.get(id).push(b);
  }
  const rods = J.DRESS.filter(([what]) => what !== 'can').map(([what, a, b, k]) => rod(a, b, what === 'sail' ? k : k * 0.6, what === 'sail' ? 0.06 : k * 0.6));
  for (const [[x, y, z], [a, b]] of J.SHAFT) rods.push(rod([x - a * 7, y - 27, z - b * 7], [x + a * 8, y + 31, z + b * 8], 1.3, 1.3)); // (as leapsview.js draws them)
  return (kept = { of, J, cells, rods, doors: ways(J) });
}
// (the way three.js stands a box up along a line: leapsview.js beam)
function rod(a, b, u, v) {
  const d = b.map((q, i) => q - a[i]);
  const long = Math.hypot(...d);
  const [x, y, z] = d.map((q) => q / long);
  if (y < -0.999) return { a, d: [x, y, z], long, u, v, s: [1, 0, 0], t: [0, 0, 1] };
  const e = 1 / (1 + y);
  return { a, d: [x, y, z], long, u, v, s: [1 - x * x * e, -x, -x * z * e], t: [-x * z * e, -z, 1 - z * z * e] };
}

// What's solid round p at T, and in a moment. Gives back a function: is anything within r of there?
export function around(p, T, lp = {}) {
  const { J, cells, rods, doors } = still();
  const close = (b) => b.x0 < p.x + NEAR && b.x1 > p.x - NEAR && b.z0 < p.z + NEAR && b.z1 > p.z - NEAR && b.y0 < p.y + NEAR && b.y1 > p.y - NEAR;
  const hatch = Boolean(lp.h) && T >= lp.h + 0.95;
  const boxes = (cells.get(`${Math.floor(p.x / CELL)},${Math.floor(p.z / CELL)}`) ?? []).filter(close);
  for (const t of [T, T + SHOT.soon]) boxes.push(...J.solids(t, Boolean(lp.o), [], hatch).filter(close));
  // (what shoves you, as far out as it is or is about to be)
  J.PUSH.forEach((o, i) => {
    const out = 0.3 + o.far * Math.max(J.push(i, T).out, J.push(i, T + SHOT.soon).out);
    const [ax, az, nx, nz] = [(Math.abs(o.a[0]) * o.w) / 2, (Math.abs(o.a[1]) * o.w) / 2, o.n[0] * out, o.n[1] * out];
    const b = { x0: o.c[0] - ax + Math.min(0, nx), x1: o.c[0] + ax + Math.max(0, nx), y0: o.c[1], y1: o.c[1] + o.h, z0: o.c[2] - az + Math.min(0, nz), z1: o.c[2] + az + Math.max(0, nz) };
    if (close(b)) boxes.push(b);
  });
  // (a way through that hasn't been blown yet: there's still wall there)
  doors.forEach((o, k) => {
    if (o.first || o.last || lp.r?.[k]) return;
    const [ax, az] = [(Math.abs(o.n[1]) * o.w) / 2, (Math.abs(o.n[0]) * o.w) / 2];
    const b = { x0: o.at[0] - ax - Math.max(0, o.n[0]) * 0.6, x1: o.at[0] + ax - Math.min(0, o.n[0]) * 0.6, y0: o.at[1], y1: o.at[1] + o.h, z0: o.at[2] - az - Math.max(0, o.n[1]) * 0.6, z1: o.at[2] + az - Math.min(0, o.n[1]) * 0.6 };
    if (close(b)) boxes.push(b);
  });
  const slabs = [
    ...J.TILT.filter((o) => !o.slick).map((o) => ({ o, a: J.tip(o, T), long: o.wide, wide: o.n[0] ? o.z1 - o.z0 : o.x1 - o.x0, h: o.n[0] ? [o.h[0], o.y, (o.z0 + o.z1) / 2] : [(o.x0 + o.x1) / 2, o.y, o.h[2]] })),
    ...J.FLAP.map((o) => ({ o, a: J.flapped(o, T), long: o.long, wide: o.wide, h: o.h })),
  ].filter(({ h }) => Math.hypot(h[0] - p.x, h[1] - p.y, h[2] - p.z) < NEAR + 6);
  const bars = rods.filter((o) => { const k = clamp((p.x - o.a[0]) * o.d[0] + (p.y - o.a[1]) * o.d[1] + (p.z - o.a[2]) * o.d[2], 0, o.long); return Math.hypot(p.x - o.a[0] - o.d[0] * k, p.y - o.a[1] - o.d[1] * k, p.z - o.a[2] - o.d[2] * k) < NEAR + o.u; });
  const M = J.MACH;
  const belly = Math.abs(p.x - M.at[0]) < 24 && p.z > M.at[2] + M.from - NEAR && p.z < M.at[2] + M.to + NEAR;
  // the belly of the machine: a square stood on its corner, torn open at the bottom on one side
  const shell = (x, y, z, r) => {
    const f = z - M.at[2];
    if (f < M.from - r || f > M.to + r) return false;
    const [u, v] = [x - M.at[0], y - M.at[1]];
    const deep = (Math.abs(u) + Math.abs(v) - M.half) / Math.SQRT2;
    if (deep < -r - 0.05 || deep > 0.85 + r) return false;
    if (v < 0) { const [a, b] = u > 0 ? M.open : M.shut; if (f > a + r && f < b - r) return false; }
    return true;
  };
  return (x, y, z, r) => {
    for (const b of boxes) if (x > b.x0 - r && x < b.x1 + r && y > b.y0 - r && y < b.y1 + r && z > b.z0 - r && z < b.z1 + r) return true;
    if (belly && shell(x, y, z, r)) return true;
    for (const c of J.CYL) if (y > c.y0 - r && y < c.y1 + r && Math.hypot(x - c.x, z - c.z) < c.r + r) return true;
    { const h = J.HUB; const q = Math.hypot(x - h.x, z - h.z); if (y > h.y0 - r && y < h.y1 + r && q < h.r + r && q > h.r - h.thick - r && !(x < h.x && Math.abs(z - h.gap[0]) < h.gap[1] - r && y > h.gap[2] && y < h.gap[3])) return true; } // (the round module: a shell)
    for (const c of J.RING) if (y > c.y - 0.3 - r && y < c.y + r && Math.hypot(x - c.x, z - c.z) < c.r1 + r) return true;
    for (const { o, a, h, long, wide } of slabs) {
      const [dx, dy, dz] = [x - h[0], y - h[1], z - h[2]];
      const out = dx * o.n[0] + dz * o.n[1];
      const [k, up] = [out * Math.cos(a) - dy * Math.sin(a), out * Math.sin(a) + dy * Math.cos(a)];
      if (k > -r && k < long + r && up > -0.3 - r && up < r && Math.abs(dx * o.n[1] - dz * o.n[0]) < wide / 2 + r) return true;
    }
    for (const o of bars) {
      const e = [x - o.a[0], y - o.a[1], z - o.a[2]];
      const on = (d) => e[0] * d[0] + e[1] * d[1] + e[2] * d[2];
      const k = on(o.d);
      if (k > -r && k < o.long + r && Math.abs(on(o.s)) < o.u + r && Math.abs(on(o.t)) < o.v + r) return true;
    }
    return false;
  };
}
// How far a ball that big gets from a, that way (d: 1 long), up to `far`
function goes(hit, a, d, far, r) {
  for (let k = STEP; ; k += STEP) {
    const q = Math.min(k, far);
    if (hit(a[0] + d[0] * q, a[1] + d[1] * q, a[2] + d[2] * q, r)) return Math.max(0, k - STEP);
    if (k >= far) return far;
  }
}
// ...and from one place to another: does it get there?
export function gets(hit, a, b, r) {
  const d = b.map((v, i) => v - a[i]);
  const l = Math.hypot(...d);
  return l < 1e-3 || goes(hit, a, d.map((v) => v / l), l, r) >= l - 1e-6;
}

// --- Where to film from ---
// from their head, that way round and that steep
const way = (a, slope) => { const l = Math.hypot(1, slope); return [Math.sin(a) / l, slope / l, Math.cos(a) / l]; };
// How much there is to see from there (16: nothing in the way on either side)
function room(hit, eye, a) {
  let all = 0;
  for (const b of [-0.62, -0.32, 0.32, 0.62]) all += goes(hit, eye, [-Math.sin(a + b), 0, -Math.cos(a + b)], 4, 0.05);
  return all;
}
// Is it right in one of the others' faces?
const faces = (others, [x, y, z]) => others.some((q) => Math.hypot(x - q.x, z - q.z) < 0.9 && y > q.y - 0.3 && y < q.y + 2.2);
// What there is from their head at a, that steep: how far back, and is that a shot?
function look(hit, head, feet, a, slope, enough, others) {
  const d = way(a, slope);
  const back = goes(hit, head, d, SHOT.back[0] + 0.2, SHOT.clear) - 0.05;
  if (back < SHOT.back[1]) return null;
  const eye = head.map((v, i) => v + d[i] * Math.min(back, SHOT.back[0]));
  if (others && faces(others, eye)) return null;
  const open = room(hit, eye, a);
  if (open < enough) return null;
  // (all of them, and not a head over the top of something)
  if (!gets(hit, eye, [feet[0], feet[1] + 0.5, feet[2]], 0.04)) return null;
  return { a, slope, back: Math.min(back, SHOT.back[0]), open };
}
// then: where they're about to be: better if it'll still be a shot. sure: it has to be (no good going out to them just as they go in at a door)
function best(hit, head, feet, ideal, o, then, others, sure = false) {
  let [top, most] = [null, -Infinity];
  for (let i = 0; i < 16; i++) for (const slope of SLOPES) {
    const a = ideal + (i / 16) * Math.PI * 2;
    const off = Math.abs(turn(a, ideal));
    // (from in front of them you can't see what they're up against: only if there's nothing else)
    const v = 3 - off * 1.1 - (off > 2 ? 1 : 0) - Math.abs(slope - 0.32) * 0.8 - (o ? 0.4 + Math.abs(turn(a, o.a)) * 0.4 : 0);
    if (v + 2.4 <= most) continue;
    const s = look(hit, head, feet, a, slope, SHOT.open[0], others);
    if (!s) continue;
    const lasts = look(hit, [then[0], then[1] + HEAD, then[2]], then, a, slope, SHOT.open[1]);
    if (!lasts && sure) continue;
    const q = (lasts ? 0 : -2.5) + v + (1.4 * s.back) / SHOT.back[0] + s.open / 16;
    if (q > most) [top, most] = [s, q];
  }
  return top;
}

// --- One frame of it ---
// now: whoever it's on ({ id, p: where they're drawn, yaw }); list: everybody. Moves game.camera, and says who's heard. The rest of what it keeps is in game.obs.lp
export function leapShot(game, view, now, list, dt) {
  const [o, cam] = [game.obs, game.camera];
  const m = view[now.id] ?? {};
  const lp = view['d:0']?.lp ?? {};
  const T = game.scenery?.leaps?.T ?? lp.T ?? 0;
  const L = (o.lp ??= { id: null, eyes: false, since: 0, cutAt: -99, good: 0, blind: 0, think: 0 });
  // (put back at a checkpoint, or through a portal: they're there, and don't slide over to it through the walls)
  if (Number.isFinite(m.x) && Math.hypot(m.x - now.p.x, m.y - now.p.y, m.z - now.p.z) > 4) now.p.set(m.x, m.y, m.z);
  const { x, y, z } = now.p;
  const far = L.at ? Math.hypot(x - L.at[0], y - L.at[1], z - L.at[2]) : 99;
  let cut = L.id !== now.id || far > 4 || game.time - (L.last ?? -99) > 0.5;
  (L.id = now.id), (L.last = game.time);
  const feet = (L.at = [x, y, z]);
  const head = [x, y + HEAD, z];
  const [yaw, pitch] = [m.yaw ?? now.yaw, m.pitch ?? 0];

  // which way they're going, or facing, if they aren't
  const v = Math.hypot(m.vx ?? 0, m.vz ?? 0);
  const goal = v > 1.5 ? Math.atan2(-m.vx, -m.vz) : yaw;
  L.head = cut ? goal : L.head + turn(goal, L.head) * ease(1.6, dt);

  const hit = around(now.p, T, lp);
  const others = list.filter((l) => l !== now).map((l) => l.p);
  L.since += dt;
  L.think = cut ? 0 : L.think - dt;
  const thinks = L.think <= 0;
  if (thinks) L.think = 0.3;
  const then = [x + (m.vx ?? 0) * SHOT.then, y + (m.g ? 0 : clamp((m.vy ?? 0) * SHOT.then, -5, 1)), z + (m.vz ?? 0) * SHOT.then];
  if (v < 1 || !gets(hit, head, [then[0], then[1] + HEAD, then[2]], 0.1)) then.splice(0, 3, x, y, z); // (they'll have turned, or landed, before that)
  const go = (s) => {
    (L.eyes = false), (L.a = L.goal = s.a), (L.slope = L.up = s.slope), (L.back = s.back);
    (L.since = L.blind = L.good = 0), (L.cutAt = game.time), (cut = true);
  };
  // (only just gone out, and it's no good after all? They'll be in and out of it: it stays in there longer this time)
  const inside = () => ((L.stay = L.since < 1.5 && !cut ? SHOT.stay * 2 : SHOT.stay), (L.eyes = true), (L.since = L.blind = L.good = 0), (L.cutAt = game.time), (cut = true));

  if (m.pl || m.pm) {
    if (cut || !L.eyes) inside(); // (down the shaft, or in her hand: there's no other way to see it. plunge.js, palmed.js)
  } else if (cut) {
    const s = best(hit, head, feet, L.head, null, then, others);
    s ? go(s) : inside();
  } else if (L.eyes) {
    // (back out, once there's been somewhere good to go to for long enough. Not for a gap they'll be through in a moment)
    if (thinks) {
      const s = best(hit, head, feet, L.head, null, then, others, true);
      L.good = s ? L.good + 0.3 : 0;
      if (s && L.good >= SHOT.sure && L.since > L.stay) go(s);
    }
  } else if (thinks) {
    // (round to somewhere better, if it can get there: every step of the way has to be a shot as well)
    const s = best(hit, head, feet, L.head, L, then, others);
    if (s) {
      const by = turn(s.a, L.a);
      const n = Math.ceil(Math.abs(by) / 0.3);
      let clear = true;
      for (let i = 1; i < n && clear; i++) clear = goes(hit, head, way(L.a + (by * i) / n, L.slope + ((s.slope - L.slope) * i) / n), SHOT.back[1], SHOT.clear) >= SHOT.back[1];
      if (clear) (L.goal = s.a), (L.up = s.slope);
    }
  }

  let eye = null;
  if (!L.eyes) {
    if (!cut) {
      L.a += clamp(turn(L.goal, L.a) * ease(1.5, dt), -SHOT.swing * dt, SHOT.swing * dt);
      L.slope += (L.up - L.slope) * ease(1.5, dt);
    }
    const frame = () => {
      const d = way(L.a, L.slope);
      const reach = goes(hit, head, d, SHOT.back[0] + 0.2, SHOT.clear) - 0.05;
      // (in at once, and back out slowly)
      L.back = cut || reach < L.back ? Math.min(reach, SHOT.back[0]) : L.back + (Math.min(reach, SHOT.back[0]) - L.back) * ease(1.5, dt);
      eye = head.map((q, i) => q + d[i] * Math.max(0, L.back));
      return L.back >= SHOT.back[1] - 0.2;
    };
    // it'd be on top of them, or in something: somewhere else, if there's anywhere; and if there isn't, their own eyes
    const fits = frame();
    const space = thinks && !cut ? room(hit, eye, L.a) : 16;
    const poor = space < SHOT.open[1] || (thinks && !cut && faces(others, eye));
    const seen = gets(hit, eye, [x, y + 0.9, z], 0.04);
    L.blind = seen ? 0 : L.blind + dt;
    if (cut || (thinks && !poor)) L.poor = 0;
    else if (poor) L.poor += space < SHOT.open[1] - 1 ? 2 : 1; // (right in a corridor: at once)
    if (!fits || L.blind > SHOT.blind || L.poor > 1) {
      const s = game.time - L.cutAt > SHOT.again ? best(hit, head, feet, L.head, null, then, others, true) : null;
      s ? go(s) : inside();
      if (!L.eyes) frame();
    }
  }

  const k = (rate) => (cut ? 1 : ease(rate, dt));
  const q = Math.min(1, (game.shake = Math.max(0, game.shake - dt)) / 0.3) ** 2 * 0.06 * game.motion;
  const [sx, sy] = [q * Math.sin(game.time * 37), q * Math.sin(game.time * 43)];
  let fov;
  if (L.eyes) {
    // through their eyes: where they're looking, with the jerks taken out of it, and a bit of a stride
    L.yaw = cut ? yaw : L.yaw + turn(yaw, L.yaw) * k(12);
    L.pitch = cut ? pitch : L.pitch + (pitch - L.pitch) * k(12);
    L.walk = (cut ? 0 : L.walk) + (m.g ? v : 0) * dt * 1.9;
    L.bob = (cut ? 0 : L.bob) + ((m.g ? Math.min(1, v / 5.5) : 0) - (cut ? 0 : L.bob)) * k(8);
    // (the lift going by can catch the top of their head: from lower down, till it's gone)
    let up = EYE;
    while (up > 0.5 && hit(x, y + up, z, 0.06)) up -= 0.1;
    if (up <= 0.5) up = EYE;
    cam.position.set(x, y + up - 0.03 * L.bob * game.motion * Math.cos(L.walk * 2), z);
    cam.rotation.set(L.pitch + sy, L.yaw + sx, 0, 'YXZ');
    fov = SHOT.fov[1];
    // (they're not in their own way; nor is anybody who's all but stood in the same place, or it's the inside of their helmet)
    for (const [id, av] of game.remote) if (id === now.id || Math.hypot(av.group.position.x - x, (av.group.position.y - y) * 0.5, av.group.position.z - z) < 0.75) av.group.visible = false;
    game.yaw = L.yaw;
  } else {
    // (a bit past them, the way they're going. It only turns: where it is was worked out from where they are)
    const to = [x - Math.sin(L.head) * 1.2, y + 1.2, z - Math.cos(L.head) * 1.2];
    L.to = cut || !L.to ? to : L.to.map((w, i) => w + (to[i] - w) * k(9));
    cam.position.set(eye[0] + sx * 0.6, eye[1] + sy * 0.6, eye[2]);
    cam.lookAt(...L.to);
    fov = SHOT.fov[0];
    game.yaw = L.a;
  }
  if (cam.fov !== fov) (cam.fov = fov), cam.updateProjectionMatrix();
  game.pos.copy(now.p);
  o.cutAt = L.cutAt;
  (o.eyes = L.eyes), (o.dist = L.eyes ? 0 : L.back), (o.eye = null);
  tell(game, L.eyes ? game.remote.get(now.id)?.name : '');
  if (cut) elsewhere(game);
}

// Somebody else's got the camera (haulshot.js): no helmet, and no name. And it's a cut, when it comes back
export function outOfEyes(game) {
  if (game.obs.lp) game.obs.lp.last = -99;
  if (game.obs.eyes) (game.obs.eyes = false), tell(game);
}

// Whose eyes they are: there's nobody in the picture for their name to be over
function tell(game, name = '') {
  const all = game.scenery?.leaps;
  if (!all?.el) return;
  if (!all.whose) {
    all.whose = document.createElement('div');
    all.whose.style.cssText = 'position:absolute;left:0;right:0;bottom:calc(5% + env(safe-area-inset-bottom));font-weight:700;font-size:clamp(20px,3vw,40px)';
    all.el.append(all.whose);
  }
  if (all.whose.textContent !== name) all.whose.textContent = name;
}
// (a cut to or from the other side of the portal: only one of the two is ever there, and that was worked out from where the camera was. leapslook.js, otherworld.js)
function elsewhere(game) {
  const all = game.scenery?.leaps;
  if (!all?.other || !all.hull) return;
  const away = all.other.here(game.camera.position);
  const [down, held] = [all.plunge.here(game.camera.position), all.palmed.here(game.camera.position)];
  (all.hull.visible = !away && !down && !held), (all.other.root.visible = away), (all.plunge.root.visible = down), (all.palmed.root.visible = held);
}
