// The test bot (page URL ?bot=1), for automated play-throughs only: bots
// never carry a fight at the party. It plays the way a person does, by
// producing the same input a keyboard and mouse would (see Game.sampleInput),
// from what the player can see in the snapshot. game.js asks it for one
// input each step.
//
// What it does: turns to the nearest hotdog; pushes when swarmed, heavies a
// crowd in front, taps lights at one or two; blocks a hotdog winding up;
// swaps to the cork gun for far hotdogs; refills at the cork crate; and walks
// the street when there's nothing to fight.

import { BOTTLE, CORK_GUN } from './combat.js';
import { CRATES } from './level1.js';
import { PACKED, WINDING } from './horde.js';

const TURN = 7; // rad/s it can turn
const MAX_PITCH = Math.PI / 2 - 0.01;

export class Bot {
  constructor() {
    this.yaw = 0;
    this.pitch = 0;
    this.sw = 0; // swap counter, as the keyboard's
    this.tap = 0; // inputs left holding attack for a tap
    this.holdHeavy = 0;
    this.patrol = -1; // walking north (-1) or south (+1)
  }

  // me: movement state; c: combat state (c:<id>); horde: packed array (h:0);
  // crates: used flags from the event entity
  input(me, c, horde, crates, dt) {
    const out = { f: 0, s: 0, yaw: this.yaw, pitch: this.pitch, sprint: false, aim: false, jump: false, dt, atk: false, blk: false, sw: this.sw, use: false };
    if (!me || !c || c.down) return out;

    // the nearest standing hotdog, and how many are close or in front
    let near = null;
    let nearD = Infinity;
    let close = 0;
    let front = 0;
    let winding = false;
    const fx = -Math.sin(this.yaw);
    const fz = -Math.cos(this.yaw);
    for (let n = 0; n < horde.length; n += PACKED) {
      const x = horde[n + 2] / 100;
      const z = horde[n + 3] / 100;
      if (horde[n + 4] < -60) continue; // (still in the manhole)
      const dx = x - me.x;
      const dz = z - me.z;
      const d = Math.hypot(dx, dz);
      if (d < nearD) {
        nearD = d;
        near = { x, z, d };
      }
      if (d < 2.6) close++;
      if (d < 2.6 && (dx * fx + dz * fz) / (d || 1) > 0.5) front++;
      if (d < 2.4 && horde[n + 6] === WINDING) winding = true;
    }

    // the crate: go and refill when out of corks
    const crate = CRATES.findIndex((k, i) => !crates?.[i] && Math.hypot(k.x - me.x, k.z - me.z) < 30);
    const wantCrate = c.corks === 0 && crate >= 0 && (!near || nearD > 4);

    let goal = null;
    if (wantCrate) goal = CRATES[crate];
    else if (near) goal = near;

    // face the goal (or patrol direction)
    let wantYaw = this.yaw;
    if (goal) wantYaw = Math.atan2(-(goal.x - me.x), -(goal.z - me.z));
    else wantYaw = this.patrol < 0 ? 0 : Math.PI;
    const diff = Math.atan2(Math.sin(wantYaw - this.yaw), Math.cos(wantYaw - this.yaw));
    this.yaw += Math.max(-TURN * dt, Math.min(TURN * dt, diff));
    const aimed = Math.abs(diff) < 0.12;

    // pitch: at the hotdog's chest for corks, level otherwise
    const wantPitch = near && c.w === CORK_GUN ? Math.atan2(1.0 - (me.y + 1.6), Math.max(0.5, nearD)) : -0.05;
    this.pitch = Math.max(-MAX_PITCH, Math.min(MAX_PITCH, this.pitch + (wantPitch - this.pitch) * Math.min(1, dt * 8)));
    out.yaw = this.yaw;
    out.pitch = this.pitch;

    // weapon choice: corks for far ones (when it has them), the bottle up close
    const wantCork = near && nearD > 10 && c.corks > 0 && !wantCrate;
    if (c.act === 0 && c.sw === 0 && ((wantCork && c.w === BOTTLE) || (!wantCork && c.w === CORK_GUN))) this.sw++;
    out.sw = this.sw;

    if (wantCrate) {
      const d = Math.hypot(goal.x - me.x, goal.z - me.z);
      out.f = d > 1.2 ? 1 : 0;
      out.use = d < 1.6;
      out.sprint = d > 4;
      return out;
    }

    if (!near) {
      // patrol the street end to end
      out.f = 1;
      if (me.z < -30) this.patrol = 1;
      if (me.z > 32) this.patrol = -1;
      return out;
    }

    if (c.w === CORK_GUN) {
      out.atk = aimed && c.act === 0;
      return out;
    }

    // melee
    if (close >= 4 && c.st >= 25 && c.act === 0) {
      // swarmed: push
      out.blk = true;
      this.tap = this.tap ? this.tap - 1 : 2;
      out.atk = this.tap > 0;
    } else if (front >= 3 || this.holdHeavy > 0) {
      // a crowd in front: hold for a heavy
      this.holdHeavy = c.act === 2 ? 0 : this.holdHeavy > 0 ? this.holdHeavy - 1 : 50;
      out.atk = this.holdHeavy > 0;
    } else if (winding && c.act === 0 && c.st > 40) {
      out.blk = true;
    } else if (nearD < 2.3) {
      // tap lights: a few inputs down, a few up
      this.tap = (this.tap + 1) % 8;
      out.atk = this.tap < 3;
    }
    out.aim = out.blk || (out.atk && c.w === BOTTLE);

    // close in, but back off when hurt and crowded
    if (c.hp < 45 && close >= 3) out.f = -1;
    else if (nearD > 1.9) {
      out.f = 1;
      out.sprint = nearD > 8 && !out.aim;
    }
    return out;
  }
}
