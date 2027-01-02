// The test bot (page URL ?bot=1, and scripts/test-sim.mjs), for automated
// play-throughs only: bots never carry a fight at the party. It plays the way
// a person does, by producing the same input a keyboard and mouse would (see
// Game.sampleInput), from what the player can see in the snapshot.
//
// What it does: follows the pathfinding grid (nav.js) to the objective the
// director shows (d:0 goal); holds E where the objective wants it; fights
// whatever is close (lights, backing off as it swings when two or more
// close in, heavies into a crowd while it holds E, circling a Shieldbearer,
// stepping back from the boss's ladle); mashes E when grabbed;
// steps out of hazards. (There's no block, Liquid Courage or I Do.) On the cart run it
// pushes the cart when it's clean. At Shub-Dogoth, clean ones hit it and
// run for the safe corner when it floods; Sauced ones gather a pack a corner
// back and lead it through the flood into its mouth (massMove).
//
// Bot teammates (BotTeam, below; the pause menu adds them) are the same bot
// playing a guest in the host's world, for playtesting co-op without other
// people: they also revive anyone down near them, keep up with the host, and
// use their guest's special (R) once it's charged. What they notice, and how
// their hands do what the brain wants, is a person's: js/human.js. How good they are at
// it, and what they make of what's going on, is a pretend guest's: js/guest.js.

import { BOTTLE, CORK_GUN, POP, specialStats } from './combat.js';
import { inBelly, sideOf } from './level2.js';
import { wardGoal } from './ward.js';
import { chemInput, chemJob } from './chem.js';
import { foes } from './crew.js';
import { Human, whoHelps } from './human.js';
import { Guest, Guests, guestHands, skillOf } from './guest.js';
import { DRUNK, BOSS, CLIMBING, FRANKEN, MASS, CLUNG, PACKED, POISONED, SHIELD, STAGGERED, WINDING } from './horde.js';
import { BOTTLES, CORNERS, PICKUPS, cartSteer } from './level1.js';
import { nextStep } from './nav.js';
import { clearLine } from './geo.js';
import { Leapers } from './leapsbot.js';
import { deckHands, deckJob } from './decksbot.js';
import { PARKED, hiveHands } from './beehive.js';
import { addPlayer, applyInput, parseInput, removePlayer, spawnState, spot, worldEntities } from './sim.js';
import { CAPACITY } from './team.js';
import { champagne, charge, freeGuest, guestName, guestRole } from './party.js';

const TURN = 8; // rad/s it can turn
const LEAVE_CART = new Set(['maid', 'flower']); // bot teammates who leave the cart to you (BotTeam.step)
const FIRST_PUSH = 20; // s
const MAX_PITCH = Math.PI / 2 - 0.01;
const HZ_R = { 1: true, 2: true, 4: true, 6: true, 8: true }; // hazards to step out of (clouds, fire, the torch's circle, acid)

export class Bot {
  constructor(opts = {}) {
    this.routeAll = opts.route?.length ? opts.route : null;
    this.nav = opts.nav ?? 'bot'; // (each teammate paths on its own fields: nav.js caches one per key)
    this.lead = opts.lead ?? null; // a teammate: the host's player id, to keep up with
    this.spread = opts.spread ?? 0; // a teammate: which way it steps off a player on its spot (radians)
    this.route = this.routeAll ? [...this.routeAll] : null;
    this.yaw = 0;
    this.pitch = 0;
    this.sw = 0; // swap counter, as the keyboard's
    this.sk = 0; // skip counter
    this.tap = 0;
    this.holdHeavy = 0;
    this.mash = 0;
    this.time = 0;
    this.stuckT = 0;
    this.last = null;
  }

  // v: { me (movement), c (combat c:<id>), horde (packed h:0), d (director d:0), id }
  input(v, dt) {
    const { me, c, d } = v;
    const horde = v.horde ?? [];
    this.time += dt;
    const out = { f: 0, s: 0, yaw: this.yaw, pitch: this.pitch, sprint: false, aim: false, jump: false, dt, atk: false, sw: this.sw, use: false, sk: this.sk };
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
    let nearK = Infinity;
    let close = 0;
    let front = 0;
    let crowd = 0;
    let boss = null;
    let shield = false; // a Shieldbearer with its shield up, close in front: go round it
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
    const pack = { yellow: 0, plain: 0 }; // the hotdogs about, for Shub-Dogoth's fight
    for (let n = 0; n < horde.length; n += PACKED) {
      const kind = horde[n + 1];
      const x = horde[n + 2] / 100;
      const z = horde[n + 3] / 100;
      const y = horde[n + 4] / 100;
      const state = horde[n + 6] % POISONED;
      if (kind === 10 || state === CLIMBING) continue; // (dummies; still climbing out)
      const dx = x - me.x;
      const dz = z - me.z;
      const dist = Math.hypot(dx, dz);
      if (kind === BOSS || kind === FRANKEN) boss = { x, y, z, d: dist, winding: state === WINDING };
      else if (Math.abs(y - me.y) < 1.3) {
        if (dist < 13) pack[horde[n + 6] >= 2 * POISONED ? 'yellow' : 'plain']++;
      }
      if (Math.abs(y - me.y) > 1.3) continue;
      if (horde[n + 6] >= 2 * POISONED) continue; // (yellow: let it through to Shub-Dogoth)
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
      // (a teammate finishes the one it's on, unless another's a good deal nearer: v.human)
      const rank = v.human && horde[n] === this.prey ? dist - 0.8 : dist;
      if (rank < nearK && (dist < 3 || clearLine(me.x, me.y + 1.2, me.z, x, y + 1, z))) {
        nearK = rank;
        nearD = dist;
        near = { x, y, z, d: dist, kind, id: horde[n] };
      }
      if (dist < 2.6) close++;
      if (dist < 2.6 && (dx * fx + dz * fz) / (dist || 1) > 0.5) front++;
      if (kind === SHIELD && dist < 2.4 && state !== STAGGERED) shield = true;
    }

    this.prey = near?.id;

    // a teammate: the nearest player down close by (go and hold E on them),
    // and how far the host is (keep up)
    let downed = null;
    let lead = null;
    if ((this.lead || v.hunt) && v.team) {
      let best = 25;
      for (const t of v.team) {
        if (t.id === v.id || Math.abs(t.y - me.y) > 3) continue;
        const dist = Math.hypot(t.x - me.x, t.z - me.z);
        if (t.down && dist < best) {
          best = dist;
          downed = { x: t.x, y: t.y, z: t.z, d: dist };
        }
      }
      const l = v.team.find((t) => t.id === this.lead && !t.down);
      if (l) lead = { x: l.x, y: l.y, z: l.z, d: Math.hypot(l.x - me.x, l.z - me.z) + Math.abs(l.y - me.y) * 3 };
    }

    // a picked prop when it pays
    const alt = c.alt ?? 0;
    let prop = null;
    if (c.role) {
      // a guest's special (R): most of the way charged, into a crowd or at the
      // boss (any charge will do in a tight spot); a heal when someone near needs
      // it; the champagne pair before the bottle bursts
      const { min, max } = charge(c.role);
      this.full = false;
      if (c.w === BOTTLE && c.act !== POP && !c.sw && c.fizz >= min && this.time - (this.swT ?? -9) > 0.6) {
        const { heal, radius } = specialStats(c.role, c.fizz);
        const hurt = c.hp < c.maxHp * 0.35;
        let go;
        if (heal) {
          const low = c.role === 'bartender' ? [] : (v.team ?? []).filter((t) => t.id !== v.id && !t.down && t.hp <= t.maxHp - heal * 0.8 && Math.hypot(t.x - me.x, t.z - me.z) < radius);
          go = c.hp <= c.maxHp - heal * 0.8 || low.length > 0;
        } else if (c.role === 'manager') {
          // (the shield: somebody near him's in trouble, or there's a crowd on them)
          const low = c.hp < c.maxHp * 0.5 || (v.team ?? []).some((t) => t.id !== v.id && !t.down && t.hp < t.maxHp * 0.5 && Math.hypot(t.x - me.x, t.z - me.z) < radius);
          go = !c.shield && ((low && blastN >= 2) || (blastN >= 5 && c.fizz >= min + (max - min) * 0.6) || (boss && boss.d < 6));
        } else go = (blastN >= 4 && c.fizz >= min + (max - min) * 0.6) || (blastN >= 3 && (hurt || c.fizz >= max)) || (boss && boss.d < 6) || (champagne(c.role) && c.fizz >= max - 4 && (blastN >= 2 || c.fizz >= max - 1));
        // (pressed mid-swing it waits for the swing; and no more swings on a full bottle)
        if (champagne(c.role) && c.fizz >= max - 4) this.full = true;
        if (go) {
          this.tossT = 0.6;
          this.sw++;
          this.swT = this.time;
        }
      }
    } else if (alt === 1 && c.pops > 0 && blastN >= 4) prop = { x: blastX / blastN, y: me.y, z: blastZ / blastN };
    if (!c.role && alt === 2 && !c.bq && line && !(near && nearD < 1.4)) prop = line;
    const wantSecond = Boolean(prop);
    // (one press per swap: the snapshot can lag a tick behind the press)
    if (!c.role && c.act === 0 && c.sw === 0 && this.time - (this.swT ?? -9) > 0.45 && ((wantSecond && c.w === BOTTLE) || (!wantSecond && c.w === CORK_GUN))) {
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
    // Lead the bot clear of the safe-room jamb before it paths downstairs.
    if(!d.sf && d.st==='subway' && me.z>-46) goal={x:-164,y:0,z:-47};
    const atGoal = goal && Math.hypot(goal.x - me.x, goal.z - me.z) < 0.9 && Math.abs(goal.y - me.y) < 1.2;
    // the cart run: clean and at the cart with nobody pushing, take the handle and push
    const cartAt = d.cart ? { x: d.cart[0] / 100, z: d.cart[2] / 100 } : null;
    // (v.noPush: a bot that leaves the cart to you: BotTeam.step)
    // (nobody to cover it: it lets go and fights whatever's come close)
    const cover = !(v.team?.length > 1) && nearD < (c.push ? 4 : 6) && clearLine(me.x, me.y + 1, me.z, near.x, near.y + 1, near.z); // (not one through a wall)
    if ((d.st === 'block' || d.st === 'stroll') && !d.sf && cartAt && !c.sauce && !v.noPush && !cover && (c.push || (!d.op && Math.hypot(cartAt.x - me.x, cartAt.z - me.z) < 2.4))) out.use = true;
    if (c.push && cartAt && !v.noPush && !cover) {
      // pushing: up the clear sidewalk, and across when there's a gap in the cabs
      this.yaw = 0;
      out.yaw = 0;
      const cabs = [];
      for (let n = 0; n < (d.tx?.length ?? 0); n += 3) cabs.push({ x: d.tx[n] / 100, z: d.tx[n + 1] / 100, ax: Math.abs(d.tx[n + 2]) > 1 ? 'x' : 'z', dir: Math.sign(d.tx[n + 2]) });
      const go = cartSteer(cartAt.x, cartAt.z, cabs, d.sig);
      out.f = -go.z;
      out.s = go.x;
      return out;
    }
    if (d.hold && atGoal) {
      out.use = true;
    }
    // a teammate down within reach: hold E on them (3 s gets them up)
    if (downed && downed.d < 1.6) out.use = true;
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

    // Shub-Dogoth has its own way of moving; a Sauced bot keeps its pack
    // alive (only hits the boss)
    const rescue = d.st === 'franken' && downed && downed.d < 10 && !this.feeding && !c.mus && boss && d.boss?.[3] !== MASS.SICK && Math.hypot(boss.x - downed.x, boss.z - downed.z) > 5 && !v.team.some((t) => t.id !== v.id && !t.down && Math.hypot(t.x - downed.x, t.z - downed.z) < Math.min(downed.d, 4));
    const mass = rescue ? { to: downed.d > 1.2 ? downed : null, run: downed.d > 1.6, keep: Boolean(c.sauce) } : d.st === 'franken' && boss && d.boss?.length > 3 ? this.massMove(d.boss, me, c, boss, d, v.team ?? [], pack) : null;
    if (mass?.keep) {
      near = null;
      nearD = Infinity;
      line = null;
    }

    // what to look at: a close hotdog, the boss, else where it's going
    let look = null;
    let moveTo = null;
    if(!d.sf && d.st==='subway' && me.z>-46) moveTo=me.z>-43.6 && Math.abs(me.x+164)>.5?{x:-164,z:me.z}:goal;
    else if (mass) moveTo = mass.to && Math.hypot(mass.to.x - me.x, mass.to.z - me.z) > 0.9 ? this.path('mass', me, mass.to) : null;
    else if (flee) moveTo = flee;
    else if (downed && !(near && nearD < 1.2)) moveTo = downed.d > 1.2 ? this.path('mate', me, downed) : null;
    else if (d.st === 'boss' && boss) moveTo = boss.d > 2.6 ? this.path('boss', me, boss) : null;
    else if (biter && biterD > 2.2 && !(near && nearD < 1.6)) moveTo = this.path('biter', me, biter);
    else if (c.role === 'ring' && c.cloak > 0 && near && nearD > 1.8) moveTo = this.path('hunt', me, near); // (hidden: after them)
    else if (lead && lead.d > 12 && !(near && nearD < 2.4)) moveTo = this.path('lead', me, lead);
    else if (!(near && nearD < 2.4 && !(d.hold && atGoal)) || this.pressOn > 0) moveTo = goal && !atGoal ? this.path('goal', me, goal) : null;
    // fighting in one spot too long on the way somewhere: press on for a bit
    this.fightT = near && nearD < 2.4 && goal && !atGoal ? (this.fightT ?? 0) + dt : 0;
    if (this.fightT > (v.hunt ? 2.5 : 10)) this.pressOn = v.hunt ? 4 : 3;
    this.pressOn = Math.max(0, (this.pressOn ?? 0) - dt);
    // (the Photographer's and Flower Girl's attacks are shots: aim at one in a clear line)
    const ranged = c.role === 'photo' || c.role === 'flower';
    if (prop && c.w === CORK_GUN) look = prop;
    else if (near && nearD < 4) look = near;
    else if (ranged && line) look = line;
    else if (boss && boss.d < 6) look = boss;
    else if (moveTo) look = moveTo;

    if (mass?.aim) look = mass.aim;
    this.aiming = Boolean(mass?.aim || (c.role === 'maid' && this.tossT > 0));
    if (look) {
      const wantYaw = Math.atan2(-(look.x - me.x), -(look.z - me.z));
      const diff = Math.atan2(Math.sin(wantYaw - this.yaw), Math.cos(wantYaw - this.yaw));
      this.yaw += Math.max(-TURN * dt, Math.min(TURN * dt, diff));
    }
    const lookDiff = look ? Math.abs(Math.atan2(Math.sin(Math.atan2(-(look.x - me.x), -(look.z - me.z)) - this.yaw), Math.cos(Math.atan2(-(look.x - me.x), -(look.z - me.z)) - this.yaw))) : 0;
    const wantPitch = look && (c.w === CORK_GUN || ranged) ? Math.atan2((look.y ?? me.y) + 1.0 - (me.y + 1.6), Math.max(0.5, Math.hypot(look.x - me.x, look.z - me.z))) : -0.05;
    this.pitch = Math.max(-MAX_PITCH, Math.min(MAX_PITCH, this.pitch + (wantPitch - this.pitch) * Math.min(1, dt * 8)));
    out.yaw = this.yaw;
    // (the Maid's bouquet, at whoever it's for: they fight side by side)
    this.tossT = Math.max(0, (this.tossT ?? 0) - dt);
    out.pitch = c.role === 'maid' && this.tossT > 0 ? -0.6 : this.pitch;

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

    // a teammate: step off anyone standing on the same spot (players pass
    // through each other, and bots on one path would bunch into one)
    if (this.lead && v.team && !(d.hold && atGoal) && !out.use) {
      let px = 0;
      let pz = 0;
      for (const t of v.team) {
        if (t.id === v.id || Math.abs(t.y - me.y) > 1.5) continue;
        let dx = me.x - t.x;
        let dz = me.z - t.z;
        let dist = Math.hypot(dx, dz);
        if (dist >= 1.4) continue;
        if (dist < 0.01) {
          const a = this.spread; // (exactly on top: each bot steps its own way)
          dx = Math.sin(a);
          dz = Math.cos(a);
          dist = 1;
        }
        const w = (1.4 - Math.min(1.4, dist)) / 1.4;
        px += (dx / dist) * w;
        pz += (dz / dist) * w;
      }
      if (px || pz) {
        const sin = Math.sin(this.yaw);
        const cos = Math.cos(this.yaw);
        out.f = Math.max(-1, Math.min(1, out.f + (px * -sin + pz * -cos) * 1.5));
        out.s = Math.max(-1, Math.min(1, out.s + (px * cos + pz * -sin) * 1.5));
      }
    }

    // stuck (pushing into something for a second): jump
    if (this.last && (out.f || out.s) && Math.hypot(me.x - this.last.x, me.z - this.last.z) < 0.02) this.stuckT += dt;
    else this.stuckT = 0;
    // (level 2: or getting nowhere, whatever it's doing. Caught on the corner of a rack, one jittered there for good, with
    // everybody waiting for it in the airlock)
    if (v.hunt) {
      if (!this.stay || !moveTo || near || Math.hypot(me.x - this.stay.x, me.z - this.stay.z) > 0.4) this.stay = { x: me.x, z: me.z, t: 0 };
      this.stay.t += dt;
      if (this.stay.t > 1.2) this.stuckT = Math.max(this.stuckT, 1.6);
    }
    if (this.stuckT > 0.6) {
      out.jump = true;
      if (this.stuckT > 1.5) out.s = Math.sin(this.time * 2) > 0 ? 1 : -1;
    }
    this.last = { x: me.x, z: me.z };

    if (c.w === CORK_GUN) {
      const aimed = lookDiff < (alt === 1 ? 0.4 : 0.1);
      out.atk = Boolean(prop) && aimed && c.act === 0 && (Math.floor(this.time * 10) & 1) === 0;
      return out;
    }
    if (mass?.aim) {
      out.atk = lookDiff < 0.15 && Math.floor(this.time * 6) % 2 === 0;
      return out;
    }
    // melee
    const target = near && nearD < 2.6 ? near : boss && boss.d < 3.6 ? boss : ranged && line ? line : null;
    if (!target || mass?.run || (this.full && blastN > 1)) return out;
    if (target === line && lookDiff > 0.12) return out; // (a shot: once it's lined up)
    if (boss && boss.winding && boss.d < 4.2 && c.act === 0 && !(d.hold && atGoal)) {
      out.f = -1; // (the ladle's coming: step back out of it)
    } else if (shield && c.act === 0) {
      // the shield faces you: circle round it, swinging
      out.s = Math.sin(this.time * 0.7) > 0 ? 1 : -1;
      this.tap = (this.tap + 1) % 8;
      out.atk = this.tap < 3;
    } else if (close >= 2 && !(d.hold && atGoal) && target !== boss) {
      // two or more on it (with no block): back off while swinging, so they
      // come at it one at a time (it can't back off while holding E)
      out.f = -1;
      this.tap = (this.tap + 1) % 8;
      out.atk = this.tap < 3;
    } else if (close >= 4 || front >= 3 || this.holdHeavy > 0 || target === boss) {
      this.holdHeavy = c.act === 2 ? 0 : this.holdHeavy > 0 ? this.holdHeavy - 1 : 50;
      out.atk = this.holdHeavy > 0;
    } else {
      this.tap = (this.tap + 1) % 8;
      out.atk = this.tap < 3;
    }
    out.aim = out.atk;
    return out;
  }

  // Where to be in Shub-Dogoth fight: { to, run (don't stop to fight), keep (leave the hotdogs alive) }
  massMove([, , , ph, corner, , safe, from], me, c, boss, d, team, pack) {
    const flat = (q) => ({ x: q.x, y: 0, z: q.z });
    const at = (q) => Math.hypot(q.x - me.x, q.z - me.z);
    // hurt: the nearest champagne
    if (c.hp < c.maxHp * 0.4 && !this.feeding) {
      const b = PICKUPS.filter((q, n) => q.fight && !d.pk?.[n]).sort((p, q) => at(p) - at(q))[0];
      if (b && at(b) < 25) return { to: flat(b), run: true, keep: Boolean(c.sauce) };
    }
    if (ph === MASS.SICK) return { to: boss.d > 1.9 ? flat(boss) : null };
    // the flood's pools: acid (6) and any turned to mustard (7)
    const pools = [];
    for (let n = 0; n < (d.hz?.length ?? 0); n += 7) if (d.hz[n] === 6 || d.hz[n] === 7) pools.push({ code: d.hz[n], x: d.hz[n + 1] / 100, z: d.hz[n + 3] / 100, r: d.hz[n + 4] / 100 });
    const yellow = pools.filter((q) => q.code === 7).sort((a, b) => at(a) - at(b))[0];
    if (!c.sauce || c.sauce < 0) {
      // clean: on it, then off to the corner it isn't flooding
      if (ph === MASS.REAR) return { to: flat(CORNERS[safe]), run: true };
      if (pools.length) {
        const out = (q) => Math.hypot(boss.x - q.x, boss.z - q.z) - q.r;
        const acid = pools.filter((q) => q.code === 6).sort((a, b) => out(b) - out(a))[0];
        // the bottle, into whichever pool it's furthest from, once it's out of the way (then the
        // rest of them: any acid left turns yellow hotdogs green again)
        if (c.mus && acid && (yellow || out(acid) > 4)) {
          const toss = at(acid) < acid.r + 5;
          return { to: toss ? null : flat(acid), run: true, aim: toss ? acid : null };
        }
        // somebody nearer has its attention (or it's out already): fetch one
        const busy = team.some((t) => t.id !== this.nav && !t.down && Math.hypot(t.x - boss.x, t.z - boss.z) < boss.d);
        if (!c.mus && acid && (busy || (!yellow && out(acid) > 5))) {
          const b = BOTTLES.filter((q, n) => d.bt?.[n]).sort((p, q) => at(p) - at(q))[0];
          if (b) return { to: flat(b), run: true };
        }
        // lead it off: to the corner furthest from the pools, never far ahead of it
        // (off the mustard first, then out of the acid: yellow ones turn green on their way to it there)
        const off = (q, list) => Math.min(99, ...list.map((k) => Math.hypot(q.x - k.x, q.z - k.z) - k.r));
        const clear = (q) => (yellow ? Math.min(off(q, [yellow]), 9) + Math.min(off(q, pools), 4) : off(q, pools));
        const to = [...CORNERS].sort((a, b) => clear(b) - clear(a))[0];
        if (boss.d > 7) return { to: flat(boss), run: true };
        if (Math.hypot(boss.x - to.x, boss.z - to.z) > 5 && at(to) > 1.5) return { to: flat(to), run: true };
      }
      return { to: boss.d > 1.9 ? flat(boss) : null };
    }
    // (everyone's Sauced: nobody to feed it for, so just hit it)
    if (team.length && team.every((t) => t.sauce)) return { to: boss.d > 1.9 ? flat(boss) : null };
    if (!yellow || ph === MASS.BRAWL || ph === MASS.REAR) {
      // Sauced: round and round a corner back, with the pack behind it, till there's mustard
      const off = pools.length ? from : corner;
      if (this.massAt !== off) {
        this.massAt = off;
        this.hold = CORNERS.map((q, n) => n).filter((n) => n !== off).sort((a, b) => at(CORNERS[a]) - at(CORNERS[b]))[0];
      }
      const q = CORNERS[this.hold];
      const a = Math.atan2(me.z - q.z, me.x - q.x) + 0.8;
      return { to: { x: q.x + Math.cos(a) * 4, y: 0, z: q.z + Math.sin(a) * 4 }, run: true, keep: true };
    }
    // through the mustard, then into its mouth and out past it, and back for more
    // (a bottle it's picked up on the way goes in the nearest acid)
    const acid = pools.filter((q) => q.code === 6).sort((a, b) => at(a) - at(b))[0];
    if (c.mus && acid && at(acid) < acid.r + 5) return { to: null, run: true, keep: true, aim: acid };
    const wet = pools.some((q) => q.code === 6 && Math.hypot(boss.x - q.x, boss.z - q.z) < q.r - 1.5);
    this.feeding = !wet && (pack.yellow >= 3 || (pack.yellow > 0 && (this.feeding || !pack.plain)));
    if (!this.feeding) {
      const a = Math.atan2(me.z - yellow.z, me.x - yellow.x) + 0.9;
      return { to: { x: yellow.x + Math.cos(a) * 4, y: 0, z: yellow.z + Math.sin(a) * 4 }, run: true, keep: true };
    }
    // (round any acid in the way: they'd turn green in it)
    const a = this.time * 1.5;
    const to = { x: boss.x + Math.cos(a) * 3, y: 0, z: boss.z + Math.sin(a) * 3 };
    const far = Math.hypot(to.x - me.x, to.z - me.z) || 1;
    const [ux, uz] = [(to.x - me.x) / far, (to.z - me.z) / far];
    for (const q of pools) {
      if (q.code !== 6) continue;
      const along = (q.x - me.x) * ux + (q.z - me.z) * uz;
      const side = (q.x - me.x) * uz - (q.z - me.z) * ux; // (which side of the way there it's on)
      if (along < 0 || along > far + 1 || Math.abs(side) > q.r + 1) continue;
      const s = side > 0 ? -1 : 1;
      to.x = q.x + uz * s * (q.r + 2);
      to.z = q.z - ux * s * (q.r + 2);
      break;
    }
    return { to, run: true, keep: true };
  }

  // the next point along the pathfinding grid toward `to`
  path(key, me, to) {
    const step = nextStep(`${this.nav}:${key}`, me.x, me.y, me.z, to.x, to.y, to.z, this.time);
    if (!step) return { x: to.x, y: to.y, z: to.z };
    return { x: step.x, y: step.y, z: step.z, climb: step.climb && step.y > me.y + 0.5 };
  }
}

// --- Bot teammates ---------------------------------------------------------------
// For playtesting co-op without other people: extra players in the host's
// world (solo, or hosting a room), each a guest picked in the pause menu,
// played by the Bot above. Testing only: bots never carry a fight at the party.
// `session`: a host session with its world (sim.js localSession, p2p.js
// hostGame); their roster entries go out to everyone like a guest's.
export const MAX_BOTS = 7; // (8 players with you; the game takes up to CAPACITY)
const BOT_COLOR = 0x9a9a9a;
const SETTLE = 20; // s they stay put in the apartment as a game starts, for you to find your feet and hit some boxes (the Groom, Dec 23); and in the train, on level 2 (Dec 25)

export class BotTeam {
  constructor(session) {
    this.session = session;
    this.world = session.world;
    this.bots = new Map(); // id → { id, char, brain }
    this.n = 0;
    this.minds = new Guests(this.world); // (what they've said to each other, at the bride's: guest.js)
    this.later = null; // the TV: who's coming, once somebody's here or the button's pushed (hold)
  }

  // Not yet: `picks()` says who, when it's time (load: the button, or step: the first real person's in)
  hold(picks) {
    this.later = picks;
  }

  load() {
    const chars = this.later?.() ?? [];
    this.later = null;
    for (const char of chars) this.add(char);
  }

  get size() {
    return this.bots.size;
  }

  get max() {
    return MAX_BOTS;
  }

  get full() {
    return this.bots.size >= MAX_BOTS || this.world.players.size >= CAPACITY;
  }

  list() {
    return [...this.bots.values()].map(({ id, char, name }) => ({ id, char, name }));
  }

  // Who's taken, by people and bots
  get taken() {
    return Object.values(this.session.roster()).map((r) => r.char);
  }

  // A bot playing `char` (or whoever's free, if they're taken), beside the host
  add(char) {
    char = freeGuest(char, this.taken);
    if (this.full || this.taken.map(guestRole).includes(guestRole(char))) return null;
    const world = this.world;
    const id = `bot${++this.n}`;
    const host = world.players.get(this.session.myId)?.m;
    const p = addPlayer(world, id, undefined, char);
    if (!p) return null;
    p.bot = true;
    if (host) {
      // (beside you, not inside you; unless there's something in between)
      const { x, z } = spot(host, world.players.size - 1);
      const clear = clearLine(host.x, host.y + 1, host.z, x, host.y + 1, z);
      p.m = spawnState(clear ? x : host.x, clear ? z : host.z, host.y, host.yaw);
    }
    const roster = this.session.roster();
    const name = `Bot · ${guestName(char)}`;
    roster[id] = { name, color: BOT_COLOR, kills: 0, char, bot: 1 };
    const human = new Human(this.n, char);
    p.guest = new Guest(1 + Math.floor(world.rand() * 1e6), skillOf(human.quick));
    this.bots.set(id, { id, char, name, brain: new Bot({ nav: id, lead: this.session.myId, spread: this.n * 2.4 }), human });
    return id;
  }

  remove(id) {
    if (!this.bots.delete(id)) return;
    removePlayer(this.world, id);
    delete this.session.roster()[id];
  }

  clear() {
    for (const id of [...this.bots.keys()]) this.remove(id);
  }

  // Somebody's joined as a character a bot was playing: the bot turns into
  // somebody else on the spot, or leaves if there's nobody left to be
  makeWay() {
    const people = new Set(Object.values(this.session.roster()).filter((r) => !r.bot).map((r) => guestRole(r.char)));
    for (const { id, char } of this.list()) {
      if (!people.has(guestRole(char))) continue;
      const { m, sauce } = this.world.players.get(id) ?? {};
      this.remove(id);
      const now = this.world.players.get(this.add(char));
      if (now && m) Object.assign(now, { m, sauce });
    }
  }

  // Each bot's input for this step (the host's own step: Game.updatePlay)
  step(dt) {
    if (this.later && this.world.players.size) this.load();
    // (nobody can be inside the bride and outside her at once, nor throw it to themselves in the bar: on your own, somebody comes and helps)
    const { dir, players } = this.world;
    if (players.size === 1 && (dir.stage === 'chem' || (dir.stage === 'bride' && ['hurt', 'vortex'].includes(dir.c?.act)))) this.add('bestman');
    if (!this.bots.size) return;
    this.makeWay();
    const world = this.world;
    if (dir.stage === 'leaps' && dir.lv?.lock) return; // (stood in the airlock, with everybody else)
    if (dir.stage === 'leaps') return void (this.leapers ??= new Leapers()).step(world, [...this.bots.values()], dt); // (level 3's jumps)
    // (from when there's somebody to wait for; and not once you've gone out without them)
    const people = [...world.players.values()].filter((o) => !this.bots.has(o.id));
    const anyone = people.length > 0;
    const { stage } = world.dir;
    if ((stage !== 'start' && stage !== 'lab') || anyone !== this.people) this.waited = 0;
    this.people = anyone;
    const settling = (this.waited += dt) < SETTLE;
    // (and they don't all set off on the same beat)
    this.offT = settling && (stage === 'start' || (stage === 'lab' && !world.dir.loose)) ? 0 : (this.offT ?? 0) + dt;
    const view = worldEntities(world);
    const d = view['d:0'];
    const horde = view['h:0']?.a ?? [];
    const team = [...world.players.values()].map((p) => ({ id: p.id, x: p.m.x, y: p.m.y, z: p.m.z, down: Boolean(p.c.down), sauce: p.sauce || 0, hp: p.c.hp, maxHp: p.c.maxHp, where: stage === 'ward' ? p.side : 0 }));
    const { leave, now } = whoHelps(team, this.bots, this.helping, dt);
    this.helping = now;
    // The Maid of Honour and the Flower Girl leave the cart to the rest of
    // you (Jamal, Dec 21: "so I can try pushing the cart"). They take it only
    // once nobody else standing could: everyone else is Sauced, down or one of them.
    const keeps = (p) => !this.bots.has(p.id) || !LEAVE_CART.has(this.bots.get(p.id).char);
    const someoneElse = [...world.players.values()].some((p) => keeps(p) && !p.c.down && !p.sauce);
    // (hosted by the TV, they keep up with a guest; with none yet, they play on alone)
    const lead = this.session.observer ? ([...world.players.keys()].find((id) => !this.bots.has(id)) ?? null) : this.session.myId;
    if (d.st === 'bride') this.minds.plan();
    for (const b of this.bots.values()) {
      if (!world.players.has(b.id)) continue;
      // (and level 2: in the train, unless somebody's already set the Interns off)
      // (they wait about: js/human.js)
      const early = this.offT < b.human.late;
      if ((stage === 'start' && early) || (stage === 'lab' && early && !world.dir.loose && world.players.get(b.id).m.z > 0)) {
        const { yaw, pitch, sw, sk } = b.brain;
        const me = view[b.id];
        const still = { f: 0, s: 0, yaw, pitch, sprint: false, aim: false, jump: false, dt, atk: false, sw, use: false, sk };
        if (me && !world.players.get(b.id).c.down) applyInput(world, b.id, parseInput(b.human.hands(still, { me, team, id: b.id, calm: true }, dt)));
        continue;
      }
      b.brain.lead = lead;
      // (the first push of the night's for somebody real, if there's anybody: for a while)
      const noPush = (LEAVE_CART.has(b.char) && someoneElse) || (stage === 'stroll' && anyone && world.dir.t < FIRST_PUSH);
      // level 2 (ward.js): each has their own way in and their own job, and nobody follows
      // anybody through the glass. They only see what's on their side.
      const p = world.players.get(b.id);
      let [dd, dogs] = [d, horde];
      let mates = team;
      b.human.watch(horde, p.m, p.c.hp, dt);
      if (d.st === 'ward' || (d.st === 'lab' && world.dir.unlocked && (!anyone || people.some((o) => o.side !== undefined)))) {
        dd = { ...d, goal: wardGoal(world, p, people) ?? d.goal };
        b.brain.lead = null;
        if (d.st === 'ward') {
          // (only their own side: they can't get to anybody through the glass, and they'd stand there wanting to)
          mates = team.filter((t) => world.players.get(t.id)?.side === p.side);
          dogs = [];
          for (let n = 0; n < horde.length; n += PACKED) {
            if (d.q?.t !== 3 && sideOf(horde[n + 2] / 100) !== p.side) continue;
            if (horde[n + 6] >= CLUNG) continue; // (up on the ceiling)
            // (the corridors: not through the racks)
            if (d.q?.r === 1 && Math.hypot(horde[n + 2] / 100 - p.m.x, horde[n + 3] / 100 - p.m.z) < 3 && !clearLine(p.m.x, p.m.y + 1.2, p.m.z, horde[n + 2] / 100, p.m.y + 1.2, horde[n + 3] / 100)) continue;
            for (let k = 0; k < PACKED; k++) dogs.push(horde[n + k]);
          }
        }
      }
      let job = null;
      if (d.st === 'chem' || d.st === 'bride') {
        // (one of them inside her, and the rest out: they can't get at each other)
        if (d.st === 'bride') {
          const all = dogs;
          dogs = [];
          for (let n = 0; n < all.length; n += PACKED) if (inBelly({ z: all[n + 3] / 100 }) === inBelly(p.m)) for (let k = 0; k < PACKED; k++) dogs.push(all[n + k]);
        }
        job = d.st === 'bride' ? this.minds.job(p, dt) : p.guest.consider(chemJob(world, p), world.time);
        dd = { ...d, goal: job?.at ?? d.goal };
        b.brain.lead = null;
        // (with a job to do, it only fights what's right on it; and with that in its hands, nothing)
        if (d.st === 'chem') dogs = foes(world, p, job, horde);
        else if (job && job.job !== 'fight') {
          const near = job.job === 'carry' || job.job === 'take' ? 0 : 1.9;
          dogs = [];
          for (let n = 0; n < horde.length; n += PACKED) if (horde[n + 1] !== DRUNK && horde[n + 6] < CLUNG && Math.hypot(horde[n + 2] / 100 - p.m.x, horde[n + 3] / 100 - p.m.z) < near) for (let k = 0; k < PACKED; k++) dogs.push(horde[n + k]);
        }
        if (job?.job === 'carry' || job?.job === 'catch') mates = [];
        if (d.st === 'bride' && ['hold', 'let'].includes(job?.job)) mates = []; // (nobody's any help to anybody till it stops)
      }
      // (level 3's decks: decksbot.js)
      if (d.st === 'decks') {
        job = deckJob(world, p, horde);
        (dd = { ...d, goal: job.at }), (dogs = job.dogs), (b.brain.lead = null);
        if (job.alone) mates = [];
      }
      // (level 4's start: once the Beehive's doors are open, out to the tanks, each to one of them: beehive.js)
      if (d.st === 'beehive' && d.bh?.o) dd = { ...d, goal: [PARKED[[...this.bots.keys()].indexOf(b.id) % 8][0], 0, PARKED[0][1] + 5] };
      // (somebody nearer's getting them up)
      const left = leave.get(b.id);
      if (left?.size && !job) mates = mates.filter((t) => !left.has(t.id));
      const c = view[`c:${b.id}`];
      dogs = b.human.sees(dogs);
      const input = b.brain.input({ me: view[b.id], c, horde: dogs, d: dd, id: b.id, team: mates, noPush, human: true, hunt: d.st === 'ward' || d.st === 'chem' || d.st === 'bride' || d.st === 'decks' || d.st === 'beehive' }, dt);
      let made = d.st === 'decks' ? deckHands(world, p, job, input) : d.st === 'beehive' ? hiveHands(world, p, input) : job ? chemInput(world, p, job, input) : input;
      if (d.st === 'bride' && job) made = guestHands(world, p, job, made);
      if (p.c.down) {
        applyInput(world, b.id, parseInput({ ...made, yaw: b.human.yaw ?? made.yaw, pitch: b.human.pitch }));
        continue;
      }
      // (throwing something, or pushing the cart; or up close to what they've come for: no fumbling)
      const exact = Boolean(b.brain.aiming || c?.push || job?.job === 'carry' || job?.hop);
      const at = job && job.job !== 'fight' ? job.at : dd.goal;
      const careful = Boolean(at) && Math.hypot(at[0] - p.m.x, at[2] - p.m.z) < 2.5;
      applyInput(world, b.id, parseInput(b.human.hands(made, { me: view[b.id], team, id: b.id, exact, careful, heavy: b.brain.holdHeavy > 0, calm: !dogs.length, held: Boolean(c?.held) }, dt)));
    }
  }
}
