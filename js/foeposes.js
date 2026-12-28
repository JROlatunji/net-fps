// How everybody moves in level 3's last fight (docs/level-3-gunfight.md): one function for each of them, that puts a Pose (troupe.js) how it'd be, from what it's doing (foes.js DOING) and for how long. All worked out here, frame
// by frame: there are no clips. foesview.js eases from one to the next. Everything in it is Claude's, NOT approved.
//   o: { do, t: s it's been doing it, time, id: a number of its own (0 to 1), v: m/s it's going, ph: how far through a stride, pitch: how far up or down whoever it's after is, lid, mad, her, solo, stage }
// The models face +z, and their left's +x. x tips something forward (an arm that's hanging: back), y turns it to its left, z leans it to its right (an arm on its left: out)
import { CHEST, HEAD, HIPS } from './troupe.js';

const { PI, abs, cos, max, min, sin } = Math;
const clamp = (v, a = 0, b = 1) => max(a, min(b, v));
const soft = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
const ramp = (t, a, b) => soft((t - a) / (b - a));
const shake = (t, k = 1) => sin(t * 47) * 0.6 * k + sin(t * 71 + 1) * 0.4 * k;

// One foot in front of the other. big: rad; and how much its body goes with it
function stride(P, R, ph, big, bob = 0.05) {
  for (const [up, low, s] of R.legs) {
    const a = ph + (s > 0 ? 0 : PI);
    P.turn(up, -big * sin(a)), P.turn(low, big * 1.35 * max(0, cos(a)) + 0.06);
  }
  P.at.y += bob * abs(cos(ph)) - bob;
}
// An arm (n: which), forward and up; out to the side; and its elbow
const arm = (P, R, n, up, out = 0, bend = 0, twist = 0) => { const a = R.arms[n]; if (!a) return; P.turn(a[0], -up, twist * a[2], out * a[2]), P.turn(a[1], -bend); };
const both = (P, R, up, out = 0, bend = 0) => R.arms.forEach((_, n) => arm(P, R, n, up, out, bend));
const squat = (P, R, k) => { for (const [up, low] of R.legs) P.turn(up, -1.25 * k), P.turn(low, 1.95 * k); };
const [RIGHT, LEFT] = [0, 1]; // (foeshapes.js puts its right arm on first)

function reel(P, R, o, k = 1) {
  const w = exp(-o.t * 1.6) * k;
  P.turn(HIPS, -0.12 * w), P.turn(CHEST, -0.62 * w + 0.12 * k * sin(o.t * 9), 0.3 * w * sin(o.t * 13), 0.25 * sin(o.t * 7) * k * 0.6), P.turn(HEAD, -0.45 * w, 0.5 * sin(o.t * 11) * k, 0.4 * sin(o.t * 8.3) * k);
  R.arms.forEach((_, n) => arm(P, R, n, 0.5 * w + 0.5 * sin(o.t * 12 + n * 2) * k, 1.1 * w + 0.2, 0.5));
  R.legs.forEach(([up, low, s]) => (P.turn(up, -0.3 * s * w * k, 0, 0.12 * s), P.turn(low, 0.35 * k)));
  P.at.y -= 0.08 * k;
}
const { exp } = Math;

function usher(P, R, o) {
  const run = clamp(o.v / 4.5);
  const peek = 0.04 * sin(o.time * 2 + o.id * 9);
  switch (o.do) {
    case 'duck': {
      const k = ramp(o.t, 0, 0.18);
      P.at.y = -0.72 * k, squat(P, R, k), P.turn(CHEST, 0.42 * k, 0.12 * sin(o.time * 1.3 + o.id * 7)), P.turn(HEAD, -0.35 * k + peek, 0.5 * sin(o.time * 1.1 + o.id * 5) * k);
      arm(P, R, RIGHT, 0.7 * k, 0.1, 1.5 * k), arm(P, R, LEFT, 0.5 * k, 0.15, 1.2 * k);
      return;
    }
    case 'aim': case 'fire': {
      // (stood up straight, one arm behind its back, and pointing at you)
      const k = o.do === 'aim' ? ramp(o.t, 0, 0.22) : 1;
      const kick = o.do === 'fire' ? max(0, 1 - ((o.t % 0.2) / 0.13)) : 0;
      P.turn(HIPS, 0, 0.5 * k), P.turn(CHEST, -0.06 - 0.12 * kick, -0.12 * k), P.turn(HEAD, 0.03, -0.38 * k, 0.06);
      arm(P, R, RIGHT, (1.3 + (o.pitch ?? 0)) * k + 0.28 * kick, -0.12 * k, -0.42 * k + 0.5 * kick, -0.4 * k), arm(P, R, LEFT, -0.55 * k, 0.25, 1.25 * k);
      R.legs.forEach(([up, low, s]) => (P.turn(up, (s > 0 ? -0.28 : 0.2) * k), P.turn(low, 0.12)));
      return;
    }
    case 'hold': {
      // (his back to it, both arms out to the edges of it, leaning on it to keep it from shutting)
      const s = sin(o.time * 1.9 + o.id * 9);
      const jolt = 0.04 * shake(o.time);
      P.turn(HIPS, 0.1, 0.06 * s), P.turn(CHEST, -0.3 + 0.05 * s, jolt), P.turn(HEAD, -0.12, 0.25 * sin(o.time * 0.7 + o.id * 5), jolt);
      R.arms.forEach((_, n) => arm(P, R, n, -0.25 + jolt, 1.55 + 0.1 * s * (n ? 1 : -1), 0.12));
      R.legs.forEach(([up, low, side]) => (P.turn(up, -0.2, 0, side * 0.3), P.turn(low, 0.4)));
      P.at.y -= 0.1;
      return;
    }
    case 'dodge': {
      const u = ramp(o.t, 0, 0.12) * (1 - ramp(o.t, 0.3, 0.42));
      P.at.y = -0.3 * u, P.turn(HIPS, 0.1, 0, 0.42 * u * o.way), P.turn(CHEST, 0.3 * u, 0.4 * u * o.way, 0.2 * u * o.way), P.turn(HEAD, 0, 0, -0.5 * u * o.way);
      R.legs.forEach(([up, low, s]) => (P.turn(up, -0.5 * u, 0, s * 0.45 * u), P.turn(low, 0.8 * u))), both(P, R, 0.3 * u, 0.9 * u, 0.7 * u);
      return;
    }
    case 'lob': {
      const [back, go] = [ramp(o.t, 0, 0.45), ramp(o.t, 0.5, 0.68)];
      P.turn(CHEST, -0.4 * back + 0.85 * go, 0.3 * back - 0.5 * go), P.turn(HEAD, 0.2 * back - 0.3 * go), arm(P, R, RIGHT, 3 * back - 1.7 * go, 0.1, 0.9 * back * (1 - go)), arm(P, R, LEFT, 0.9 * back, 0.4, 0.3);
      R.legs.forEach(([up, , s]) => P.turn(up, s > 0 ? -0.4 * go : 0.3 * back));
      return;
    }
    case 'reel': return reel(P, R, o);
    case 'out': return rise(P, R, o, 1);
  }
  stride(P, R, o.ph, 0.72 * run, 0.05), P.turn(CHEST, 0.2 * run + 0.02 * sin(o.time * 2 + o.id * 8), 0.12 * sin(o.ph) * run), P.turn(HEAD, -0.12 * run + peek);
  arm(P, R, RIGHT, 0.55 * sin(o.ph) * run, 0.06, 0.25 + 0.5 * run);
  // (whoever's driving the Franks shows them the way)
  if (o.led) arm(P, R, LEFT, 1.3 + 0.1 * sin(o.time * 5), 0, -0.42), P.turn(CHEST, 0, -0.2);
  else arm(P, R, LEFT, -0.55 * sin(o.ph) * run, 0.06, 0.25 + 0.5 * run);
}
// Up out of nothing, unfolding
function rise(P, R, o, long) {
  const u = 1 - ramp(o.t, 0, 0.75 * long);
  P.at.y = -1.5 * u, (P.s[HIPS] = 1 - 0.55 * u), P.turn(HIPS, 0, 2.6 * u), P.turn(CHEST, 0.9 * u), P.turn(HEAD, 0.6 * u);
  both(P, R, 0.8 * u, 0.7 * u, 1.4 * u), squat(P, R, 0.8 * u);
}

function pallbearer(P, R, o) {
  const beat = o.time * 5.4; // (all of them on the same foot: it's a procession)
  const run = clamp(o.v / 1.6);
  // (its arms stay as they were, whether there's a lid in them or not)
  const heft = (up, bend = 0) => both(P, R, up, 0, bend);
  if (o.do === 'bash') {
    const [back, go] = [ramp(o.t, 0, 0.6), ramp(o.t, 0.68, 0.8)];
    P.turn(HIPS, -0.18 * back + 0.35 * go), P.turn(CHEST, -0.35 * back + 0.75 * go), P.turn(HEAD, 0.2 * back - 0.3 * go), heft(0.35 * back + 0.35 * go, -0.35 * go), (P.at.z = -0.15 * back + 0.5 * go);
    R.legs.forEach(([up, low, s]) => (P.turn(up, s > 0 ? -0.7 * go : 0.45 * go), P.turn(low, 0.3)));
    return;
  }
  if (o.do === 'reel') return reel(P, R, o, 0.8);
  if (o.do === 'out') return rise(P, R, o, 1.1);
  if (o.do === 'open') { const k = ramp(o.t, 0, 0.25) * (1 - ramp(o.t, 0.9, 1.15)); P.turn(HIPS, -0.05 * k), P.turn(CHEST, 0.12 * k), P.turn(HEAD, -0.12 * k), heft(0.08 * k), R.legs.forEach(([up, low, s]) => (P.turn(up, s > 0 ? -0.35 : 0.25), P.turn(low, 0.2))); return; }
  stride(P, R, beat, 0.52 * run, 0.07), P.turn(HIPS, 0, 0, 0.07 * sin(beat) * run), P.turn(CHEST, 0.08, 0, -0.05 * sin(beat) * run), P.turn(HEAD, 0.05, 0, 0.05 * sin(beat) * run), heft(0.05 * abs(sin(beat)) * run);
}

function glutton(P, R, o) {
  const jig = 0.025 * sin(o.ph * 2 + 1);
  if (o.do === 'swell') {
    const u = ramp(o.t, 0, 0.95);
    P.s[CHEST] = 1 + 0.55 * u + 0.05 * u * sin(o.t * 50), (P.s[HEAD] = 1 / (1 + 0.5 * u)), P.turn(CHEST, -0.25 * u, 0, 0.05 * shake(o.t, u)), P.turn(HEAD, -0.6 * u, 0, 0.3 * shake(o.t, u)), both(P, R, 0.3 * u, 1.5 * u, 0.2);
    return;
  }
  if (o.do === 'reel') return reel(P, R, o, 0.7);
  if (o.do === 'out') return rise(P, R, o, 1);
  // (a waddle)
  stride(P, R, o.ph, 0.55 * clamp(o.v / 1.4), 0.06), P.turn(HIPS, 0, 0.12 * sin(o.ph), 0.2 * sin(o.ph)), P.turn(CHEST, 0.05, 0, -0.06 * sin(o.ph + 0.7)), (P.s[CHEST] = 1 + jig), P.turn(HEAD, 0.05, 0.2 * sin(o.time * 1.7), -0.12 * sin(o.ph));
  R.arms.forEach((_, n) => arm(P, R, n, 0.35 + 0.3 * sin(o.ph + n * PI), 0.55 + 0.1 * sin(o.ph * 2), 0.4));
}

function soloist(P, R, o) {
  const s = sin(o.time * 1.4 + o.id * 9);
  if (o.do === 'sing') {
    // (it fills up; its arms go up with the note; and at the top of it, it's shaking)
    const u = clamp(o.t / 2);
    P.turn(CHEST, -0.42 * soft(u) + 0.02 * shake(o.t, u * u)), P.turn(HEAD, -0.15 + 0.25 * u, 0, 0.05 * shake(o.t, u * u)), both(P, R, 0.7 * soft(u), -0.35 * u, -0.3 * u), (P.at.y = 0.14 * soft(u));
    return;
  }
  if (o.do === 'rest') { const k = 1 - ramp(o.t, 0.25, 0.6); P.turn(CHEST, 0.6 * k), P.turn(HEAD, 0.25 * k), both(P, R, -0.9 * k, 0.4 * k, 0.4 * k); return; }
  if (o.do === 'reel') { const k = exp(-o.t * 0.7); P.turn(CHEST, 0.9 * k + 0.1 * sin(o.t * 15) * k, 0.4 * k * sin(o.t * 5)), P.turn(HEAD, 0.5 * k, 0.8 * k * sin(o.t * 9)), both(P, R, 0.9 * k, -0.6 * k, 1.6 * k); return; }
  P.turn(CHEST, 0.06 + 0.04 * s, 0.1 * s), P.turn(HEAD, 0.05, 0.12 * s), both(P, R, -0.55 + 0.12 * s, -0.1, 0.2 + 0.1 * s), (P.at.y = 0.05 * s);
}

function watcher(P, R, o) {
  const go = o.do === 'come' ? 0.5 : 1;
  R.arms.forEach(([up, low], n) => { const a = o.time * 1.9 + n * 1.4; P.turn(up, 0.28 * sin(a), 0.28 * cos(a), 0.12 * sin(a * 0.7)), P.turn(low, 0.5 * sin(a + 1) * go, 0.4 * cos(a + 1) * go); });
  P.turn(HIPS, 0.1 * sin(o.time * 1.1), 0, o.time * 0.25);
}

// The Couple. Its inside arm (0) is the one that's holding the other's hand; the outside one's (1) for everything else
function couple(P, R, o) {
  const run = clamp(o.v / 4);
  const free = o.solo || o.mad;
  const out = (up, side, bend) => (arm(P, R, 1, up, side, bend), free && arm(P, R, 0, up * 0.9, side, bend));
  switch (o.do) {
    case 'wind': { const k = ramp(o.t, 0, 0.6); P.at.y = -0.14 * k, squat(P, R, 0.28 * k), P.turn(CHEST, -0.28 * k + 0.02 * shake(o.t, k)), P.turn(HEAD, 0.35 * k), out(-0.9 * k, 0.35 * k, 0.9 * k); return; }
    case 'rush': stride(P, R, o.time * 15, 0.95, 0.08), P.turn(HIPS, 0.22), P.turn(CHEST, 0.42, 0.12 * sin(o.time * 15)), P.turn(HEAD, -0.42), out(1.5, 0.3, 0.7); if (!free) arm(P, R, 0, 0, 0.32, -0.2); return;
    case 'lob': { const [b, g] = [ramp(o.t, 0, 0.5), ramp(o.t, 0.58, 0.76)]; P.turn(CHEST, -0.3 * b + 0.65 * g, o.her ? -0.4 * b + 0.6 * g : 0.4 * b - 0.6 * g), P.turn(HEAD, 0.1 * b), arm(P, R, 1, 3 * b - 1.6 * g, 0.12, 0.7 * b * (1 - g)); return; }
    case 'reel': return reel(P, R, o, 0.75);
    case 'out': return rise(P, R, o, 1.2);
    case 'rest': { const a = sin(o.t * 6); P.turn(CHEST, 0.35 + 0.08 * a), P.turn(HEAD, 0.15 - 0.08 * a), out(0.2, 0.15, 0.3); return; }
  }
  if (o.mad && o.do === 'mad' && o.t < 1.2 && o.first) { // (it's seen what you've done)
    const k = ramp(o.t, 0, 0.25);
    P.turn(CHEST, -0.65 * k + 0.05 * shake(o.t)), P.turn(HEAD, -0.6 * k, 0.25 * shake(o.t)), both(P, R, 0.6 * k, 1.3 * k, 0.5 * k), squat(P, R, 0.15 * k);
    return;
  }
  stride(P, R, o.ph, 0.62 * clamp(o.v / 2.4), 0.06), P.turn(HIPS, 0, 0, 0.05 * sin(o.ph)), P.turn(CHEST, 0.06 + 0.25 * run, 0.07 * sin(o.ph)), P.turn(HEAD, -0.05 - 0.15 * run);
  if (o.mad) both(P, R, 1.1 + 0.4 * sin(o.time * 9), 0.7, 0.8), P.turn(HEAD, 0, 0.35 * shake(o.time, 0.6));
  // (they've had words: all it's got to hand goes at the other one)
  else if (o.row) { const h = sin(o.time * 11); P.turn(CHEST, 0.2, 0.5 * h), P.turn(HEAD, 0, 0.2 * h, 0.2 * shake(o.time)), both(P, R, 1.3 + 0.7 * h, 0.3 * h, 0.5); }
  else arm(P, R, 1, 0.3 * sin(o.ph), 0.1, 0.3), arm(P, R, 0, 0, 0.05 * sin(o.ph));
}

// --- The three ---
function carver(P, R, o) {
  const wide = (k, up = 0) => R.arms.forEach((_, n) => arm(P, R, n, up, k, 0.25));
  switch (o.do) {
    case 'come': P.turn(CHEST, 0.5 * ramp(o.t, 0.75, 0.85) * (1 - ramp(o.t, 1, 1.5))), squat(P, R, 0.3 * ramp(o.t, 0.75, 0.85) * (1 - ramp(o.t, 1, 1.5))), wide(0.4); return;
    case 'wind': { const k = ramp(o.t, 0, 0.5); P.at.z = -0.4 * k, squat(P, R, 0.3 * k), (P.at.y = -0.3 * k), P.turn(HIPS, 0.1 * k), P.turn(CHEST, 0.5 * k + 0.02 * shake(o.t, k)), P.turn(HEAD, -0.3 * k), wide(0.3 * k, -0.6 * k); for (const [up, , s] of R.legs) if (s > 0) P.turn(up, 0.35 * max(0, sin(o.t * 14)) * k); return; }
    case 'charge': stride(P, R, o.time * 17, 0.9, 0.16), P.turn(HIPS, 0.35), P.turn(CHEST, 0.55, 0.1 * sin(o.time * 17)), P.turn(HEAD, -0.35), wide(0.1, 0.9); return;
    case 'jam': {
      // (in it up to the shoulders, and pushing: his legs are going, and getting nowhere)
      const k = ramp(o.t, 0, 0.07);
      P.at.z = 0.35 * k, P.turn(HIPS, 0.25 * k), P.turn(CHEST, 0.62 * k + 0.05 * sin(o.t * 13), 0.09 * sin(o.t * 7)), P.turn(HEAD, 0.35 * k, 0.12 * sin(o.t * 11));
      R.arms.forEach((_, n) => arm(P, R, n, 0.7 + 0.35 * sin(o.t * 9 + n), 0.35, 0.5)), stride(P, R, o.t * 12, 0.75, 0.04);
      return;
    }
    case 'skid': { const k = 1 - ramp(o.t, 0.5, 1); P.turn(HIPS, -0.25 * k), P.turn(CHEST, -0.3 * k), R.arms.forEach((_, n) => arm(P, R, n, 0.6 * sin(o.t * 14 + n * 2) * k, 0.6 * k)), R.legs.forEach(([up, , s]) => P.turn(up, -0.5 * k, 0, 0.15 * s)); return; }
    case 'rise': { const k = ramp(o.t, 0, 0.3) * (1 - ramp(o.t, 0.8, 1.1)); P.turn(CHEST, -0.5 * k + 0.03 * shake(o.t, k)), P.turn(HEAD, -0.4 * k), wide(0.75 * k, 0.5 * k); return; }
    case 'rest': P.turn(CHEST, 0.3 * (1 - ramp(o.t, 0.3, 0.9))), P.turn(HEAD, 0, 0.5 * sin(o.t * 13) * (1 - ramp(o.t, 0.3, 0.8))), wide(0.1); return;
  }
  stride(P, R, o.ph * 0.6, 0.4 * clamp(o.v / 2), 0.1), P.turn(HIPS, 0, 0, 0.07 * sin(o.ph * 0.6)), P.turn(CHEST, 0.08, 0.08 * sin(o.ph * 0.6)), wide(0.06 * sin(o.time * 2));
}
function starer(P, R, o) {
  const s = sin(o.time * 1.2);
  switch (o.do) {
    case 'come': P.turn(CHEST, 0.4 * ramp(o.t, 0.75, 0.85) * (1 - ramp(o.t, 1, 1.5))); return;
    case 'wind': { const k = ramp(o.t, 0, 0.7); P.turn(CHEST, -0.32 * k), P.turn(HEAD, -0.35 * k), both(P, R, 0.4 * k, 0.6 * k, 0.8 * k); return; }
    case 'stare': P.turn(CHEST, 0.22 + 0.01 * shake(o.t)), P.turn(HEAD, 0.12, 0, 0.02 * shake(o.t)), arm(P, R, 0, 0.5, 0.85, 0.2), arm(P, R, 1, 0.2, 0.3, 0.2); return;
    case 'shut': { const k = ramp(o.t, 0, 0.12) * (1 - ramp(o.t, 1.3, 1.8)); P.turn(CHEST, 0.75 * k + 0.06 * sin(o.t * 12) * k), P.turn(HEAD, 0.55 * k, 0.4 * sin(o.t * 9) * k), arm(P, R, 0, 2.5 * k, -0.5 * k, 1.1 * k), arm(P, R, 1, 0.8 * k, -0.6 * k, 1.5 * k), squat(P, R, 0.12 * k); return; }
  }
  P.turn(CHEST, 0.05, 0.12 * s, 0.03 * s), P.turn(HEAD, 0.05, 0.2 * s), arm(P, R, 0, 0.1 * s, 0.06), arm(P, R, 1, -0.1 * s, 0.06);
}
function choirmaster(P, R, o) {
  if (o.do === 'come') { const u = 1 - ramp(o.t, 0, 1); P.at.y = -4.6 * u, P.turn(CHEST, 0.4 * u), both(P, R, -0.8 * u, 0, 0.6 * u); return; }
  if (o.do === 'reel') { const k = 1 - ramp(o.t, 0.6, 2.2) * 0.6; P.turn(CHEST, -0.45 * exp(-o.t * 2) + 0.3 * k, 0.12 * sin(o.t * 8) * k), P.turn(HEAD, 0.2 * k, 0.4 * sin(o.t * 7) * k), both(P, R, -0.7 * k, 0.2, 1 * k); return; }
  // (conducting)
  const a = o.time * 5.2;
  P.turn(CHEST, -0.08 + 0.05 * sin(a), 0.1 * sin(a / 2)), P.turn(HEAD, -0.12 + 0.06 * sin(a * 2)), arm(P, R, 0, 0.35 * sin(a), 0.3 * cos(a / 2), 0.35 * sin(a + 0.8)), arm(P, R, 1, 0.35 * sin(a + PI), 0.3 * cos(a / 2), 0.35 * sin(a + PI + 0.8));
}

// Stood there, with its hands out to them; and it breathes
function chaperone(P, R, o) {
  const s = sin(o.time * 1.1 + o.id * 9);
  if (o.do === 'reel') return reel(P, R, o, 0.6);
  if (o.do === 'out') return rise(P, R, o, 1);
  P.at.y = 0.1 + 0.07 * s, P.turn(CHEST, 0.05 * s, 0.06 * sin(o.time * 0.7)), P.turn(HEAD, 0.06, 0.12 * sin(o.time * 0.6 + o.id * 4), 0.1 * s);
  R.arms.forEach((_, n) => arm(P, R, n, 0.1 * sin(o.time * 1.3 + n * 1.6), 0.1 + 0.08 * s, 0.1 * sin(o.time * 1.7 + n)));
}
// Blown about like a flame is: it leans the way it's going; and back, and round, and lets fly
function candle(P, R, o) {
  const go = clamp(o.v / 5);
  const s = sin(o.time * 3.1 + o.id * 9);
  P.at.y = 0.12 + 0.09 * s;
  if (o.do === 'reel') return reel(P, R, o, 0.9);
  if (o.do === 'out') return rise(P, R, o, 1);
  if (o.do === 'wind') { const [back, on] = [ramp(o.t, 0, 0.38), ramp(o.t, 0.42, 0.56)]; P.turn(HIPS, -0.2 * back + 0.3 * on), P.turn(CHEST, -0.35 * back + 0.6 * on, 1.1 * back - 2 * on), P.turn(HEAD, 0, -0.9 * back + 1.5 * on), both(P, R, 1.2 * back - 0.5 * on, 0.4 * back, -0.3 * on); return; }
  P.turn(HIPS, 0.1 * go, 0, 0.34 * go * o.way), P.turn(CHEST, 0.06 * s, 0.2 * sin(o.time * 1.7), 0.1 * go * o.way), P.turn(HEAD, 0.05, 0.15 * s, -0.3 * go * o.way);
  R.arms.forEach((_, n) => arm(P, R, n, 0.15 * s + 0.2 * go, 0.12, 0.1 * sin(o.time * 2.3 + n)));
}
// Every step's a job. Up on its toes with it; and then all of him comes down
function bellringer(P, R, o) {
  const run = clamp(o.v / 2);
  if (o.do === 'reel') return reel(P, R, o, 0.6);
  if (o.do === 'out') return rise(P, R, o, 1.2);
  if (o.do === 'wind') { const k = ramp(o.t, 0, 0.7); const on = ramp(o.t, 0.94, 1.05); P.at.y = 0.12 * k - 0.3 * on, P.turn(HIPS, -0.22 * k + 0.6 * on, 0.03 * shake(o.t, k)), P.turn(CHEST, -0.4 * k + 1.1 * on), P.turn(HEAD, 0.25 * k - 0.4 * on), both(P, R, 0.35 * k - 1.4 * on, 0, 0.2 * k); return; }
  if (o.do === 'leap') { const u = clamp(o.t / 1.25); const on = ramp(o.t, 1.02, 1.22); P.turn(HIPS, -0.35 * sin(PI * u) + 0.6 * on), P.turn(CHEST, -0.4 * sin(PI * u) + 1.1 * on), both(P, R, 0.4 * sin(PI * u) - 1.4 * on, 0, 0), squat(P, R, 0.7 * sin(PI * u)); return; }
  if (o.do === 'open') { const k = 1 - ramp(o.t, 1.15, 1.7); P.at.y = -0.3 * k, P.turn(HIPS, 0.38 * k), P.turn(CHEST, 0.7 * k + 0.05 * sin(o.t * 9) * k), P.turn(HEAD, -0.3 * k, 0.3 * sin(o.t * 6) * k), both(P, R, -1.05 * k, 0, 0), squat(P, R, 0.5 * k); return; }
  stride(P, R, o.ph * 0.6, 0.5 * run, 0.12), P.turn(HIPS, 0.05, 0, 0.12 * sin(o.ph * 0.6) * run), P.turn(CHEST, 0.06, 0, -0.1 * sin(o.ph * 0.6) * run), P.turn(HEAD, 0, 0.1 * sin(o.time)), both(P, R, 0.05 * sin(o.time * 2), 0, 0);
}

export const POSES = { chaperone, candle, bell: bellringer, usher, pallbearer, glutton, soloist, watcher, him: couple, her: couple, carver, starer, choirmaster };
