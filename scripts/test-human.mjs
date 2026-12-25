// Do bot teammates (js/bot.js BotTeam) look like people playing? js/human.js. How well they do it is test-bots-only.mjs, test-bride.mjs
// and test-mixed.mjs; this is whether they notice, turn, click, wait and help like somebody with hands. node scripts/test-human.mjs
import assert from 'node:assert/strict';
import { BotTeam } from '../js/bot.js';
import { PACKED } from '../js/horde.js';
import { EYES, HANDS, Human, whoHelps } from '../js/human.js';
import { LAB } from '../js/level2.js';
import { createWorld, tickWorld } from '../js/sim.js';

const DT = 1 / 60;
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const dog = (id, x, z) => [id, 0, x * 100, z * 100, 0, 0, 0];

// Noticing: in front after a moment, behind only when it's close, or it bites
{
  const when = (x, z, hp = () => 100) => {
    const h = new Human(3, 'groom');
    h.yaw = 0; // (looking along -z)
    for (let t = 0; t < 4; t += DT) {
      h.watch(dog(1, x, z), { x: 0, z: 0 }, hp(t), DT);
      if (h.sees(dog(1, x, z)).length === PACKED) return t;
    }
    return Infinity;
  };
  const front = when(0, -8);
  assert(front > 0.12 && front < 0.6, `in front: ${front}`);
  assert.equal(when(0, 8), Infinity, 'behind, and a way off');
  assert(when(0, EYES.behind - 0.5) < 1, 'right behind');
  const bitten = when(0.1, 2.9, (t) => (t < 1 ? 100 : 90));
  assert(bitten < 1.4, `that hurt: ${bitten}`);
  console.log(`they see one in front after ${front.toFixed(2)} s, and one well behind them not at all`);
}

// Feet: whichever way they're looking, they go the way they meant to; keys are eight ways
{
  for (const char of ['groom', 'maid']) for (let k = 0; k < 24; k++) {
    const h = new Human(k + 1, char);
    h.yaw = k;
    const to = k * 0.7;
    const [f, s] = h.feet(to, false, DT);
    const went = h.yaw - Math.atan2(s, f);
    assert(Math.abs(wrap(went - to)) < Math.PI / 8 + 1e-6, `${char} ${k}`);
    if (!h.stick) assert([f, s].every((v) => [-1, 0, 1].includes(v)), 'a key’s down or it isn’t');
  }
}

// Getting somebody up: one goes, two with five or more, only who can get there, and anybody if it's taking too long
{
  const at = (id, x, down = false, where = 0) => ({ id, x, y: 0, z: 0, down, where });
  const go = (team, was, dt) => whoHelps(team, new Map(team.filter((t) => t.id !== 'you').map((t) => [t.id, 1])), was, dt);
  const team = [at('you', 0, true), at('a', 3), at('b', 5), at('c', 9)];
  let o = go(team);
  assert.deepEqual(o.now.get('you').go, ['a']);
  assert(!o.leave.get('a').size && o.leave.get('b').has('you') && o.leave.get('c').has('you'));
  o = go([team[0], at('a', 4.2), at('b', 3.6), team[3]], o.now, DT);
  assert.deepEqual(o.now.get('you').go, ['a'], 'they don’t swap over half way');
  assert.deepEqual(go([team[0], at('a', 3, false, 1), at('b', 5), at('c', 9)]).now.get('you').go, ['b'], 'not through the glass');
  assert.equal(go([...team, at('d', 10), at('e', 11)]).now.get('you').go.length, 2);
  for (let t = 0; t < 7; t += DT) o = go(team, o.now, DT);
  assert(!o.leave.get('c').size, 'nobody’s left lying there');
}

// A whole team: waiting in the train, and through the first fights
const play = (secs, seed = 5) => {
  const roster = {};
  const w = createWorld({ map: LAB, seed });
  const bots = new BotTeam({ world: w, observer: true, isHost: true, myId: null, roster: () => roster });
  for (const c of ['groom', 'bestman', 'maid', 'dj', 'caterer', 'photo']) bots.add(c);
  const all = [...w.players.values()].map((p) => ({ p, x: p.m.x, z: p.m.z, yaw: p.m.yaw, looked: 0, far: 0, left: 0, v: 0, turn: 0, flips: 0, sign: 0, atk: false, at: 0, gaps: [] }));
  let t = 0;
  for (let k = 0; t < secs; t += DT, k++) {
    bots.step(DT);
    if (k % 2) tickWorld(w, DT * 2);
    for (const o of all) {
      const { m, c } = o.p;
      const d = wrap(m.yaw - o.yaw);
      o.yaw = m.yaw;
      if (k) o.turn = Math.max(o.turn, Math.abs(d) / DT);
      const far = Math.hypot(m.x - o.x, m.z - o.z);
      if (t < 19) (o.looked += Math.abs(d)), (o.far = Math.max(o.far, far));
      if (!o.left && t > 19 && far > 1.5) o.left = t;
      if (Math.abs(d) / DT > 0.6) {
        if (o.sign && Math.sign(d) !== o.sign) o.flips++;
        o.sign = Math.sign(d);
      }
      if (c.atk && !o.atk) {
        if (t - o.at < 0.8) o.gaps.push(t - o.at);
        o.at = t;
      }
      o.atk = c.atk;
    }
  }
  return { all, t };
};
const { all, t } = play(200);
const spread = (list) => {
  const mean = list.reduce((a, b) => a + b, 0) / list.length;
  return [mean, Math.sqrt(list.reduce((a, b) => a + (b - mean) ** 2, 0) / list.length) / mean];
};
for (const o of all) {
  console.log(`  ${o.p.c.role ?? o.p.id}: waiting, turned ${o.looked.toFixed(1)} rad and moved ${o.far.toFixed(2)} m; off at ${o.left.toFixed(1)} s; turns at up to ${o.turn.toFixed(1)} rad/s, back and forth ${(o.flips / t).toFixed(2)} a second`);
  assert(o.looked > 2, 'they look about while they wait');
  assert(o.far < 0.9, 'and stay where they are');
  assert(o.turn < HANDS.turn * 1.4, 'no snapping round');
  assert(o.flips / t < 2, 'no trembling');
}
const [mean, cv] = spread(all.flatMap((o) => o.gaps));
assert(mean > 0.13 && mean < 0.4 && cv > 0.2, `they click like a finger, not a clock: ${mean}, ${cv}`);
const off = all.map((o) => o.left).sort((a, b) => a - b);
assert(off[0] >= 19.5 && off.at(-1) - off[0] > 0.6, `they don’t set off on one beat: ${off.map((n) => n.toFixed(1))}`);
console.log(`  all of them: a click every ${mean.toFixed(2)} s, give or take ${(cv * 100).toFixed(0)}%`);
console.log('ok');
