// The shooting, out in the world (guns.js has the rules; sidearm.js what's in your hands): what's seen and heard of a shot or a strike, and what it does to one of the cult. The other agent's:
// - the shots, the sparks, the rings, the lightning, the numbers and the crosshair: `paint`, out of arsenal/combat.js at 3457329, on a sheet of its own as it was there, only as coarse as the game;
// - being hit and getting over it: kneelers/recoil.js. Coming at you: kneelers/attacks.js. Running: royal-vows/stage.js (royalvows.js has all three);
// - dying: into its own eye, as they always did out here (implode.js), knocked back the way combat.js knocks them. Never anything else: a fade's no good;
// - the sound of all of it: mix.js.
// decksview.js has it. `mine` is you, at once; what comes back from the host about your own shots is only what they hit.
import * as T from 'three';
import { MAULS } from './feral.js';
import { ARMS, NOPE } from './guns.js';
import { KNEELER, WINDING } from './horde.js';
import { Swarm } from './leapsswarm.js';
import { createMix, loadBank } from './mix.js';
import { V, bones, cos, exp, frac, max, min, pose, reaction, rnd, rot, s, shade, sin, skin } from './royalvows.js';

const { PI } = Math;
const HEROES = 16; // how many can be doing something of their own at once (each is worked out corner by corner)
const FORCE = [1.06, 0.6]; // how hard a slow gun hits it, and a quick one
const AFTER = 0.95; // s till it's running again
const Y = V(0, 1, 0);
const Z = V(0, 0, 1);
const clamp = (x, l = 0, h = 1) => min(h, max(l, x));
const ease = (x, a, b) => s(a, b, x);
const seed = (n) => Math.abs(sin(n * 87.473) * 746.27) % 1;
const hex = (c) => '#' + c.toString(16).padStart(6, '0');

export class Gunfire {
  constructor(view) {
    const { game, L } = view;
    Object.assign(this, { view, hits: [], busy: [], swipes: new Map(), fx: [], t: 0, last: -10, critical: false, nextClaw: 0.31, nextBreath: 0.84 });
    this.root = new T.Group();
    view.root.add(this.root);
    this.shadow = new T.InstancedMesh(new T.PlaneGeometry(), shade(), 150);
    (this.shadow.frustumCulled = false), (this.shadow.count = 0), (this.shadow.renderOrder = 1), this.root.add(this.shadow);
    this.down = new T.Quaternion().setFromAxisAngle(V(1, 0, 0), -PI / 2);
    // the crowd: how they run in it
    const air = { uniforms: L.air_, glsl: L.airGlsl };
    this.was = [];
    for (const o of view.swarm.parts.slice(0, 2)) this.was.push([o.material, o.material.vertexShader]), (o.material.vertexShader = o.material.vertexShader.replace('time * 13.', 'time * 1.21 * (23. + 5. * who.y) + .4*sin(13.3*time+who.y*31.)')), (o.material.needsUpdate = true);
    // and one each for whoever's been hit, or is coming at you, with arms and legs that bend
    this.heroes = Array.from({ length: HEROES }, () => { const m = new Swarm(game, L.cult, 1, air); this.root.add(m.root); return { m, geo: m.parts.slice(0, 2).map(({ geometry: g }) => ({ g, rest: g.attributes.position.clone(), n: g.attributes.sm.clone() })) }; });
    this.rig = bones(this.heroes[0].geo);
    // the light off it, on what's round about
    this.lamp = view.lamp(V(0, -9999, 0), 0xffbb77, 9, 2);
    this.lamp.k = 0;
    this.sheet();
    this.root.traverse((o) => (o.userData.moves = true));
    this.listen();
  }
  // The sound of it: once there's a way of making any
  listen() {
    const { sound } = this.view.game;
    if (this.mix || this.asking || !sound?.ctx || sound.ctx.state !== 'running') return;
    this.asking = true;
    loadBank().then((bytes) => !this.gone && ((sound.arsenal ??= createMix(sound.ctx, sound.bed, bytes)), (this.mix = sound.arsenal))).catch((e) => console.warn('guns: no sound', e.message)).finally(() => (this.asking = false));
  }
  get gun() {
    const g = this.view.game.sidearm;
    if (g) g.guns = this;
    return g;
  }

  // --- What you do, at once: 'shot', 'load', 'cast' or 'land' ---
  mine(what, { g, am, b, n, ends }) {
    const { gun, mix } = this;
    const i = g - 1;
    if (what === 'shot') {
      mix?.shot(i, am, b);
      gun.fired(i);
      for (const e of ends) this.fx.push({ start: this.t, p: V(...e), color: hex(ARMS[i].colours[4]), trail: true, mine: true });
    } else if (what === 'cast') mix?.cast(n), gun.struck(n);
  }

  // --- What the host says ---
  shot(e, mine) {
    const { game } = this.view;
    const cam = game.camera;
    const i = e.g - 1;
    const color = hex(ARMS[i].colours[4]);
    if (mine && game.net.isHost) this.mine('shot', { g: e.g, am: e.am, b: e.b, ends: e.to });
    const from = V(...e.from);
    if (!mine) {
      const held = game.remote.get(e.p)?.armed?.gun;
      if (held) held.updateWorldMatrix(true, false), from.set(0, 0, held.userData.tip).applyMatrix4(held.matrixWorld);
      this.mix?.at('shot', i, e.b, from, cam);
      this.fx.push({ start: this.t, p: from.clone(), color, muzzle: true });
      for (const q of e.to) this.fx.push({ start: this.t, p: V(q[0], q[1], q[2]), from, color, trail: true, miss: q[3] < 1 });
    }
    let missed = false;
    for (const [x, y, z, what, id, n, crit] of e.to) {
      const p = V(x, y, z);
      if (what === 3) { this.fx.push({ p, start: this.t, color: '#bfeaff', n: null, seed: Math.random() * 31 }), this.mix?.miss(p, cam), this.view.foes?.ping(id, p); continue; } // (on a lid, or a dome)
      if (n === NOPE) { this.nope(p, id, mine); continue; }
      if (what > 0) this.damage(p, { n: mine ? n : null, crit, dead: what === 2, color, mine });
      else if (what === 0 && !missed) (missed = true), mine && this.fx.push({ start: this.t, p, color, trail: true, miss: true, spent: true }), this.mix?.miss(p, cam);
      void id;
    }
  }
  slam(e, mine) {
    const { game } = this.view;
    const cam = game.camera;
    const color = hex(ARMS[e.g - 1].colours[4]);
    const who = !mine && (game.remote.get(e.p)?.group.position ?? null);
    const hand = who ? V(who.x, who.y + 1.3, who.z) : null;
    if (mine) this.mix?.slam(e.n, e.to.length), this.gun && (this.gun.shake = 1);
    else if (hand) this.mix?.at('slam', 0, e.n, hand, cam), this.fx.push({ start: this.t, p: hand, color, nova: e.n });
    for (const [x, y, z, what, id] of e.to) if (what === 3) this.fx.push({ p: V(x, y, z), start: this.t, color: '#bfeaff', n: null, seed: Math.random() * 31 }), this.mix?.miss(V(x, y, z), cam), this.view.foes?.ping(id, V(x, y, z));
    for (const [x, y, z, what, id, n] of e.to) if (what !== 3 && n === NOPE) this.nope(V(x, y, z), id, mine); else if (what !== 3) this.damage(V(x, y, z), { n: mine ? n : null, dead: what === 2, color, magic: true, from: hand, mine });
  }
  other(e) {
    const p = this.view.game.remote.get(e.p)?.group.position;
    if (!p) return;
    const at = V(p.x, p.y + 1.3, p.z);
    if (e.what === 'cast') this.mix?.at('cast', 0, e.n, at, this.view.game.camera);
    else this.mix?.at('load', 0, 0, at, this.view.game.camera);
  }
  // Nothing you've got gets through: somebody's shielding it. So that's what it says, where how much you'd done would be (the Groom, Jan 1: “have the damage numbers say "invulnerable" instead. This signals to the players they have to
  // bring down the shields in another way”). Not on top of itself, however fast you're firing. No mark on your crosshair, either
  nope(p, id, mine) {
    this.fx.push({ p, start: this.t, color: '#bfeaff', n: null, seed: Math.random() * 31 });
    this.nopes ??= new Map();
    if (!mine || (this.nopes.get(id) ?? -9) > this.t - 0.5) return;
    this.nopes.set(id, this.t);
    this.fx.push({ p, start: this.t, word: 1, n: 'invulnerable', color: '#ffffff', seed: 3 });
  }
  damage(p, { n, crit = 0, dead, color, magic = false, from = null, mine }) {
    if (mine) (this.last = this.t), (this.critical = Boolean(crit));
    this.fx.push({ p, start: this.t, n, dead, crit, magic, color, from, seed: Math.random() * 31 });
    this.lamp.p.copy(p), this.lamp.c.set(crit ? 0xffe28a : color).multiplyScalar(2), (this.lamp.k = max(this.lamp.k, dead ? 1.6 : 0.7));
    if (!magic) this.mix?.impact(p, this.view.game.camera, dead, crit);
  }
  // One of them's been hit, and isn't dead
  struck(e) {
    const { game } = this.view;
    const g = game.dogs.get(e.id);
    if (!g || g.kind !== KNEELER) return;
    const { t } = this;
    // (in the air, there's no stopping it: feral.js)
    const leap = this.swipes.get(e.id);
    if (leap?.type === 1 && e.cause === 'gun' && t - leap.at > MAULS[1].up && t - leap.at < MAULS[1].hits[0]) return;
    let o = this.hits.find((h) => h.id === e.id);
    if (!o) {
      if (this.hits.length >= 10) this.hits.shift();
      this.hits.push((o = { id: e.id, k: e.id % 12, list: [], n: 0 }));
    }
    const by = game.lastView?.['c:' + e.by]?.gun;
    o.n++;
    o.list.push([t, (e.id + o.n) % 2 ? -1 : 1, FORCE[by && ARMS[by - 1].rate > 5 ? 1 : 0]]), o.list.splice(0, max(0, o.list.length - 3));
    o.last = t;
    this.swipes.delete(e.id);
  }
  // And this one is: how it's thrown, for implode.js. [m/s, how much it's thrown up]
  thrown(e) {
    const magic = e.cause === 'cast';
    const power = magic ? 1.17 : 0.62;
    const back = magic ? 13 : 3.6;
    const side = e.id % 2 ? 1 : -1;
    const [x, z] = [e.dx ?? 0, e.dz ?? 0];
    this.hits = this.hits.filter((h) => h.id !== e.id), this.swipes.delete(e.id);
    return [V(x * back - z * side * power * 1.7, 0.44 * power, z * back + x * side * power * 1.7), power];
  }
  // Is one of these doing it for it?
  has(id) {
    return this.doing?.has(id);
  }
  // How one that isn't runs: which way's forward and up for it, and how far off the floor it is (they jump)
  run(g, id, way, top, eye) {
    const { t } = this;
    const i = id % 97;
    const air = max(0, 1 - ((frac(t * 0.74 + rnd(i)) - 0.5) * 5) ** 2) * s(3, 7, Math.hypot(g.x - eye.x, g.z - eye.z));
    _q.setFromAxisAngle(Y, g.yaw + PI).multiply(rot(0.13 * sin(i + 21 * t), 0.13 * sin(t * 6 + i), 0.13 * cos(i + 19 * t)));
    way.copy(Z).applyQuaternion(_q), top.copy(Y).applyQuaternion(_q);
    return 0.86 * air;
  }

  // --- Every frame, before anybody's put where they are: who's coming at you ---
  before(dt) {
    this.t += dt;
    const { game } = this.view;
    // (stopped, or done: feral.js. What it's doing comes before how it is, so give that a moment)
    for (const [id, o] of this.swipes) { const g = game.dogs.get(id); if (!g || this.t - o.at > MAULS[o.type].long + 0.1 || (this.t - o.at > 0.4 && g.state !== WINDING)) this.swipes.delete(id); }
    this.hits = this.hits.filter((h) => this.t - h.last < AFTER && game.dogs.has(h.id));
    // (the nearest get arms and legs that bend; there are only so many of those)
    const near = ({ id }) => { const g = game.dogs.get(id); return g ? Math.hypot(g.x - game.camera.position.x, g.z - game.camera.position.z) : 99; };
    this.busy = [...this.hits, ...[...this.swipes].filter(([id]) => !this.hits.some((h) => h.id === id)).map(([id, o]) => ({ id, swipe: o }))].sort((a, b) => near(a) - near(b)).slice(0, HEROES);
    this.doing = new Set(this.busy.map((h) => h.id));
  }
  // One of them's going for somebody (feral.js)
  maul({ id, n }) {
    this.hits = this.hits.filter((h) => h.id !== id);
    this.swipes.set(id, { at: this.t, type: n, from: MAULS[n].from, z: pose(MAULS[n].from, n).z });
    if (n === 1) { const g = this.view.game.dogs.get(id); if (g) this.mix?.nearby(V(g.x, g.y + 1, g.z), this.view.game.camera, true); }
  }
  mauled({ id, n, p }) {
    const { game } = this.view;
    const g = game.dogs.get(id);
    if (!g) return;
    this.mix?.claw(V(g.x, g.y + 0.8, g.z), game.camera, n === 1, Boolean(p));
    if (n === 1 && !game.obs) game.shake = max(game.shake ?? 0, 0.3 * clamp(1 - Math.hypot(g.x - game.pos.x, g.z - game.pos.z) / 7));
  }
  // Your shield (or somebody's, over there): 'break', 'mend' or 'whole' (shield.js)
  shield(what, at) {
    this.mix?.shield(what, at && V(at.x, at.y + 1.2, at.z), this.view.game.camera);
    if (!at) (this.shell = { what, at: this.t }), what === 'break' && (this.view.game.shake = max(this.view.game.shake ?? 0, 0.45));
  }
  // --- And after ---
  update(dt) {
    const { game } = this.view;
    const { t } = this;
    this.listen();
    // the klaxon: from when your shield goes till it starts coming back, or you're down. Loudest to begin with
    const shield = this.gun?.on ? this.gun.arm?.shield : null;
    if (shield?.broken && !shield.mend) {
      if (shield.age > 0.15 && t >= (this.nextHorn ?? 0)) this.mix?.klaxon(shield.age < 1.6 ? 0.34 : 0.2), (this.nextHorn = t + 0.68), (this.horns = (this.horns ?? 0) + 1);
    } else if (this.nextHorn) this.mix?.hush(), (this.nextHorn = 0);
    this.shadow.count = 0;
    for (const g of game.dogs.values()) if (g.y > -0.2 && (g.kind === KNEELER || (g.kind > 33 && !(g.kind === 34 && g.y > 4.6)))) this.pad(g.x, g.z, g.kind === KNEELER ? 1 : g.kind === 38 ? 0.8 : 0.5, g.y);
    // (it goes in with the rest of them, and it's gone by the flash)
    for (const o of this.view.ends.all) if (o.on && o.kind === 'runner') this.pad(o.at.x, o.at.z, 1 - o.u.t.value, o.baseY ?? 0);
    this.shadow.instanceMatrix.needsUpdate = true;
    const { busy } = this;
    this.heroes.forEach(({ m, geo }, i) => {
      const h = busy[i];
      if (!h && !m.count) return;
      m.begin();
      const g = h && game.dogs.get(h.id);
      if (g) {
        let st;
        if (h.swipe) {
          const o = h.swipe;
          st = pose(o.from + t - o.at, o.type);
          // (how far it goes is the host's: only the rocking back and forth of it's left in)
          st.P.z -= o.type === 1 ? st.z : o.z + 0.68 * (st.z - o.z);
        } else st = reaction(t, h.k, h.list);
        skin(st, geo, this.rig);
        _q.setFromAxisAngle(Y, g.yaw + PI);
        const pos = st.P.applyQuaternion(_q);
        (pos.x += g.x), (pos.y += g.y), (pos.z += g.z);
        const Q = _q.multiply(st.Q);
        const [way, up] = [V(0, 0, 1).applyQuaternion(Q), V(0, 1, 0).applyQuaternion(Q)];
        const id = 0.37 + (h.id % 12) * 0.043;
        m.put(pos, way, up, 1, 0, id, true);
        // (just how it is: if it dies now, that's how it starts)
        this.view.poses.set(h.id, { kind: 'runner', gait: 0, id, m: m.pose(pos, way, up, 1).clone() });
      }
      m.end();
    });
    this.lamp.k *= exp(-17 * dt);
    // one of them near you at a time, scratching at the deck, or breathing
    if (this.mix && (t >= this.nextClaw || t >= this.nextBreath)) {
      const cam = game.camera;
      const near = [...game.dogs.values()].filter((g) => g.kind === KNEELER && g.y > -0.2 && Math.hypot(g.x - cam.position.x, g.z - cam.position.z) < 7);
      const one = (n) => { const g = near[Math.floor(seed(n) * near.length) % near.length]; return V(g.x, g.y + 1, g.z); };
      if (t >= this.nextClaw) { if (near.length) this.mix.nearby(one(t), cam, false); this.nextClaw = t + 0.19 + 0.17 * seed(t); }
      if (t >= this.nextBreath) { if (near.length) this.mix.nearby(one(t + 2), cam, true); this.nextBreath = t + 1.47 + seed(t); }
    }
  }
  pad(x, z, k, y = 0) {
    if (this.shadow.count >= 150 || k < 0.02) return;
    this.shadow.setMatrixAt(this.shadow.count++, _M.compose(_p.set(x, y + 0.016, z), this.down, _v.set(1.95 * k, 2.6 * k, 1)));
  }

  // --- Once the camera's where it's going to be ---
  aim() {
    const { game } = this.view;
    const { gun } = this;
    const on = Boolean(gun?.on) && !game.filmed && !game.obs;
    if (on) gun.view(game.camera);
    else if (this.aimed) gun?.back(), (game.cam.fovSet = 0);
    this.aimed = on;
    document.body.classList.toggle('shooting', on);
    this.paint(on);
  }
  // The sheet it's all drawn on, behind what's on the screen: as many lines as the game's got, scaled up with it (ps1.js)
  sheet() {
    this.el = document.createElement('canvas');
    this.el.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;image-rendering:pixelated';
    document.getElementById('hud').before(this.el);
    this.ctx = this.el.getContext('2d');
  }
  // World contacts are put on it afresh each frame, so they stay where they are out there, however you're moving. (arsenal/combat.js paint. It was drawn 650 lines tall, so this counts in those)
  paint(on) {
    const { game } = this.view;
    const { ctx, t, fx, gun } = this;
    const cam = game.camera;
    const { x: W, y: H } = game.ps1.res.value;
    if (this.el.width !== W || this.el.height !== H) (this.el.width = W), (this.el.height = H);
    ctx.setTransform(1, 0, 0, 1, 0, 0), ctx.clearRect(0, 0, W, H);
    if (!on && !fx.length) return;
    const K = H / 650;
    const [w, h] = [W / K, 650];
    ctx.setTransform(K, 0, 0, K, 0, 0);
    const thin = 0.9 / K; // (nothing thinner than you'd see)
    const xy = (v) => { const n = _n.copy(v).project(cam); return [(1 + n.x) * w * 0.5, (1 - n.y) * h * 0.5, n.z]; };
    const line = (x, y, a, b, c, l = 1) => { (ctx.strokeStyle = c), (ctx.lineWidth = max(thin, l)), ctx.beginPath(), ctx.moveTo(x, y), ctx.lineTo(a, b), ctx.stroke(); };
    const circle = (x, y, r, c, l = 1, arc = PI * 2) => { (ctx.strokeStyle = c), (ctx.lineWidth = max(thin, l)), ctx.beginPath(), ctx.arc(x, y, max(0, r), 0, arc), ctx.stroke(); };
    const glow = (x, y, r, c) => {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, '#ffffff'), g.addColorStop(0.12, c + 'dd'), g.addColorStop(0.44, c + '40'), g.addColorStop(1, c + '00');
      (ctx.fillStyle = g), ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    };
    const [cx, cy] = [w / 2, h / 2];
    const color = on ? hex(ARMS[gun.n].colours[4]) : '#ffffff';
    const [mx, my] = on ? xy(gun.muzzle(cam, _a)) : [cx, h];
    const [hx, hy] = on ? xy(gun.hand(cam, _b)) : [cx, h];
    const u = on ? gun.t - gun.cast : 99;
    const since = on ? gun.t - gun.shot : 99;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    // Narrow tracer cores and broad halos fade faster than the shower of fragments.
    if (since < 0.086) glow(mx, my, max(2, h * 0.16 * (1 - since / 0.09)), color);
    for (let n = fx.length - 1; n >= 0; n--) {
      const f = fx[n],
        a = t - f.start;
      ctx.globalAlpha = 1;
      if (a > (f.word ? 0.95 : 0.69)) { fx.splice(n, 1); continue; }
      const [x, y, deep] = xy(f.p);
      if (deep > 1) continue;
      const c = f.crit ? '#ffce64' : f.color;
      if (f.muzzle) { if (a < 0.086) glow(x, y, clamp((h / cam.position.distanceTo(f.p)) * 0.5, 10, 90) * (1 - a / 0.09), c); continue; }
      if (f.nova !== undefined) { if (a < 0.43) (ctx.globalAlpha = 1 - a / 0.43), circle(x, y, (h / max(1, cam.position.distanceTo(f.p))) * (0.3 + (a / 0.43) * [1.2, 2.4, 5][f.nova]), c, 4 * (1 - a / 0.43)); continue; }
      if (f.trail) {
        if (a < 0.082 && !f.spent) {
          const [fx_, fy, back] = f.mine ? [mx, my, 0] : xy(f.from);
          if (back <= 1) (ctx.globalAlpha = 1 - a / 0.082), line(fx_, fy, x, y, c + '65', 5), line(fx_, fy, x, y, '#fff', 1.3);
        }
        if (f.miss && a < 0.14) (ctx.globalAlpha = 1), glow(x, y, 14, c);
        continue;
      }
      ctx.globalAlpha = 1;
      const r = clamp(h / (cam.position.distanceTo(f.p) * 1.18), 22, 175);
      if (a < 0.18) glow(x, y, (f.dead ? 0.84 : 0.48) * r * (1 - a / 0.19), c), circle(x, y, r * (0.14 + 2.45 * a), c, 1.7 * (1 - a / 0.18));
      // Forked tethers connect only enemies actually struck by the gauntlet.
      if (f.magic && a < 0.2) {
        const [ox, oy, back] = f.from ? xy(f.from) : [hx, hy, 0];
        if (back <= 1) for (let b = 0; b < 2; b++) {
          let px = ox, py = oy;
          for (let j = 1; j <= 12; j++) {
            const l = j / 12,
              amp = sin(l * PI) * min(24, Math.hypot(ox - x, oy - y) * 0.16);
            const ax = ox + (x - ox) * l + amp * sin(211 * t + j * 7 + b),
              ay = oy + (y - oy) * l + amp * cos(117 * t + j * 3 + b);
            line(px, py, ax, ay, c + '50', 6), line(px, py, ax, ay, b ? c : '#fff', 1.4);
            (px = ax), (py = ay);
          }
        }
      }
      ctx.globalAlpha = 1 - ease(a, 0.1, 0.51);
      for (let j = 0; j < (f.dead ? 33 : 13); j++) {
        const b = f.seed + j * 2.4,
          speed = r * (1 + seed(j + f.seed) * 3.3),
          dx = cos(b) * speed,
          dy = sin(b) * speed - r * 0.37;
        const X = x + dx * a,
          Y1 = y + dy * a + 3.1 * r * a * a;
        line(X, Y1, X + dx * 0.035, Y1 + (dy + 6.2 * r * a) * 0.035, j % 3 ? c : '#fff', j % 2 ? 1.45 : 2.3);
      }
      if (f.n) {
        ctx.globalAlpha = 1 - ease(a, 0.28, 0.55);
        ctx.font = 'bold ' + max(9 / K, f.crit ? 20 : f.word ? 17 : 15) + 'px Arial';
        ctx.fillStyle = f.crit ? '#ffcf65' : '#fff';
        if (f.word) (ctx.globalCompositeOperation = 'source-over'), (ctx.globalAlpha = 1 - ease(a, 0.75, 0.95)), (ctx.lineJoin = 'round'), (ctx.lineWidth = 4), (ctx.strokeStyle = '#08060f'), ctx.strokeText(f.n, x + 18, y - 17 - 40 * a);
        ctx.fillText(f.n, x + 18 + (f.word ? 0 : seed(f.seed) * 32), y - 17 - (f.word ? 40 : 65) * a);
        ctx.globalCompositeOperation = 'lighter';
      }
      ctx.globalAlpha = 1;
    }
    ctx.globalAlpha = 1;
    // Interlocked rotating vow rings follow the real palm, then expand off the fist.
    if (u >= 0 && u < 0.63) {
      const { combo } = gun;
      const charge = ease(u, 0, 0.17) * (1 - ease(u, 0.32, 0.63)),
        radius = h * (0.057 + 0.037 * combo) * charge;
      ctx.globalAlpha = 0.38;
      glow(hx, hy, max(1, radius * 1.41), color);
      ctx.globalAlpha = 0.92;
      ctx.save();
      ctx.translate(hx, hy);
      ctx.rotate(u * 7);
      for (const j of [-1, 1]) circle(j * radius * 0.34, 0, radius * 0.73, '#ffe49c', 1.7);
      circle(0, 0, radius * 1.29, color, 2);
      for (let j = 0; j < 12; j++) ctx.rotate(PI / 6), line(radius, 0, radius * 1.46, 0, j % 2 ? color : '#fff', 1.65);
      ctx.restore();
      if (u > 0.2) {
        const a = (u - 0.2) / 0.43;
        ctx.globalAlpha = 1 - a;
        if (combo === 1) {
          ctx.save(), ctx.translate(cx, cy), ctx.rotate(-1.15 + a * 3.2);
          for (let j = 0; j < 6; j++) circle(0, 0, h * (0.32 + j * 0.008), j === 3 ? '#fff' : color, 3, PI * 0.96);
          ctx.restore();
        } else circle(cx, cy, h * (0.05 + a * (combo === 2 ? 1.1 : 0.55)), color, 4 * (1 - a));
      }
    }
    ctx.restore();
    if (!on) return;
    // Your shield, round the edge of what you see: bits of it flying off past you; and coming back in from all round
    if (this.shell && t - this.shell.at < 0.9) {
      const a = (t - this.shell.at) / (this.shell.what === 'break' ? 0.7 : 0.9);
      ctx.save(), (ctx.globalCompositeOperation = 'lighter');
      if (a < 1) for (let j = 0; j < 44; j++) {
        const b = j * 2.39996,
          k = seed(j + 3),
          far = this.shell.what === 'break' ? 0.62 + (0.3 + 0.7 * k) * a : 1.15 - 0.5 * a,
          size = h * (0.02 + 0.05 * k) * (1 - 0.6 * a);
        const [x, y] = [cx + cos(b) * w * 0.55 * far, cy + sin(b) * h * 0.62 * far];
        ctx.save(), ctx.translate(x, y), ctx.rotate(b + a * 7 * (k - 0.5));
        (ctx.globalAlpha = (1 - a) * (this.shell.what === 'break' ? 0.85 : 0.4)), (ctx.fillStyle = j % 3 ? '#1f6bff' : '#a9dcff');
        ctx.beginPath(), ctx.moveTo(-size, -size * 0.4), ctx.lineTo(size * 0.7, -size * 0.7 * k), ctx.lineTo(size * 0.2, size), ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }
    // Reticle opens with recoil. Gold ticks confirm a precision hit.
    const gap = 6 + gun.kick * 6 - gun.ads * 3;
    ctx.save();
    ctx.translate(cx, cy);
    (ctx.shadowBlur = 4), (ctx.shadowColor = 'black');
    for (let j = 0; j < 4; j++) {
      ctx.rotate(PI / 2);
      line(gap, 0, gap + 5, 0, 'white', 1.6);
      if (t - this.last < 0.126) line(4, 4, 11, 11, this.critical ? '#ffd369' : '#fff', 2.3);
    }
    (ctx.fillStyle = 'white'), ctx.fillRect(-1, -1, 2, 2);
    ctx.restore();
  }
  // Out of there: nothing left ringing, or drawn
  stop() {
    (this.fx.length = 0), (this.hits = []), (this.busy = []), (this.shell = null), this.swipes.clear();
    this.mix?.reset();
    if (this.aimed) this.view.game.sidearm?.back(), (this.view.game.cam.fovSet = 0);
    this.aimed = false;
    document.body.classList.remove('shooting');
    this.paint(false);
  }
  dispose() {
    this.stop(), (this.gone = true);
    this.el.remove();
    for (const [m, v] of this.was) (m.vertexShader = v), (m.needsUpdate = true);
    for (const { m } of this.heroes) m.dispose();
    this.shadow.geometry.dispose(), this.shadow.material.dispose(), this.shadow.dispose();
    this.root.removeFromParent();
  }
}
const [_p, _v, _n, _a, _b] = [V(), V(), V(), V(), V()];
const [_M, _q] = [new T.Matrix4(), new T.Quaternion()];
