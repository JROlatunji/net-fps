// The white room level 4 starts in (the Groom, Jan 2): “a blank white large room”, the eight dinotanks in a line in it with no paint on, and all of you running about. Run up to one and jump in,
// and it turns into yours. Through your own eyes, with your gun in your hands, and everybody in the armour the cake gave them for level 3's last fight (his): regalia.js, sidearm.js. Once you're in, it's
// from outside, so that you can see it change. On your own, the rest of the party gets into the others, and off you go; with other people, it's where you wait for everybody, and the host presses Play.
// Once you're in, you can drive it: js/hog.js how it goes, js/proving.js where, js/tank-guns.js what its guns do, js/tank-sound.js what it sounds like. It's a Halo 3 Warthog, as near as we could (his):
// W and S the throttle, and it steers round to wherever you're looking; Space the handbrake; the mouse fires; right button or Q, it roars (the horn); E in and out. Or a pad: left stick, right
// stick, left trigger, right trigger, B, X.
// A draft, like the rest of the level. Who's got which tank is berths.js. Everything you see in here's Claude's, NOT approved.
import * as T from 'three';
import { castModel } from './cast.js';
import { holdGun, outfit } from './party-view.js';
import { ARMS, gunOf } from './guns.js';
import { dress as armour } from './regalia.js';
import { suitUp } from './spacesuit.js';
import { Sidearm, heldArm } from './sidearm.js';
import { coat } from './bridal-forge.js';
import { plainTanks } from './plain-tanks.js';
import { aim, SEATED } from './pilot-cockpits.js';
import { footfalls } from './footfalls.js';
import { pixelTexture } from './ps1.js';
import { TouchControls, IS_TOUCH } from './touch.js';
import { berth, unberth } from './berths.js';
import { CELL, COLS, PROVING, RAMPS, ROOM as HALL, ROWS, grid } from './proving.js';
import { HOG, Hog } from './hog.js';
import { KINDS, Trigger, tankGuns } from './tank-guns.js';
import { TankSounds } from './tank-sound.js';
import { driveMusic } from './drive-music.js';
import { roarBurst } from './roar-burst.js';
import { THROATS, gape as mouth } from './tank-voices.js';
import { seats } from './limbs.js';

const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
const soft = T.MathUtils.smoothstep, clamp = T.MathUtils.clamp, TAU = Math.PI * 2;
const EYE = 1.62, HANDS = 1; // (HANDS: the layer your own are drawn in, over everything, as game.js has it)
const TICK = 1 / 120;
const RUN = 8.5, JUMP = 6.6, FALL = 18, HOP = 0.9, SWEEP = 1.5;
const LANES = [-0.5, 0.5, -1, 1, 0, -0.75, 0.75]; // (which part of the road each of them keeps to, following you)
const UP = V(0, 1, 0), ACROSS = V(1, 0, 0), _v = V(), _q = new T.Quaternion();
const clean = (s) => s.replace(/\W/g, '');

// room: brawl-room.js's, or nothing on your own. char: who you are. done: on your own, once you're all in: done(pilots, seat)
// course: where: the white room, or the road to Eastbourne (harbour-course.js)
export function hangar({ course = PROVING, game, renderer, ps1, camera, signal, settings, room, char, spares = [], done, quit }) {
  const { height, shove, bounds: ROOM } = course, home = course.home;
  const scene = new T.Scene(), keep = [];
  const kept = (o) => (keep.push(o), o);
  const lambert = (o) => kept(game.lambert(o)), flat = (o) => kept(ps1.patch(new T.MeshBasicMaterial(o)));
  const add = (geo, mat, x = 0, y = 0, z = 0, parent = scene) => { const m = new T.Mesh(kept(geo), mat); m.position.set(x, y, z), parent.add(m); return m; };
  const alone = !room;
  room ??= { pilots: Array(8).fill(null), occupied: 1, aboard: 0, spots: Array(8).fill(null), rides: Array(8).fill(null), mine: 0, guest: false, claim(to) { this.mine = berth(this, this.mine, to); }, leave() { unberth(this, this.mine); }, walk() {}, drive() {} };
  if (alone) room.pilots[0] = char;
  const localClipping = renderer.localClippingEnabled;
  renderer.localClippingEnabled = true;

  // --- The room: white, and nothing in it ---
  scene.background = new T.Color(0xf4f6fa), scene.fog = new T.Fog(0xf4f6fa, 110, 360);
  const key = new T.DirectionalLight(0xfff6ea, 2.3);
  key.position.set(-6, 12, 9);
  const sky = new T.HemisphereLight(0xffffff, 0xc9cedd, 1.9);
  for (const l of [key, sky]) l.layers.enable(HANDS);
  scene.add(key, sky, camera);
  const world = course.draw?.({ scene, ps1, kept }) ?? {};
  if (world.sun) key.position.set(...world.sun).multiplyScalar(12), key.color.set(0xffdcb0);
  const lens = [camera.near, camera.far];
  if (world.far) Object.assign(camera, { near: world.near, far: world.far });
  if (world.fine) ps1.fine = true;
  if (!course.draw) whiteRoom();
  function whiteRoom() {
  const ROOM = HALL;
  const wide = ROOM.x1 - ROOM.x0, deep = ROOM.z1 - ROOM.z0, high = ROOM.high, [mx, mz] = [(ROOM.x0 + ROOM.x1) / 2, (ROOM.z0 + ROOM.z1) / 2];
  const tile = kept(pixelTexture(32, (c) => { c.fillStyle = '#ffffff', c.fillRect(0, 0, 32, 32), c.fillStyle = '#d3d9e5', c.fillRect(0, 0, 32, 1), c.fillRect(0, 0, 1, 32); }, true));
  const arrows = kept(pixelTexture(32, (c) => { c.fillStyle = '#eef1f7', c.fillRect(0, 0, 32, 32), (c.fillStyle = '#aeb9cd'); for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) if ((y + Math.abs(x - 15.5)) % 16 < 5) c.fillRect(x, y, 1, 1); }, true));
  // (flat faces, each lit by itself, so that you can see the hills)
  const shape = (p, uv) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)), g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)), g.computeVertexNormals(); return g; };
  const still = (o) => kept(ps1.patch(new T.MeshLambertMaterial(o), { warp: false }));
  {
    for (const t of [tile, arrows]) (t.generateMipmaps = true), (t.minFilter = T.NearestMipmapLinearFilter), (t.needsUpdate = true); // (or it's a blizzard, a long way off)
    const [p, uv, tint] = [[], [], []], [pale, deepest] = [new T.Color(0xffffff), new T.Color(0x9db0d2)];
    const at = (i, j) => [ROOM.x0 + i * CELL, grid[j][i], ROOM.z0 + j * CELL];
    for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) for (const t of [[[0, 0], [1, 1], [1, 0]], [[0, 0], [0, 1], [1, 1]]]) for (const [a, b] of t) p.push(...at(i + a, j + b)), uv.push(a, b), tint.push(...pale.clone().lerp(deepest, Math.min(1, grid[j + b][i + a] / 10)).toArray());
    const g = shape(p, uv);
    g.setAttribute('color', new T.Float32BufferAttribute(tint, 3)), add(g, still({ map: tile, color: 0xe9ecf3, vertexColors: true }));
    const [q, w, r, v] = [[], [], [], []];
    for (const o of RAMPS) {
      const c = (a, f, y) => [o.x + a * o.c + f * o.s, y, o.z - a * o.s + f * o.c], [W, L] = [o.w / 2, o.l / 2], low = o.flat ? o.h : 0.02;
      const quad = (to, map, A, B, C, D, u1, v1) => { to.push(...A, ...B, ...C, ...A, ...C, ...D), map.push(0, 0, u1, 0, u1, v1, 0, 0, u1, v1, 0, v1); };
      quad(q, w, c(W, -L, low), c(-W, -L, low), c(-W, L, o.h), c(W, L, o.h), o.w / 6, o.l / 6);
      quad(r, v, c(-W, L, 0), c(W, L, 0), c(W, L, o.h), c(-W, L, o.h), o.w / 5, o.h / 5);
      if (o.flat) quad(r, v, c(W, -L, 0), c(-W, -L, 0), c(-W, -L, o.h), c(W, -L, o.h), o.w / 5, o.h / 5);
      for (const k of [1, -1]) quad(r, v, c(k * W, -L, 0), c(k * W, L, 0), c(k * W, L, o.h), c(k * W, -L, low), o.l / 5, o.h / 5);
    }
    add(shape(q, w), still({ map: arrows, color: 0xf2f5fa, side: T.DoubleSide })), add(shape(r, v), still({ map: tile, color: 0xb9c4d8, side: T.DoubleSide }));
  }
  for (const [w, x, z, turn, color] of [[wide, mx, ROOM.z0, 0, 0xe9edf4], [wide, mx, ROOM.z1, Math.PI, 0xe9edf4], [deep, ROOM.x0, mz, Math.PI / 2, 0xdde3ed], [deep, ROOM.x1, mz, -Math.PI / 2, 0xdde3ed]]) {
    add(new T.PlaneGeometry(w, high, 16, 3), flat({ color }), x, high / 2, z).rotation.y = turn;
    const skirt = add(new T.PlaneGeometry(w, 0.5, 16, 1), flat({ color: 0xc5cddb }), x, 0.25, z);
    (skirt.rotation.y = turn), skirt.translateZ(0.06);
  }
  add(new T.PlaneGeometry(wide, deep, 4, 4), flat({ color: 0xfbfcfe }), mx, high, mz).rotation.x = Math.PI / 2;
  }
  const dark = flat({ color: 0x7c879d, transparent: true, opacity: 0.34, depthWrite: false });
  const blob = kept(new T.CircleGeometry(1, 12).rotateX(-Math.PI / 2));
  const shade = (w, d) => { const m = new T.Mesh(blob, dark); m.scale.set(w, 1, d), (m.position.y = 0.03), scene.add(m); return m; };

  // --- The tanks ---
  const shapes = plainTanks();
  for (const s of shapes) for (const g of [s.body, s.steel, ...s.belts, ...s.wheels, ...Object.values(s.parts).map((q) => q.shape)]) g && kept(g);
  const planes = () => [new T.Plane(V(0, 1, 0), 0), new T.Plane(V(0, -1, 0), 0)];
  const coats = new Map();
  const spark = kept(new T.OctahedronGeometry(0.16));
  const tanks = shapes.map((shape, seat) => {
    const [x, z, yaw] = course.park(seat);
    const root = new T.Group();
    root.position.set(x, 0, z), scene.add(root);
    const [above, below] = planes();
    const size = shape.box.getSize(V());
    const under = shade(size.x * 0.56, size.z * 0.5);
    under.position.set(x, 0.03, z);
    const ring = add(new T.RingGeometry(0.94, 1, 32).rotateX(-Math.PI / 2), flat({ color: 0xb9c3d4, side: T.DoubleSide }), 0, 0.05, 0, root);
    ring.scale.set(size.x * 0.5 + 1.3, 1, size.z * 0.5 + 0.9);
    // (both coats of it are there while it changes, one cut off at the line and the other starting from it)
    // (rolls: what's on the ground. hull: the rest of it, which leans; each bit that moves by itself hung on that)
    const dress = (who, plane) => {
      const g = new T.Group(), hull = new T.Group(), parts = {};
      const paint = (steel) => { const m = lambert(coat(who, steel)); return (m.clippingPlanes = [plane]), m; };
      const skin = paint(false), put = (to, shape, m = skin) => { const o = new T.Mesh(shape, m); return (o.frustumCulled = false), to.add(o), o; };
      for (const q of [...shape.belts, ...shape.wheels]) put(g, q);
      g.add(hull), put(hull, shape.body);
      if (shape.steel) put(hull, shape.steel, paint(true));
      for (const [name, { shape: q, at, lie }] of Object.entries(shape.parts)) {
        const o = (parts[name] = new T.Group());
        o.position.copy(at), hull.add(o);
        const in_ = put(o, q);
        (in_.matrixAutoUpdate = false), in_.matrix.copy(lie);
      }
      // (its jaw goes where its head goes)
      parts.Head.add(parts.Jaw), parts.Jaw.position.sub(parts.Head.position);
      (g.userData.hull = hull), (g.userData.parts = parts), root.add(g);
      return g;
    };
    const glow = flat({ color: 0xffffff, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide });
    const edge = flat({ color: 0xffffff, side: T.DoubleSide });
    const line = new T.Group();
    add(new T.PlaneGeometry(size.x + 0.9, size.z + 0.9).rotateX(-Math.PI / 2), glow, 0, 0, 0, line);
    for (const [w, d, a, b] of [[size.x + 1.1, 0.14, 0, 1], [size.x + 1.1, 0.14, 0, -1], [0.14, size.z + 1.1, 1, 0], [0.14, size.z + 1.1, -1, 0]]) add(new T.BoxGeometry(w, 0.14, d), edge, a * (size.x / 2 + 0.5), 0, b * (size.z / 2 + 0.5), line);
    const sparks = new T.InstancedMesh(spark, edge, 36);
    sparks.frustumCulled = false, kept(sparks), root.add(line, sparks);
    const hog = new Hog(size, x, z, course).put(x, z, yaw);
    return { seat, shape, root, size, ring, under, hog, gun: new Trigger(seat), aim: [0, 0], press: 0, roar: 9, lean: [0, 0, 0, 0, 0, 0], sway: 0, tread: [0, 0], motor: null, acc: 0, heard: 0, over: 0, above, below, line, glow, edge, sparks, plain: dress(null, above), mine: null, who: null, k: 0, age: 9, near: 0, dress };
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

  // --- Driving them ---
  const sfx = game.sound;
  sfx?.unlock?.();
  const ear = V(0, 2, 20);
  // (everything a tank does, and what its guns do: tank-sound.js. Nothing till there's been a press of something: browsers)
  let tanksound = null;
  const song = sfx ? driveMusic(sfx, () => settings.music / 100) : null; // (level 4's driving music, while you're in here: drive-music.js)
  const loudest = () => (tanksound ??= sfx?.ctx?.state === 'running' ? new TankSounds(sfx.ctx, sfx.fx, sfx.verbIn) : null);
  // how loud it is from here, which side it's on, and how far off
  const from_ = (p) => { const [x, z] = [p.x - ear.x, p.z - ear.z], d = Math.hypot(x, z, p.y - ear.y); return [1 / (1 + Math.max(0, d - 12) / 20), clamp((Math.cos(turn) * x - Math.sin(turn) * z) / (d + 8), -0.8, 0.8), Math.max(0, d - 12)]; };
  const hear = (name, level, rate = 1, p = ear, seat) => { const [l, s, d] = from_(p); loudest()?.once(name, level * l, rate * (0.96 + Math.random() * 0.08), s, d, 0, undefined, seat); };
  const ringed = kept(pixelTexture(48, (c) => { for (let y = 0; y < 48; y++) for (let x = 0; x < 48; x++) { const d = Math.hypot(x - 23.5, y - 23.5); c.fillStyle = d < 5 ? '#e2355c' : d < 10 ? '#ffffff' : d < 15 ? '#e2355c' : d < 20 ? '#ffffff' : d < 22 ? '#c2cad8' : '#eef1f7', c.fillRect(x, y, 1, 1); } }));
  const stand = kept(new T.BoxGeometry(3, 3, 0.3).translate(0, 2.1, 0));
  const guns = tankGuns({ course, scene, kept, flat, lambert, hear, target: { shape: stand, look: lambert({ map: ringed }) }, near: () => tanks.map((t) => ({ seat: t.seat, p: t.root.position, r: t.size.x * 0.5 + 0.5, tall: t.size.y * 0.85, hp: 0, hog: t.mine_ ? t.hog : null })) });
  // Where a tank's put, from how its weight's lying
  function place(t, dt) {
    const { hog, root } = t;
    hog.foot(root.position), root.quaternion.copy(hog.q);
    const p = root.position, low = height(p.x, p.z, p.y + 1);
    t.under.position.set(p.x, low + 0.06, p.z), (t.under.rotation.y = hog.heading), (t.under.visible = p.y - low < 6);
    // what it's doing with itself: it leans, its tail swings out, it looks where you're looking, and its belts go round
    const spring = (i, want, k, d) => { const v = t.lean; (v[i + 1] += (want - v[i]) * k * dt - v[i + 1] * d * dt), (v[i] += v[i + 1] * dt); };
    spring(0, clamp(-(hog.push || 0) * 0.0045, -0.09, 0.09), 90, 9), spring(2, clamp((hog.pull || 0) * 0.0042, -0.12, 0.12), 80, 8), spring(4, clamp(-hog.spin.y * 0.5, -0.7, 0.7), 30, 5);
    const far = clamp(hog.speed * dt, -0.11, 0.11), turn = hog.spin.y * dt * 0.5;
    if (Math.abs(hog.speed) > 0.15) t.shape.roll(0, far - turn), t.shape.roll(1, far + turn);
  }
  const roars = roarBurst({ scene, kept, flat }); // (what its roar looks like)
  // Its guns, its head and the rest, once it's been put there
  function work(t, dt, gape) {
    const { lean, aim: [yaw, pitch], gun } = t;
    t.roar += dt;
    const shout = mouth(t.seat, t.roar); // (as its voice goes: three grunts, three goes)
    for (const g of [t.plain, t.mine]) {
      if (!g) continue;
      const { hull, parts } = g.userData;
      hull.rotation.set(lean[0], 0, lean[2]);
      parts.Head.rotation.set(clamp(-pitch, -0.35, 0.35) * 0.8 - 0.42 * shout, clamp(yaw, -0.75, 0.75), shout * 0.06 * Math.sin(t.roar * 46), 'YXZ');
      parts.Jaw.rotation.set(gape + 0.62 * shout, 0, 0);
      parts.Tail.rotation.set(0.05 * Math.sin(time * 2 + t.seat) + 0.25 * shout, lean[4] + 0.06 * Math.sin(time * 1.3 + t.seat), 0);
      for (const i of [0, 1]) {
        const o = parts['Gun ' + i], at_ = t.shape.parts['Gun ' + i].at;
        o.rotation.set(-pitch, yaw, gun.kind === 'chain' ? gun.turn : 0, 'YXZ');
        o.position.copy(at_).addScaledVector(_v.set(0, 0, 1).applyEuler(o.rotation), -0.5 * gun.back[i]);
      }
    }
  }
  const shouting = (t, dt) => roars.from(t, (t.mine ?? t.plain).userData.parts.Jaw, mouth(t.seat, t.roar), dt);
  const muzzle = (t, i, out) => { const g = (t.mine ?? t.plain).userData.parts['Gun ' + i], { lie } = t.shape.parts['Gun ' + i]; g.updateWorldMatrix(true, false); return out.set(0, 0, 3.1).applyMatrix4(lie).applyMatrix4(g.matrixWorld); };
  // (and off they go: at whatever's in the middle of your screen)
  function fire(t, dt, at_, mine) {
    const side = t.gun.step(dt, Boolean(t.press & 1) && t.k > 0.95);
    if (side === null) return;
    const from = muzzle(t, side, V()), way = at_ ? _v.copy(at_).sub(from).normalize() : _v.set(Math.sin(t.aim[0]) * Math.cos(t.aim[1]), Math.sin(t.aim[1]), Math.cos(t.aim[0]) * Math.cos(t.aim[1])).applyQuaternion(t.root.quaternion);
    guns.shoot(t.gun.kind, t.seat, from, way, mine);
    const K = KINDS[t.gun.kind];
    if (mine && K.recoil) t.hog.kick(-way.x * K.recoil, 0.1 * K.recoil, -way.z * K.recoil, from);
    if (mine) shake = Math.max(shake, K.kick * (t.gun.kind === 'chain' ? 0.12 : 0.5));
  }
  const hoarse = (t) => t.roar < THROATS[t.seat].long + 0.15;
  const shoutOut = (t) => { if (hoarse(t)) return; t.roar = 0; const [l, s, d] = from_(t.root.position); loudest()?.roar(t.seat, 1.15 * Math.sqrt(l), s, d); };
  let shake = 0;

  // --- The party ---
  const walkers = new Map(); // (by who they are: there's only ever one of each)
  function walker(who, n) {
    const f = game.crewFigure(castModel(who));
    outfit(f, who);
    f.root.traverse((o) => { if (o.name === 'Rage') o.visible = false; });
    // (in their armour, over nothing of their own but their head, as gotcake.js puts it on)
    const suit = suitUp(f, game, who);
    const cloth = [];
    f.root.traverse((o) => { if (o.isSkinnedMesh && o.userData.suit) cloth.push(o); });
    const kit = suit && armour(f, game, who);
    if (kit) { for (const m of cloth) m.visible = false; if (suit.hat) suit.hat.visible = false; kit.show(true), kit.bare(); }
    const gun = kit ? heldArm(game, gunOf(who) - 1) : null;
    if (gun) f.root.add(gun);
    // (bones, to sit them down with: as gotcake.js has them)
    let skin;
    f.root.traverse((o) => { if (o.isSkinnedMesh && !o.userData.suit) skin ??= o; });
    const bones = {}, list = skin.skeleton.bones;
    const qs = skin.skeleton.boneInverses.map((m) => new T.Quaternion().setFromRotationMatrix(m.clone().invert()));
    list.forEach((b, i) => { const up = list.indexOf(b.parent); if (up >= 0) bones[clean(b.name)] = { b, q: qs[i], back: qs[i].clone().invert(), rest: qs[up].clone().invert().multiply(qs[i]) }; });
    const [x, z, yaw] = home(n);
    const w = { who, f, kit, gun, bones, x, z, yaw, y: height(x, z), speed: 0, tank: null, t: 0, from: null, shade: shade(0.5, 0.5), n };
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

  // --- Your own hands: level 3's, with a game of their own to go by ---
  const fp = new T.PerspectiveCamera(65, 1, 0.005, 20), hands = new T.Group();
  fp.layers.set(HANDS), camera.add(fp, hands);
  const mine_ = Object.create(game);
  for (const [k, value] of Object.entries({ camera, fpCam: fp, vel: V(), yaw: 0, pitch: 0, onGround: true, combat: null, resize() {} })) Object.defineProperty(mine_, k, { value, writable: true });
  let arm = null, bob = 0, foot = 0;
  function holdOut(w, dt) {
    const gun = w && !w.tank ? gunOf(w.who) : 0;
    if (!gun) return void (hands.visible = false);
    arm ??= new Sidearm(mine_, hands, HANDS);
    hands.visible = true;
    Object.assign(mine_, { yaw: turn, pitch: -tip, onGround: !air }), mine_.vel.set(Math.sin(w.yaw) * w.speed, vy, Math.cos(w.yaw) * w.speed);
    arm.show({ gun, hp: 100, maxHp: 100 }, dt);
  }

  // --- What you press ---
  const ui = document.createElement('section');
  ui.id = 'hangar';
  ui.innerHTML = `<div class="touch-look"></div><div class="touch-move"></div><div class="stick-base"><div class="stick-knob"></div></div>
    <div class="sight"><i></i></div>
    ${IS_TOUCH ? '<button class="touch-btn touch-jump" data-jump>Jump</button><button class="touch-btn touch-attack" data-hold="fire">Fire</button><button class="touch-btn touch-jump" data-hold="brake">Brake</button><button class="touch-btn touch-use" data-roar>Roar</button><button class="touch-btn touch-swap" data-out>Out</button>' : ''}
    ${alone || IS_TOUCH ? `<button data-leave${alone ? '' : ' class="low"'}>‹ Menu</button>` : ''}${alone && !course.along ? '<button data-go>Play</button>' : ''}
    <div class="esc" hidden><h2>Paused</h2><button data-back>Resume</button><button data-quit>Quit to main menu</button>${course.credit ? `<small>${course.credit}</small>` : ''}</div>`;
  document.body.append(ui);
  const stick = Object.assign(Object.create(TouchControls.prototype), { el: ui, base: ui.querySelector('.stick-base'), knob: ui.querySelector('.stick-knob'), move: { x: 0, y: 0 }, stickId: null, lookIds: new Map(), held: {}, look: (dx, dy) => gaze(dx, dy) });
  if (IS_TOUCH) stick.bindStick(ui.querySelector('.touch-move'));
  else ui.querySelector('.touch-move').remove();
  const keys = new Set();
  // Esc. On your own everything stops; with other people it can't
  const esc = ui.querySelector('.esc');
  let lift = 0;
  function pause(yes) { (esc.hidden = !yes), keys.clear(), stick.release(), (grip.fire = grip.brake = grip.mouse = false), tanksound?.hush(yes), song?.hold(yes); }
  const grip = { fire: false, brake: false, mouse: false };
  let turn = home(Math.max(0, room.mine))[2] + Math.PI, tip = 0, wants = false, out = false, shout = false, locked = 0;
  const listen = (type, fn) => addEventListener(type, fn, { signal });
  listen('keydown', (e) => {
    if (!on || e.target.tagName === 'INPUT' || (!esc.hidden && e.code !== 'Escape')) return;
    // (Esc gives you your pointer back first)
    if (e.code === 'Escape') return void (performance.now() - locked > 400 && pause(esc.hidden));
    if (e.code === 'Space') e.target.tagName !== 'BUTTON' && e.preventDefault(), e.repeat || (wants = true);
    if (e.code === 'KeyE' && !e.repeat) out = true;
    if (e.code === 'KeyQ' && !e.repeat) shout = true;
    if (e.code === 'Enter' && alone) play();
    keys.add(e.code);
  });
  listen('keyup', (e) => keys.delete(e.code));
  listen('blur', () => (keys.clear(), stick.release(), (grip.fire = grip.brake = grip.mouse = false)));
  document.addEventListener('pointerlockchange', () => { if (document.pointerLockElement !== look) (locked = performance.now()), (grip.mouse = false), on && !off && pause(true); }, { signal });
  listen('mousedown', (e) => { if (document.pointerLockElement !== look) return; if (e.button === 0) grip.mouse = true; if (e.button === 2) shout = true; });
  listen('mouseup', (e) => { if (e.button === 0) grip.mouse = false; });
  listen('contextmenu', (e) => e.preventDefault());
  ui.querySelector('[data-jump]')?.addEventListener('pointerdown', (e) => (e.preventDefault(), (wants = true)));
  ui.querySelector('[data-leave]')?.addEventListener('click', () => pause(true)),
  ui.querySelector('[data-quit]').addEventListener('click', quit), ui.querySelector('[data-back]').addEventListener('click', () => { pause(false); if (!IS_TOUCH) grab(); });
   ui.querySelector('[data-go]')?.addEventListener('click', () => play());
  for (const [q, fn] of [['[data-out]', () => (out = true)], ['[data-roar]', () => (shout = true)]]) ui.querySelector(q)?.addEventListener('pointerdown', (e) => (e.preventDefault(), fn()));
  for (const b of ui.querySelectorAll('[data-hold]')) {
    const set = (v) => (e) => { (grip[b.dataset.hold] = v), b.classList.toggle('down', v); if (v) e.preventDefault(), b.setPointerCapture(e.pointerId); };
    b.addEventListener('pointerdown', set(true)), b.addEventListener('pointerup', set(false)), b.addEventListener('pointercancel', set(false));
    if (b.dataset.hold === 'fire') stick.dragLook(b); // (as Attack does: touch.js)
  }
  const look = ui.querySelector('.touch-look');
  // (a mouse: click, and it's yours to look about with. A thumb: drag, as in the rest of the game: touch.js, every finger on its own)
  const fine = settings.sensitivity ?? 1, tilt = (v) => (tip = clamp(tip + v, -1.3, 1.3));
  const grab = () => { try { look.requestPointerLock()?.catch?.(() => {}); } catch { /* (dragging does it too) */ } };
  const free = () => document.pointerLockElement === look && document.exitPointerLock();
  look.addEventListener('pointerdown', (e) => { if (!esc.hidden) pause(false); if (e.pointerType === 'mouse') grab(); });
  stick.bindLook(look);
  listen('mousemove', (e) => { if (on && document.pointerLockElement === look && Math.abs(e.movementX) < 400) (turn -= e.movementX * 0.0022 * fine), tilt(e.movementY * 0.0022 * fine); });
  function gaze(dx, dy) {
    if (document.pointerLockElement === look) return;
    // (held upright, the page is on its side)
    if (document.body.classList.contains('boss-game') && innerHeight > innerWidth) [dx, dy] = [dy, -dx];
    const rate = (Math.PI / Math.max(innerWidth, innerHeight, 1)) * fine;
    (turn -= dx * rate), tilt(dy * rate);
  }
  if (alone && !IS_TOUCH) grab();
  const press = (a, b) => Number(keys.has('Key' + a) || keys.has('Arrow' + b));

  const sound = footfalls();
  sound.unlock(settings.volume / 100, settings.music / 100);
  let on = true, last, time = 0, sent = 0, asked = -9, ready = 0, vy = 0, push = 0, clear = false, off = false, leaving = false, drove = 0, blend = 0, air = false;
  // (a pad, if there's one: as it is on a Warthog)
  const pad = { x: 0, y: 0, fire: false, brake: false, a: false, b: false, c: false };
  function pads(dt) {
    const g = navigator.getGamepads && [...navigator.getGamepads()].find((q) => q?.connected && q.axes.length >= 4), dead = (v) => (Math.abs(v) < 0.18 ? 0 : (v - Math.sign(v) * 0.18) / 0.82);
    if (!g) return void Object.assign(pad, { x: 0, y: 0, fire: false, brake: false });
    const down = (i) => Boolean(g.buttons[i]?.pressed);
    (pad.x = dead(g.axes[0])), (pad.y = -dead(g.axes[1])), (pad.fire = down(7)), (pad.brake = down(6));
    (turn -= dead(g.axes[2]) * Math.abs(dead(g.axes[2])) * 3.4 * fine * dt), tilt(dead(g.axes[3]) * 1.9 * fine * dt);
    for (const [k, i, fn] of [['a', 0, () => (wants = true)], ['b', 1, () => (shout = true)], ['c', 2, () => (out = true)]]) { const v = down(i); if (v && !pad[k]) fn(); pad[k] = v; }
  }
  const at = V(...(([x, z]) => [x, height(x, z) + 3, z])(home(3))), to = V(...(([x, z]) => [x, height(x, z) + 1.5, z])(course.park(3))), goal = V(), eye = V();
  const aboard = (seat) => Boolean(room.aboard & (1 << seat));
  const me = () => walkers.get(room.pilots[room.mine]);

  // how far off the side of a tank you are, whichever way it's standing: [how far, and which way's out of it]
  function side(w, t) {
    const { x, z } = t.root.position, h = t.hog.heading, [s, c] = [Math.sin(h), Math.cos(h)], [dx, dz] = [w.x - x, w.z - z];
    const [a, b] = [dx * c - dz * s, dx * s + dz * c], [ow, ol] = [Math.abs(a) - t.size.x / 2, Math.abs(b) - t.size.z / 2];
    const tall = w.y < t.root.position.y + t.size.y * 0.7;
    return { far: Math.hypot(Math.max(0, ow), Math.max(0, ol)), in: tall && ow < 0.45 && ol < 0.45, push: ow > ol ? [(Math.sign(a) || 1) * (0.45 - ow) * c, -(Math.sign(a) || 1) * (0.45 - ow) * s] : [(Math.sign(b) || 1) * (0.45 - ol) * s, (Math.sign(b) || 1) * (0.45 - ol) * c] };
  }
  // the tank you're up against, if nobody's in it
  function beside(w, reach) {
    let best = null, d = reach;
    for (const t of tanks) {
      if (aboard(t.seat)) continue;
      const q = side(w, t).far;
      if (q < d && Math.abs(w.y - t.root.position.y) < 4) (d = q), (best = t);
    }
    return best;
  }
  function getIn(t) {
    if (!t || time - asked < 0.4) return;
    (asked = time), room.claim(t.seat);
  }
  // On your own: that's you ready, and everybody else gets into the ones that are left. (Not on the road: that's only a drive, and nothing happens at the end of it, yet: his)
  function play() {
    if (off || course.along || !me()?.tank || tanks[room.mine].k < 1) return;
    (off = true), pause(false), free();
    if (!bots.length) fill();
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
    if (w.tank) return drive(w.tank, w, dt);
    (out && (wants = Boolean(beside(w, 3.2)) || wants)), (out = shout = false);
    if (time - asked < 0.4 && !alone) return;
    let [x, y] = [stick.move.x + pad.x + press('D', 'Right') - press('A', 'Left'), stick.move.y + pad.y + press('W', 'Up') - press('S', 'Down')];
    const long = Math.hypot(x, y);
    if (long < 0.15) x = y = 0;
    else if (long > 1) (x /= long), (y /= long);
    const [s, c] = [Math.sin(turn), Math.cos(turn)];
    const [dx, dz] = [x * c - y * s, -x * s - y * c];
    const pace = Math.hypot(dx, dz) * RUN;
    w.speed += (pace - w.speed) * Math.min(1, dt * 10);
    if (pace > 0.5) { const go = Math.atan2(dx, dz); w.yaw += Math.atan2(Math.sin(go - w.yaw), Math.cos(go - w.yaw)) * Math.min(1, dt * 12); }
    w.x = clamp(w.x + dx * RUN * dt, ROOM.x0 + 1, ROOM.x1 - 1);
    w.z = clamp(w.z + dz * RUN * dt, ROOM.z0 + 1, ROOM.z1 - 1);
    // (you can't walk through one: and if you keep running at it, in you go)
    let hit = null;
    for (const t of tanks) {
      const q = side(w, t);
      if (q.in) (w.x += q.push[0]), (w.z += q.push[1]), (hit = t);
    }
    // (nor up the side of a ramp)
    const wall = shove(w.x, w.z, w.y, 0.4);
    if (wall) (w.x += wall[0]), (w.z += wall[1]);
    push = hit && pace > 2 && !aboard(hit.seat) ? push + dt : 0;
    if (wants || push > 0.3) {
      const t = push > 0.3 ? hit : beside(w, 3.2);
      if (t) getIn(t), (push = 0);
      else if (!air) (vy = JUMP), (air = true);
    }
    wants = false;
    const low = height(w.x, w.z, w.y);
    vy -= FALL * dt, w.y += vy * dt;
    if (w.y <= low || (!air && w.y - low < 0.7)) (w.y = low), (vy = 0), (air = false);
    else air = true;
    w.air = air;
    if (course.wet && w.y < -1) { const [x, z, yaw] = course.rescue(w.x, w.z); (w.x = x), (w.z = z), (w.y = height(x, z)), (turn = yaw + Math.PI); }
    if (time - sent > 0.08 && !alone) (sent = time), room.walk([w.x, w.z, w.yaw, w.speed, w.y].map((v) => Math.round(v * 100) / 100));
  }

  // What you're doing with it, and what it does
  function drive(t, w, dt) {
    wants = false;
    const { hog } = t, on_ = w.t > HOP + 0.2 && !off;
    if (!on_) return (out = shout = false), (t.press = 0), roll(t, dt, { brake: true });
    // (A and D swing you round as well, for anybody with no mouse hand free)
    turn -= (press('D', 'Right') - press('A', 'Left')) * 1.7 * dt;
    if (shout) shoutOut(t);
    // (you can't get out of it while it's going: it pulls up first)
    if (out) leaving = true;
    out = shout = false;
    // (a Halo 3 Warthog's: the left stick's the throttle and nothing else, on a phone or a pad; where you look's where it goes. His, Jan 2)
    const throttle = clamp(stick.move.y * 1.15 + pad.y + press('W', 'Up') - press('S', 'Down'), -1, 1);
    if (leaving && Math.abs(throttle) > 0.5 && Math.abs(hog.speed) < 1) leaving = false;
    const brake = leaving || grip.brake || pad.brake || keys.has('Space');
    t.press = (grip.mouse || grip.fire || pad.fire ? 1 : 0) | (brake ? 2 : 0) | (t.roar < 0.3 ? 4 : 0);
    roll(t, dt, { throttle: leaving ? 0 : throttle, look: turn + Math.PI, brake });
    t.throttle = Math.abs(throttle);
    dry(t, dt);
    if (alone && course.steer && !bots.length && Math.hypot(hog.p.x - course.park(t.seat)[0], hog.p.z - course.park(t.seat)[1]) > 3) fill();
    if (leaving && hog.v.length() < 1.2) (leaving = false), (t.press = 0), send(t, true), room.leave();
    else send(t);
  }
  const send = (t, now) => { if (!alone && (now || time - sent > 0.05)) (sent = time), room.drive([...t.root.position.toArray(), ...t.hog.q.toArray(), t.hog.speed, t.hog.steer, ...t.aim, t.press].map((v) => Math.round(v * 1000) / 1000)); };
  function roll(t, dt, input) {
    const { hog } = t;
    for (t.acc = Math.min(0.1, t.acc + dt); t.acc >= TICK; t.acc -= TICK) {
      hog.step(TICK, input);
      if (hog.land > 3) hear('land', clamp(hog.land / 13, 0.2, 1.1), 1.15 - clamp(hog.land / 40, 0, 0.3), hog.p), hog.land > 9 && hoarse(t) === false && loudest()?.grunt(t.seat, 0.6, ...from_(hog.p).slice(1)), (shake = Math.max(shake, clamp(hog.land / 14, 0, 1))), guns.scrap(t.root.position, 8, 0xc9d0dd, 4, 0.5);
      if (hog.hit > 4 && time - t.heard > 0.25) (t.heard = time), hear('land', clamp(hog.hit / 15, 0.25, 1), 1.3, hog.p), hear('ping', clamp(hog.hit / 26, 0.1, 0.5), 0.55, hog.p), (shake = Math.max(shake, clamp(hog.hit / 22, 0, 1)));
      hog.land = 0;
      // (the other tanks: two big circles each)
      for (const o of tanks) if (o !== t) for (const a of [-1, 1]) for (const b of [-1, 1]) {
        const [s, c] = [Math.sin(hog.heading), Math.cos(hog.heading)], [u, v] = [Math.sin(o.hog.heading), Math.cos(o.hog.heading)], [e, g] = [t.size.z * 0.24 * a, o.size.z * 0.24 * b];
        const [dx, dz] = [hog.p.x + s * e - o.hog.p.x - u * g, hog.p.z + c * e - o.hog.p.z - v * g], d = Math.hypot(dx, dz) || 1, r = (t.size.x + o.size.x) * 0.5;
        if (d < r && Math.abs(hog.p.y - o.hog.p.y) < 4) hog.bump((dx / d) * (r - d), (dz / d) * (r - d));
      }
    }
    if (hog.speed > 3) guns.run(hog.p, t.size.x * 0.5);
    // dust, off the back of it when it's sliding
    if (hog.down && (hog.drift > 5 || (input.brake && Math.abs(hog.speed) > 5)) && Math.random() < dt * 40) guns.scrap(_v.set((Math.random() - 0.5) * t.size.x, 0.2, -t.size.z * 0.3).applyQuaternion(hog.q).add(t.root.position), 1, 0xd3d9e4, 3, 0.8);
  }

  // On your own, on the road: everybody gets in once you're off, and comes along behind, a bit apart. Too far back, or stuck, and they catch up while you're not looking
  function follow(t, lead, dt) {
    const { hog } = t, n = bots.findIndex((b) => b.seat === t.seat), d = course.along(hog.p), front = course.along(lead.hog.p), q = course.steer(hog, { behind: front - 14 - 7 * n, pace: Math.max(0, lead.hog.speed), lane: LANES[n] });
    t.stuck = q.throttle > 0.2 && Math.abs(hog.speed) < 1 ? (t.stuck ?? 0) + dt : 0;
    if (front - d > 150 || (t.stuck > 4 && front - d > 45)) {
      const [x, z, yaw] = course.at(Math.max(12, front - 62 - 9 * n), LANES[n]);
      hog.put(x, z, yaw), hog.v.set(Math.sin(yaw), 0, Math.cos(yaw)).multiplyScalar(Math.max(0, lead.hog.speed)), (t.stuck = 0);
    } else if (t.stuck > 1.5) q.throttle = -1;
    (t.press = q.brake ? 2 : 0), (t.aim = t.aim.map((v) => v * 0.95));
    roll(t, dt, q);
    if (Math.random() < dt / 45) shoutOut(t);
  }
  // Into the harbour, and out again
  function dry(t, dt) {
    if (!course.wet) return;
    t.wet = course.wet(t.hog.p) ? (t.wet ?? 0) + dt : 0;
    if (t.wet > 0 && t.wet <= dt * 1.5) guns.scrap(t.root.position, 40, 0x8fe0ea, 9, 0.7), hear('boom', 0.5, 0.8, t.root.position);
    if (t.wet > 1.3) { const [x, z, yaw] = course.rescue(t.hog.p.x, t.hog.p.z); t.hog.put(x, z, yaw), (t.wet = 0); if (t.mine_) turn = yaw + Math.PI; }
  }

  function frame(now) {
    const dt = alone && !esc.hidden ? 0 : Math.min(0.05, (now - (last ?? now)) / 1000);
    (last = now), (time += dt), esc.hidden && pads(dt);
    // who's here
    const here = new Map(room.pilots.map((who, n) => [who, n]).filter(([who, n]) => who && (room.occupied & (1 << n)) && castModel(who)));
    for (const w of [...walkers.values()]) if (!here.has(w.who) && !(alone && spares.includes(w.who))) drop(w);
    for (const [who, n] of here) if (!walkers.has(who)) walker(who, n);
    if (alone && !clear) { clear = true; spares.filter((s) => s !== char).slice(0, 7).forEach((who, i) => { const w = walker(who, i); ([w.x, w.z, w.yaw] = course.idle(i)), (w.y = height(w.x, w.z)); }); }
    control(dt);
    // (the rest of them, on your own: out of the way, if you come at them)
    if (alone && !off) for (const w of walkers.values()) {
      const t = tanks[room.mine];
      if (w === me() || !aboard(t.seat)) { if (w !== me()) w.speed = 0; continue; }
      const [dx, dz] = [w.x - t.hog.p.x, w.z - t.hog.p.z], d = Math.hypot(dx, dz) || 1, near = Math.abs(t.hog.speed) > 2 && d < 9 + Math.abs(t.hog.speed) * 0.5;
      if (!near) { w.speed = 0; continue; }
      // (across the way it's going, not along it)
      const [s, c] = [Math.sin(t.hog.heading), Math.cos(t.hog.heading)], a = dx * c - dz * s >= 0 ? 1 : -1, [ux, uz] = [a * c * 0.9 + (dx / d) * 0.4, -a * s * 0.9 + (dz / d) * 0.4];
      (w.x = clamp(w.x + ux * RUN * 1.25 * dt, ROOM.x0 + 2, ROOM.x1 - 2)), (w.z = clamp(w.z + uz * RUN * 1.25 * dt, ROOM.z0 + 2, ROOM.z1 - 2)), (w.yaw = Math.atan2(ux, uz)), (w.speed = RUN);
      const r = t.size.x / 2 + 1.2, side_ = dx * c - dz * s, along = dx * s + dz * c;
      if (Math.abs(side_) < r && Math.abs(along) < t.size.z / 2 + 1) (w.x += a * c * (r - Math.abs(side_))), (w.z -= a * s * (r - Math.abs(side_)));
    }
    for (const b of bots) { const w = walkers.get(b.who); if (w && !w.tank) w.y = height(w.x, w.z); }
    for (const b of bots) {
      const w = walkers.get(b.who);
      if (!w || w.tank || (b.wait -= dt) > 0) continue;
      const t = tanks[b.seat], [hs, hc] = [Math.sin(t.hog.heading), Math.cos(t.hog.heading)], end = Math.sign((w.x - t.root.position.x) * hs + (w.z - t.root.position.z) * hc) * (t.size.z / 2 + 1), [dx, dz] = [t.root.position.x + hs * end - w.x, t.root.position.z + hc * end - w.z], far = Math.hypot(dx, dz);
      if (far < 0.6) { room.aboard |= 1 << b.seat; continue; }
      const step = Math.min(far, RUN * dt);
      (w.x += (dx / far) * step), (w.z += (dz / far) * step), (w.yaw = Math.atan2(dx, dz)), (w.speed = RUN);
    }
    for (const w of walkers.values()) {
      const n = here.get(w.who), { root } = w.f;
      if (n !== undefined && aboard(n) && w.tank?.seat !== n) {
        Object.assign(w, { tank: tanks[n], t: 0, from: V(w.x, w.y, w.z) });
        sound.air(0.5, 1.4);
        // (looking the way it's pointing, to start with)
        if (w === me()) (blend = 0), (leaving = false);
        loudest()?.ready(n);
      } else if (w.tank && (n === undefined || !aboard(n))) {
        // out, in front of it
        const t = w.tank, h = t.hog.heading, far = t.size.x / 2 + 1.1, [x, z] = [t.root.position.x + Math.cos(h) * far, t.root.position.z - Math.sin(h) * far];
        Object.assign(w, { tank: null, x: clamp(x, ROOM.x0 + 1, ROOM.x1 - 1), z: clamp(z, ROOM.z0 + 1, ROOM.z1 - 1), y: height(x, z, t.root.position.y + 1), yaw: h, speed: 0 });
        root.scale.setScalar(1), root.rotation.set(0, 0, 0);
        if (w === me()) (tip = 0.1), (vy = 0), (air = false), (asked = time);
      }
      if (w.tank) {
        const was = w.t, { shape, root: tank } = w.tank, k = clamp((w.t += dt) / HOP, 0, 1), small = 0.78 * shape.size;
        w.f.locomote(0), w.f.update(dt), sit(w, soft(k, 0.3, 0.8), time), w.kit?.move(time + w.n, 0.5 * (1 - k));
        if (w.gun) w.gun.visible = false;
        root.visible = w !== me() || k > 0.25;
        root.scale.setScalar(1 + (small - 1) * k);
        root.rotation.set(0, 0, 0), root.position.set(0, 0, 0), root.updateMatrixWorld(true);
        const hips = (w.bones.Hips ?? w.bones.Spine).b.getWorldPosition(eye);
        tank.updateMatrixWorld(true), goal.copy(shape.seat).applyMatrix4((w.tank.mine ?? w.tank.plain).userData.hull.matrixWorld);
        // (over in an arc, and once round on the way)
        const pivot = V(hips.x, hips.y, hips.z), flip = -TAU * (1 - soft(k, 0.05, 0.9));
        const mid = V(w.from.x, w.from.y + pivot.y, w.from.z).lerp(goal, k);
        mid.y += Math.sin(Math.PI * k) * 2.6;
        root.quaternion.setFromAxisAngle(UP, w.yaw).slerp(tank.quaternion, soft(k, 0.2, 1)).multiply(_q.setFromAxisAngle(ACROSS, flip));
        root.position.copy(mid).sub(pivot.applyQuaternion(root.quaternion));
        w.shade.visible = false;
        if (was < HOP && w.t >= HOP) (w.tank.age = 0), sound.step(0.5, 0);
        continue;
      }
      if (w !== me() && !bots.some((b) => b.who === w.who)) {
        const s = n !== undefined && room.spots[n];
        if (s) { const q = Math.min(1, dt * 12); (w.x += (s[0] - w.x) * q), (w.z += (s[1] - w.z) * q), (w.yaw += Math.atan2(Math.sin(s[2] - w.yaw), Math.cos(s[2] - w.yaw)) * q), (w.speed = s[3]), (w.y += (s[4] - w.y) * q); } else w.speed = 0;
      }
      w.f.locomote(w.speed), w.f.update(dt);
      (root.visible = w !== me()), root.position.set(w.x, w.y, w.z), root.rotation.set(0, w.yaw, 0);
      if (w.kit && root.visible) w.kit.move(time + w.n, Math.min(1, w.speed / RUN) * 0.5), (w.gun.visible = true), holdGun(w.f, w.gun, 0, 0);
      (w.shade.visible = true), w.shade.position.set(w.x, height(w.x, w.z, w.y) + 0.05, w.z);
    }
    const mine = me();
    const close = mine && !mine.tank ? beside(mine, 3.2) : null;
    let all = true;
    for (const t of tanks) {
      const in_ = [...walkers.values()].find((w) => w.tank === t), landed = in_ && in_.t >= HOP;
      t.mine_ = Boolean(in_ && in_ === mine);
      const r = room.rides[t.seat];
      if (!t.mine_ && r && !alone) {
        // somebody else's: on from where they last said, and smoothed
        if (t.told !== r) (t.told = r), (t.age_ = 0);
        t.age_ += dt;
        const on_ = in_ ? Math.min(0.2, t.age_) : 0, { hog } = t, q = Math.min(1, dt * 11);
        _q.fromArray(r, 3), goal.set(r[0], r[1], r[2]).addScaledVector(eye.set(0, 0, 1).applyQuaternion(_q), r[7] * on_).addScaledVector(eye.set(0, 1, 0).applyQuaternion(_q), 1.15);
        const was_ = hog.heading;
        goal.distanceTo(hog.p) > 25 ? hog.p.copy(goal) : hog.p.lerp(goal, q);
        hog.q.slerp(_q, q), (hog.spin.y = Math.atan2(Math.sin(hog.heading - was_), Math.cos(hog.heading - was_)) / Math.max(dt, 0.001)), (hog.speed = in_ ? r[7] : 0);
        (t.aim = [t.aim[0] + (r[9] - t.aim[0]) * q, t.aim[1] + (r[10] - t.aim[1]) * q]), (t.press = in_ ? r[11] : 0);
        if (t.press & 4) shoutOut(t);
      }
      if (!in_) { t.press = 0; if (!r || alone) t.aim = t.aim.map((v) => v * Math.exp(-dt * 4)); }
      // (the rest of the party, on the road: they follow you there)
      if (in_ && alone && !t.mine_ && course.steer && t.k === 1 && mine?.tank) follow(t, mine.tank, dt);
      // (left out on a hill: it settles)
      if (!in_ && alone && (t.hog.v.length() > 0.02 || t.hog.down < 4)) roll(t, dt, { brake: true });
      place(t, dt);
      if (landed) wear(t, in_.who);
      const was = t.k;
      t.k = clamp(t.k + (landed ? dt / SWEEP : -dt / 0.5), 0, 1), (t.age += dt);
      if (was === 0 && t.k > 0) sound.air(0.7, 1);
      if (was < 1 && t.k === 1) sound.step(0.8, 1);
      if (t.k < 1) all = false;
      const tall = t.k * (t.size.y + 0.4), busy = t.k > 0 && t.k < 1;
      const up_ = t.root.position.y;
      (t.above.constant = -tall - up_), (t.below.constant = tall + up_), (t.ring.visible = t.k < 1);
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
      t.root.position.y -= 0.14 * bump;
      work(t, dt, 0.34 * t.near + (t.k > 0.7 && t.k < 1 ? 0.6 * Math.sin(((t.k - 0.7) / 0.3) * Math.PI) : 0));
      if (was < 1 && t.k === 1) shoutOut(t);
      shouting(t, dt);
      // what it sounds like
      const near_ = t.mine_ ? 1 : from_(t.root.position)[0]; // (a long way off, there's nothing to hear: and a phone can't do eight)
      if (landed && !t.motor && near_ > 0.3) t.motor = loudest()?.engine(t.seat) ?? null;
      if ((!landed || near_ < 0.2) && t.motor) t.motor.stop(), (t.motor = null);
      if (t.motor) {
        const [l, side_, far] = t.mine_ ? [1, 0, 0] : from_(t.root.position), { hog } = t;
        t.motor.set({ dt, speed: hog.speed, most: HOG.top, push: t.mine_ ? t.throttle ?? 0 : clamp(Math.abs(hog.speed) / 16, 0, 1), air: t.mine_ && hog.air > 0.12, drift: t.mine_ ? hog.drift : t.press & 2 ? Math.abs(hog.spin.y) * 6 : 0, brake: Boolean(t.press & 2), spin: t.gun.kind === 'chain' ? t.gun.spin : 0, level: t.mine_ ? 1 : 0.8 * l, side: side_, far, mine: Boolean(t.mine_) });
      }
      // (a gauss cannon, coming back up to full)
      const load = t.gun.kind === 'gauss' ? t.gun.wait : 0;
      if (load < 0.6 && t.loaded >= 0.6) hear('charge', 0.55, 1, t.root.position);
      t.loaded = load;
      if (!t.mine_) fire(t, dt, null, false);
      t.ring.material.color.set(0xb9c3d4).lerp(_c.set(t.k > 0.5 ? light(t.who) : 0x2f7bff), Math.max(t.near * (0.7 + 0.3 * Math.sin(time * 9)), t.k));
    }
    // --- Where you see it from ---
    if (!mine && course.along) {
      // (on the road: whoever's in front)
      const lead = tanks.filter((t) => aboard(t.seat)).sort((a, b) => course.along(b.hog.p) - course.along(a.hog.p))[0] ?? tanks[6], h = lead.hog.heading + Math.PI + 0.5 * Math.sin(time * 0.14);
      eye.copy(lead.root.position).add(goal.set(0, 3.5, 0)), goal.set(Math.sin(h) * 19, 7, Math.cos(h) * 19).add(eye), (goal.y = Math.max(goal.y, height(goal.x, goal.z) + 1.5));
    } else if (!mine) { const a = Math.sin(time * 0.12) * 0.5; goal.set(Math.sin(a) * 34, 9, 20), eye.set(Math.sin(a) * 8, 2.5, -9); }
    else if (mine.tank) {
      const t = mine.tank, far = Math.max(t.size.x, t.size.z, t.size.y * 1.5) * 1.15 + 4, driving = mine.t > HOP && t.k >= 0.75 && !off;
      if (driving && blend === 0) (turn = t.hog.heading + Math.PI), (tip = 0.16);
      blend = clamp(blend + (driving ? dt / 0.8 : off ? -dt : 0), 0, 1);
      // from the front of it, while it changes; and then from behind, looking where you're looking
      const a = 0.55 + 0.5 * Math.sin(mine.t * 0.25) + t.hog.heading, d = _v.set(-Math.sin(turn) * Math.cos(tip), -Math.sin(tip), -Math.cos(turn) * Math.cos(tip));
      eye.copy(t.root.position).add(goal.set(0, t.size.y * 0.45, 0)), goal.set(Math.sin(a) * far, far * 0.24, Math.cos(a) * far).add(eye);
      if (blend > 0) {
        const k = soft(blend, 0, 1), hub = V(t.root.position.x, t.root.position.y + Math.max(5, t.size.y * 0.9 + 1.5), t.root.position.z);
        const back = V().copy(hub).addScaledVector(d, -(6.4 + t.size.z * 0.42)), low = height(clamp(back.x, ROOM.x0, ROOM.x1), clamp(back.z, ROOM.z0, ROOM.z1)) + 0.9;
        // (up over whatever's behind you, and not all at once)
        lift += (Math.max(0, low - back.y) - lift) * (1 - Math.exp(-dt * 9)), (back.y += lift), (back.x = clamp(back.x, ROOM.x0 + 0.7, ROOM.x1 - 0.7)), (back.z = clamp(back.z, ROOM.z0 + 0.7, ROOM.z1 - 0.7));
        goal.lerp(back, k), eye.lerp(hub.addScaledVector(d, 30), k);
        if (k === 1) at.copy(goal), to.copy(eye);
      }
    } else {
      // (your own eyes, and your head going up and down as you run)
      const m = settings.motion / 100, on_ = air ? 0 : Math.min(1, mine.speed / RUN);
      (bob += (on_ - bob) * Math.min(1, dt * 8)), (foot += dt * mine.speed * 1.35);
      goal.set(mine.x, EYE + mine.y - 0.05 * m * bob * (0.5 + 0.5 * Math.cos(foot * 2)), mine.z);
      eye.set(-Math.sin(turn) * Math.cos(tip), -Math.sin(tip), -Math.cos(turn) * Math.cos(tip)).multiplyScalar(4).add(goal);
      at.copy(goal), to.copy(eye);
    }
    const pull = 1 - Math.exp(-dt * 3);
    at.lerp(goal, pull), to.lerp(eye, pull);
    at.x = clamp(at.x, ROOM.x0 + 0.6, ROOM.x1 - 0.6), at.z = clamp(at.z, ROOM.z0 + 0.6, ROOM.z1 - 0.6);
    ear.copy(at), sfx?.listen?.(at.x, at.z, turn);
    const going = mine?.tank && blend > 0 ? Math.abs(mine.tank.hog.speed) / HOG.top : 0;
    (camera.fov = mine && !mine.tank ? 65 : 52 + 16 * soft(blend, 0, 1) + 7 * going * going), camera.updateProjectionMatrix(), camera.position.copy(at), camera.lookAt(to);
    if (loudest()) tanksound.ready(), tanksound.step();
    song?.step();
    world.frame?.(camera);
    shake *= Math.exp(-dt * 7);
    if (shake > 0.01) { const m = (settings.motion ?? 100) / 100; camera.rotateX(0.03 * m * shake * Math.sin(time * 61)), camera.rotateZ(0.025 * m * shake * Math.sin(time * 47)); }
    // what's in the middle of it: that's what your guns are pointed at
    if (mine?.tank && blend > 0.5 && !off) {
      const t = mine.tank, d = _v.copy(to).sub(at).normalize().clone(), aim_ = V().copy(at);
      for (let far = 0; far < 260; far += 1.5) { aim_.addScaledVector(d, 1.5); if (far > 14 && (aim_.y < height(clamp(aim_.x, ROOM.x0, ROOM.x1), clamp(aim_.z, ROOM.z0, ROOM.z1)) || aim_.x < ROOM.x0 || aim_.x > ROOM.x1 || aim_.z < ROOM.z0 || aim_.z > ROOM.z1 || guns.stands.some((o) => o.hp > 0 && o.at.distanceTo(aim_) < 1.9))) break; }
      const l = eye.copy(aim_).sub(t.root.position).addScaledVector(UP, -1.4).applyQuaternion(_q.copy(t.root.quaternion).invert()), want = [Math.atan2(l.x, l.z), Math.atan2(l.y, Math.hypot(l.x, l.z))], q = Math.min(1, dt * 16);
      // (as far round as they'll go; and no shooting through yourself)
      const can = Math.abs(want[0]) < 1.45;
      (t.aim[0] += (clamp(want[0], -1.35, 1.35) - t.aim[0]) * q), (t.aim[1] += (clamp(want[1], -0.5, 0.7) - t.aim[1]) * q);
      if (!can) t.press &= ~1;
      fire(t, dt, aim_, true);
      sight.dataset.kind = t.gun.kind, sight.classList.toggle('no', !can), sight.style.setProperty('--load', t.gun.loading.toFixed(2));
    }
    sight.classList.toggle('on', Boolean(mine?.tank) && blend > 0.5 && !off), ui.classList.toggle('in', Boolean(mine?.tank) && blend > 0.5), ui.classList.toggle('off', off);
    guns.step(dt), roars.step(dt);
    const hit_ = guns.landed();
    if (hit_) sight.classList.remove('hit', 'broke'), void sight.offsetWidth, sight.classList.add(hit_ > 1 ? 'broke' : 'hit');
    holdOut(mine, dt);
    (fp.fov = camera.fov), (fp.aspect = camera.aspect), fp.updateProjectionMatrix();
    // on your own, once everybody's in: off
    if (off && all) ready += dt;
    const go = soft(ready, 0.7, 1.2);
    ps1.setFlash(go, go, go), ps1.begin(), renderer.render(scene, camera);
    if (hands.visible) {
      // (in front of everything, without rubbing out how far off it all is: the road signs are drawn after, and go by it)
      const back = scene.background, gl = renderer.getContext();
      (renderer.autoClear = false), (scene.background = null), gl.depthRange(0, 0.02);
      renderer.render(scene, fp);
      gl.depthRange(0, 1), (scene.background = back), (renderer.autoClear = true);
    }
    ps1.end();
    if (world.fine) ps1.drawFine(scene, camera);
    if (ready > 1.25 && on) return leave(), done([...room.pilots], room.mine);
  }
  const sight = ui.querySelector('.sight');
  const [_m, _c] = [new T.Matrix4(), new T.Color()];
  function leave() {
    if (!on) return;
    on = false;
    for (const w of [...walkers.values()]) drop(w);
    for (const t of tanks) t.motor?.stop();
    tanksound?.hush(true), song?.stop();
    for (const o of keep) o.dispose();
    Object.assign(camera, { near: lens[0], far: lens[1] }), camera.updateProjectionMatrix();
    if (world.fine) ps1.fine = false;
    free(), camera.remove(fp, hands), camera.removeFromParent();
    ui.remove(), sound.close(), ps1.setFlash(0, 0, 0), (renderer.localClippingEnabled = localClipping);
  }
  return { course, sharp: Boolean(world.fine), frame, leave, scene, room, walkers, tanks, guns, grip, roars, sounds: () => tanksound, song: () => song, aimAt: (way, down) => ((turn = way + Math.PI), (tip = down)), // (the last four for scripts/test-hangar.mjs)
    get on() { return on; }, name: () => seats[room.mine] };
}
