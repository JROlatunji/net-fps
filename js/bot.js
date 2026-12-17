// The test bot (page URL ?bot=1, and scripts/test-sim.mjs), for automated
// play-throughs only: bots never carry a fight at the party. It plays the way
// a person does, by producing the same input a keyboard and mouse would (see
// Game.sampleInput), from what the player can see in the snapshot.
//
// What it does: follows the pathfinding grid (nav.js) to the objective the
// director shows (d:0 goal); holds E where the objective wants it; fights
// whatever is close (lights, heavies into a crowd, pushes when swarmed,
// blocks wind-ups); mashes E when grabbed; steps out of hazards; shoots an
// aiming sniper with the cork gun; refills at crates; uses Liquid Courage at
// a peak and I Do when swamped or next to the boss.

import { BOTTLE, CORK_GUN } from './combat.js';
import { CRATES, PICKS } from './level1.js';
import { BOSS, CLIMBING, PACKED, SHIELD, SNIPER, STAGGERED, WINDING } from './horde.js';
import { nextStep } from './nav.js';
import { clearLine } from './geo.js';

const TURN = 8; // rad/s it can turn
const MAX_PITCH = Math.PI / 2 - 0.01;
const HZ_R = { 1: true, 2: true, 4: true }; // hazards to step out of (clouds, fire, the torch's circle)

export class Bot {
  // opts (the weapon-and-route test): pick (1 the confetti cannon, 2 the
  // bouquet: take it in a safe room), route (waypoints to follow on the
  // block before the breaker: level1.js ROUTES)
  constructor(opts = {}) {
    this.pick = opts.pick ?? 0;
    this.routeAll = opts.route?.length ? opts.route : null;
    this.route = this.routeAll ? [...this.routeAll] : null;
    this.yaw = 0;
    this.pitch = 0;
    this.sw = 0; // swap counter, as the keyboard's
    this.cg = 0; // Liquid Courage counter
    this.q = 0; // I Do counter
    this.sk = 0; // skip counter
    this.tap = 0;
    this.holdHeavy = 0;
    this.mash = 0;
    this.time = 0;
    this.stuckT = 0;
    this.last = null;
    this.ferryPressed = 0;
  }

  // v: { me (movement), c (combat c:<id>), horde (packed h:0), d (director d:0), crates (used flags), id }
  input(v, dt) {
    const { me, c, d } = v;
    const horde = v.horde ?? [];
    this.time += dt;
    const out = { f: 0, s: 0, yaw: this.yaw, pitch: this.pitch, sprint: false, aim: false, jump: false, dt, atk: false, blk: false, sw: this.sw, use: false, cg: this.cg, q: this.q, sk: this.sk };
    if (!me || !c || c.down || !d) return out;
    if (c.held) {
      // mash E to get free
      this.mash = (this.mash + 1) % 4;
      out.use = this.mash < 2;
      return out;
    }

    // the hotdogs: the nearest on this level (in sight), how many crowd round
    let near = null;
    let nearD = Infinity;
    let close = 0;
    let front = 0;
    let crowd = 0;
    let winding = false;
    let boss = null;
    let sniper = null;
    let shield = false; // a Shieldbearer with its shield up, close in front: push it
    const fx = -Math.sin(this.yaw);
    const fz = -Math.cos(this.yaw);
    // the cart (when hotdogs can hurt it): defend it
    const cart = d.cart && d.cart[5] ? { x: d.cart[0] / 100, z: d.cart[2] / 100 } : null;
    let biter = null;
    let biterD = Infinity;
    // for a picked prop: the crowd in blasting range (confetti), the nearest
    // in a clear line further off (the bouquet)
    let blastN = 0;
    let blastX = 0;
    let blastZ = 0;
    let line = null;
    for (let n = 0; n < horde.length; n += PACKED) {
      const kind = horde[n + 1];
      const x = horde[n + 2] / 100;
      const z = horde[n + 3] / 100;
      const y = horde[n + 4] / 100;
      const state = horde[n + 6];
      if (kind === 10 || state === CLIMBING) continue; // (dummies; still climbing out)
      const dx = x - me.x;
      const dz = z - me.z;
      const dist = Math.hypot(dx, dz);
      if (kind === BOSS) boss = { x, y, z, d: dist, winding: state === WINDING };
      if (kind === SNIPER && (v.d.lz ?? []).some(([hid, pid]) => hid === horde[n] && pid === v.id)) sniper = { x, y, z, d: dist };
      if (Math.abs(y - me.y) > 1.3) continue;
      if (cart && Math.hypot(x - cart.x, z - cart.z) < 2.4 && dist < biterD) {
        biterD = dist;
        biter = { x, y, z, d: dist, kind };
      }
      if (dist < 8) crowd++;
      if (dist < 6.5) {
        blastN++;
        blastX += x;
        blastZ += z;
      }
      if (dist > 1.8 && dist < 15 && (!line || dist < line.d) && clearLine(me.x, me.y + 1.2, me.z, x, y + 1, z)) line = { x, y, z, d: dist };
      if (dist < nearD && (dist < 3 || clearLine(me.x, me.y + 1.2, me.z, x, y + 1, z))) {
        nearD = dist;
        near = { x, y, z, d: dist, kind };
      }
      if (dist < 2.6) close++;
      if (dist < 2.6 && (dx * fx + dz * fz) / (dist || 1) > 0.5) front++;
      if (dist < 2.6 && state === WINDING) winding = true;
      if (kind === SHIELD && dist < 2.4 && state !== STAGGERED) shield = true;
    }

    // Liquid Courage at a crowd; I Do when swamped, or with the boss close
    if (c.cgSec !== d.sec && c.cg === 0 && (crowd >= 10 || (boss && boss.d < 8))) {
      this.cg++;
      out.cg = this.cg;
    }
    if (!c.ido && (crowd >= 18 || (c.hp < 50 && close >= 4) || (boss && boss.d < 9 && d.boss && d.boss[0] < 4000))) {
      this.q++;
      out.q = this.q;
    }

    // a sniper aiming at me: the cork gun; or a picked prop when it pays
    const alt = c.alt ?? 0;
    const wantCork = alt === 0 && sniper && c.corks > 0;
    let prop = null;
    if (alt === 1 && c.pops > 0 && blastN >= 4) prop = { x: blastX / blastN, y: me.y, z: blastZ / blastN };
    if (alt === 2 && !c.bq && line && !(near && nearD < 1.4)) prop = line;
    const wantSecond = wantCork || Boolean(prop);
    // (one press per swap: the snapshot can lag a tick behind the press)
    if (c.act === 0 && c.sw === 0 && this.time - (this.swT ?? -9) > 0.45 && ((wantSecond && c.w === BOTTLE) || (!wantSecond && c.w === CORK_GUN))) {
      this.sw++;
      this.swT = this.time;
    }
    out.sw = this.sw;

    // the objective: where to go, and whether to hold E there
    let goal = d.goal ? { x: d.goal[0], y: d.goal[1], z: d.goal[2] } : null;
    // the test's route: waypoints before the objective, on the block
    if (this.routeAll) {
      if (d.sf && d.rm === 1) this.route = this.routeAll.slice(1); // (from the apartment after a wipe: straight up the stairs)
      else if (d.st !== 'block' && d.st !== 'walkup' && d.st !== 'intro' && d.st !== 'start') this.route = [];
      while (this.route.length && Math.hypot(this.route[0].x - me.x, this.route[0].z - me.z) < 1.6 && Math.abs(this.route[0].y - me.y) < 1.6) this.route.shift();
      if (this.route.length && (d.st === 'block' || (d.sf && d.rm === 1))) goal = this.route[0];
    }
    // the test's pick: one of the props by the cooler, E to take it
    let pickAt = null;
    if (this.pick && alt !== this.pick) {
      pickAt = PICKS.find((k) => k.alt === this.pick && Math.hypot(k.x - me.x, k.z - me.z) < 15 && Math.abs(k.y - me.y) < 1.5) ?? null;
      if (pickAt) {
        goal = { x: pickAt.x, y: pickAt.y, z: pickAt.z };
        if (Math.hypot(pickAt.x - me.x, pickAt.z - me.z) < 0.9) out.use = (Math.floor(this.time * 10) & 1) === 0;
      }
    }
    const atGoal = goal && Math.hypot(goal.x - me.x, goal.z - me.z) < 0.9 && Math.abs(goal.y - me.y) < 1.2;
    if (d.hold && atGoal && !pickAt) {
      if (d.st === 'ferry') {
        // one press starts the cook
        this.ferryPressed = (this.ferryPressed + 1) % 20;
        out.use = this.ferryPressed < 3;
      } else {
        out.use = true;
      }
    }
    // a cork crate close by, when out of corks
    const crateI = c.corks < 2 ? CRATES.findIndex((k, i) => !v.crates?.[i] && Math.hypot(k.x - me.x, k.z - me.z) < 1.6 && Math.abs(k.y - me.y) < 1.4) : -1;
    if (crateI >= 0 && !out.use) out.use = (Math.floor(this.time * 10) & 1) === 0;

    // standing in a hazard: step out of it
    let flee = null;
    const hz = d.hz ?? [];
    for (let n = 0; n < hz.length; n += 7) {
      if (!HZ_R[hz[n]]) continue;
      const x = hz[n + 1] / 100;
      const z = hz[n + 3] / 100;
      const r = hz[n + 4] / 100 + 0.8;
      const dist = Math.hypot(me.x - x, me.z - z);
      if (dist < r) flee = { x: me.x + ((me.x - x) / (dist || 1)) * 4, z: me.z + ((me.z - z) / (dist || 1)) * 4 };
    }

    // what to look at: an aiming sniper, a close hotdog, the boss, else where it's going
    let look = null;
    let moveTo = null;
    if (flee) moveTo = flee;
    else if (d.st === 'boss' && boss) moveTo = boss.d > 2.6 ? this.path('boss', me, boss) : null;
    else if (biter && biterD > 2.2 && !(near && nearD < 1.6)) moveTo = this.path('biter', me, biter);
    else if (!(near && nearD < 2.4 && !(d.hold && atGoal)) || this.pressOn > 0) moveTo = goal && !atGoal ? this.path('goal', me, goal) : null;
    // fighting in one spot too long on the way somewhere: press on for a bit
    this.fightT = near && nearD < 2.4 && goal && !atGoal ? (this.fightT ?? 0) + dt : 0;
    if (this.fightT > 10) this.pressOn = 3;
    this.pressOn = Math.max(0, (this.pressOn ?? 0) - dt);
    if (wantCork && c.w === CORK_GUN) look = sniper;
    else if (prop && c.w === CORK_GUN) look = prop;
    else if (near && nearD < 4) look = near;
    else if (boss && boss.d < 6) look = boss;
    else if (moveTo) look = moveTo;

    if (look) {
      const wantYaw = Math.atan2(-(look.x - me.x), -(look.z - me.z));
      const diff = Math.atan2(Math.sin(wantYaw - this.yaw), Math.cos(wantYaw - this.yaw));
      this.yaw += Math.max(-TURN * dt, Math.min(TURN * dt, diff));
    }
    const lookDiff = look ? Math.abs(Math.atan2(Math.sin(Math.atan2(-(look.x - me.x), -(look.z - me.z)) - this.yaw), Math.cos(Math.atan2(-(look.x - me.x), -(look.z - me.z)) - this.yaw))) : 0;
    const wantPitch = look && c.w === CORK_GUN ? Math.atan2((look.y ?? me.y) + 1.0 - (me.y + 1.6), Math.max(0.5, Math.hypot(look.x - me.x, look.z - me.z))) : -0.05;
    this.pitch = Math.max(-MAX_PITCH, Math.min(MAX_PITCH, this.pitch + (wantPitch - this.pitch) * Math.min(1, dt * 8)));
    out.yaw = this.yaw;
    out.pitch = this.pitch;

    // move toward moveTo (in the frame of where it's looking: strafe as needed)
    if (moveTo) {
      const dx = moveTo.x - me.x;
      const dz = moveTo.z - me.z;
      const len = Math.hypot(dx, dz) || 1;
      const sin = Math.sin(this.yaw);
      const cos = Math.cos(this.yaw);
      // forward = (-sin, -cos), right = (cos, -sin)
      out.f = (dx * -sin + dz * -cos) / len;
      out.s = (dx * cos + dz * -sin) / len;
      out.sprint = !near || nearD > 6;
      if (moveTo.climb) out.jump = true;
    }

    // stuck (pushing into something for a second): jump
    if (this.last && (out.f || out.s) && Math.hypot(me.x - this.last.x, me.z - this.last.z) < 0.02) this.stuckT += dt;
    else this.stuckT = 0;
    if (this.stuckT > 0.6) {
      out.jump = true;
      if (this.stuckT > 1.5) out.s = Math.sin(this.time * 2) > 0 ? 1 : -1;
    }
    this.last = { x: me.x, z: me.z };

    if (c.w === CORK_GUN) {
      const aimed = lookDiff < (alt === 1 ? 0.4 : 0.1);
      out.atk = (wantCork || Boolean(prop)) && aimed && c.act === 0 && (Math.floor(this.time * 10) & 1) === 0;
      return out;
    }
    // melee
    const target = near && nearD < 2.6 ? near : boss && boss.d < 3.6 ? boss : null;
    if (!target) return out;
    if (boss && boss.winding && boss.d < 4.2 && c.st >= 15 && (c.act === 0 || c.act === 2)) {
      out.blk = true; // (the ladle's coming)
    } else if ((close >= 4 || shield) && c.st >= 25 && c.act === 0) {
      out.blk = true;
      this.tap = this.tap ? this.tap - 1 : 2;
      out.atk = this.tap > 0;
    } else if (front >= 3 || this.holdHeavy > 0 || target === boss) {
      this.holdHeavy = c.act === 2 ? 0 : this.holdHeavy > 0 ? this.holdHeavy - 1 : 50;
      out.atk = this.holdHeavy > 0;
    } else if (winding && c.act === 0 && c.st > 40) {
      out.blk = true;
    } else {
      this.tap = (this.tap + 1) % 8;
      out.atk = this.tap < 3;
    }
    out.aim = out.blk || out.atk;
    return out;
  }

  // the next point along the pathfinding grid toward `to`
  path(key, me, to) {
    const step = nextStep(`bot:${key}`, me.x, me.y, me.z, to.x, to.y, to.z, this.time);
    if (!step) return { x: to.x, y: to.y, z: to.z };
    return { x: step.x, y: step.y, z: step.z, climb: step.climb && step.y > me.y + 0.5 };
  }
}
