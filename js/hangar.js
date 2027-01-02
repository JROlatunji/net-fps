// The white room level 4 starts in (the Groom, Jan 2): “a blank white large room”, the eight dinotanks in a line in it with no paint on, and all of you running about. Run up to one and jump in,
// and it turns into yours. On your own, the rest of the party gets into the others, and off you go; with other people, it's where you wait for everybody, and the host presses Play.
// A draft, like the rest of the level. Who's got which tank is berths.js. Everything you see in here's Claude's, NOT approved.
import * as T from 'three';
import { castModel } from './cast.js';
import { outfit } from './party-view.js';
import { ARMS } from './guns.js';
import { coat } from './bridal-forge.js';
import { plainTanks } from './plain-tanks.js';
import { aim, SEATED } from './pilot-cockpits.js';
import { footfalls } from './footfalls.js';
import { pixelTexture } from './ps1.js';
import { TouchControls, IS_TOUCH, stickPoint } from './touch.js';
import { ROOM, berth } from './berths.js';
import { seats } from './limbs.js';

const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
const soft = T.MathUtils.smoothstep, clamp = T.MathUtils.clamp, TAU = Math.PI * 2;
// How they stand: as they go together, from her right hand to her left
const LINE = [1, 0, 6, 3, 4, 7, 5, 2], GAP = 8.2, BACK = -9;
export const PARK = Array.from({ length: 8 }, (_, seat) => [(LINE.indexOf(seat) - 3.5) * GAP, BACK]);
const RUN = 8.5, JUMP = 6.6, FALL = 18, HOP = 0.9, SWEEP = 1.5;
const home = (n) => [(n - 3.5) * 1.7, 17, Math.PI, 0, 0];
const clean = (s) => s.replace(/\W/g, '');

// room: brawl-room.js's, or nothing on your own. char: who you are. done: on your own, once you're all in: done(pilots, seat)
export function hangar({ game, renderer, ps1, camera, signal, settings, room, char, spares = [], done, quit }) {
  const scene = new T.Scene(), keep = [];
  const kept = (o) => (keep.push(o), o);
  const lambert = (o) => kept(game.lambert(o)), flat = (o) => kept(ps1.patch(new T.MeshBasicMaterial(o)));
  const add = (geo, mat, x = 0, y = 0, z = 0, parent = scene) => { const m = new T.Mesh(kept(geo), mat); m.position.set(x, y, z), parent.add(m); return m; };
  const alone = !room;
  room ??= { pilots: Array(8).fill(null), occupied: 1, aboard: 0, spots: Array(8).fill(null), mine: 0, guest: false, claim(to) { this.mine = berth(this, this.mine, to); }, leave() {}, walk() {} };
  if (alone) room.pilots[0] = char;
  const localClipping = renderer.localClippingEnabled;
  renderer.localClippingEnabled = true;

  // --- The room: white, and nothing in it ---
  scene.background = new T.Color(0xf4f6fa);
  const key = new T.DirectionalLight(0xfff6ea, 2.3);
  key.position.set(-6, 12, 9);
  scene.add(key, new T.HemisphereLight(0xffffff, 0xc9cedd, 1.9));
  const { wide, deep, high } = ROOM;
  const tile = kept(pixelTexture(32, (c) => { c.fillStyle = '#ffffff', c.fillRect(0, 0, 32, 32), c.fillStyle = '#e3e7ef', c.fillRect(0, 0, 32, 1), c.fillRect(0, 0, 1, 32); }, true));
  tile.repeat.set(wide / 4, deep / 4);
  const ground = add(new T.PlaneGeometry(wide, deep, 20, 14), kept(ps1.patch(new T.MeshBasicMaterial({ map: tile, color: 0xf3f5f9 }), { warp: false })));
  ground.rotation.x = -Math.PI / 2;
  for (const [w, x, z, turn, color] of [[wide, 0, -deep / 2, 0, 0xe9edf4], [wide, 0, deep / 2, Math.PI, 0xe9edf4], [deep, -wide / 2, 0, Math.PI / 2, 0xdde3ed], [deep, wide / 2, 0, -Math.PI / 2, 0xdde3ed]]) {
    add(new T.PlaneGeometry(w, high, 8, 2), flat({ color }), x, high / 2, z).rotation.y = turn;
    const skirt = add(new T.PlaneGeometry(w, 0.5, 8, 1), flat({ color: 0xc5cddb }), x, 0.25, z);
    (skirt.rotation.y = turn), skirt.translateZ(0.06);
  }
  add(new T.PlaneGeometry(wide, deep), flat({ color: 0xfbfcfe }), 0, high, 0).rotation.x = Math.PI / 2;
  const dark = flat({ color: 0x7c879d, transparent: true, opacity: 0.34, depthWrite: false });
  const blob = kept(new T.CircleGeometry(1, 12).rotateX(-Math.PI / 2));
  const shade = (w, d) => { const m = new T.Mesh(blob, dark); m.scale.set(w, 1, d), (m.position.y = 0.03), scene.add(m); return m; };

  // --- The tanks ---
  const shapes = plainTanks();
  for (const s of shapes) for (const g of [s.body, s.steel, s.jaw]) g && kept(g);
  const planes = () => [new T.Plane(V(0, 1, 0), 0), new T.Plane(V(0, -1, 0), 0)];
  const coats = new Map();
  const spark = kept(new T.OctahedronGeometry(0.16));
  const tanks = shapes.map((shape, seat) => {
    const [x, z] = PARK[seat];
    const root = new T.Group();
    root.position.set(x, 0, z), scene.add(root);
    const [above, below] = planes();
    const size = shape.box.getSize(V());
    shade(size.x * 0.56, size.z * 0.5).position.set(x, 0.03, z);
    const ring = add(new T.RingGeometry(0.94, 1, 32).rotateX(-Math.PI / 2), flat({ color: 0xb9c3d4, side: T.DoubleSide }), 0, 0.05, 0, root);
    ring.scale.set(size.x * 0.5 + 1.3, 1, size.z * 0.5 + 0.9);
    // (both coats of it are there while it changes, one cut off at the line and the other starting from it)
    const dress = (who, plane) => {
      const g = new T.Group(), jaw = new T.Group();
      jaw.matrixAutoUpdate = false, g.userData.jaw = jaw;
      const paint = (steel) => { const m = lambert(coat(who, steel)); return (m.clippingPlanes = [plane]), m; };
      const skin = paint(false);
      g.add(new T.Mesh(shape.body, skin), jaw), jaw.add(new T.Mesh(shape.jaw, skin));
      if (shape.steel) g.add(new T.Mesh(shape.steel, paint(true)));
      root.add(g);
      return g;
    };
    const glow = flat({ color: 0xffffff, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide });
    const edge = flat({ color: 0xffffff, side: T.DoubleSide });
    const line = new T.Group();
    add(new T.PlaneGeometry(size.x + 0.9, size.z + 0.9).rotateX(-Math.PI / 2), glow, 0, 0, 0, line);
    for (const [w, d, a, b] of [[size.x + 1.1, 0.14, 0, 1], [size.x + 1.1, 0.14, 0, -1], [0.14, size.z + 1.1, 1, 0], [0.14, size.z + 1.1, -1, 0]]) add(new T.BoxGeometry(w, 0.14, d), edge, a * (size.x / 2 + 0.5), 0, b * (size.z / 2 + 0.5), line);
    const sparks = new T.InstancedMesh(spark, edge, 36);
    sparks.frustumCulled = false, kept(sparks), root.add(line, sparks);
    return { seat, shape, root, size, ring, above, below, line, glow, edge, sparks, plain: dress(null, above), mine: null, who: null, k: 0, age: 9, near: 0, dress };
  });
  const light = (who) => ARMS.find((a) => a.who === who)?.colours[4] ?? 0xffffff;
  function wear(t, who) {
    if (t.who === who) return;
    if (t.mine) t.root.remove(t.mine), (t.mine.visible = false);
    t.who = who;
    const id = t.seat + who;
    if (!coats.has(id)) coats.set(id, t.dress(who, t.below));
    t.mine = coats.get(id), t.root.add(t.mine);
    for (const m of [t.edge, t.glow]) m.color.set(light(who)).lerp(new T.Color(0xffffff), 0.25);
  }

  // --- The party ---
  const walkers = new Map(); // (by who they are: there's only ever one of each)
  function walker(who, n) {
    const f = game.crewFigure(castModel(who));
    outfit(f, who);
    f.root.traverse((o) => { if (o.name === 'Rage') o.visible = false; });
    // (bones, to sit them down with: as gotcake.js has them)
    let skin;
    f.root.traverse((o) => { if (o.isSkinnedMesh) skin ??= o; });
    const bones = {}, list = skin.skeleton.bones;
    const qs = skin.skeleton.boneInverses.map((m) => new T.Quaternion().setFromRotationMatrix(m.clone().invert()));
    list.forEach((b, i) => { const up = list.indexOf(b.parent); if (up >= 0) bones[clean(b.name)] = { b, q: qs[i], back: qs[i].clone().invert(), rest: qs[up].clone().invert().multiply(qs[i]) }; });
    const [x, z, yaw] = home(n);
    const w = { who, f, bones, x, z, yaw, y: 0, speed: 0, tank: null, t: 0, from: null, shade: shade(0.5, 0.5), n };
    scene.add(f.root), walkers.set(who, w);
    return w;
  }
  const drop = (w) => { scene.remove(w.f.root, w.shade), w.f.dispose?.(), walkers.delete(w.who); };
  function sit(w, k, time) {
    for (const [name, x, y, z] of SEATED) {
      const look = name === 'Head' ? 0.35 * Math.sin(time * 0.6 + w.n * 1.7) : 0;
      const q = aim({ bones: w.bones }, name, x, y + look, z);
      if (q) w.bones[name].b.quaternion.slerp(q, k);
    }
  }

  // --- What you press ---
  const ui = document.createElement('section');
  ui.id = 'hangar';
  ui.innerHTML = `<div class="touch-look"></div><div class="touch-move"></div><div class="stick-base"><div class="stick-knob"></div></div>
    ${IS_TOUCH ? '<button data-jump>Jump</button>' : ''}${alone ? '<button data-leave>‹ Menu</button>' : ''}`;
  document.body.append(ui);
  const stick = Object.assign(Object.create(TouchControls.prototype), { el: ui, base: ui.querySelector('.stick-base'), knob: ui.querySelector('.stick-knob'), move: { x: 0, y: 0 }, stickId: null, lookIds: new Map(), held: {} });
  if (IS_TOUCH) stick.bindStick(ui.querySelector('.touch-move'));
  else ui.querySelector('.touch-move').remove();
  const keys = new Set();
  let turn = 0, tip = 0, wants = false;
  const listen = (type, fn) => addEventListener(type, fn, { signal });
  listen('keydown', (e) => {
    if (!on || e.target.tagName === 'INPUT') return;
    if (e.code === 'Escape' && alone) return quit();
    if (e.code === 'Space') e.target.tagName !== 'BUTTON' && e.preventDefault(), e.repeat || (wants = true);
    keys.add(e.code);
  });
  listen('keyup', (e) => keys.delete(e.code));
  listen('blur', () => (keys.clear(), stick.release()));
  ui.querySelector('[data-jump]')?.addEventListener('pointerdown', (e) => (e.preventDefault(), (wants = true)));
  ui.querySelector('[data-leave]')?.addEventListener('click', quit);
  const look = ui.querySelector('.touch-look');
  let held = null;
  look.addEventListener('pointerdown', (e) => (look.setPointerCapture(e.pointerId), (held = [e.pointerId, ...stickPoint(e)])));
  look.addEventListener('pointermove', (e) => {
    if (held?.[0] !== e.pointerId) return;
    const [x, y] = stickPoint(e);
    (turn -= (x - held[1]) * 0.006), (tip = clamp(tip + (y - held[2]) * 0.004, -0.15, 0.5)), (held = [e.pointerId, x, y]);
  });
  for (const type of ['pointerup', 'pointercancel']) look.addEventListener(type, () => (held = null));
  const press = (a, b) => Number(keys.has('Key' + a) || keys.has('Arrow' + b));

  const sound = footfalls();
  sound.unlock(settings.volume / 100, settings.music / 100);
  let on = true, last, time = 0, sent = 0, asked = 0, ready = 0, vy = 0, push = 0, clear = false;
  const at = V(0, 3, 26), to = V(0, 1.5, 10), goal = V(), eye = V();
  const aboard = (seat) => Boolean(room.aboard & (1 << seat));
  const me = () => walkers.get(room.pilots[room.mine]);

  // the tank you're up against, if nobody's in it: how far off the side of it you are
  function beside(w, reach) {
    let best = null, d = reach;
    for (const t of tanks) {
      if (aboard(t.seat)) continue;
      const q = Math.hypot(Math.max(0, Math.abs(w.x - t.root.position.x) - t.size.x / 2), Math.max(0, Math.abs(w.z - t.root.position.z) - t.size.z / 2));
      if (q < d) (d = q), (best = t);
    }
    return best;
  }
  function getIn(t) {
    if (!t || time - asked < 0.4) return;
    (asked = time), room.claim(t.seat);
    if (alone) fill();
  }
  // (on your own: everybody else takes what's left)
  const bots = [];
  function fill() {
    const left = spares.filter((s) => s !== char);
    for (let n = 0; n < 8; n++) if (n !== room.mine) {
      const b = { who: left.shift(), seat: n, wait: 0.5 + bots.length * 0.16 };
      (room.pilots[n] = b.who), bots.push(b);
    }
    room.occupied = 255;
  }

  function control(dt) {
    const w = me();
    if (!w) return;
    if (w.tank) {
      // (out again, if you've changed your mind: not on your own, when you're off)
      if (wants && !alone && w.t > HOP + 0.5) room.leave();
      wants = false;
      return;
    }
    if (time - asked < 0.4 && !alone) return;
    let [x, y] = [stick.move.x + press('D', 'Right') - press('A', 'Left'), stick.move.y + press('W', 'Up') - press('S', 'Down')];
    const long = Math.hypot(x, y);
    if (long < 0.15) x = y = 0;
    else if (long > 1) (x /= long), (y /= long);
    turn -= x * dt * 0.9;
    const [s, c] = [Math.sin(turn), Math.cos(turn)];
    const [dx, dz] = [x * c - y * s, -x * s - y * c];
    const pace = Math.hypot(dx, dz) * RUN;
    w.speed += (pace - w.speed) * Math.min(1, dt * 10);
    if (pace > 0.5) { const go = Math.atan2(dx, dz); w.yaw += Math.atan2(Math.sin(go - w.yaw), Math.cos(go - w.yaw)) * Math.min(1, dt * 12); }
    w.x = clamp(w.x + dx * RUN * dt, -ROOM.wide / 2 + 1, ROOM.wide / 2 - 1);
    w.z = clamp(w.z + dz * RUN * dt, -ROOM.deep / 2 + 1, ROOM.deep / 2 - 1);
    // (you can't walk through one: and if you keep running at it, in you go)
    let hit = null;
    for (const t of tanks) {
      const [ox, oz] = [w.x - t.root.position.x, w.z - t.root.position.z], [px, pz] = [t.size.x / 2 + 0.45 - Math.abs(ox), t.size.z / 2 + 0.45 - Math.abs(oz)];
      if (px <= 0 || pz <= 0) continue;
      if (px < pz) w.x += (Math.sign(ox) || 1) * px;
      else w.z += (Math.sign(oz) || 1) * pz;
      hit = t;
    }
    push = hit && pace > 2 && !aboard(hit.seat) ? push + dt : 0;
    if (wants || push > 0.3) {
      const t = push > 0.3 ? hit : beside(w, 3.2);
      if (t) getIn(t), (push = 0);
      else if (w.y === 0) vy = JUMP;
    }
    wants = false;
    vy -= FALL * dt, w.y = Math.max(0, w.y + vy * dt);
    if (w.y === 0) vy = 0;
    if (time - sent > 0.08 && !alone) (sent = time), room.walk([w.x, w.z, w.yaw, w.speed, w.y].map((v) => Math.round(v * 100) / 100));
  }

  function frame(now) {
    const dt = Math.min(0.05, (now - (last ?? now)) / 1000);
    (last = now), (time += dt);
    // who's here
    const here = new Map(room.pilots.map((who, n) => [who, n]).filter(([who, n]) => who && (room.occupied & (1 << n)) && castModel(who)));
    for (const w of [...walkers.values()]) if (!here.has(w.who) && !(alone && spares.includes(w.who))) drop(w);
    for (const [who, n] of here) if (!walkers.has(who)) walker(who, n);
    if (alone && !clear) { clear = true; spares.filter((s) => s !== char).slice(0, 7).forEach((who, i) => { const w = walker(who, i); (w.x = (i - 3) * 5.4 + (i % 2)), (w.z = 7.5 + 2.6 * ((i * 5) % 3)), (w.yaw = Math.PI + Math.sin(i * 7)); }); }
    control(dt);
    for (const b of bots) {
      const w = walkers.get(b.who);
      if (!w || w.tank || (b.wait -= dt) > 0) continue;
      const t = tanks[b.seat], [dx, dz] = [t.root.position.x - w.x, t.root.position.z + t.size.z / 2 + 1 - w.z], far = Math.hypot(dx, dz);
      if (far < 0.6) { room.aboard |= 1 << b.seat; continue; }
      const step = Math.min(far, RUN * dt);
      (w.x += (dx / far) * step), (w.z += (dz / far) * step), (w.yaw = Math.atan2(dx, dz)), (w.speed = RUN);
    }
    for (const w of walkers.values()) {
      const n = here.get(w.who), { root } = w.f;
      if (n !== undefined && aboard(n) && w.tank?.seat !== n) {
        Object.assign(w, { tank: tanks[n], t: 0, from: V(w.x, w.y, w.z) });
        sound.air(0.5, 1.4);
      } else if (w.tank && (n === undefined || !aboard(n))) {
        // out, in front of it
        const t = w.tank;
        Object.assign(w, { tank: null, x: t.root.position.x, z: t.root.position.z + t.size.z / 2 + 2.2, y: 0, yaw: 0, speed: 0 });
        root.scale.setScalar(1), root.rotation.set(0, 0, 0);
        if (w === me()) turn = Math.PI;
      }
      if (w.tank) {
        const was = w.t, { shape, root: tank } = w.tank, k = clamp((w.t += dt) / HOP, 0, 1), small = 0.78 * shape.size;
        w.f.locomote(0), w.f.update(dt), sit(w, soft(k, 0.3, 0.8), time);
        root.scale.setScalar(1 + (small - 1) * k);
        root.rotation.set(0, 0, 0), root.position.set(0, 0, 0), root.updateMatrixWorld(true);
        const hips = (w.bones.Hips ?? w.bones.Spine).b.getWorldPosition(eye);
        goal.copy(shape.seat).applyMatrix4(tank.matrixWorld);
        // (over in an arc, and once round on the way)
        const pivot = V(hips.x, hips.y, hips.z), flip = -TAU * (1 - soft(k, 0.05, 0.9));
        const mid = V(w.from.x, w.from.y + pivot.y, w.from.z).lerp(goal, k);
        mid.y += Math.sin(Math.PI * k) * 2.6;
        root.rotation.set(flip, k < 1 ? w.yaw + Math.atan2(Math.sin(-w.yaw), Math.cos(-w.yaw)) * k : 0, 0, 'YXZ');
        root.position.copy(mid).sub(pivot.applyEuler(root.rotation));
        w.shade.visible = false;
        if (was < HOP && w.t >= HOP) (w.tank.age = 0), sound.step(0.5, 0);
        continue;
      }
      if (w !== me() && !bots.some((b) => b.who === w.who)) {
        const s = n !== undefined && room.spots[n];
        if (s) { const q = Math.min(1, dt * 12); (w.x += (s[0] - w.x) * q), (w.z += (s[1] - w.z) * q), (w.yaw += Math.atan2(Math.sin(s[2] - w.yaw), Math.cos(s[2] - w.yaw)) * q), (w.speed = s[3]), (w.y += (s[4] - w.y) * q); } else w.speed = 0;
      }
      w.f.locomote(w.speed), w.f.update(dt);
      root.position.set(w.x, w.y, w.z), root.rotation.set(0, w.yaw, 0), (w.shade.visible = true), w.shade.position.set(w.x, 0.04, w.z);
    }
    const mine = me();
    const close = mine && !mine.tank ? beside(mine, 3.2) : null;
    let all = true;
    for (const t of tanks) {
      const in_ = [...walkers.values()].find((w) => w.tank === t), landed = in_ && in_.t >= HOP;
      if (landed) wear(t, in_.who);
      const was = t.k;
      t.k = clamp(t.k + (landed ? dt / SWEEP : -dt / 0.5), 0, 1), (t.age += dt);
      if (was === 0 && t.k > 0) sound.air(0.7, 1);
      if (was < 1 && t.k === 1) sound.step(0.8, 1);
      if (t.k < 1) all = false;
      const tall = t.k * (t.size.y + 0.4), busy = t.k > 0 && t.k < 1;
      (t.above.constant = -tall), (t.below.constant = tall);
      (t.plain.visible = t.k < 1), t.mine && (t.mine.visible = t.k > 0);
      (t.line.visible = t.sparks.visible = busy), (t.line.position.y = tall), (t.glow.opacity = 0.5);
      if (busy) for (let i = 0; i < t.sparks.count; i++) {
        const a = i * 2.4, r = 0.5 + ((i * 7) % 10) / 24, up = (time * (1.4 + (i % 5) * 0.3) + i * 0.37) % 1;
        t.sparks.setMatrixAt(i, _m.makeScale(1 - up, 1 - up, 1 - up).setPosition(Math.cos(a) * (t.size.x * r + 0.4), tall + up * 1.8, Math.sin(a) * (t.size.z * r + 0.4)));
      }
      t.sparks.instanceMatrix.needsUpdate = busy;
      // it sits down as they land in it, and roars once it's theirs; and it has a look at whoever's next to it
      t.near += ((t === close ? 1 : 0) - t.near) * Math.min(1, dt * 8);
      const bump = Math.exp(-5 * t.age) * Math.sin(t.age * 22);
      t.root.position.y = -0.14 * bump, (t.root.rotation.x = 0.035 * bump);
      const gape = 0.34 * t.near + (t.k > 0.7 && t.k < 1 ? 0.6 * Math.sin(((t.k - 0.7) / 0.3) * Math.PI) : 0);
      for (const g of [t.plain, t.mine]) g && (g.userData.jaw.matrix.copy(t.shape.hinge).multiply(_m.makeRotationX(gape)), (g.userData.jaw.matrixWorldNeedsUpdate = true));
      t.ring.material.color.set(0xb9c3d4).lerp(_c.set(t.k > 0.5 ? light(t.who) : 0x2f7bff), Math.max(t.near * (0.7 + 0.3 * Math.sin(time * 9)), t.k));
    }
    // --- Where you see it from ---
    if (!mine) { const a = Math.sin(time * 0.12) * 0.5; goal.set(Math.sin(a) * 34, 9, 20), eye.set(Math.sin(a) * 8, 2.5, BACK); }
    else if (mine.tank) {
      const t = mine.tank, a = 0.55 + 0.5 * Math.sin(mine.t * 0.25) + turn * 0, far = Math.max(t.size.x, t.size.z, t.size.y * 1.5) * 1.15 + 4;
      eye.copy(t.root.position).setY(t.size.y * 0.45), goal.set(Math.sin(a) * far, far * 0.24, Math.cos(a) * far).add(eye);
    } else {
      const [s, c] = [Math.sin(turn), Math.cos(turn)];
      eye.set(mine.x - s * 2, 1.9 + mine.y * 0.5, mine.z - c * 2), goal.set(mine.x + s * 6.4, 3.1 + tip * 9 + mine.y * 0.4, mine.z + c * 6.4);
    }
    const pull = 1 - Math.exp(-dt * (mine?.tank ? 3 : 9));
    at.lerp(goal, pull), to.lerp(eye, pull);
    at.x = clamp(at.x, -wide / 2 + 0.6, wide / 2 - 0.6), at.z = clamp(at.z, -deep / 2 + 0.6, deep / 2 - 0.6);
    (camera.fov = 52), camera.updateProjectionMatrix(), camera.position.copy(at), camera.lookAt(to);
    // on your own, once everybody's in: off
    if (alone && all) ready += dt;
    const go = soft(ready, 0.7, 1.2);
    ps1.setFlash(go, go, go), ps1.begin(), renderer.render(scene, camera), ps1.end();
    if (ready > 1.25 && on) return leave(), done([...room.pilots], room.mine);
  }
  const [_m, _c] = [new T.Matrix4(), new T.Color()];
  function leave() {
    if (!on) return;
    on = false;
    for (const w of [...walkers.values()]) drop(w);
    for (const o of keep) o.dispose();
    ui.remove(), sound.close(), ps1.setFlash(0, 0, 0), (renderer.localClippingEnabled = localClipping);
  }
  return { frame, leave, scene, room, walkers, tanks, get on() { return on; }, name: () => seats[room.mine] };
}
