// Level 3's jumps, drawn: plain blocks in flat colours and nothing else, on purpose. How it's going to look hasn't been decided (the Groom, Dec 26: “basic building blocks and no
// textures”), and it's somebody else's job: docs/level-3-visual-handoff.md. Everything here is only what you see. What's solid, what moves and when is leaps.js, and none of
// it's worked out from what's drawn, so all of this can be thrown away and done properly: draw the same shapes in the same places, and it plays the same.
import * as THREE from 'three';
import { CHOIR, CULTIST, devotee } from './horde.js';
import { leaps } from './leaps.js';
import { DecksView } from './decksview.js';
import { dressed } from './leapslook.js';
import { LeapsBoard } from './leapsboard.js';
import { inRoom } from './leapsrun.js';
import { Ambush } from './ambushview.js';
import { Nearly } from './nearly.js';
import { Opening } from './opening.js';

// What each kind of thing is, by its name in leaps.js. The first lot are what you can stand on: nothing else is, so they must never look alike
const STAND = { lit: 0xf2ead6, black: 0xf2ead6, floor: 0xcfd6df, lip: 0xf2ead6, moss: 0x7fa866, bed: 0x8a6a48, hedge: 0x4f7a4a, dome: 0x9fc0d8 };
const SLIP = { hull: 0x566074, inside: 0x73808f, blocks: 0x4a5568, pale: 0xb9c2cc, rock: 0x41465a, green: 0x5f7f78, post: 0x8791a3, can: 0x667086, cap: 0x4d576b, glass: 0x9fd4e8, panel: 0xc0841c, wall: 0x566074 };
const C = { block: 0xe8693f, edge: 0xffb52e, rail: 0xffd21f, steam: 0xffffff, bang: 0xdff6ff, ring: 0x59d3e8, cult: 0x07080c, eye: 0xfff0c0, shaft: 0x5a6b8c, girder: 0x78839a, sail: 0x9a6a1a, door: 0xe8693f, bolt: 0xb07bff, earth: 0x1f5fbd, air: 0x7cc4ff };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// Level 3's scenery, for game.js: the opening, and then this
export class Station extends Opening {
  constructor(game) {
    super(game);
    this.leaps = new (/[?&]look=0/.test(location.search) ? LeapsView : dressed(LeapsView))(game); // (how it looks: leapslook.js)
  }
  update(d, dt, time, posOf, dogs, gateOn) {
    super.update(d, dt, time);
    this.leaps.update(d, dt, time);
    if (d.lp?.tb) (this.board ??= new LeapsBoard(this.game, this.leaps.root)).update(d.lp.tb, this.leaps.T ?? d.lp.T);
    // (how far you've got, between them and the fights: nearly.js)
    if (d.st === 'nearly') this.nearly ??= new Nearly(this);
    this.nearly?.update(d, dt, time);
    // (the fights after them: made while that's still black, so nobody has to wait for it)
    if (!this.decks && this.leaps.look && (d.st === 'decks' || d.st === 'nearly' || d.st === 'ambush')) this.decks = new DecksView(this.game, this.leaps, this.cake);
    this.decks?.update(d, dt, time, gateOn);
    // (how you get from the jumps to the last fight, on that: ambushview.js)
    if (d.st === 'ambush' && this.decks?.tiers) this.ambush ??= new Ambush(this);
    this.ambush?.update(d, dt, time);
    this.game.ps1.fine = d.st === 'ambush' || (d.st === 'nearly' && Boolean(this.nearly?.given?.on)); // (finemark.js)
  }
  film(d, dt) {
    return this.ambush?.film(d) || this.nearly?.film(d) || this.decks?.tiers?.film(d, dt) || this.leaps.film?.(d, dt) || super.film(d, dt);
  }
  react(e) {
    if (e.k === 'leap') this.leaps.react(e);
    if (e.k === 'kill' && (e.kind === CULTIST || e.kind === CHOIR)) this.leaps.killed?.(e);
    else if (e.k === 'kill' && devotee(e.kind)) this.decks?.killed(e);
    if (e.k === 'deck') this.decks?.react(e);
    if (e.k === 'hit' && (e.cause === 'gun' || e.cause === 'cast')) this.decks?.guns?.struck(e);
  }
  air() {
    return this.leaps.root.visible || this.decks?.on ? [0x02040a, 900, 4000] : super.air();
  }
  skyLight() {
    return this.leaps.root.visible || this.decks?.on ? this.leaps.look ? [1.7, 1.3] : [4.2, 3.4] : super.skyLight();
  }
  dispose() {
    this.board?.dispose();
    this.game.ps1.fine = false;
    this.ambush?.dispose();
    this.nearly?.dispose();
    this.decks?.dispose();
    this.leaps.dispose();
    super.dispose();
  }
}

class LeapsView {
  constructor(game) {
    this.game = game;
    this.J = leaps();
    this.root = new THREE.Group();
    this.root.visible = false;
    game.scene.add(this.root);
    this.mats = new Map();
    this.cube = new THREE.BoxGeometry(1, 1, 1);
    this.lots = new Map(); // colour → [matrix]
    this.still();
    this.moving();
    this.sky();
    this.hud();
    this.root.traverse((o) => o.isMesh && !o.userData.moves && !o.isInstancedMesh && ((o.matrixAutoUpdate = false), o.updateMatrix()));
  }

  mat(color, o = {}) {
    const k = color + JSON.stringify(o);
    if (!this.mats.has(k)) this.mats.set(k, o.flat ? new THREE.MeshBasicMaterial({ color, fog: false, ...(o.see ? { transparent: true, opacity: o.see, depthWrite: false, side: THREE.DoubleSide } : {}) }) : this.game.lambert({ color, ...(o.see ? { transparent: true, opacity: o.see } : {}) }));
    return this.mats.get(k);
  }
  add(geo, mat, x = 0, y = 0, z = 0, to = this.root) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    to.add(m);
    return m;
  }
  // a block, for good: all of one colour are drawn in one go
  block(color, m) {
    if (!this.lots.has(color)) this.lots.set(color, []);
    this.lots.get(color).push(m);
  }
  box(color, b, over = 0) {
    this.block(color, new THREE.Matrix4().compose(V((b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, (b.z0 + b.z1) / 2), new THREE.Quaternion(), V(b.x1 - b.x0 + over, b.y1 - b.y0 + over, b.z1 - b.z0 + over)));
  }
  // one from here to there, w wide and d deep
  beam(color, a, b, w, d = w) {
    const [p, q] = [V(...a), V(...b)];
    this.block(color, new THREE.Matrix4().compose(p.clone().lerp(q, 0.5), new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), q.clone().sub(p).normalize()), V(w, p.distanceTo(q), d)));
  }

  // --- What never moves ---
  still() {
    const { J } = this;
    for (const b of J.B) {
      if (b.m === 'cap' || b.m === 'can') continue; // (steps, for the sums. Round: below)
      if (b.m === 'glass') this.add(this.cube, this.mat(SLIP.glass, { see: 0.25 }), (b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, (b.z0 + b.z1) / 2).scale.set(b.x1 - b.x0, b.y1 - b.y0, b.z1 - b.z0);
      else this.box(STAND[b.m] ?? SLIP[b.m] ?? SLIP.hull, b);
      // (an amber line round what you jump to)
      if (b.m === 'lit' || b.m === 'black' || b.m === 'lip') {
        const y = { y0: b.y1 - 0.16, y1: b.y1 + 0.01 };
        const e = 0.07;
        for (const o of [{ x0: b.x0 - e, x1: b.x0 + e, z0: b.z0 - e, z1: b.z1 + e }, { x0: b.x1 - e, x1: b.x1 + e, z0: b.z0 - e, z1: b.z1 + e }, { x0: b.x0 - e, x1: b.x1 + e, z0: b.z0 - e, z1: b.z0 + e }, { x0: b.x0 - e, x1: b.x1 + e, z0: b.z1 - e, z1: b.z1 + e }]) this.box(C.edge, { ...o, ...y });
      }
    }
    // the round backs: nothing to stand on
    for (const c of J.CAPS) {
      if (!c.on) continue;
      const m = this.add(new THREE.CylinderGeometry(1, 1, c.long, 12, 1, false, -Math.PI / 2, Math.PI).rotateX(-Math.PI / 2), this.mat(SLIP[c.m] ?? SLIP.hull), c.x, c.y, c.z);
      m.scale.set(c.half, c.high, 1);
      m.rotation.y = c.along ? 0 : Math.PI / 2;
    }
    // cans, girders and sails (girders and sails: you bounce off. k: how big)
    for (const [what, a, b, k] of J.DRESS) {
      if (what === 'can') {
        const [p, q] = [V(...a), V(...b)];
        const m = this.add(new THREE.CylinderGeometry(k, k, p.distanceTo(q), 14), this.mat(SLIP.can), ...p.clone().lerp(q, 0.5).toArray());
        m.quaternion.setFromUnitVectors(V(0, 1, 0), q.sub(p).normalize());
      } else if (what === 'girder') this.beam(C.girder, a, b, k * 1.2);
      else this.beam(C.girder, a, b, 0.5), this.beam(C.sail, a, b, k * 2, 0.12);
    }
    for (const [[x, y, z], [a, b]] of J.SHAFT) this.beam(C.shaft, [x - a * 7, y - 27, z - b * 7], [x + a * 8, y + 31, z + b * 8], 2.6);
    // the drum, and the bit of a ledge round it
    for (const c of J.CYL) this.add(new THREE.CylinderGeometry(c.r, c.r, c.y1 - c.y0, 40), this.mat(SLIP.hull), c.x, (c.y0 + c.y1) / 2, c.z);
    for (const o of J.RING) this.add(new THREE.CylinderGeometry(o.r1, o.r1, 0.3, 40), this.mat(STAND.lit), o.x, o.y - 0.15, o.z);
    // the ways in, and the checkpoints
    for (const [[x, y, z], w, h, way] of J.FRAME) {
      const [a, b] = J.WAY[way][1];
      for (const e of [-1, 1]) this.beam(C.edge, [x + a * e * (w / 2 + 0.06), y, z + b * e * (w / 2 + 0.06)], [x + a * e * (w / 2 + 0.06), y + h, z + b * e * (w / 2 + 0.06)], 0.14);
      this.beam(C.edge, [x - (a * w) / 2, y + h + 0.06, z - (b * w) / 2], [x + (a * w) / 2, y + h + 0.06, z + (b * w) / 2], 0.14);
    }
    for (const [x, y, z] of J.RAILS) {
      for (const e of [-0.4, 0.4]) this.beam(C.rail, [x + e, y, z], [x + e, y + 0.98, z], 0.08);
      this.beam(C.rail, [x - 0.45, y + 0.98, z], [x + 0.45, y + 0.98, z], 0.1);
    }
    // the belly of the machine: four sides of a square stood on its corner, and the bottom left's torn open
    const M = J.MACH;
    [[1, 1], [-1, 1], [-1, -1], [1, -1]].forEach(([x, y], k) => {
      const turn = new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), Math.atan2(y, x) - Math.PI / 2);
      for (const [a, b] of k === 3 ? [[M.from, M.open[0]], [M.open[1], M.to]] : k === 2 ? [[M.from, M.shut[0]], [M.shut[1], M.to]] : [[M.from, M.to]]) {
        const at = V(0, M.half / Math.SQRT2 + 0.45, 0).applyQuaternion(turn).add(V(M.at[0], M.at[1], M.at[2] + (a + b) / 2));
        this.block([SLIP.inside, SLIP.blocks, SLIP.can, SLIP.hull][k], new THREE.Matrix4().compose(at, turn, V(M.half * Math.SQRT2 + 2, 0.8, b - a)));
      }
    });
    for (const p of [...J.CULT, ...Array.from({ length: 9 }, (_, i) => [J.DEN[0] + 4.6 * Math.cos(i * 0.7), J.DEN[1], J.DEN[2] + 4.6 * Math.sin(i * 0.7)])]) this.beam(C.cult, p, [p[0], p[1] + 1.8, p[2]], 0.6), this.beam(C.eye, [p[0], p[1] + 1.8, p[2]], [p[0], p[1] + 2.2, p[2]], 0.4);
    for (const [color, list] of this.lots) {
      const m = new THREE.InstancedMesh(this.cube, [C.edge, C.rail, C.eye].includes(color) ? this.mat(color, { flat: 1 }) : this.mat(color), list.length);
      list.forEach((o, i) => m.setMatrixAt(i, o));
      m.frustumCulled = false;
      this.root.add(m);
    }
    this.lots.clear();
  }

  // --- What moves, by the clock (T: leaps.js push, lift, flapped, tip, lifted, blast) ---
  moving() {
    const { J } = this;
    const group = (x = 0, y = 0, z = 0, to = this.root) => { const g = new THREE.Group(); g.position.set(x, y, z), to.add(g); return g; };
    const part = (color, w, h, d, x, y, z, to, o) => { const m = this.add(this.cube, this.mat(color, o), x, y, z, to); m.scale.set(w, h, d); return m; };
    const free = (m) => ((m.userData.moves = true), m);
    this.pushers = J.PUSH.map((o) => {
      const g = group(...o.c);
      g.lookAt(o.c[0] + o.n[0], o.c[1], o.c[2] + o.n[1]);
      const steam = free(part(C.steam, o.w * 0.9, o.up + o.down, 1, 0, (o.up - o.down) / 2, 0, g, { flat: 1, see: 0.1 }));
      return { o, k: free(part(C.block, o.w, o.h, 1, 0, o.h / 2, 0, g)), steam, soon: free(part(C.steam, o.w * 0.9, 0.5, 0.4, 0, o.h * 0.6, 0.3, g, { flat: 1, see: 0.8 })) };
    });
    const L = J.LIFT;
    this.lift = free(part(STAND.lit, L.x1 - L.x0, 0.8, L.z1 - L.z0, (L.x0 + L.x1) / 2, 0, (L.z0 + L.z1) / 2, this.root));
    const hinge = (o, w, long, color) => {
      const g = group(...(o.wide === long ? [o.n[0] ? o.h[0] : (o.x0 + o.x1) / 2, o.y, o.n[0] ? (o.z0 + o.z1) / 2 : o.h[2]] : o.h));
      g.rotation.y = Math.atan2(o.n[0], o.n[1]);
      const k = group(0, 0, 0, g);
      part(color, w, 0.3, long, 0, -0.15, long / 2, k);
      return k;
    };
    this.tilts = J.TILT.filter((o) => !o.slick).map((o) => ({ o, k: hinge(o, o.n[0] ? o.z1 - o.z0 : o.x1 - o.x0, o.wide, STAND.dome) }));
    this.flaps = J.FLAP.map((o) => {
      const k = hinge(o, o.wide, o.long, STAND.dome);
      const lit = free(part(C.edge, o.wide + 0.1, 0.12, o.long + 0.1, 0, -0.08, o.long / 2, k, { flat: 1 }));
      return { o, k, lit };
    });
    const M = J.MACH;
    this.beams = J.GATE.filter((o) => o.beam).map((o, i) => {
      const g = group(M.at[0], M.at[1], M.at[2] + M.beams[i]);
      g.rotation.z = (-3 * Math.PI) / 4;
      const k = group(0, 0, 0, g);
      part(C.block, 15, 9.6, 1.4, -7.5, 0, 0, k);
      return { o, k };
    });
    this.gates = J.GATE.filter((o) => !o.beam).map((o) => {
      const h = o.y1 - o.y0;
      const [x, z] = [(o.x0 + o.x1) / 2, (o.z0 + o.z1) / 2];
      const t = o.jaws ? h / 2 : h;
      const half = (y) => free(part(C.block, o.x1 - o.x0, t, o.z1 - o.z0, x, y, z, this.root));
      return { o, h, up: half(o.y1 - t / 2), low: o.jaws ? half(o.y0 + t / 2) : null };
    });
    this.blasts = J.BLAST.map((o) => free(this.add(new THREE.SphereGeometry(1, 12, 8), new THREE.MeshBasicMaterial({ color: C.bang, transparent: true, depthWrite: false, fog: false }), ...o.c)));
    this.rings = J.PORTAL.map((o) => {
      const g = group(o.c[0], o.c[1] + 1.35, o.c[2]);
      g.lookAt(o.i[0], o.c[1] + 1.35, o.i[2]);
      this.add(new THREE.TorusGeometry(1.6, 0.25, 6, 20), this.mat(C.ring, { flat: 1 }), 0, 0, 0, g);
      this.add(new THREE.CircleGeometry(1.45, 20), this.mat(0x2f9fb8, { flat: 1, see: 0.6 }), 0, 0, 0, g);
      return g;
    });
    const D = J.DOOR;
    this.door = free(part(C.door, D.x1 - D.x0, D.y1 - D.y0, D.z1 - D.z0, (D.x0 + D.x1) / 2, (D.y0 + D.y1) / 2, (D.z0 + D.z1) / 2, this.root));
    this.bolts = Array.from({ length: 12 }, () => { const m = free(this.add(new THREE.SphereGeometry(0.28, 8, 6), this.mat(C.bolt, { flat: 1 }), 0, -999, 0)); return { m, v: V(0, 0, 0), t: 0 }; });
  }

  // The Earth, underneath, and some stars
  sky() {
    const g = (this.far = new THREE.Group());
    this.root.add(g);
    const R = 2400;
    this.add(new THREE.SphereGeometry(R, 64, 40), this.mat(C.earth, { flat: 1 }), 0, -2700, 0, g);
    this.add(new THREE.SphereGeometry(R * 1.015, 64, 40), new THREE.MeshBasicMaterial({ color: C.air, side: THREE.BackSide, fog: false }), 0, -2700, 0, g);
    const n = (i, k) => { const q = Math.sin(i * 91.7 + k * 37.1) * 9999; return q - Math.floor(q); };
    const p = new Float32Array(3 * 700);
    for (let i = 0; i < 700; i++) { const u = n(i, 21) * 2 - 1; const a = n(i, 22) * 6.283; const q = Math.sqrt(1 - u * u); p.set([q * Math.cos(a) * 3000, u * 3000, q * Math.sin(a) * 3000], i * 3); }
    const st = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(p, 3)), new THREE.PointsMaterial({ color: 0xdfe9ff, size: 2, sizeAttenuation: false, fog: false }));
    st.frustumCulled = false;
    g.add(st);
  }

  // What's left in your jets, and a word or two. (Plain, like the rest of it)
  hud() {
    this.el = document.createElement('div');
    this.el.hidden = true;
    this.el.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:5;color:#fff;text-align:center;text-shadow:0 1px 3px #000c';
    this.jets = document.createElement('div');
    this.jets.setAttribute('aria-label', 'Jets left');
    this.jets.style.cssText = 'position:absolute;left:50%;bottom:calc(22px + env(safe-area-inset-bottom));width:min(240px,34vw);height:12px;transform:translateX(-50%);border:2px solid #fff;border-radius:7px;overflow:hidden';
    this.fill = document.createElement('i');
    this.fill.style.cssText = 'display:block;height:100%;width:100%;background:#7fdcff';
    this.jets.append(this.fill);
    this.word = document.createElement('div');
    this.word.setAttribute('role', 'status');
    this.word.style.cssText = 'position:absolute;left:0;right:0;top:30%;font-weight:700;font-size:clamp(18px,2.6vw,28px);padding:0 16px';
    this.el.append(this.jets, this.word);
    document.body.append(this.el);
  }
  say(text, s = 1.4) {
    if (this.word.textContent !== text) this.word.textContent = text;
    this.till = this.game.time + s;
  }

  // On a phone, Jump's the big button and Attack's the small one while you're jumping, and only then (the Groom, Dec 27): from being let out of the airlock till you've landed the last
  // leap, in the room at the bottom. Nowhere else in the game (css/style.css, body.leaping)
  thumbs(me, d) {
    this.landed = Boolean(me && me.y < -80 && (me.g || this.landed));
    document.body.classList.toggle('leaping', Boolean(me && !d.lp?.k && !this.landed));
  }

  // From the host (leapsrun.js)
  react(e) {
    const { game } = this;
    const all = e.p === undefined;
    const mine = !all && e.p === game.net?.myId && !game.obs;
    if (e.what === 'bolt') {
      const b = this.bolts.find((o) => o.t <= 0) ?? this.bolts[0];
      b.m.position.set(...e.from), b.v.set(...e.v), (b.t = 4);
    }
    if (e.what === 'open') this.say('The way’s open', 2);
    if (!mine && !all) return;
    if (e.yaw !== undefined) (game.yaw = e.yaw), (game.pitch = 0);
    if (e.what === 'rail') this.say('Checkpoint', 1);
  }

  update(d, dt, time) {
    const on = d.st === 'leaps';
    if (this.root.visible !== on) this.root.visible = on;
    // (gone back to the menu in the middle of it: nobody'd be here to hide it)
    clearTimeout(this.gone);
    if (on) this.gone = setTimeout(() => ((this.el.hidden = true), this.thumbs(null, d)), 600);
    if (this.el.hidden === on) this.el.hidden = !on;
    if (!on) return this.thumbs(null, d), void (this.T = undefined);
    const { J, game } = this;
    const me = game.obs ? null : game.leaper;
    this.thumbs(me, d);
    // (the clock you're being pushed about by, if you're in it; or the host's)
    const host = d.lp?.T ?? d.t;
    this.T = this.T === undefined || Math.abs(this.T + dt - host) > 0.4 ? host : this.T + dt;
    const T = me?.T !== undefined ? me.T + game.stepAcc : this.T;
    for (const [i, { k, steam, soon, o }] of this.pushers.entries()) {
      const { frost, out } = J.push(i, T);
      (k.scale.z = 0.25 + o.far * out), (k.position.z = (o.far * out) / 2);
      (steam.visible = out > 0.02), (steam.scale.z = Math.max(0.01, o.blow * out)), (steam.position.z = (o.blow * out) / 2);
      soon.visible = frost;
    }
    this.lift.position.y = J.lift(T) - 0.4;
    for (const { o, k } of this.tilts) k.rotation.x = J.tip(o, T);
    for (const { o, k, lit } of this.flaps) {
      const a = J.flapped(o, T);
      const p = (((T - o.late) % o.every) + o.every) % o.every;
      const soon = p > o.stay - 0.9 && p < o.stay;
      k.rotation.x = a;
      lit.visible = a < 0.1 && (!soon || Math.sin(time * 24) > 0); // (it blinks, before it goes)
    }
    for (const { o, k } of this.beams) k.position.x = 6.4 - 14 * J.lifted(o, T);
    for (const { o, h, up, low } of this.gates) {
      const k = J.lifted(o, T);
      const t = low ? h / 2 : h;
      up.position.y = o.y1 - t / 2 + k * (low ? h * 0.42 : h * 0.96);
      if (low) low.position.y = o.y0 + t / 2 - k * h * 0.56;
    }
    J.BLAST.forEach((o, i) => {
      const { warn, bang } = J.blast(o, T);
      const b = this.blasts[i];
      b.visible = warn > 0 || bang > 0;
      b.scale.setScalar(bang > 0 ? 1 + 2.4 * (1 - bang) : 0.15 + 0.5 * warn);
      b.material.opacity = bang > 0 ? bang : 0.35 + 0.5 * warn * Math.abs(Math.sin(T * 14));
    });
    const D = J.DOOR;
    const wide = (D.y0 + D.y1) / 2 + (d.lp?.o ? 3.3 : 0);
    this.door.position.y += (wide - this.door.position.y) * Math.min(1, dt * 5);
    for (const b of this.bolts) if (b.t > 0) (b.t -= dt), b.t > 0 ? b.m.position.addScaledVector(b.v, dt) : (b.m.position.y = -999);
    this.far.position.set(game.camera.position.x, 0, game.camera.position.z);
    // your jets; and who's here
    if (this.jets.hidden !== !me) this.jets.hidden = !me;
    if (me) this.fill.style.width = `${me.g ? 100 : me.ju ? (100 * Math.max(0, me.fu)) / J.P.fuel : 100}%`;
    if (time > (this.till ?? 0)) {
      const { n, of, o, k: lock_ } = d.lp ?? {};
      const down = me && inRoom(J, me);
      // (the first jump of all: how your jets work)
      const learn = me && !lock_ && Math.abs(me.x) < 6 && me.z < 22 && me.z > 1.4 && me.y > -7 ? (me.y < -1 ? 'No harm done. The stairs are behind you' : me.g ? 'Jump, and jump again in the air. Then hold it, to float' : me.ju ? 'Hold it…' : 'Again!') : '';
      const shut = me && !lock_ && !d.lp?.h && me.g && me.z <= 1.4 && me.z > -3.2 && me.y > -1 ? 'Hit the switch to open the door' : '';
      const text = shut || learn || (down && !o && of > 1 && n < of ? `${n} of ${of} here` : '');
      if (this.word.textContent !== text) this.word.textContent = text;
    }
  }

  dispose() {
    clearTimeout(this.gone);
    this.thumbs(null);
    this.el.remove();
    this.root.removeFromParent();
    this.root.traverse((o) => o.geometry?.dispose());
    for (const m of [...this.mats.values(), ...this.blasts.map((b) => b.material)]) m.dispose();
  }
}
