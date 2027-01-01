// What Grace says about the bubbles in level 3's last fight, and about what Vurst does with them (the Groom, Dec 31: “There is an animation and grace commentary about Vurst eating a bubble and becoming shielded”; and “it's confusing as
// to what anyone is supposed to do”). The words are grace.js gulp1 to gulp6, and they're Claude's, NOT approved. Each only the first couple of goes: after that you know. No three.js.
import { LENGTHS } from './voice-lengths.js';

// One at a time: if she's still talking, it waits for her, and if there's something newer by then, or it's been too long, it's let go. True if she's said it, or she will
export function once(world, V, id) {
  const o = (world.dir.said5 ??= {});
  if ((o[id] ?? 0) >= 2) return false;
  if ((V.saidT ?? 0) > world.time) return (V.waiting = { id, till: V.saidT + 1.5 }), true;
  (o[id] = (o[id] ?? 0) + 1), (V.saidT = world.time + (LENGTHS[id] ?? 4) + 0.3), (V.waiting = null);
  world.events.push({ k: 'say', id, cut: 1 });
  return true;
}
const next = (world, V) => { const q = V.waiting; if (q && world.time >= V.saidT) (V.waiting = null), world.time < q.till && once(world, V, q.id); };
// Leave off being hurt for 4 s and it all comes back (decks.js): so she says so (the Groom, Jan 2: “Comments from Grace about regenerating health now, after a brief respite”). Once when somebody's nearly done for, and again when it's
// coming back to them; of anybody real, if there is anybody, and not over the top of anything else that's just been said
export function breathing(world, V) {
  next(world, V);
  const all = [...world.players.values()].filter((p) => !p.c.down), real = all.filter((p) => !p.bot);
  for (const p of real.length ? real : all) {
    const k = p.c.hp / p.c.maxHp;
    if (k < 0.4) { p.gasp = 1; if (!V.gasped && V.legT > 3 && once(world, V, 'breath1')) V.gasped = 1; }
    else if (p.gasp && world.time >= p.c.recoverAt && k > 0.55) { p.gasp = 0; if (!V.better && once(world, V, 'breath2')) V.better = 1; }
  }
}
// The hill (concert.js has what it is): what she says about it, as each of them comes to matter (the Groom, Jan 2: “create explainer dialogue from grace”). choir1 to choir8 in grace.js
export function explain(world, V, dt, on) {
  const K = V.con, L = V.boss?.what === 'ghrill' && !V.boss.dead ? V.boss : null;
  if (!K || !L || ['come', 'dying'].includes(L.do)) return;
  const say = (key, id) => { if (!V[key] && once(world, V, id)) V[key] = 1; };
  const alone = world.players.size < 2;
  if (V.legT > 6.5) say('ch1', 'choir1');
  // (somebody's shooting at one that isn't singing; or it's been a while, and they're all still there)
  if (V.ch1 && K.up && ((V.wasted ?? 0) > 5 || (V.legT > 13 && K.round === 0))) say('ch2', 'choir2');
  // (nobody by the magnet, for a bit)
  V.off_ = on ? 0 : (V.off_ ?? 0) + dt;
  if (V.off_ > 2.5 && !V.stuck && K.up) say('ch3', alone ? 'choir8' : 'choir3');
  if (V.stuck && K.up && V.ch1) say('ch4', 'choir4');
  if (!K.up && L.do === 'stun') say('ch5' + K.round, 'choir5');
  if (K.round > 0 && K.round < 2 && K.up) say('ch6', 'choir6');
  if (K.round === 2 && K.up) say('ch7', 'choir7');
}
