// The TV's camera (game.js observe) in the bride's fight: whoever it's on and the bride, both in every shot (the Groom, Dec 25). It used to go by
// where her guests were, and she isn't one of them, so it mostly had its back to her. It's behind them, off to one side, looking past them at
// her (and when she's a long way off, from further back and zoomed in, so she isn't a dot); wherever that can't be done, from wherever has the two of them in it.

import * as THREE from 'three';
import { BRIDE as K, UP, WARD } from './level2.js';
import { ACTS } from './bride.js';
import { eachBox, rayWall } from './geo.js';

const FIGHT = new Set(['hurt', 'vortex', 'ray', 'belly', 'ready', 'held', 'fly', 'floor']); // (the rest are scenes, or she's gone)
// NOT approved. fov: as narrow and as wide as it goes; edge: how much of the picture they may fill; near: m it keeps from her;
// turns, backs, highs: where it might go: how far round from straight behind them, m back, and m up from their feet
const SHOT = { fov: [36, 74], edge: 0.86, near: 4.6, again: 1.5, turns: [0.45, 0.25, 0.7, 1, 1.35, 1.75, 2.2, 2.7], backs: [4.4, 5.8, 7.4, 9.2, 11], highs: [2.2, 3.2, 1.7, 4.4] };
// (clear of what's on the walls and hung from the roof: whitewedding.js, church.js)
const ROOM = { x0: WARD.x[0][0] + 1.4, x1: WARD.x[1][1] - 1.4, z0: K.z0 + 1.5, z1: K.z1 - 0.7, y0: UP + 0.5, y1: UP + 5.2 };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const _p = new THREE.Vector3();
const _q = new THREE.Vector3();

// Where she is, while there's a fight on: what the shot has to have in it
export function herNow(game, view) {
  const br = view['d:0']?.br;
  if (!br || !FIGHT.has(ACTS[br.a])) return null;
  // (where she's drawn, if she is: snapshots come in steps)
  const r = game.scenery?.bride?.her?.root;
  return r?.visible ? { x: r.position.x, z: r.position.z } : { x: br.b[0], z: br.b[1] };
}

// Is there a wall or a pew at the lens? (Not what only stops people, over the barricades: you can't see that)
function lensIn(x, y, z, r = 0.3) {
  let hit = false;
  eachBox(x - r, z - r, x + r, z + r, (b) => !b.people && y > b.min.y - r && y < b.max.y + r && (hit = true));
  return hit;
}
const sees = (x, y, z, tx, ty, tz) => {
  const d = Math.hypot(tx - x, ty - y, tz - z);
  return rayWall(x, y, z, tx - x, ty - y, tz - z, d) > d - 0.05;
};
// Can it see them, with nothing between, and her not between either?
function clear(x, y, z, p, her) {
  if (lensIn(x, y, z) || !sees(x, y, z, p.x, p.y + 1.4, p.z) || !sees(x, y, z, her.x, UP + 5, her.z)) return false;
  const [dx, dz] = [p.x - x, p.z - z];
  const k = clamp(((her.x - x) * dx + (her.z - z) * dz) / (dx * dx + dz * dz || 1), 0, 1);
  return k > 0.97 || Math.hypot(x + dx * k - her.x, z + dz * k - her.z) > 1.5;
}

// Which way to look from there, and how wide it has to be, for both of them: from their knees to over their name, and her from the waist to the
// top of her veil. (need: over 1, and they don't fit)
const pts = Array.from({ length: 8 }, () => [0, 0, 0]);
function frame(x, y, z, p, her, aspect) {
  const l = Math.hypot(her.x - x, her.z - z) || 1;
  const [sx, sz] = [(-1.3 * (her.z - z)) / l, (1.3 * (her.x - x)) / l];
  const put = (i, a, b, c) => ((pts[i][0] = a - x), (pts[i][1] = b - y), (pts[i][2] = c - z));
  const m = Math.hypot(p.x - x, p.z - z) || 1;
  const [ox, oz] = [(-0.45 * (p.z - z)) / m, (0.45 * (p.x - x)) / m];
  put(0, p.x + ox, p.y + 0.5, p.z + oz), put(1, p.x - ox, p.y + 0.5, p.z - oz), put(2, p.x + ox, p.y + 2.3, p.z + oz), put(3, p.x - ox, p.y + 2.3, p.z - oz);
  put(4, her.x + sx, UP + 3, her.z + sz), put(5, her.x - sx, UP + 3, her.z - sz), put(6, her.x + sx, UP + 7.1, her.z + sz), put(7, her.x - sx, UP + 7.1, her.z - sz);
  const mid = Math.atan2(her.x - x, her.z - z);
  let [y0, y1, v0, v1] = [9, -9, 9, -9];
  for (const [a, b, c] of pts) {
    const t = Math.atan2(Math.sin(Math.atan2(a, c) - mid), Math.cos(Math.atan2(a, c) - mid));
    const v = Math.atan2(b, Math.hypot(a, c));
    (y0 = Math.min(y0, t)), (y1 = Math.max(y1, t)), (v0 = Math.min(v0, v)), (v1 = Math.max(v1, v));
  }
  const [yaw, pitch] = [mid + (y0 + y1) / 2, (v0 + v1) / 2];
  const [sn, cs, sp, cp] = [Math.sin(yaw), Math.cos(yaw), Math.sin(pitch), Math.cos(pitch)];
  let tan = 0;
  for (const [a, b, c] of pts) {
    const flat = a * sn + c * cs;
    const deep = flat * cp + b * sp;
    if (deep < 0.3) return { yaw, pitch, tan: 9 };
    tan = Math.max(tan, Math.abs(a * cs - c * sn) / deep / aspect, Math.abs(b * cp - flat * sp) / deep);
  }
  return { yaw, pitch, tan: tan / SHOT.edge };
}
const tanOf = (fov) => Math.tan((fov * Math.PI) / 360);

// Where a shot is, from what it's kept as: they move, she moves, and it goes with them
const spot = (s, p, from) => [clamp(p.x + Math.sin(from + s.turn) * s.back, ROOM.x0, ROOM.x1), clamp(p.y + s.high, ROOM.y0, ROOM.y1), clamp(p.z + Math.cos(from + s.turn) * s.back, ROOM.z0, ROOM.z1)];

// Would somebody stood at q be in front of her? (or the bowl and what's over it: tall)
function hides(x, y, z, q, her) {
  const [dx, dz] = [her.x - x, her.z - z];
  const l = Math.hypot(dx, dz) || 1;
  const along = ((q.x - x) * dx + (q.z - z) * dz) / l;
  if (along < 0 || along > l - 2 || Math.abs((q.x - x) * dz - (q.z - z) * dx) / l > 0.5 + along * 0.02) return false;
  return (q.tall ?? q.y + 1.9) > y + ((UP + 4.5 - y) * along) / l;
}
const BOWL = { x: K.stand.x, y: UP, z: K.stand.z, tall: UP + 9 };

function pick(o, p, her, from, aspect, cut, about) {
  const most = tanOf(SHOT.fov[1]);
  let [best, top] = [null, -Infinity];
  const ideal = clamp(2.5 + Math.hypot(p.x - her.x, p.z - her.z) * 0.38, 5.6, 10);
  const go = (s, kept) => {
    const [x, y, z] = spot(s, p, from);
    const off = Math.hypot(x - her.x, z - her.z);
    const far = Math.hypot(x - p.x, y - p.y - 1.4, z - p.z);
    if (off < SHOT.near || far < 2) return;
    const need = frame(x, y, z, p, her, aspect).tan / most;
    let v = -Math.abs(far - ideal) * 0.25 - Math.abs(Math.abs(s.turn) - 0.4) * 0.8 - Math.max(0, need - 0.8) * 3 - (need > 1 ? 6 + 4 * Math.min(4, need) : 0) - Math.max(0, s.high - 3) * 0.3;
    // (it only leaves the one it's got for one that's plainly better, and not to go right round them)
    if (!cut && !kept) v -= 0.8 + Math.hypot(x - o.eye.x, z - o.eye.z) * 0.06;
    if (v <= top) return;
    for (const q of about) if (hides(x, y, z, q, her)) v -= 1.5;
    if (v <= top || !clear(x, y, z, p, her)) return;
    // (all of them, and not only a head over a pew)
    if (!sees(x, y, z, p.x, p.y + 0.6, p.z) && (v -= 1.2) <= top) return;
    [best, top] = [{ ...s, need }, v];
  };
  if (o.two && !cut) go(o.two, true);
  for (const t of SHOT.turns) for (const e of [1, -1]) for (const back of SHOT.backs) for (const high of SHOT.highs) go({ turn: t * e, back, high }, false);
  return best;
}

// One frame of it: p, whoever it's on; her, where she is. False: there isn't one to be had (and it's the ordinary camera's)
export function twoShot(game, p, her, dt, cut) {
  const [o, cam] = [game.obs, game.camera];
  const from = Math.atan2(p.x - her.x, p.z - her.z);
  // (right up against her, which way that is spins round: it goes no faster than it could be followed)
  const was = o.from ?? from;
  cut ||= !o.eye;
  const turned = Math.atan2(Math.sin(from - was), Math.cos(from - was));
  o.from = cut ? from : was + clamp(turned, -1.2 * dt, 1.2 * dt);
  const about = [BOWL, ...[...game.remote.values()].map((av) => av.group.position)];
  o.eye ??= new THREE.Vector3();
  if (cut || o.think === 0.3 || !o.two) {
    if (cut) o.from = from;
    const two = pick(o, p, her, o.from, cam.aspect, cut, about);
    if (two) o.two = two;
    else if (cut || !o.two) return (o.eye = o.two = null), false;
  }
  const to = (hard) => {
    _p.set(...spot(o.two, p, o.from));
    if (hard) return o.eye.copy(_p);
    _q.copy(_p).sub(o.eye).multiplyScalar(1 - Math.exp(-2.2 * dt));
    return o.eye.add(_q.clampLength(0, 7 * dt));
  };
  to(cut);
  let f = frame(o.eye.x, o.eye.y, o.eye.z, p, her, cam.aspect);
  // (something's come between, or one of them's out of it: cut to where they're both in it, if there's anywhere)
  const lost = !clear(o.eye.x, o.eye.y, o.eye.z, p, her) || f.tan > tanOf(SHOT.fov[1]) * 1.1;
  if (lost && !cut && (game.time - o.cutAt > SHOT.again || lensIn(o.eye.x, o.eye.y, o.eye.z, 0.15))) {
    const two = pick(o, p, her, from, cam.aspect, true, about);
    if (two) {
      (o.two = two), (o.from = from), (cut = true);
      to(true);
      f = frame(o.eye.x, o.eye.y, o.eye.z, p, her, cam.aspect);
    } else if (lensIn(o.eye.x, o.eye.y, o.eye.z, 0.15)) return (o.eye = o.two = null), false;
  }
  if (cut) o.cutAt = game.time;
  const k = cut ? 1 : 1 - Math.exp(-7 * dt);
  const fov = clamp((Math.atan(f.tan) * 360) / Math.PI, ...SHOT.fov);
  if (cut) o.look = [f.yaw, f.pitch, fov];
  else {
    o.look[0] += Math.atan2(Math.sin(f.yaw - o.look[0]), Math.cos(f.yaw - o.look[0])) * k;
    o.look[1] += (f.pitch - o.look[1]) * k;
    o.look[2] += (fov - o.look[2]) * k;
  }
  const [yaw, pitch, wide] = o.look;
  cam.fov = wide;
  cam.updateProjectionMatrix();
  const q = Math.min(1, (game.shake = Math.max(0, game.shake - dt)) / 0.3) ** 2 * 0.06 * game.motion;
  cam.position.set(o.eye.x + q * Math.sin(game.time * 37), o.eye.y + q * Math.sin(game.time * 43), o.eye.z);
  cam.lookAt(cam.position.x + Math.sin(yaw) * Math.cos(pitch), cam.position.y + Math.sin(pitch), cam.position.z + Math.cos(yaw) * Math.cos(pitch));
  // (heard from whoever it's on, facing the way it is)
  game.pos.copy(p);
  game.yaw = yaw + Math.PI;
  return true;
}
