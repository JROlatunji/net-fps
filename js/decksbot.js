import { CLIMBING, KINDS, KNEELER, PACKED, SINGER, WATCHER } from './horde.js';
import { ALTAR, DECKS, PERCHES } from './deckplan.js';
import { D } from './decks.js';
import { flight, jumpRing, place, skirt, target } from './fivebot.js'; // (the last fight as a gunfight)
import { slotOf } from './lords.js';
import { nextStep } from './nav.js';

const far = (p, x, z) => Math.hypot(p.m.x - x, p.m.z - z);
const mineOf = (p) => { let n = 0; for (const c of String(p.id)) n = (n * 31 + c.charCodeAt(0)) % 97; return n / 97; };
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
      if (horde[n] !== id && !(k === KNEELER && horde[n + 6] % 16 !== CLIMBING && far(p, x, z) < r)) continue;
      for (let q = 0; q < PACKED; q++) out.push(horde[n + q]);
    }
    return out;
  };
  const go = (job, x, z, more = {}) => ({ job, at: [Math.max(o.x0 + 1, Math.min(o.x1 - 1, x)), 0, z], dogs: see(2.2), ...more });
  if (V.act === 'on') return { job: 'look', at: [p.m.x, 0, p.m.z], dogs: [] };
  if (V.act === 'in') {
    // (just inside, till there's enough of you)
    const lead = real.length && !real.some((q) => q.m.z < o.z1 - 0.5);
    const z = lead ? o.z1 + 4 : o.z1 - 3;
    return { job: 'wait', at: [((mine % 4) - 1.5) * 1.1, 0, z - Math.floor(mine / 4)], dogs: [] };
  }
  if (V.f) { const o = place(world, V, p, Math.max(0, mine), bots.length); return { job: o.job, at: o.at, fly: o.fly, run: o.run, dogs: [], alone: Boolean(o.fly), hop: true }; } // (hop: they aim for themselves, in deckHands)
  if (V.act === 'altar') return go('plug', ALTAR.x + ((mine % 5) - 2) * 1.2, ALTAR.z + ALTAR.d + (!real.length || V.t > D.lone ? 0.7 : 4));
  const lords = V.lords.filter((L) => !L.dead).map((L) => ({ L, i: slotOf(h, L.id) })).filter((q) => q.i >= 0);
  const pos = ({ i }) => [h.x[i], h.z[i], h.yaw[i]];
  const wide = (q) => (q.L.small ? 1.6 : 2.3);

  // The last deck's one big fight (finale.js): no puzzles, so they share it out. Every third goes for the Choir up on the ledges, every third for the Watchers, and the rest for
  // whichever of the three is up. Whatever's left, it's the crowd
  if (V.plain) {
    const of = (kind) => { const out = []; for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === kind) out.push(i); return out.sort((a, b) => far(p, h.x[a], h.z[a]) - far(p, h.x[b], h.z[b])); };
    const near = (r) => see(r);
    if (V.act === 'hold') {
      // (round the altar, facing out, and anything that comes near it)
      const a = ((mine + 0.5) / Math.max(1, bots.length)) * Math.PI * 1.4 - Math.PI * 0.7;
      const [x, z] = [ALTAR.x + Math.sin(a) * 4.6, ALTAR.z + ALTAR.d + Math.cos(a) * 3.4];
      let best = null;
      for (let i = 0; i < h.used; i++) {
        if (!h.on[i] || h.kind[i] !== KNEELER || h.state[i] === CLIMBING || h.y[i] < -0.5) continue;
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
    const first = up.length && (mine % 2 === 0 || bots.length < 3) ? 2 : (mine + 3) % 3;
    for (const k of [first, ...[0, 1, 2].filter((n) => n !== first)]) {
      const [list, job] = order[k];
      // (the crowd's right on top of you: that first)
      if (see(2.4).length > 2 * PACKED && k !== 2) break;
      if (list.length) return job(list[0]);
    }
  }

  // the crowd: the nearest
  let best = null;
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || h.kind[i] !== KNEELER || h.state[i] === CLIMBING || h.y[i] < -0.5) continue;
    const d = far(p, h.x[i], h.z[i]);
    if (!best || d < best.d) best = { d, i };
  }
  if (best) return { job: 'fight', at: [h.x[best.i], 0, h.z[best.i]], dogs: see(14) };
  const [x, z] = [((mine % 4) - 1.5) * 3, (o.z0 + o.z1) / 2 + 2];
  return go('wait', x, z);
}


// What its hands do about it, over what bot.js would: up and at the back of its head; at something big, from a bit further off than bot.js likes
// (getting across to what's floating off the sides, or over a ring: fivebot.js)
export function deckHands(world, p, job, input) {
  const made = hands(world, p, job, input);
  const V = world.dir.dk;
  if (!V?.f || !p.c.gun || V.act !== 'fight') return made;
  if (job?.fly) {
    const o = flight(p, job.fly);
    if (o.dir) { const [s, c] = [Math.sin(made.yaw ?? 0), Math.cos(made.yaw ?? 0)]; (made.f = -o.dir[0] * s - o.dir[1] * c), (made.s = o.dir[0] * c - o.dir[1] * s), (made.sprint = o.sprint), (made.jump = o.jump); }
    return made;
  }
  // (round whatever's in the way, it's all taller than they are; unless they're off to get somebody up: bot.js)
  const { m } = p;
  const o = (p.goes ??= { x: m.x, z: m.z, stuck: 0, off: 0 });
  const dt = 1 / 60;
  const friend = [...world.players.values()].some((q) => q !== p && q.c.down && Math.hypot(q.m.x - m.x, q.m.z - m.z) < 14 && Math.abs(q.m.y - m.y) < 1.5);
  if (!friend && job?.at) {
    const [x, y, z] = job.at;
    const far = Math.hypot(x - m.x, z - m.z);
    made.f = made.s = 0;
    if (far > 0.6) {
      const step = far > 2.5 || Math.abs(y - m.y) > 1 ? nextStep('go' + p.id, m.x, m.y, m.z, x, y, z, world.time) : null;
      const [a, b] = skirt(V, m, ...(step ? [step.x - m.x, step.z - m.z] : [x - m.x, z - m.z]), job.at);
      const l = Math.hypot(a, b) || 1;
      const [s, c] = [Math.sin(made.yaw ?? 0), Math.cos(made.yaw ?? 0)];
      (made.f = (-a * s - b * c) / l), (made.s = (a * c - b * s) / l), (made.jump = false);
      if (Math.hypot(m.x - o.x, m.z - o.z) > 0.25) (o.x = m.x), (o.z = m.z), (o.stuck = 0);
      else if ((o.stuck += dt) > 0.5) (made.jump = m.g || m.vy < 1), (made.s += o.stuck % 2 < 1 ? 0.8 : -0.8);
      made.sprint = Boolean(job.run || (far > 9 && !made.atk));
    }
  }
  if (m.g && jumpRing(V, m)) made.jump = !m.jh;
  // (knocked off it: back towards the middle, on the jets)
  if (!m.g && !(p.blown > 0) && Math.abs(m.x) > DECKS[0].x1 - 1.5 && Math.abs(m.x) < DECKS[0].x1 + 7) { if ((o.off += dt) > 0.4) (made.yaw = (Math.sign(m.x) * Math.PI) / 2), Object.assign(made, { f: 1, s: 0, sprint: true, atk: false, jump: o.off % 0.8 > 0.07 }); } else o.off = 0;
  return made;
}
function hands(world, p, job, input) {
  const made = { ...input };
  // (a gun: guns.js. Whatever's nearest, on foot or up and about, from where they are)
  if (p.c.gun) {
    const h = world.horde;
    const V = world.dir.dk;
    let best = null;
    const aim = V?.f && V.act === 'fight' ? target(world, V, p) : null;
    if (aim) best = aim;
    else if (V && !V.f && V.act !== 'in' && V.act !== 'on') for (let i = 0; i < h.used; i++) {
      if (!h.on[i] || h.state[i] === CLIMBING || h.y[i] < -0.5) continue;
      const L = V.lords.find((l) => l.id === h.id[i]);
      if (L && (!L.up || L.dead)) continue;
      const d = far(p, h.x[i], h.z[i]) + (L ? 4 : 0);
      if (d < 22 && (!best || d < best.d)) best = { d, i };
    }
    made.atk = false;
    if (!best) return made;
    const { i, d } = best;
    const want = Math.atan2(-(h.x[i] - p.m.x), -(h.z[i] - p.m.z));
    const off = wrap(want - input.yaw);
    // (going the way it was going, looking the way it's shooting)
    const [f, s] = [made.f ?? 0, made.s ?? 0];
    // (nobody's aim's perfect: it wanders, and they're a moment noticing anything new)
    const id = h.id[i];
    if (V.f && p.c.sawId !== id) (p.c.sawId = id), (p.c.sawAt = world.time);
    const skill = p.guest?.skill ?? 0.5; // (how good they are: guest.js)
    const wild = 1.5 - skill;
    const stray = V.f ? wild * (0.022 * Math.sin(world.time * 3.1 + p.id.length * 7 + id) + 0.012 * Math.sin(world.time * 7.7 + id * 3)) : 0;
    made.yaw = V.f ? want + stray : input.yaw + Math.max(-0.25, Math.min(0.25, off));
    const by = made.yaw - input.yaw;
    (made.f = f * Math.cos(by) - s * Math.sin(by)), (made.s = s * Math.cos(by) + f * Math.sin(by));
    made.pitch = Math.atan2((best.at?.[1] ?? h.y[i] + KINDS[h.kind[i]].height * 0.6) - p.m.y - 1.6, Math.max(1, d));
    made.atk = V.f ? V.t >= 0.5 && Math.abs(wrap(want - (p.m.yaw ?? 0))) < 0.12 && /* (the ones round you as you come to are yours first: gunfight.js ringed) */ world.time - p.c.sawAt > 0.6 - 0.5 * skill && /* (in bursts, if there's anybody real to leave some for: his, Dec 28) */ (![...world.players.values()].some((q) => !q.bot) || (world.time * 0.7 + mineOf(p)) % 1 < 0.4) : Math.abs(off) < 0.3;
    return made;
  }
  if (!job.hit) return made;
  const { m } = p;
  const want = Math.atan2(-(job.hit[0] - m.x), -(job.hit[1] - m.z));
  const near = Math.abs(wrap(want - input.yaw)) < 0.5;
  made.yaw = near ? want : input.yaw + Math.max(-0.2, Math.min(0.2, wrap(want - input.yaw)));
  const beat = Math.floor((world.time * 6 + (p.id.length % 3)) % 2) === 0;
  if (job.hop) {
    (made.f = made.s = 0), (made.jump = m.g ? beat : m.vy > 0);
    made.atk = near && m.y > 0.36 && beat;
  } else made.atk = near && beat;
  return made;
}
