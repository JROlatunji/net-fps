#!/usr/bin/env node
// Pictures of level 3's last fight (js/gunfight.js), from inside the game while it's being played: node scripts/stills-gunfight.mjs <folder> [places, by name]. It's a test, too: it goes wrong if anything in the page did.    BUILT=1: dist/ is already built. TALL=1: a phone
// held upright. SHOOT=1: the bots do, too
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { execFileSync } from 'node:child_process';
import { root, out } from './build.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const go = (leg, clock, more = '') => `V.act = 'in'; V.hit = true; w.tick(1); w.clear(); Object.assign(V, { leg: '${leg}', started: false, legT: 0, queue: [], clock: ${clock} }); ${more}`;
// Each: [where you're stood, what you're looking at, what's done to the game first, s to let it run]
const PLACES = {
  chapel6: [[-28.6, 0, -186.4], [-19, 1.4, -199], go('bottom', 300, 'V.spent = 0; w.tick(1.2);'), 0.05, 1.6],
  kitchen6: [[12.8, 0, -184], [24, 1.4, -192.5], go('bottom', 300, 'V.spent = 0; w.tick(1.2);'), 0.05, 1.6],
  lands: [[-14, 0, -199], [-20.4, 2.6, -205], go('bottom', 300, 'V.spent = 54.9; V.legT = 54.9; w.tick(4.45);'), 0.02],
  t1: [[0, 0, -191], [0, 2.2, -206], go('bottom', 300, 'V.spent = 0; w.tick(3.4);'), 0.05],
  t1wide: [[0, 0, -183.4], [0, 2.4, -206], go('bottom', 300, 'V.spent = 0; w.tick(1.2);'), 0.05, 7],
  t1c: [[-7, 0, -196], [-16, 2.6, -203.5], go('bottom', 300, 'V.spent = 0; w.tick(1.2);'), 0.05],
  t1land: [[-3, 0, -192], [-15, 2.6, -203], go('bottom', 300, 'V.spent = 49.9; V.legT = 49.9; w.tick(4.5);'), 0.03],
  t1after: [[0, 0, -186], [-4, 2.4, -204], go('bottom', 300, 'V.spent = 49.9; V.legT = 49.9; w.tick(6);'), 0.03],
  t1eat1: [[-5, 0, -195.5], [-12, 2.8, -203.6], go('bottom', 300, 'V.spent = 49.9; V.legT = 49.9; w.tick(6.35);'), 0.02],
  t1eat2: [[-5, 0, -195.5], [-12, 2.8, -203.6], go('bottom', 300, 'V.spent = 49.9; V.legT = 49.9; w.tick(6.9);'), 0.02],
  t1eat3: [[-5, 0, -195.5], [-12, 2.8, -203.6], go('bottom', 300, 'V.spent = 49.9; V.legT = 49.9; w.tick(7.25);'), 0.02],
  t1eat4: [[-5, 0, -195.5], [-12, 2.8, -203.6], go('bottom', 300, 'V.spent = 49.9; V.legT = 49.9; w.tick(7.7);'), 0.02],
  t1eat5: [[-5, 0, -195.5], [-12, 2.8, -203.6], go('bottom', 300, 'V.spent = 49.9; V.legT = 49.9; w.tick(8.4);'), 0.02],
  t1armour: [[-3, 0, -193], [-8, 2.6, -200], go('bottom', 300, 'V.spent = 49.9; V.legT = 49.9; w.tick(9.2); V.boss.do = "go"; V.boss.cd = 9; w.tick(0.5);'), 0.03],
  t1third: [[-3, 0, -193], [-8, 2.6, -200], go('bottom', 300, 'V.spent = 49.9; V.legT = 49.9; w.tick(9.2); V.boss.shield = V.boss.full / 3; V.boss.do = "go"; V.boss.cd = 9; w.tick(0.5);'), 0.03],
  t1bare: [[-3, 0, -193], [-8, 2.6, -200], go('bottom', 300, 'V.spent = 49.9; V.legT = 49.9; w.tick(9.2); V.boss.shield = 0; V.boss.do = "go"; V.boss.cd = 9; w.tick(0.5);'), 0.03],
  t1ward: [[5, 0, -198], [16, 1.8, -203], go('bottom', 300, 'V.spent = 0; w.tick(3);'), 0.05],
  t1ward2: [[3, 0, -199], [13, 1.8, -203], go('bottom', 300, 'V.spent = 0; w.tick(1.2); const o = V.orbs.find((q) => q.key === "D"); o.due = 0; w.tick(2.6);'), 0.05],
  wardshot: [[3, 0, -199], [13, 1.8, -203], go('bottom', 300, 'V.spent = 0; w.tick(1.2); const o = V.orbs.find((q) => q.key === "D"); o.due = 0; w.tick(2.4); const f = [...V.f.all.values()].find((q) => q.flock === o.id && q.kind === 35); f && window.__game.net.world.events.push({ k: "deck", what: "ward", id: f.id }); w.tick(0.05);'), 0.03],
  wardboss: [[6, 4, -229], [0, 6, -237], go('futlong', 160, 'w.tick(6.6);'), 0.05],
  t2start: [[0, 2, -211], [0, 3, -226], go('middle', 230, 'window.__game.net.world.gates.veil0 = 0; w.tick(2.2);'), 0.05],
  t2left: [[10, 2, -212], [-14, 2.6, -222], go('middle', 230, 'window.__game.net.world.gates.veil0 = 0; w.tick(2.2);'), 0.05],
  t2top: [[0, 7.5, -209.5], [0, 1.4, -224], go('middle', 230, 'window.__game.net.world.gates.veil0 = 0; w.tick(1.2);'), 0.02],
  t2boss: [[-4, 2, -213], [0, 5.4, -234], go('futlong', 160, "window.__game.net.world.gates.veil0 = 0; for (let k = 0; k < 90 && V.boss?.do !== 'stare'; k++) w.tick(0.2); w.tick(1);"), 0.05],
  g1: [[3, 2, -213], [-5, 4.6, -226], go('futlong', 160, `w.tick(1); const all = [...window.__game.net.world.players.keys()]; const she = [...V.f.all.values()].filter((f) => f.ward)[1]; const at = () => { all.forEach((id, k) => id !== w.me && w.put(id, -5.4 + 1.1 * Math.sin(k * 2.4), -219.6 + 1.1 * Math.cos(k * 2.4))); }; window.__game.net.world.gates.veil0 = 0; for (let k = 0; k < 140 && V.boss?.do !== "wind"; k++) { {} if (V.boss?.do === "wind") at(); w.tick(0.1); } at(); w.tick(0.5); at(); w.tick(0.1);`), 0.03],
  g1b: [[3, 2, -213], [-5, 4.6, -226], go('futlong', 160, `w.tick(1); const all = [...window.__game.net.world.players.keys()]; const she = [...V.f.all.values()].filter((f) => f.ward)[1]; const at = () => { all.forEach((id, k) => id !== w.me && w.put(id, -5.4 + 1.1 * Math.sin(k * 2.4), -219.6 + 1.1 * Math.cos(k * 2.4))); }; window.__game.net.world.gates.veil0 = 0; for (let k = 0; k < 140 && V.boss?.do !== "wind"; k++) { {} if (V.boss?.do === "wind") at(); w.tick(0.1); } for (let q = 0; q < 22; q++) { at(); w.tick(0.1); }`), 0.03],
  g2: [[3, 2, -213], [-5, 4.6, -226], go('futlong', 160, `w.tick(1); const all = [...window.__game.net.world.players.keys()]; const she = [...V.f.all.values()].filter((f) => f.ward)[1]; const at = () => { all.forEach((id, k) => id !== w.me && w.put(id, -5.4 + 1.1 * Math.sin(k * 2.4), -219.6 + 1.1 * Math.cos(k * 2.4))); }; window.__game.net.world.gates.veil0 = 0; for (let k = 0; k < 140 && V.boss?.do !== "lock"; k++) { {} if (V.boss?.do === "wind") at(); w.tick(0.1); } w.tick(0.25);`), 0.03],
  g3: [[3, 2, -213], [-5, 4.6, -226], go('futlong', 160, `w.tick(1); const all = [...window.__game.net.world.players.keys()]; const she = [...V.f.all.values()].filter((f) => f.ward)[1]; const at = () => { all.forEach((id, k) => id !== w.me && w.put(id, -5.4 + 1.1 * Math.sin(k * 2.4), -219.6 + 1.1 * Math.cos(k * 2.4))); }; window.__game.net.world.gates.veil0 = 0; for (let k = 0; k < 140 && V.boss?.do !== "stare"; k++) { {} if (V.boss?.do === "wind") at(); w.tick(0.1); } w.tick(0.1);`), 0.03],
  g3b: [[3, 2, -213], [-5, 4.6, -226], go('futlong', 160, `w.tick(1); const all = [...window.__game.net.world.players.keys()]; const she = [...V.f.all.values()].filter((f) => f.ward)[1]; const at = () => { all.forEach((id, k) => id !== w.me && w.put(id, -5.4 + 1.1 * Math.sin(k * 2.4), -219.6 + 1.1 * Math.cos(k * 2.4))); }; window.__game.net.world.gates.veil0 = 0; for (let k = 0; k < 140 && V.boss?.do !== "stare"; k++) { {} if (V.boss?.do === "wind") at(); w.tick(0.1); } w.tick(0.3);`), 0.03],
  g7: [[3, 2, -213], [-5, 4.6, -226], go('futlong', 160, `w.tick(1); const all = [...window.__game.net.world.players.keys()]; const she = [...V.f.all.values()].filter((f) => f.ward)[1]; const at = () => { all.forEach((id, k) => id !== w.me && w.put(id, -5.4 + 1.1 * Math.sin(k * 2.4), -219.6 + 1.1 * Math.cos(k * 2.4))); }; window.__game.net.world.gates.veil0 = 0; for (let k = 0; k < 140 && V.boss?.do !== "stare"; k++) { {} if (V.boss?.do === "wind") at(); w.tick(0.1); } for (let q = 0; q < 14 && !window.__game.net.world.log.some((e) => e.what === "facehit" && e.seq > 0 && window.__game.net.world.time - e.t < 0.12); q++) w.tick(0.05); w.tick(0.05);`), 0.03],
  g6: [[0, 2, -221], [0, 4.6, -233], go('futlong', 160, 'window.__game.net.world.gates.veil0 = 0; for (let k = 0; k < 140 && V.boss?.do !== "stare"; k++) { w.put(w.me, 0, -221); w.tick(0.1); } w.tick(0.1);'), 0.02],
  g5: [[0, 4, -233.6], [0, 1.6, -214], go('middle', 200, 'window.__game.net.world.gates.veil0 = window.__game.net.world.gates.veil1 = 0; w.tick(2.2); V.leg = "futlong"; V.started = false; V.legT = 0; for (let k = 0; k < 90 && V.boss?.do !== "wind"; k++) w.tick(0.1); w.tick(0.6);'), 0.03, 7],
  nope: [[2.6, 2, -215.6], [0, 2.5, -221], go('futlong', 160, 'window.__game.net.world.gates.veil0 = 0; w.tick(5.6); const all = [...V.f.all.values()]; const c = all.find((f) => f.ward); const H = window.__game.net.world.horde; const k = H.id.indexOf(c.id); H.x[k] = 0; H.z[k] = -221; w.tick(0.1); window.__game.net.world.events.push({ k: "deck", what: "shot", p: w.me, g: 1, am: 9, b: 0, from: [2.6, 3.4, -215.6], to: [[0.1, 3.9, -220.6, 1, c.id, -1, 0]] }); const L = V.boss.id, q = H.id.indexOf(L); window.__game.net.world.events.push({ k: "deck", what: "shot", p: w.me, g: 1, am: 9, b: 0, from: [2.6, 3.4, -215.6], to: [[H.x[q], H.y[q] + 4.4, H.z[q] + 0.8, 1, L, -1, 0]] });'), 0.12],
  c1: [[0, 4, -236.6], [0, 7.4, -226], go('plug', 90, 'window.__game.net.world.gates.veil0 = window.__game.net.world.gates.veil1 = 0; w.put(w.me, 0, -245.4); w.tick(0.3); w.tick(10.9);'), 0.02],
  c2: [[10.4, 4, -235.4], [14.4, 6.6, -234], go('plug', 90, 'window.__game.net.world.gates.veil0 = window.__game.net.world.gates.veil1 = 0; w.put(w.me, 0, -245.4); w.tick(0.3); w.tick(11);'), 0.02],
  c3: [[0, 4, -236.6], [0, 7.4, -226], go('plug', 90, 'window.__game.net.world.gates.veil0 = window.__game.net.world.gates.veil1 = 0; w.put(w.me, 0, -245.4); w.tick(0.3); w.tick(8.5); for (const f of [...V.f.all.values()]) if (f.stall !== undefined && f.stall < 4) { f.still = 0; window.__game.net.world.horde.hp[window.__game.net.world.horde.id.indexOf(f.id)] = 0.01; } V.charge = V.long / 3; w.tick(0.4);'), 0.02],
  c4: [[0, 4, -236.6], [0, 7.4, -226], go('plug', 90, 'window.__game.net.world.gates.veil0 = window.__game.net.world.gates.veil1 = 0; w.put(w.me, 0, -245.4); w.tick(0.3); w.tick(7); const H = window.__game.net.world.horde; for (const f of [...V.f.all.values()]) if (f.stall !== undefined) { H.on[H.id.indexOf(f.id)] = 0; V.f.all.delete(f.id); } w.tick(0.9);'), 0.02],
  // (the cake, from by the magnet: swinging over; a long way off; nearer; jammed; and nearly here)
  cake0: [[0, 4, -243.4], [0, 13, -226], go('plug', 90, 'window.__game.net.world.gates.veil0 = window.__game.net.world.gates.veil1 = 0; w.put(w.me, 0, -245.4); w.tick(0.3); w.tick(2.2);'), 0.02],
  cake1: [[0, 4, -243.4], [0, 13, -226], go('plug', 90, 'window.__game.net.world.gates.veil0 = window.__game.net.world.gates.veil1 = 0; w.put(w.me, 0, -245.4); w.tick(0.3); w.tick(6);'), 0.02],
  cake2: [[0, 4, -243.4], [0, 13, -226], go('plug', 90, 'window.__game.net.world.gates.veil0 = window.__game.net.world.gates.veil1 = 0; w.put(w.me, 0, -245.4); w.tick(0.3); w.tick(6); V.charge = V.long * 0.2; w.tick(1.5);'), 0.02],
  cake3: [[0, 4, -243.4], [0, 13, -226], go('plug', 90, 'window.__game.net.world.gates.veil0 = window.__game.net.world.gates.veil1 = 0; w.put(w.me, 0, -245.4); w.tick(0.3); w.tick(6); for (let k = 0; k < 22; k++) { V.charge = V.long / 3; w.tick(0.1); }'), 0.02],
  cake5: [[3, 4, -240], [0, 15, -226], go('plug', 90, 'window.__game.net.world.gates.veil0 = window.__game.net.world.gates.veil1 = 0; w.put(w.me, 0, -245.4); w.tick(0.3); w.tick(6); for (let k = 0; k < 22; k++) { V.charge = V.long / 3; w.tick(0.1); }'), 0.02],
  cake4: [[0, 4, -243.4], [0, 13, -226], go('plug', 90, 'window.__game.net.world.gates.veil0 = window.__game.net.world.gates.veil1 = 0; w.put(w.me, 0, -245.4); w.tick(0.3); w.tick(6); V.boss.stage = 2; V.con.round = 2; for (let k = 0; k < 22; k++) { V.charge = V.long * 0.9; V.tugged = 0; w.tick(0.1); }'), 0.02],
  cake6: [[0, 4, -243.4], [0, 20, -226], go('plug', 90, 'window.__game.net.world.gates.veil0 = window.__game.net.world.gates.veil1 = 0; w.put(w.me, 0, -245.4); w.tick(0.3); w.tick(3.1);'), 0.02],
  cake7: [[0, 4, -243.4], [0, 20, -226], go('plug', 90, 'window.__game.net.world.gates.veil0 = window.__game.net.world.gates.veil1 = 0; w.put(w.me, 0, -245.4); w.tick(0.3); w.tick(6); V.charge = V.long * 0.3; w.tick(1.5); V.clock = 0.05; w.tick(0.8);'), 0.02],
  cake8: [[0, 4, -243.4], [0, 20, -226], go('plug', 90, 'window.__game.net.world.gates.veil0 = window.__game.net.world.gates.veil1 = 0; w.put(w.me, 0, -245.4); w.tick(0.3); w.tick(6); V.boss.stage = 2; V.charge = V.long * 0.93; w.tick(1); V.boss = null; V.charge = V.long; w.tick(1.2);'), 0.02],
  g4: [[0, 2, -211.5], [0, 4.4, -230], go('middle', 230, 'window.__game.net.world.gates.veil0 = 0; w.tick(1.4);'), 0.03],
  t1kneel: [[0, 0, -189], [2, 2.2, -203], go('bottom', 300, 'V.spent = 49.9; V.legT = 49.9; w.tick(9.4); V.boss.shield = 0.1; w.hit(); w.tick(2.3);'), 0.03],
  t1run: [[2, 0, -190], [8, 2.4, -203], go('bottom', 300, 'V.spent = 49.9; V.legT = 49.9; w.tick(5.6); V.boss.shield = 1; V.bossGuard && 0; window.__game.net.world.horde && (V.boss.shield = 0); V.boss.do = "stun"; V.boss.t = 0.05; V.boss.meal = V.orbs.find((o) => o.key === "D" && o.dome > 0); w.tick(1.1);'), 0.03],
  // (the bigger level, and then four fifths of it: Dec 30)
  far: [[8.6, 0, -188], [21, 2.5, -192], go('bottom', 300, 'V.spent = 0; w.tick(1.2);'), 0.05],
  farB: [[-9, 0, -191], [-21, 2.5, -199.6], go('bottom', 300, 'V.spent = 0; w.tick(1.2);'), 0.05],
  mid: [[-6, 2, -217], [14, 3, -221], go('middle', 200, 'V.spent = 80; window.__game.net.world.gates.veil0 = 0; w.tick(2);'), 0.05],
  glow: [[-28.6, 0, -188.6], [-20, 1.6, -200.5], go('bottom', 300, 'V.spent = 0; w.tick(2.5);'), 0.05, 1.6],
  bubble: [[21, 0, -183], [21, 1.5, -192], go('bottom', 300, 'V.spent = 0; w.tick(1.2);'), 0.05],
  bubbleB: [[-21, 0, -187.4], [-21, 1, -200], go('bottom', 300, 'V.spent = 0; w.tick(1.2);'), 0.05],
  cover: [[6.6, 0, -190.4], [3.2, 1.6, -206], go('bottom', 300, 'V.spent = 0; w.tick(1.2);'), 0.05],
  second: [[-21, 2, -211], [4, 3, -224], go('middle', 200, 'V.spent = 80; window.__game.net.world.gates.veil0 = 0; w.tick(2);'), 0.05],
  hill2: [[-3, 4, -244], [2, 7.5, -228], go('plug', 125, 'window.__game.net.world.gates.veil1 = 0; w.put(w.me, 0, -246.4); w.tick(9.3);'), 0.02],
  top: [[4, 4, -232], [0, 7, -248], go('futlong', 175, 'V.spent = 125; w.tick(6.4);'), 0.05],
  way: [[0, 0, -184], [0, 3.4, -206], go('bottom', 300, 'V.spent = 0; w.tick(1);'), 0.05],
  above: [[0, 0, -186], [0, 1, -214], go('bottom', 300, 'V.spent = 0; w.tick(1);'), 0.05, 24],
  chapel: [[-16, 0, -186], [-28, 2.4, -204], go('bottom', 300, 'V.spent = 0; w.tick(1.2);'), 0.05],
  long: [[27, 0, -183.5], [26, 2, -210], go('bottom', 300, 'V.spent = 0; w.tick(1.2);'), 0.05],
  nave: [[-27, 0, -192.4], [-27, 2, -206], go('bottom', 300, 'V.spent = 0; w.tick(1.2);'), 0.05],
  aisle: [[2, 0, -183.5], [0, 2.4, -206], go('vurst', 240, 'V.spent = 55; w.tick(6.3);'), 0.05],
  pews: [[-22, 0, -192.6], [-31, 1, -208], go('bottom', 300, 'V.spent = 0; w.tick(0.5); w.clear(); for (let i = 0; i < 250; i++) window.__game.net.world.horde.on[i] = 0; V.started = true; V.calm = -99; w.tick(0.3);'), 0.05],
  stacks: [[12, 0, -199], [28, 2, -190], go('bottom', 300, 'V.spent = 0; w.tick(1.2);'), 0.05],
  roof: [[-13.6, 0, -194], [4, 1.6, -212], go('bottom', 300, 'V.spent = 0; w.tick(1.2);'), 0.05, 3],
  tunnel: [[0, 0, -211], [0, 0.4, -219], go('middle', 200, 'V.spent = 80; window.__game.net.world.gates.veil0 = 0; w.tick(1.5);'), 0.05],
  // (the fight as it is on his map, Dec 29: everybody at once, and the bubbles)
  start: [[0, 0, -188.5], [0, 2.5, -200], go('bottom', 300, 'V.spent = 0; w.tick(1.2);'), 0.05],
  start2: [[-9, 0, -187.5], [6, 1.5, -199], go('bottom', 300, 'V.spent = 0; w.tick(4.5);'), 0.05],
  orb: [[6.5, 0, -192], [0, 2.4, -197.6], go('bottom', 300, 'V.spent = 0; w.tick(1.4);'), 0.05],
  inside: [[3.4, 0, -195.6], [0, 1.8, -197.6], go('bottom', 300, 'V.spent = 0; w.tick(1);'), 0.6],
  tier2: [[4, 0, -203], [0, 3.5, -212], go('middle', 220, 'V.spent = 75; window.__game.net.world.gates.veil0 = 0; w.tick(2.4);'), 0.05],
  tier2b: [[0, 2, -207], [2, 3.4, -218], go('middle', 220, 'V.spent = 75; window.__game.net.world.gates.veil0 = 0; w.tick(2.4);'), 0.05],
  tear: [[10, 0, -186], [-4, 2.4, -198], go('bottom', 262, "V.spent = 0; w.tick(0.4); V.leg = 'vurst'; V.started = false; w.tick(6.2); V.boss.tear = 0; V.boss.cd = 0; for (let k = 0; k < 60 && !(V.boss.orb && V.boss.t < 0.7); k++) { V.boss.cd = 0; w.tick(0.1); }"), 0.03],
  chaps: [[2, 2, -218], [0, 7, -231], go('futlong', 195, 'V.spent = 105; w.tick(6.2);'), 0.05],
  concert: [[2, 4, -238], [0, 7.4, -226], go('plug', 145, 'window.__game.net.world.gates.veil1 = 0; w.put(w.me, 0, -240); w.tick(6.1);'), 0.02],
  concert2: [[0, 4, -240], [0, 7, -226], go('plug', 145, 'window.__game.net.world.gates.veil1 = 0; w.put(w.me, 0, -240); w.tick(10.3);'), 0.02],
  module: [[-6, 4, -228], [3, 7, -240], go('middle', 200, 'window.__game.net.world.gates.veil0 = 0; w.tick(1.2);'), 0.05],
  volley2: [[1, 4, -236], [-3, 6.6, -226], go('plug', 145, 'window.__game.net.world.gates.veil1 = 0; w.put(w.me, 0, -240); w.tick(12.25);'), 0.02],
  behind: [[0, 4, -231], [0, 2.4, -214], go('plug', 145, 'window.__game.net.world.gates.veil1 = 0; w.put(w.me, 0, -240); w.tick(4);'), 0.02],
  come1: [[3, 0, -186], [0, 5, -207], go('vurst', 240, 'w.tick(1.9);'), 0.05],
  come2: [[3, 0, -186], [0, 5, -206], go('vurst', 240, 'w.tick(2.85);'), 0.05],
  come3: [[3, 0, -186], [0, 5, -206], go('vurst', 240, 'w.tick(3.42);'), 0.05],
  come4: [[3, 0, -186], [0, 3.4, -200], go('vurst', 240, 'w.tick(4.27);'), 0.05],
  come5: [[3, 0, -186], [0, 3.6, -200], go('vurst', 240, 'w.tick(5.25);'), 0.05],
  vurst: [[5, 0, -186], [0, 3, -198], go('vurst', 240, 'w.tick(6.6);'), 0.05],
  wind: [[4, 0, -186], [0, 2.4, -198], go('vurst', 240, "w.tick(6); w.vurst('wind'); w.tick(0.85);"), 0.03],
  charge: [[6, 0, -186], [0, 2, -196], go('vurst', 240, "w.tick(6); w.vurst('wind'); w.tick(1.3);"), 0.03],
  raise: [[4, 0, -187], [0, 2.8, -197], go('vurst', 240, "w.tick(6); w.vurst('raise'); w.tick(0.85);"), 0.03],
  slam: [[4, 0, -184], [0, 2, -197], go('vurst', 240, "w.tick(6); w.vurst('raise'); w.tick(1.3);"), 0.03],
  sweep: [[4, 0, -188], [0, 2.8, -197], go('vurst', 240, "w.tick(6); w.vurst('sweep'); w.tick(0.5);"), 0.03],
  rend: [[4, 0, -185], [0, 2.2, -197], go('vurst', 240, "w.tick(6); w.vurst('rend'); w.tick(0.85);"), 0.03],
  rent: [[6, 0, -185], [0, 2.4, -196], go('vurst', 240, "w.tick(6); w.vurst('rend'); w.tick(1.3);"), 0.03],
  rentstays: [[6, 0, -185], [0, 2.4, -196], go('vurst', 240, "w.tick(6); w.vurst('rend'); w.tick(3.6);"), 0.03],
  leapt: [[4, 0, -184], [0, 5, -196], go('vurst', 240, "w.tick(6); w.vurst('leap'); w.tick(0.65);"), 0.03],
  stun: [[4, 0, -187], [0, 2.4, -197], go('vurst', 240, "w.tick(6); V.boss.shield = 0.1; w.hit(); w.tick(1.6);"), 0.03],
  second: [[5, 0, -184], [0, 4, -200], go('vurst', 240, "w.tick(6); V.boss.shield = 0.1; w.hit(); w.tick(1); V.boss.hp = V.boss.max * 0.667; w.hit(); w.tick(3.4);"), 0.03],
  dying: [[4, 0, -186], [0, 3, -198], go('vurst', 240, "w.tick(6); V.boss.stage = 2; V.boss.shield = 0.1; w.hit(); w.tick(1); V.boss.hp = 1; w.hit(); w.tick(0.9);"), 0.03],
  wisher: [[2, 0, -187], [0, 2, -196], go('bottom', 270, "w.tick(0.1); V.queue = []; V.one_(42, [0, 0, -196]); for (let k = 0; k < 60 && ![...V.f.all.values()].some((f) => f.do === 'aim'); k++) w.tick(0.1); w.tick(0.8);"), 0.03],
  sent: [[3, 0, -184], [0, 2, -197], go('bottom', 270, "w.tick(0.1); V.queue = []; V.one_(42, [0, 0, -200]); V.one_(42, [5, 0, -200]); for (let k = 0; k < 60 && ![...V.f.all.values()].some((f) => f.do === 'fire'); k++) w.tick(0.1); w.tick(0.75);"), 0.03],
  looked: [[4, 0, -183.5], [-38, 2.4, -189], go('bottom', 262, "w.tick(0.1); V.queue = []; V.wall_([13, 0, -198.6], 3, 0, ['L']); w.tick(1.6);"), 0.4],
  minded: [[1, 0, -188], [13, 1.4, -198], go('bottom', 262, "w.tick(0.1); V.queue = []; V.wall_([13, 0, -198.6], 3, 0, ['L']); w.tick(1.6);"), 0.4],
  begin: [[0, 0, -191], [0, 1, -197], "w.tick(0.9);", 0.05],
  veil: [[4, 0, -191], [-3, 3, -206], go('bottom', 270, 'w.tick(3);'), 0.4],
  veilNear: [[1, 1.8, -204.6], [-2, 4.5, -212], go('bottom', 270, 'w.tick(3);'), 0.4],
  veilTop: [[-6, 2, -216], [4, 5, -226], go('middle', 200, 'w.tick(3);'), 0.4],
  wall: [[1.5, 0, -188], [0, 1.4, -200], go('bottom', 270, 'w.tick(0.1); V.queue = []; V.wall_([0, 0, -201], 4, 2); w.tick(1.6);'), 0.2],
  wallSide: [[-12, 0, -196], [0, 1.4, -200], go('bottom', 270, 'w.tick(0.1); V.queue = []; V.wall_([0, 0, -201], 4, 2); w.tick(1.6);'), 0.2],
  door: [[0, 0, -183], [0, 6, -230], '', 0.4],
  franks: [[-9, 0, -187], [-3, 1.3, -198], go('bottom', 298, "w.tick(3.6);"), 0.1],
  usher: [[-1, 0, -190], [-7, 1.6, -199], go('bottom', 296, "w.tick(4.2);"), 0.1],
  dome: [[7, 2, -209], [0, 3.2, -212.5], go('middle', 200, 'w.tick(2.2);'), 0.1],
  sunk: [[7, 2, -209], [0, 3.2, -212.5], go('middle', 200, "w.tick(2.2); const f = [...V.f.all.values()].find((o) => o.R); w.tick(0.05); for (const [x, y, z] of [[2.1, 3.6, -210.4], [2.6, 3.2, -211]]) window.__game.net.world.events.push({ k: 'deck', what: 'shot', p: w.me, g: 1, am: 5, b: 1, from: [7, 3.5, -209], to: [[x, y, z, 3, f.id]] }); w.tick(0.2);"), 0.05],
  burst: [[7, 2, -209], [0, 3.2, -212.5], go('middle', 200, "w.tick(2.2); const f = [...V.f.all.values()].find((o) => o.R); w.put(w.bot, 1, -211.5); window.__game.net.world.events.push({ k: 'kill', id: f.id, kind: 32, x: 0, y: 3, z: -212, dx: 0, dz: 0, cause: 'gun', by: w.bot }); const h = window.__game.net.world.horde; for (let i = 0; i < h.used; i++) if (h.on[i] && h.id[i] === f.id) (h.on[i] = 0), h.alive--; w.tick(0.1);"), 0.05],
  burst2: [[7, 2, -209], [0, 3.2, -212.5], go('middle', 200, "w.tick(2.2); const f = [...V.f.all.values()].find((o) => o.R); w.put(w.bot, 1, -211.5); window.__game.net.world.events.push({ k: 'kill', id: f.id, kind: 32, x: 0, y: 3, z: -212, dx: 0, dz: 0, cause: 'gun', by: w.bot }); const h = window.__game.net.world.horde; for (let i = 0; i < h.used; i++) if (h.on[i] && h.id[i] === f.id) (h.on[i] = 0), h.alive--; w.tick(0.2);"), 0.05],
  within: [[2.6, 2, -211.5], [0, 3.3, -211], go('middle', 200, 'w.tick(2.2);'), 0.1],
  far: [[4, 0, -196], [0, 3, -211], go('middle', 200, 'window.__game.net.world.gates.veil0 = 0; w.tick(3);'), 0.1],
  middle: [[-16, 2, -207], [4, 3, -224], go('middle', 186, 'w.tick(9);'), 0.1],
  gluttons: [[-6, 2, -213], [-14, 2.6, -222], go('middle', 180, "w.tick(0.1); V.queue.splice(0, 2); V.legT = 16; w.tick(3);"), 0.1],
  flames: [[2, 0, -187], [0, 1.2, -196], go('middle', 200, 'w.tick(0.1); V.queue = []; V.one_(40, [1, 0, -198]); w.tick(3.3);'), 0.1],
  isleOver: [[-41, 1, -188.5], [-4, 1.6, -198], go('bottom', 262, "w.tick(0.1); V.queue = []; V.wall_([-4, 0, -199], 4, 2, []); w.tick(1.6);"), 0.4, 1.3],
  isleFrom: [[-26.6, 0, -187], [-40, 2, -190], go('bottom', 262, "w.tick(0.1); V.queue = []; V.one_(35, [-45, 1, -188]); w.tick(1.2);"), 0.4],
  isleOn: [[-46, 1, -186], [-10, 1.5, -197], go('bottom', 262, "w.tick(0.1); V.queue = []; V.wall_([-4, 0, -199], 4, 2, []); w.tick(1.6);"), 0.4],
  burn: [[-11, 4, -229], [2, 5, -238], go('futlong', 160, "for (let k = 0; k < 90 && V.boss?.do !== 'stare'; k++) w.tick(0.2); w.tick(1.2);"), 0.1],
  futlong: [[11, 4, -229], [0, 6, -238], go('futlong', 160, "for (let k = 0; k < 90 && V.boss?.do !== 'stare'; k++) w.tick(0.2); w.tick(0.9);"), 0.1],
  plug: [[3, 4, -231], [0, 6, -242], go('plug', 125, 'w.put(w.bot, 14, -228); w.tick(1);'), 0.1],
  hill: [[11, 4, -229], [-2, 5, -239], go('plug', 118, "w.put(w.bot, 0, -240); w.tick(1.6); V.charge = 17; w.tick(5);"), 0.1],
  ghrill: [[-9, 4, -229], [6, 6, -234], go('plug', 90, "w.put(w.bot, 0, -240); w.tick(1.6); V.charge = 37; V.pulled = 1; w.tick(5);"), 0.1],
  couple: [[0, 4, -231], [0, 3, -217], go('plug', 58, "w.put(w.bot, 0, -240); w.tick(1.6); V.charge = 56; V.pulled = 2; w.tick(3.4);"), 0.1],
  magnets: [[0, 4, -229], [0, 7, -241], go('plug', 55, "w.put(w.bot, 0, -240); w.tick(1.6); V.charge = 20; w.tick(8); V.charge = 56; V.pulled = 2; w.tick(4);"), 0.1],
  won: [[6, 4, -230], [-2, 13, -236], go('plug', 80, "w.put(w.bot, 0, -240); w.tick(1.6); V.charge = V.long - 0.1; V.pulled = 3; for (let k = 0; k < 20 && V.act !== 'clear'; k++) { V.boss = null; V.charge = V.long - 0.1; w.put(w.me, 0, -236); w.tick(0.2); } w.tick(2.4);"), 0.1],
  wonlight: [[6, 4, -230], [-2, 13, -236], go('plug', 80, "w.put(w.bot, 0, -240); w.tick(1.6); V.charge = V.long - 0.1; V.pulled = 3; for (let k = 0; k < 20 && V.act !== 'clear'; k++) { V.boss = null; V.charge = V.long - 0.1; w.put(w.me, 0, -236); w.tick(0.2); } w.tick(14.5);"), 0.1],
  wonawe: [[6, 4, -230], [-2, 13, -236], go('plug', 80, "w.put(w.bot, 0, -240); w.tick(1.6); V.charge = V.long - 0.1; V.pulled = 3; for (let k = 0; k < 20 && V.act !== 'clear'; k++) { V.boss = null; V.charge = V.long - 0.1; w.put(w.me, 0, -236); w.tick(0.2); } w.tick(16.8);"), 0.1],
  wonrun: [[6, 4, -230], [-2, 13, -236], go('plug', 80, "w.put(w.bot, 0, -240); w.tick(1.6); V.charge = V.long - 0.1; V.pulled = 3; for (let k = 0; k < 20 && V.act !== 'clear'; k++) { V.boss = null; V.charge = V.long - 0.1; w.put(w.me, 0, -236); w.tick(0.2); } w.tick(19.6);"), 0.1],
  wonin: [[6, 4, -230], [-2, 13, -236], go('plug', 80, "w.put(w.bot, 0, -240); w.tick(1.6); V.charge = V.long - 0.1; V.pulled = 3; for (let k = 0; k < 20 && V.act !== 'clear'; k++) { V.boss = null; V.charge = V.long - 0.1; w.put(w.me, 0, -236); w.tick(0.2); } w.tick(22.3);"), 0.1],
  wonin2: [[6, 4, -230], [-2, 13, -236], go('plug', 80, "w.put(w.bot, 0, -240); w.tick(1.6); V.charge = V.long - 0.1; V.pulled = 3; for (let k = 0; k < 20 && V.act !== 'clear'; k++) { V.boss = null; V.charge = V.long - 0.1; w.put(w.me, 0, -236); w.tick(0.2); } w.tick(24.6);"), 0.1],
  rush: [[0, 0, -191], [0, 1, -199], go('bottom', 300, 'w.tick(4.3);'), 0.05],
  volley: [[0, 0, -186], [0, 2, -199], go('bottom', 262, "w.tick(0.1); V.queue = []; for (const x of [-8, -4, 0, 4, 8]) V.one_(35, [x, 0, -197]); for (let k = 0; k < 160 && V.f.shots.length < 5; k++) w.tick(0.05);"), 0.03],
  near: [[7, 0, -186], [-2, 1.6, -199], go('bottom', 262, "w.tick(0.1); V.queue = []; V.wall_([0, 2, -212], 4, 0, ['l'], 16.4); w.tick(9);"), 0.05],
  smack: [[4, 0, -186], [0, 2.4, -197], go('vurst', 240, "w.tick(6); w.vurst('sweep'); w.tick(0.75);"), 0.03],
  swarm1: [[0, 0, -190.6], [0, 1.6, -203], go('bottom', 300, 'V.spent = 0; w.tick(0.4);'), 0.05],
  swarm2: [[0, 0, -190.6], [0, 1.4, -203], go('bottom', 300, 'V.spent = 0; w.tick(3);'), 0.05],
  march1: [[4, 0, -188], [0, 2.6, -210], go('bottom', 262, "w.tick(0.1); V.queue.splice(0, 2); V.legT = 40; w.tick(3.2);"), 0.05],
  march2: [[4, 0, -188], [0, 1.4, -200], go('bottom', 262, "w.tick(0.1); V.queue.splice(0, 2); V.legT = 40; w.tick(8.4);"), 0.05],
  again: [[4, 0, -187], [0, 2.8, -197], go('vurst', 240, "w.tick(6); w.vurst('raise'); w.tick(1.02); Object.assign(V.boss, { do: 'again', t: 0.62, n: V.boss.n + 1 }); w.tick(0.42);"), 0.03],
  roar: [[4, 0, -186], [0, 3, -198], go('vurst', 240, "w.tick(6); V.boss.stage = 2; V.boss.shield = 0.1; w.hit(); w.tick(1); V.boss.hp = 1; w.hit(); w.tick(1.2);"), 0.03],
  hung: [[4, 4, -229], [0, 13, -238], go('futlong', 160, 'w.tick(1.2);'), 0.03],
  heap: [[4, 4, -229], [0, 6, -238], go('futlong', 160, 'w.tick(2.9);'), 0.03],
  tall: [[4, 4, -229], [0, 7, -238], go('futlong', 160, 'w.tick(4.9);'), 0.03],
  roar2: [[4, 4, -227], [0, 7, -238], go('futlong', 160, "w.tick(6.5); Object.assign(V.boss, { do: 'dying', t: 3.6, n: V.boss.n + 1 }); w.tick(1.1);"), 0.03],
  over: [[4, 4, -227], [0, 6, -238], go('futlong', 160, "w.tick(6.5); Object.assign(V.boss, { do: 'dying', t: 3.6, n: V.boss.n + 1 }); w.tick(3.2);"), 0.03],
  haul: [[5, 4, -226], [0, 16, -250], go('plug', 118, "w.put(w.bot, 0, -240); w.tick(1.6); V.charge = 34; V.pulled = 1; w.tick(1.5);"), 0.1],
  down: [[6, 4, -230], [-2, 13, -236], go('plug', 20, "window.__game.net.world.gates.veil0 = window.__game.net.world.gates.veil1 = 0; w.put(w.bot, 0, -240); w.tick(1.6); V.charge = 74.5; V.pulled = 3; for (let k = 0; k < 20 && V.act !== 'clear'; k++) { w.put(w.me, 0, -236); w.tick(0.2); } w.tick(4.1);"), 0.1],
  party: [[6, 4, -230], [-2, 13, -236], go('plug', 20, "window.__game.net.world.gates.veil0 = window.__game.net.world.gates.veil1 = 0; w.put(w.bot, 0, -240); w.tick(1.6); V.charge = 74.5; V.pulled = 3; for (let k = 0; k < 20 && V.act !== 'clear'; k++) { w.put(w.me, 0, -236); w.tick(0.2); } w.tick(7);"), 0.1],
  // (the clock's run out, and not for the first time; and the screen going off at the end of it)
  again1: [[0, 0, -190], [0, 12, -232], go('bottom', 0.1, 'window.__game.net.world.dir.late = 1; w.tick(2.4);'), 0.02],
  again2: [[0, 0, -190], [0, 12, -232], go('bottom', 0.1, 'window.__game.net.world.dir.late = 1; w.tick(3.6);'), 0.02],
  again3: [[0, 0, -190], [0, 12, -232], go('bottom', 0.1, 'window.__game.net.world.dir.late = 1; w.tick(4.6);'), 0.02],
  again4: [[0, 0, -190], [0, 12, -232], go('bottom', 0.1, 'window.__game.net.world.dir.late = 1; w.tick(4.6); const s = window.__game.switchOff; s.flat = true; s.off(0.11); document.body.classList.add("switched-off");'), 0.02],
  late: [[0, 0, -190], [0, 12, -232], go('bottom', 0.1, 'w.tick(0.9);'), 0.1],
  street: [[0, 0, -190], [0, 14, -232], go('bottom', 0.1, 'w.tick(3);'), 0.1],
  up: [[0, 0, -190], [0, 14, -232], go('bottom', 0.1, 'w.tick(4.1);'), 0.1],
};
const [dir = 'stills', names = Object.keys(PLACES).join()] = process.argv.slice(2);
mkdirSync(dir, { recursive: true });
if (!process.env.BUILT) execFileSync(process.execPath, [join(root, 'scripts', 'build.mjs')], { stdio: 'ignore' });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.wasm': 'application/wasm' };
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const file = normalize(join(out, path.endsWith('/') ? `${path}index.html` : path));
  if (!file.startsWith(out) || !existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
  res.end(readFileSync(file));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const errors = [];
const groups = Map.groupBy(names.split(','), (n, i) => i % 2);
await Promise.all([...groups].map(async ([, list]) => {
  const page = await (await browser.newContext({ viewport: process.env.TALL ? { width: 390, height: 844 } : { width: 1280, height: 720 } })).newPage();
  page.on('response', (r) => r.status() === 404 && errors.push('missing: ' + new URL(r.url()).pathname));
  page.on('pageerror', (e) => errors.push(String(e.stack ?? e)));
  page.on('console', (m) => !/Clock/.test(m.text()) && (m.type() === 'error' || /shader|THREE/i.test(m.text())) && errors.push(m.text().slice(0, 900)));
  for (const name of list) {
    const [at, to, prep, run, up = 0] = PLACES[name];
    await page.goto(`http://127.0.0.1:${server.address().port}/?level=3&cp=25`);
    await page.waitForFunction(() => window.__game?.stats.frames > 3, null, { timeout: 60000 });
    await page.evaluate(() => { document.querySelector('[data-action="solo"]').click(); });
    await page.evaluate((more) => { const b = window.__game.bots; for (const c of ['maid', 'bestman', 'caterer', ...Array(more).fill(undefined)]) b?.add(c); }, Number(process.env.MORE ?? 0));
    await page.waitForFunction(() => { const d = window.__game.net?.world?.dir; if (['ambush', 'nearly'].includes(d?.stage)) d.t = 99; return d?.dk?.t > 0.2; }, null, { timeout: 60000 });
    await page.evaluate(([at, to, prep, run, SHOOT, up]) => {
      const g = window.__game;
      const W = g.net.world;
      g.renderer.setAnimationLoop(null);
      const me = W.players.get(g.net.myId);
      const face = () => { const [dx, dz] = [to[0] - at[0], to[2] - at[2]]; (g.yaw = Math.atan2(-dx, -dz)), (g.pitch = Math.atan2(to[1] - 1.6 - at[1], Math.hypot(dx, dz))); };
      const put = (id, x, z) => Object.assign(W.players.get(id).m, { x, y: (z < -231 ? 4 : z < -209 ? 2 : 0) + (id === g.net.myId ? up : 0), z, vx: 0, vy: 0, vz: 0, g: 1 });
      const h = W.horde;
      const idx = (id) => [...h.id].findIndex((v, i) => v === id && h.on[i]);
      put(g.net.myId, at[0], at[2]), face();
      me.c.invincible = true;
      for (const p of W.players.values()) if (p !== me && !SHOOT) p.c.rl = 9e9, (p.c.invincible = true); // (or they're all dead before you've seen them)
      let V = W.dir.dk;
      // (the game's own clock, a thirtieth at a time, whatever this machine can manage)
      const step = (s, mine) => { for (let t = 0; t < s; t += 1 / 30) { if (mine && !(V.act === 'on')) put(g.net.myId, me.m.x, me.m.z); face(); g.time += 1 / 30; g.updatePlay(1 / 30); } };
      const w = {
        me: g.net.myId, bot: [...W.players.keys()].find((id) => id !== g.net.myId), put,
        tick: (s) => step(s),
        at: (L, x, z) => { const i = idx(L.id); (h.x[i] = x), (h.z[i] = z); },
        // (made to do something in particular; and one shot, wherever it's aimed)
        vurst: (what) => { const L = V.boss; const i = idx(L.id); (h.x[i] = 0), (h.z[i] = -197), (h.y[i] = 0), (h.yaw[i] = Math.PI), (L.do = 'go'), (L.cd = 0), (L.last = '__'); const r = W.rand; const names = { sweep: 1, raise: 1, wind: 1, rend: 1, leap: 1 }; for (let n = 0; n < 400 && L.do !== what; n++) { L.do === 'go' || ((L.do = 'go'), (L.cd = 0), (L.last = '__'), (L.stage = what === 'leap' ? 1 : L.stage)); if (what === 'sweep') put(g.net.myId, 0, -193); (h.x[i] = 0), (h.z[i] = -197), (h.yaw[i] = Math.PI); step(1 / 30, false); } void r, names; },
        hit: () => W.horde.rules?.(V.boss.id, 9, g.net.myId, 'gun'),
        kill: () => { for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] > 38) W.dir.dk.f.all.delete(h.id[i]), W.events.push({ k: 'kill', id: h.id[i], kind: h.kind[i], x: h.x[i], y: h.y[i], z: h.z[i], dx: 0, dz: 0, cause: 'gun' }), (h.on[i] = 0), h.alive--; },
        clear: () => { for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === 24) (h.on[i] = 0), h.alive--; V.f.all.clear(); },
      };
      new Function('V', 'w', prep)(V, w);
      put(g.net.myId, at[0], at[2]);
      step(run, true);
      g.render();
    }, [at, to, prep, run, Boolean(process.env.SHOOT), up]);
    await page.screenshot({ path: join(dir, `${name}.png`) });
    // INFO=1: what it took to draw, and to send
    if (process.env.INFO) console.log(name, await page.evaluate(() => { const g = window.__game, i = g.renderer.info; i.autoReset = false; i.reset(); g.render(); const r = { calls: i.render.calls, tris: i.render.triangles, alive: g.net.world.horde.alive, dogs: g.dogs.size }; i.autoReset = true; const t = performance.now(); for (let k = 0; k < 20; k++) g.updatePlay(1 / 60); return JSON.stringify({ ...r, step: ((performance.now() - t) / 20).toFixed(1) }); }));
    console.log(name);
  }
  await page.close();
}));
for (const e of [...new Set(errors)].slice(0, 8)) console.log('ERR', e);
await browser.close();
server.close();
process.exit(errors.length ? 1 : 0);
