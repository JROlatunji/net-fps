// How the bots play level 3's decks (decks.js): what each of them's doing, and where to stand to do it. bot.js does the walking and the hitting. They know the rules, and they don't do
// it all for you: with somebody real there, they leave the Choir, the knife and who to wake to you for a bit first. (How long, and how good they are, is Claude's: NOT approved)
import { BEARER, CLIMBING, KINDS, KNEELER, PACKED, SINGER, WATCHER } from './horde.js';
import { RIFLE } from './rifles.js';
import { rayWall } from './geo.js';
import { ALTAR, DECKS, PERCHES } from './deckplan.js';
import { D } from './decks.js';
import { T, slotOf, sung } from './lords.js';

const PATIENT = { choir: 7, knife: 3.5, hop: 1.4 }; // s they give you to do it (hop: past when somebody ought to)
const far = (p, x, z) => Math.hypot(p.m.x - x, p.m.z - z);
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

// { job, at: [x, y, z], dogs: what it can see to hit, id: what it's come for, hop, alone }
export function deckJob(world, p, horde) {
  const V = world.dir.dk;
  const h = world.horde;
  const o = DECKS[V.n];
  const all = [...world.players.values()].filter((q) => !q.c.down && !(V.out.get(q.id) > 0));
  const real = all.filter((q) => !q.bot);
  const bots = all.filter((q) => q.bot);
  const mine = bots.indexOf(p);
  // (only the ones on their feet, within r of it; and whatever it's come for)
  const see = (r, id = 0) => {
    const out = [];
    for (let n = 0; n < horde.length; n += PACKED) {
      const [k, x, z] = [horde[n + 1], horde[n + 2] / 100, horde[n + 3] / 100];
      if (horde[n] !== id && !((k === KNEELER || k === BEARER) && horde[n + 6] % 16 !== CLIMBING && far(p, x, z) < r)) continue;
      for (let q = 0; q < PACKED; q++) out.push(horde[n + q]);
    }
    return out;
  };
  const go = (job, x, z, more = {}) => ({ job, at: [Math.max(o.x0 + 1, Math.min(o.x1 - 1, x)), 0, z], dogs: see(2.2), ...more });
  const closest = (x, z, list = bots) => list.reduce((a, q) => (!a || far(q, x, z) < far(a, x, z) ? q : a), null);
  if (V.act === 'on') return { job: 'look', at: [p.m.x, 0, p.m.z], dogs: [] };
  if (V.act === 'in') {
    // (just inside, till there's enough of you)
    const lead = real.length && !real.some((q) => q.m.z < o.z1 - 0.5);
    const z = lead ? o.z1 + 4 : o.z1 - 3;
    return { job: 'wait', at: [((mine % 4) - 1.5) * 1.1, 0, z - Math.floor(mine / 4)], dogs: [] };
  }
  if (V.act === 'clear') return go('on', ((mine % 3) - 1) * 0.8, real.length && !real.some((q) => q.m.z < o.z0 + 2) ? o.z0 + 4 : o.z0 - 5);
  if (V.act === 'altar') return go('plug', ALTAR.x + ((mine % 5) - 2) * 1.2, ALTAR.z + ALTAR.d + (!real.length || V.t > D.lone ? 0.7 : 4));
  const K = V.knife;
  const lords = V.lords.filter((L) => !L.dead).map((L) => ({ L, i: slotOf(h, L.id) })).filter((q) => q.i >= 0);
  const pos = ({ i }) => [h.x[i], h.z[i], h.yaw[i]];
  const carver = lords.find(({ L }) => L.what === 'carver' && L.up);
  const starer = lords.find(({ L }) => L.what === 'starer' && L.up);
  const master = lords.find(({ L }) => L.what === 'master' && L.up);
  const wide = (q) => (q.L.small ? 1.6 : 2.3);

  // The last deck's one big fight (finale.js): no puzzles, so they share it out. Every third goes for the Choir up on the ledges, every third for the Watchers, and the rest for
  // whichever of the three is up; and anybody who's been grabbed gets helped first. Whatever's left, it's the crowd
  if (V.plain) {
    const of = (kind) => { const out = []; for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === kind) out.push(i); return out.sort((a, b) => far(p, h.x[a], h.z[a]) - far(p, h.x[b], h.z[b])); };
    const near = (r) => see(r);
    if (V.act === 'hold') {
      // (round the altar, facing out, and anything that comes near it)
      const a = ((mine + 0.5) / Math.max(1, bots.length)) * Math.PI * 1.4 - Math.PI * 0.7;
      const [x, z] = [ALTAR.x + Math.sin(a) * 4.6, ALTAR.z + ALTAR.d + Math.cos(a) * 3.4];
      let best = null;
      for (let i = 0; i < h.used; i++) {
        if (!h.on[i] || !(h.kind[i] === KNEELER || h.kind[i] === BEARER) || h.state[i] === CLIMBING || h.y[i] < -0.5) continue;
        const d = Math.hypot(h.x[i] - ALTAR.x, h.z[i] - ALTAR.z);
        if (d < 11 && (!best || far(p, h.x[i], h.z[i]) < best.d)) best = { i, d: far(p, h.x[i], h.z[i]) };
      }
      if (best) return { job: 'fight', at: [h.x[best.i], 0, h.z[best.i]], dogs: near(14) };
      return go('hold', x, z, { dogs: near(5) });
    }
    const flat = (q) => {
      const [x, z] = pos(q);
      const a = Math.atan2(p.m.x - x, p.m.z - z) + ((mine % 3) - 1) * 0.35;
      const there = far(p, x, z) < wide(q) + 1.1;
      return { job: 'hit', at: [x + Math.sin(a) * wide(q) * 0.9, 0, z + Math.cos(a) * wide(q) * 0.9], id: q.L.id, dogs: there ? see(1.4, q.L.id) : see(1.6), hit: there ? [x, z] : null };
    };
    if (carver?.L.held) return flat(carver);
    const singer = (i) => {
      // (stood just under it, jumping up at it)
      const o = PERCHES.find((q) => h.x[i] > q.x0 - 0.1 && h.x[i] < q.x1 + 0.1 && h.z[i] > q.z0 - 0.1 && h.z[i] < q.z1 + 0.1) ?? PERCHES[0];
      const x = o.x0 < 0 ? o.x1 + 0.45 : o.x0 - 0.45;
      const there = far(p, x, h.z[i]) < 1.3;
      return { job: 'choir', at: [x, 0, h.z[i]], id: h.id[i], dogs: there ? see(0, h.id[i]) : see(1.2), hop: there, hit: there ? [h.x[i], h.z[i]] : null };
    };
    const watcher = (i) => {
      const there = far(p, h.x[i], h.z[i]) < 2.1;
      const a = Math.atan2(p.m.x - h.x[i], p.m.z - h.z[i]);
      const at = [Math.max(o.x0 + 1.5, Math.min(o.x1 - 1.5, h.x[i] + Math.sin(a) * 1.3)), 0, Math.max(o.z0 + 1.5, Math.min(o.z1 - 1.5, h.z[i] + Math.cos(a) * 1.3))];
      return { job: 'watcher', at, id: h.id[i], dogs: there ? see(0, h.id[i]) : see(1.4), hit: there ? [h.x[i], h.z[i]] : null };
    };
    // (not one that's still drifting in from out over the edge)
    const [sing, watch] = [of(SINGER).filter((i) => h.y[i] > 1.5), of(WATCHER).filter((i) => h.x[i] > o.x0 + 1 && h.x[i] < o.x1 - 1)];
    const up = lords.filter(({ L }) => L.up).sort((a, b) => far(p, h.x[a.i], h.z[a.i]) - far(p, h.x[b.i], h.z[b.i]));
    const order = [[sing, singer], [watch, watcher], [up, flat]];
    const first = ((mine % 3) + 3) % 3;
    for (const k of [first, ...[0, 1, 2].filter((n) => n !== first)]) {
      const [list, job] = order[k];
      // (the crowd's right on top of you: that first)
      if (see(2.4).length > 2 * PACKED && k !== 2) break;
      if (list.length) return job(list[0]);
    }
  }

  // it's looking at me: stay in front of it, and give it ground
  if (starer?.L.look === p.id && all.length > 1) {
    const [x, z, yaw] = pos(starer);
    const r = starer.L.small ? 4.6 : 5.6;
    const [mx, mz] = [(o.x0 + o.x1) / 2, (o.z0 + o.z1) / 2 + 3];
    // (backing off towards the middle of the deck, never the edge)
    const a = Math.atan2(p.m.x - x, p.m.z - z) + Math.max(-0.5, Math.min(0.5, wrap(Math.atan2(mx - x, mz - z) - Math.atan2(p.m.x - x, p.m.z - z))));
    void yaw;
    return go('stared', x + Math.sin(a) * r, Math.max(o.z0 + 1.5, Math.min(o.z1 - 1.5, z + Math.cos(a) * r)));
  }
  // I've got the knife: round to whichever shoulder's still got its shell
  if (K?.by === p.id && carver && carver.L.cuts < 3) {
    const [x, z, yaw] = pos(carver);
    const s = carver.L.cuts & 2 ? -1 : 1;
    const at = [x + Math.cos(yaw) * s * wide(carver) - Math.sin(yaw) * 0.6, z - Math.sin(yaw) * s * wide(carver) - Math.cos(yaw) * 0.6];
    const there = ((p.m.x - x) * Math.cos(yaw) - (p.m.z - z) * Math.sin(yaw)) * s > 0.25 && far(p, x, z) < wide(carver) + 1.3;
    return { job: 'cut', at: [at[0], 0, at[1]], id: carver.L.id, dogs: see(there ? 0 : 1.2, there ? carver.L.id : 0), hit: there ? [x, z] : null };
  }
  // somebody's got it on the floor
  if (K && K.by === undefined && carver && carver.L.cuts < 3 && (!real.length || (K.age ?? 0) > PATIENT.knife) && closest(K.x, K.z) === p) return go('fetch', K.x, K.z, { dogs: see(1.3) });
  // it's got one of us
  if (carver?.L.held && (mine % 2 === 0 || bots.length < 3)) return strike(carver, 1.2);
  // it's looked at one of us for too long
  if (starer && all.length > 1 && starer.L.gaze > T.starer.late + (real.length ? PATIENT.hop : 0)) {
    const [x, z, yaw] = pos(starer);
    const [bx, bz] = [x + Math.sin(yaw) * wide(starer), z + Math.cos(yaw) * wide(starer)];
    if (closest(bx, bz, bots.filter((q) => q.id !== starer.L.look)) === p) {
      const there = far(p, bx, bz) < 1.6;
      return { job: 'hop', at: [bx, 0, bz], dogs: [], id: starer.L.id, hop: there, hit: there ? [x, z] : null };
    }
  }
  // the Choir, in order: whoever's nearest to the next of them
  const c = V.choir;
  if (c && !c.done && sung(c) && (!real.length || c.quiet > PATIENT.choir || c.busy)) {
    const next = c.row[c.order[c.next]];
    if (closest(next.x, next.z) === p) {
      if (c.quiet > PATIENT.choir) c.busy = true; // (and it does the rest of them, once it's begun)
      const there = far(p, next.x, next.z) < 1.9;
      return { job: 'choir', at: [next.x, 0, next.z + 1.1], id: next.id, dogs: there ? see(0, next.id) : see(1.2), hit: there ? [next.x, next.z] : null };
    }
  }
  function strike(q, back = 0) {
    // (round it, a bit each; behind it, for the Starer)
    const [x, z, yaw] = pos(q);
    const a = back ? yaw + ((mine % 5) - 2) * 0.45 : yaw + Math.PI + (mine - (bots.length - 1) / 2) * 0.9;
    const at = [x + Math.sin(a) * wide(q) * 0.95, z + Math.cos(a) * wide(q) * 0.95];
    const behind = ((p.m.x - x) * -Math.sin(yaw) + (p.m.z - z) * -Math.cos(yaw)) / (far(p, x, z) || 1) < 0;
    const there = far(p, x, z) < wide(q) + 1.1 && (q.L.what !== 'starer' || behind);
    return { job: 'hit', at: [at[0], 0, at[1]], id: q.L.id, dogs: there ? see(1.4, q.L.id) : see(1.6), hit: there ? [x, z] : null };
  }
  // whatever can be hurt. (Every third one keeps the rest off)
  const guard = mine % 3 === 2 && see(12).length > 0;
  if (!guard) {
    if (master?.L.open > 0) return strike(master);
    if (starer && (starer.L.look !== p.id || all.length < 2)) return strike(starer, all.length > 1 || starer.L.away > 0 ? 1 : 0);
    if (carver?.L.cuts === 3) return strike(carver);
  }
  // nobody's hit any of them yet: they leave it to you
  if (V.n === 2 && !V.lit && !V.plain) {
    if (real.length && V.t < D.lone) return go('wait', ((mine % 4) - 1.5) * 2.2, o.z1 - 8 - Math.floor(mine / 4) * 1.5);
    const q = lords.find(({ L }) => L.what === 'master') ?? lords[0];
    if (q) return strike(q);
  }
  // (none of the three up, for now? On to the next, before its candles go. Somebody real gets to say which, for a while)
  if (V.n === 2 && !V.plain && !lords.some(({ L }) => L.up) && lords.length && see(6).length <= PACKED) {
    V.lull = V.lullAt === lords.length ? V.lull : ((V.lullAt = lords.length), world.time);
    if (world.time - V.lull > (real.length ? D.lone : 6)) return strike(lords[0]);
  }
  // the crowd: the nearest
  let best = null;
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || !(h.kind[i] === KNEELER || h.kind[i] === BEARER) || h.state[i] === CLIMBING || h.y[i] < -0.5) continue;
    const d = far(p, h.x[i], h.z[i]) - (h.kind[i] === BEARER && !K ? 4 : 0);
    if (!best || d < best.d) best = { d, i };
  }
  if (best) return { job: 'fight', at: [h.x[best.i], 0, h.z[best.i]], dogs: see(14) };
  const [x, z] = [((mine % 4) - 1.5) * 3, (o.z0 + o.z1) / 2 + 2];
  return go('wait', x, z);
}

// What its hands do about it, over what bot.js would: up and at the back of its head; at something big, from a bit further off than bot.js likes
export function deckHands(world, p, job, input) {
  if (p.c.gun) return gunHands(world, p, job, input);
  const made = { ...input };
  if (!job.hit) return made;
  const { m } = p;
  const want = Math.atan2(-(job.hit[0] - m.x), -(job.hit[1] - m.z));
  const near = Math.abs(wrap(want - input.yaw)) < 0.5;
  made.yaw = near ? want : input.yaw + Math.max(-0.2, Math.min(0.2, wrap(want - input.yaw)));
  const beat = Math.floor((world.time * 6 + (p.id.length % 3)) % 2) === 0;
  if (job.hop) {
    (made.f = made.s = 0), (made.jump = m.g ? beat : m.vy > 0);
    made.atk = near && m.y > T.starer.hop * 0.8 && beat;
  } else made.atk = near && beat;
  return made;
}

// With a rifle (rifles.js): at whatever it's come for, or the nearest of them in front of it that it can see; and the trigger, once it's on it and near enough
function gunHands(world, p, job, input) {
  const made = { ...input, atk: false, jump: input.jump && !job.hop };
  const h = world.horde;
  const V = world.dir.dk;
  const { m } = p;
  const A = RIFLE[p.c.gun];
  const asleep = new Set((V?.lords ?? []).filter((L) => !L.up || L.dead).map((L) => L.id));
  const at = (i) => [h.x[i], h.y[i] + KINDS[h.kind[i]].height * 0.55, h.z[i]];
  const clear = (i) => { const [x, y, z] = at(i); const [dx, dy, dz] = [x - m.x, y - m.y - 1.6, z - m.z]; const d = Math.hypot(dx, dy, dz); return rayWall(m.x, m.y + 1.6, m.z, dx, dy, dz, d) >= d - 0.3; };
  let i = job.id ? slotOf(h, job.id) : -1;
  if (i < 0 || !clear(i)) {
    i = -1;
    let best = 1e9;
    for (let n = 0; n < h.used; n++) {
      if (!h.on[n] || h.state[n] === CLIMBING || h.side[n] || asleep.has(h.id[n]) || h.y[n] < -1) continue;
      const d = Math.hypot(h.x[n] - m.x, h.z[n] - m.z);
      const off = Math.abs(wrap(Math.atan2(-(h.x[n] - m.x), -(h.z[n] - m.z)) - input.yaw));
      const score = d + off * 6;
      if (d < A.range * 0.8 && score < best && clear(n)) (best = score), (i = n);
    }
  }
  if (i < 0) return made;
  const [x, y, z] = at(i);
  const d = Math.hypot(x - m.x, z - m.z);
  const want = Math.atan2(-(x - m.x), -(z - m.z));
  const near = Math.abs(wrap(want - input.yaw)) < 0.35;
  made.yaw = near ? want : input.yaw + Math.max(-0.25, Math.min(0.25, wrap(want - input.yaw)));
  made.pitch = Math.atan2(y - (m.y + 1.6), Math.max(0.5, d));
  const beat = Math.floor((world.time * 5 + (p.id.length % 3)) % 2) === 0;
  made.atk = near && d < A.range * 0.8 && (p.c.gun === RIFLE_AUTO ? true : beat);
  return made;
}
const RIFLE_AUTO = 1;
