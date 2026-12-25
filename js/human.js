// What makes a bot teammate (js/bot.js BotTeam) look like somebody playing: the eyes and hands between its brain and the game.
// The brain knows what to do; this is how long a person takes to notice, how they turn, and what their thumbs do about it.
//   watch() what they've noticed: what's in front of them after a moment, what's behind them only once it's close (or bites)
//   sees()  the ones they have, out of a list
//   hands() the brain's input as a person would make it: they look a bit late and a bit off, on keys or a stick, click unevenly,
//           and with nothing to do they look about, shuffle and hop
// Everybody's a bit different (WHO), and the same every time for the same bot, so tests can be played again.
// Test-Bots on their own (?bot=1, scripts/test-skilled.mjs) don't have this: they're meant to never miss. scripts/test-human.mjs checks it.
import { PACKED } from './horde.js';
import { clearLine } from './geo.js';

const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// quick: how fast they notice and turn (1's ordinary). fidget: how much they mess about while they wait. stick: on a phone.
// (Claude's guesses at who's like what)
const WHO = {
  groom: { quick: 1, fidget: 0.6 },
  bestman: { quick: 1.1, fidget: 0.8 },
  maid: { quick: 1.1, fidget: 0.4, stick: true },
  dj: { quick: 0.95, fidget: 1, stick: true },
  crasher: { quick: 1, fidget: 1 },
  ring: { quick: 1.1, fidget: 1 },
  flower: { quick: 0.95, fidget: 0.8, stick: true },
  ex: { quick: 1.15, fidget: 0.4 },
  manager: { quick: 0.9, fidget: 0.2 },
  photo: { quick: 0.95, fidget: 0.6, stick: true },
};
const PLAIN = { quick: 0.95, fidget: 0.5 };
export const EYES = {
  fov: 1.2, // rad either side of where they're looking
  far: 0.18, // s to notice something in front of them, and as much again by luck
  behind: 3.2, // m: this close behind them, they hear it
  forget: 1.5, // s after it's gone
};
export const HANDS = {
  turn: 9, // rad/s at most
  spring: 15, // how hard they pull the view round to what they want (rad/s² for each rad), and
  damp: 5.6, // how much they hold it back: under 2√spring, so a big turn goes a little past
  off: 0.05, // rad: how far off they're aiming, about
  leash: 0.4, // m they shuffle about while waiting
};

export class Human {
  constructor(seed = 1, char = '') {
    this.s = (seed * 7919 + 13) % 2147483647;
    for (let n = 0; n < 5; n++) this.rnd();
    Object.assign(this, PLAIN, WHO[char] ?? { stick: seed % 2 === 0 });
    this.quick *= 0.93 + this.rnd() * 0.14;
    this.late = 0.2 + this.rnd() * 1.8; // s after "off we go" that they do
    this.t = 0;
    this.known = new Map(); // a hotdog's id → { at: when they've noticed it by (Infinity: not yet), seen }
    this.yaw = null;
    this.vel = 0; // rad/s they're turning
    this.pitch = 0;
    this.off = 0; // rad off, now, and where that's drifting to
    this.offTo = 0;
    this.offT = 0;
    this.keys = [0, 0];
    this.keyT = 0;
    this.drift = 0; // rad·s to one side of where they're going
    this.click = { on: false, t: 0, n: 0 };
    this.wantT = 0;
    this.idle = 0;
    this.act = null; // while there's nothing to do: { yaw, pitch, t, f, s }
    this.glance = null;
    this.hopT = 0;
    this.mash = { on: false, t: 0 };
  }

  rnd() {
    return ((this.s = (this.s * 16807) % 2147483647) % 100000) / 100000;
  }

  // Every hotdog there is (packed), each step
  watch(horde, me, hp, dt) {
    this.t += dt;
    const bit = hp < (this.hp ?? hp);
    this.hp = hp;
    const yaw = this.yaw ?? me.yaw ?? 0;
    for (let n = 0; n < horde.length; n += PACKED) {
      const dx = horde[n + 2] / 100 - me.x;
      const dz = horde[n + 3] / 100 - me.z;
      const dist = Math.hypot(dx, dz);
      let k = this.known.get(horde[n]);
      if (!k) this.known.set(horde[n], (k = { at: Infinity, seen: 0 }));
      k.seen = this.t;
      const front = Math.abs(wrap(Math.atan2(-dx, -dz) - yaw)) < EYES.fov;
      if (k.at === Infinity && (front || dist < EYES.behind)) k.at = this.t + ((front ? EYES.far : EYES.far * 1.5) * (1 + this.rnd())) / this.quick;
      if (bit && dist < 3) k.at = Math.min(k.at, this.t + 0.15); // (that hurt: what was that?)
    }
    if (this.known.size > horde.length / PACKED + 20) for (const [id, k] of this.known) if (this.t - k.seen > EYES.forget) this.known.delete(id);
  }

  // Out of these, the ones they know about
  sees(dogs) {
    const out = [];
    for (let n = 0; n < dogs.length; n += PACKED) if (this.t >= (this.known.get(dogs[n])?.at ?? Infinity)) for (let j = 0; j < PACKED; j++) out.push(dogs[n + j]);
    return out;
  }

  // v: { me, team, id, exact (a throw: it goes only once they're looking just where it should), careful (somewhere to stand just so),
  //      heavy (it's holding the button in), calm (nothing's happening), held }
  hands(want, v, dt) {
    const { me } = v;
    if (this.yaw === null) this.yaw = wrap(want.yaw);
    const out = { ...want };
    if (v.held) return this.wriggle(out, dt);

    const going = Boolean(want.f || want.s);
    const busy = going || want.atk || want.use || want.jump || v.exact || v.careful || !v.calm;
    this.idle = busy ? 0 : this.idle + dt;
    if (busy) this.act = null;
    // (which way they're off to, whichever way they're looking)
    const heading = going ? want.yaw - Math.atan2(want.s, want.f) : 0;
    let look = want.yaw;
    let pitch = want.pitch;

    // nothing to do: look about
    if (!busy && this.idle > 0.4) {
      const a = this.fiddle(v, dt);
      look = a.yaw;
      pitch = a.pitch;
    } else if (going && v.calm && !want.atk && !v.exact) {
      // on the way somewhere, with nothing about: a look at whoever's beside them, or up at something
      if (this.glance) {
        look += this.glance.by;
        pitch = this.glance.pitch;
        if ((this.glance.t -= dt) <= 0) this.glance = null;
      } else if (this.rnd() < dt * 0.22) this.glance = { by: (this.rnd() < 0.5 ? -1 : 1) * (0.35 + this.rnd() * 0.7), pitch: (this.rnd() - 0.4) * 0.35, t: 0.35 + this.rnd() * 0.6 };
    } else this.glance = null;
    // (you can't sprint backwards: to run from something, turn round and run)
    if (going && want.sprint && !want.atk && !v.exact && Math.abs(wrap(heading - want.yaw)) > 0.8) look = heading;
    // (and on keys, straight ahead's the only way that's quite where you mean: so look where you're going, unless you're swinging)
    else if (going && !this.stick && this.wantT <= 0 && !want.atk && !v.exact && !this.glance) look = heading;

    // their view: round to it like a hand on a mouse, a bit off, and more so in a hurry
    if ((this.offT -= dt) <= 0) {
      this.offT = 0.25 + this.rnd() * 0.6;
      this.offTo = ((this.rnd() + this.rnd() - 1) * HANDS.off * 2) / this.quick;
    }
    this.off += (this.offTo - this.off) * Math.min(1, dt * 5);
    const diff = wrap(look + (v.exact ? 0 : this.off) - this.yaw);
    const k = this.quick * (v.exact || want.atk ? 3.6 : !v.calm ? 2.6 : busy ? 1.6 : 0.75);
    this.vel += (diff * HANDS.spring * k * k - this.vel * HANDS.damp * k) * dt;
    this.vel = clamp(this.vel, -HANDS.turn * this.quick, HANDS.turn * this.quick);
    // (it never comes to rest quite, but nor does it tremble)
    this.yaw = wrap(this.yaw + this.vel * dt);
    this.pitch += (pitch + (v.exact ? 0 : this.off * 0.3) - this.pitch) * Math.min(1, dt * (v.exact || want.atk ? 14 : busy ? 8 : 4));
    out.yaw = this.yaw;
    out.pitch = clamp(this.pitch, -1.5, 1.5);
    const aimed = Math.abs(wrap(want.yaw - this.yaw));

    // their feet
    if (going) [out.f, out.s] = this.feet(heading, v.exact || v.careful, dt);
    else {
      this.keyT = 0;
      this.keys = [0, 0];
      const to = this.act?.go?.(me) ?? null;
      if (to !== null) [out.f, out.s] = this.feet(to, true, dt);
      if (this.act?.hop) (out.jump = true), (this.act.hop = false);
    }
    // (you can only sprint forwards, and not while you're swinging: Game.sampleInput)
    out.sprint = Boolean(want.sprint) && out.f > 0 && !want.atk;

    // and their finger
    if (v.exact) out.atk = want.atk && aimed < 0.09 && Math.abs(want.pitch - this.pitch) < 0.08;
    else if (v.heavy) out.atk = want.atk;
    else out.atk = this.tap(want.atk && aimed < 0.7, dt);
    if (!out.atk && !v.heavy) out.aim = false;
    return out;
  }

  // Which keys (or which way on the stick) for a way to go
  feet(heading, exact, dt) {
    const a = wrap(this.yaw - heading); // (to the right's positive)
    if (this.stick || exact) return [Math.cos(a), Math.sin(a)];
    // (eight ways, for as long as a finger takes; and as they drift off to one side, a tap the other way to straighten up)
    const ease = (e) => clamp(e * 7, -0.5, 0.5);
    if (this.keyT > 0) this.keyT -= dt;
    const [f, s] = this.keys;
    const off = f || s ? wrap(a - Math.atan2(s, f)) : 9;
    if (off !== 9) this.drift = clamp(this.drift + off * dt, -0.15, 0.15);
    if (off === 9 || Math.abs(off) > 1.2 || (this.keyT <= 0 && Math.abs(off + ease(this.drift)) > 0.45)) {
      if (off === 9) this.drift = 0;
      const e = Math.round((a + ease(this.drift)) / (Math.PI / 4)) * (Math.PI / 4);
      this.keys = [Math.round(Math.cos(e)), Math.round(Math.sin(e))];
      this.keyT = 0.07 + this.rnd() * 0.08;
    }
    return this.keys;
  }

  // Clicking: four to six a second, never quite even, with a breath now and then
  tap(want, dt) {
    const c = this.click;
    this.wantT = want ? 0.18 : this.wantT - dt;
    c.t -= dt;
    if (c.on) {
      if (c.t > 0) return true;
      c.on = false;
      c.t = (0.07 + this.rnd() * 0.09) / this.quick;
      if (--c.n <= 0) {
        c.n = 4 + Math.floor(this.rnd() * 7);
        c.t += 0.12 + this.rnd() * 0.25;
      }
      return false;
    }
    if (this.wantT <= 0 || c.t > 0) return false;
    c.on = true;
    c.t = 0.05 + this.rnd() * 0.05;
    return true;
  }

  // Something's got hold of them: E, as fast as they can
  wriggle(out, dt) {
    const m = this.mash;
    if ((m.t -= dt) <= 0) (m.on = !m.on), (m.t = 0.045 + this.rnd() * 0.05);
    out.use = m.on;
    out.yaw = this.yaw = wrap(this.yaw + Math.sin(this.t * 9) * dt * 1.5);
    out.pitch = this.pitch;
    return out;
  }

  // Waiting about: look at somebody, or round the room, or shuffle, or hop
  fiddle({ me, team = [], id }, dt) {
    const a = this.act;
    if (a && (a.t -= dt) > 0) {
      // (they're watching somebody: follow them)
      const o = a.who && team.find((t) => t.id === a.who);
      if (o && Math.hypot(o.x - me.x, o.z - me.z) > 0.6) a.yaw = Math.atan2(me.x - o.x, me.z - o.z);
      return a;
    }
    this.home ??= { x: me.x, z: me.z };
    if (Math.hypot(me.x - this.home.x, me.z - this.home.z) > 2) this.home = { x: me.x, z: me.z };
    const r = this.rnd();
    const near = team.filter((t) => t.id !== id && !t.down && Math.abs(t.y - me.y) < 2 && Math.hypot(t.x - me.x, t.z - me.z) < 9 && clearLine(me.x, me.y + 1.5, me.z, t.x, t.y + 1.5, t.z));
    const act = (this.act = { yaw: this.yaw, pitch: (this.rnd() - 0.55) * 0.3, t: 0.8 + this.rnd() * 2.6 / (0.5 + this.fidget) });
    if (r < 0.4 && near.length) {
      act.who = near[Math.floor(this.rnd() * near.length)].id;
      act.pitch = -0.05;
    } else if (r < 0.7) act.yaw = wrap(this.yaw + (this.rnd() - 0.5) * 2.8);
    else if (r < 0.7 + 0.18 * this.fidget) {
      const [x, z] = [this.home.x + (this.rnd() - 0.5) * 2 * HANDS.leash * 0.7, this.home.z + (this.rnd() - 0.5) * 2 * HANDS.leash * 0.7];
      act.t = 0.8;
      act.go = (m) => (Math.hypot(m.x - x, m.z - z) < 0.12 ? null : Math.atan2(m.x - x, m.z - z));
    } else if (r < 0.7 + 0.24 * this.fidget) (act.hop = true), (act.t = 0.7);
    return act;
  }
}

// Somebody's down: whoever's nearest goes (two of them, with five or more about), and the rest cover them. If they're still
// down after PATIENCE, anybody. People count as nobody: they may be busy, or not have seen.
// team: BotTeam's (where: the same for those who can get at each other); ids: the bots; was: what this gave last time (`now`).
// → leave: bot id → Set of who they leave to somebody else
const PATIENCE = 6; // s
export function whoHelps(team, ids, was = new Map(), dt = 0) {
  const up = team.filter((t) => ids.has(t.id) && !t.down);
  const leave = new Map(up.map((t) => [t.id, new Set()]));
  const now = new Map();
  for (const d of team) {
    if (!d.down) continue;
    const old = was.get(d.id);
    const t = (old?.t ?? 0) + dt;
    // (whoever's already on their way has a head start, so two don't swap over for ever)
    const gap = (o) => Math.hypot(o.x - d.x, o.z - d.z) + Math.abs(o.y - d.y) * 3 - (old?.go.includes(o.id) ? 2 : 0);
    const go = up.filter((o) => o.where === d.where).sort((a, b) => gap(a) - gap(b)).slice(0, up.length > 4 ? 2 : 1).map((o) => o.id);
    now.set(d.id, { go, t });
    if (t < PATIENCE) for (const o of up) if (!go.includes(o.id)) leave.get(o.id).add(d.id);
  }
  return { leave, now };
}
