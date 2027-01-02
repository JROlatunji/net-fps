import { frame, width } from './eastbourne.js';

// Station along the mapped route, missing length, usable ramp centre & half-width.
// Full breaks take both lanes. Split slabs leave a strip on the opposite side.
export const jumps = [
  [165, 20, -4, 4.3],
  [375, 25, 4.2, 4],
  [695, 25, -4.6, 4],
  [970, 30, 4.5, 4],
  [1280, 25, -4.5, 4],
  [1475, 30, 4.7, 4],
  [1780, 30, -4, 4.4],
  [2170, 20, 2.9, 3.5],
  [2570, 30, -2.9, 3.6],
  [2980, 25, 3, 3.6],
  [3420, 20, -1.9, 3.3],
  [3815, 20, 1.9, 3.3],
  [4080, 25, -2, 3.2],
].map(([d, len, x, r], i) => ({ d, end: d + len, x, r, kind: i % 3 }));
export const splits = [
  [265, 1],
  [530, -1],
  [825, 1],
  [1125, -1],
  [1610, 1],
  [1910, -1],
  [2310, 1],
  [2770, -1],
  [3150, 1],
  [3630, -1],
  [3950, 1],
].map(([d, side]) => ({ d, end: d + 20, side }));
export const finish = 4250,
  rampLength = 21,
  rise = 5.4;
export const cutAt = (d) => jumps.find((j) => d >= j.d && d < j.end) || splits.find((j) => d >= j.d && d < j.end);
const ground = (d) => frame(d)()[1];
export const rampAt = (d) => jumps.find((j) => d >= j.d - rampLength && d < j.d);
// Never put a restart in the previous gap, even after a boosted jump.
const hazards = [...jumps, ...splits].sort((a, b) => a.d - b.d);
const checkpoints = hazards.map((j, i) => Math.max(j.d - 108, i ? hazards[i - 1].end + 6 : 16));
export function drive(start = 16) {
  return {
    d: start,
    x: -3,
    v: 0,
    vx: 0,
    y: ground(start),
    vy: 0,
    air: false,
    miss: 0,
    checkpoint: start,
    jumps: 0,
    landed: 0,
    failed: 0,
  };
}
export function retry(s) {
  const { checkpoint, failed, jumps } = s;
  Object.assign(s, drive(checkpoint), { failed, jumps });
}
export function advance(s, dt, steer, brake, boost) {
  if (s.d >= finish) return;
  if (s.miss) {
    s.miss += dt;
    s.vy -= 26 * dt;
    s.y += s.vy * dt;
    if (s.miss > 1.05) retry(s);
    return;
  }
  const old = s.d;
  if (!s.air) {
    const want = brake ? 0 : boost ? 40 : 31;
    s.v += Math.sign(want - s.v) * Math.min(Math.abs(want - s.v), dt * (brake ? 29 : 17));
  }
  s.d = Math.min(finish, s.d + s.v * dt);
  const edge = width(s.d) - 1.42;
  s.vx += (steer * Math.min(12, s.v * 0.72) - s.vx) * Math.min(1, dt * (s.air ? 3 : 11));
  s.x = Math.max(-edge, Math.min(edge, s.x + s.vx * dt));
  const ramp = rampAt(s.d),
    gap = cutAt(s.d);
  const floor = ground(s.d);
  const fall = () => {
    s.miss = dt;
    s.failed++;
    s.vy = -3;
    s.v = 0;
  };
  if (!s.air) {
    if (gap) {
      if (gap.side) {
        if (s.x * gap.side > -0.6) fall();
      } else if (old < gap.d && Math.abs(s.x - gap.x) <= gap.r - 0.55 && s.y > floor + rise - 0.4) {
        s.air = true;
        s.vy = (s.v * rise) / rampLength;
      } else fall();
    }
    if (!s.air && !s.miss) {
      const incline = ramp && Math.abs(s.x - ramp.x) <= ramp.r - 0.55;
      const h = incline ? rise * (1 + (s.d - ramp.d) / rampLength) : 0;
      if (h > s.y - floor + 1.2 || s.y - floor > h + 1.2) fall();
      else s.y = floor + h;
    }
  } else {
    s.vy -= 18 * dt;
    s.y += s.vy * dt;
    if (s.y <= floor) {
      if (gap) fall();
      else {
        s.y = floor;
        s.air = false;
        s.vy = 0;
        s.jumps++;
        s.landed = 0.32;
      }
    }
  }
  s.landed = Math.max(0, s.landed - dt);
  if (!s.miss && !s.air && !ramp && !gap) {
    for (const cp of checkpoints) if (cp > s.checkpoint && cp <= s.d) s.checkpoint = cp;
  }
  if (s.d === finish) s.v = 0;
}
