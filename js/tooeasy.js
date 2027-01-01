// The first half of how you get from the jumps to the last fight (ambush.js has when; the Groom, Jan 1): out of the airlock, and there's nobody there. You run for it, with the magnet; up the stairs, and the next lot; and
// you're nearly there, he's got his arm out. And then it goes quiet, and they come up from underneath, over every edge at once, and drag you all the way back; and the last you see of it is the three of them, stood round
// the magnet, and it's dying. Then it's as it was: you're on your back at the start, and they're scratching the hotdog into you (ambushview.js). What happens is his; the shots and every number are Claude's, NOT approved.
// Everything's worked out from T alone (but for a bit of smoothing on the magnet), so a TV and a phone see the same. m: metres in from the door, as on the plan (tiers.js)
import * as THREE from 'three';
import { A } from './ambush.js';
import { SEAT } from './bigmodule.js';
import { castModel } from './cast.js';
import { picture } from './lab.js';
import { FLIGHTS, TIERS, Z, floorAt } from './tiers.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const soft = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
const mix = (a, b, k) => a + (b - a) * k;
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const VIOLET = 0xb65cff;
const LOST = [0, 10.4, 60.5]; // where the magnet ends up, once it's been knocked out of his hand: across, up (over the top of the three of them), and in
export const SHOTS = ['hand', 'sprint', 'climb', 'top', 'reach', 'quiet', 'swarm', 'grab', 'drag'];
// Where the stairs are that you go up: the right hand ones, both times. [the middle of them, where they start, where they've got to]
const [LOWER, UPPER] = [FLIGHTS[1], FLIGHTS[3]].map(([x0, x1, n]) => [(x0 + x1) / 2, TIERS[n][3] - 5, TIERS[n][3]]);
// [when, how far in, how far across] for whoever's in front, in each shot. (Each picks up a bit before the last left off: it's cut)
const RUN = {
  doors: [[A.bang + 0.12, -2.5, 0], [A.bang + 0.9, 0.3, 0.2], [A.hand, 11, 0.9]],
  hand: [[A.hand, 2, 0.6], [A.sprint, 11.5, 1]],
  sprint: [[A.sprint, 2, 0.8], [A.climb, 21, 1.6]],
  climb: [[A.climb, 17.6, LOWER[0] - 0.1], [A.top, 30.2, LOWER[0] - 0.6]],
  top: [[A.top, 40.6, UPPER[0] + 0.3], [A.reach, 52.6, UPPER[0] - 0.5]],
  reach: [[A.reach, 55.4, 12.2], [A.reach + 0.55, 57, 10.9], [A.reach + 2.3, 61.3, 1.9], [A.reach + 3, 62.3, 0.8]],
};
const along = (keys, t, k) => { if (t <= keys[0][0]) return keys[0][k]; for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) return mix(keys[i - 1][k], keys[i][k], (t - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0])); return keys.at(-1)[k]; };
// How high the floor is, that far in: with the edge of each tier taken over a metre or so, not all at once (that's for being dragged over); and up the stairs
const EDGES = [27, 49];
export const high = (m, wide = 0.55) => EDGES.reduce((y, e) => y + 2 * soft((m - e + wide) / (2 * wide)), 0);
const stairs = (m) => [LOWER, UPPER].reduce((y, [, a, b]) => y + 2 * clamp((m - a + 0.25) / (b - a)), 0);

export class TooEasy {
  // amb: ambushview.js's
  constructor(amb) {
    Object.assign(this, { amb, own: [] });
    const { view, game } = amb;
    this.root = new THREE.Group();
    amb.root.add(this.root);
    // --- the magnet, over his hand
    this.magnet = new THREE.Group();
    const model = castModel('magnet');
    if (model) {
      const o = model.scene.clone(true);
      const box = new THREE.Box3();
      o.updateMatrixWorld(true);
      o.traverse((q) => { q.userData.shared = true; if (!q.isMesh) return; if (/Line|Field/.test(q.name) || q.parent?.name === 'Field') return void (q.visible = false); q.material = this.keep(game.lambert({ map: q.material.map ?? null, color: q.material.color ?? 0xffffff, side: THREE.DoubleSide, emissive: 0x3a1650 })); box.union(new THREE.Box3().setFromObject(q)); });
      const size = box.getSize(V()), k = 1 / Math.max(size.x, size.y, size.z);
      o.scale.multiplyScalar(k), o.position.sub(box.getCenter(V()).multiplyScalar(k)), this.magnet.add(o);
    }
    const glow = (o) => this.keep(new THREE.MeshBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide, ...o }));
    // (its field: hoops of it)
    const hoop = this.keep(new THREE.TorusGeometry(1, 0.018, 4, 36));
    this.hoops = [0, 1, 2, 3, 4].map((n) => { const m = new THREE.Mesh(hoop, glow({ color: VIOLET })); m.userData.n = n, (m.renderOrder = 4), this.magnet.add(m); return m; });
    this.halo = view.sprite(VIOLET, 1.6), (this.halo.visible = false);
    this.root.add(this.magnet);
    // --- the three of them, and the light they come in on
    const { cult } = view.L;
    this.lords = [['carver', -4.7, 61, 1.75], ['choirmaster', 0, 63.4, 1.45], ['starer', 4.7, 61, 1.75]].map(([kind, x, m, size], n) => Object.assign(cult.add(kind, size, this.root), { x, m, n, size }));
    const map = this.keep(picture(32, 64, (g) => { const a = g.createLinearGradient(0, 0, 32, 0); for (const [t, c] of [[0, '#000000'], [0.5, '#ffffff'], [1, '#000000']]) a.addColorStop(t, c); (g.fillStyle = a), g.fillRect(0, 0, 32, 64); const b = g.createLinearGradient(0, 0, 0, 64); for (const [t, c] of [[0, '#000000'], [0.35, '#00000000'], [1, '#00000000']]) b.addColorStop(t, c); (g.fillStyle = b), g.fillRect(0, 0, 32, 64); }));
    const plane = this.keep(new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0));
    this.beams = this.lords.map(() => { const m = new THREE.Mesh(plane, glow({ color: 0x4fc4ff, map })); (m.visible = false), (m.renderOrder = 6), this.root.add(m); return m; });
  }
  keep(o) {
    return this.own.push(o), o;
  }

  // The middle of it all, once they've got you: m in
  mid(T) {
    return mix(61, -(this.amb.lie.z - Z(0)), this.gone(T));
  }
  // and how far they've dragged you, 0 to 1
  gone(T) {
    const k = clamp((T - A.drag) / (A.mark - 0.25 - A.drag));
    return 0.25 * k + 0.75 * k * k * (3 - 2 * k);
  }

  // Where one of you is, and how: n's the order you're in, and the first's got the magnet
  place(f, n, T) {
    const shot = SHOTS.findLast((s) => T >= A[s]) ?? 'doors';
    const e = n % 2 ? -1 : 1;
    const pair = Math.ceil(n / 2);
    // where you've got to, when it goes quiet: him in front, and the rest of you coming up behind
    const row = Math.floor((n + 1) / 5), slot = n ? (pair - 2 * row) * e : 0;
    const spot = n ? [0.8 + slot * 1.55 + 0.3 * (some(n, 92) - 0.5), 61.2 - 1.4 * row - 0.5 * some(n, 93)] : [0.8, 62.3];
    let [x, m, speed] = [...spot, 0];
    const keys = RUN[shot];
    if (keys) {
      const up = shot === 'climb' || shot === 'top';
      // (on the stairs it's two at a time, and a bit behind the two in front; out in the open you're all over the place)
      const t = T - (n ? (up ? 0.3 * pair + 0.12 * (e < 0 ? 1 : 0) : 0.17 * pair + 0.1 * some(n, 91)) * (shot === 'doors' ? 0.6 : 1) : 0);
      (m = along(keys, t, 1)), (x = along(keys, t, 2));
      const next = along(keys, t + 0.1, 1) - m;
      speed = next > 0.02 || Math.abs(along(keys, t + 0.1, 2) - x) > 0.02 ? 5.6 : 0;
      if (t < keys[0][0] && shot !== 'doors') (m -= 4.2 * (keys[0][0] - t)), (speed = 5.6); // (still on their way to where the shot starts)
      if (n) x += up ? e * 0.72 + 0.25 * (some(n, 94) - 0.5) : e * (0.75 + 0.85 * pair) * (shot === 'reach' ? 0.5 : 1);
      if (shot === 'reach') { const k = soft((t - A.reach - 1.5) / 1.4); (x = mix(x, spot[0], k)), (m = mix(m, Math.min(m, spot[1]), k)); }
      if (shot === 'doors') x = mix(f.from[0], x, soft((m - 0.5) / 7));
      if (T < A.bang + 0.12 + 0.05 * n) (m = -(f.from[1] - Z(0))), (x = f.from[0]), (speed = 0);
    }
    // and back again: down the middle, over the edges
    const q = this.gone(T - 0.1 * some(n, 95));
    if (q > 0) {
      const to = [f.to[0], -(f.to[1] - Z(0))];
      m = mix(spot[1], to[1], q);
      // (round what's in the way of it)
      const bump = Math.exp(-(((m - 45) / 5) ** 2)), hole = Math.exp(-(((m - 30.5) / 5) ** 2));
      x = mix(spot[0], to[0], q);
      const clear = (want, k) => { if (Math.abs(x) < want) x = mix(x, e * (want + 0.25 * n), k); };
      clear(5.4, bump), clear(3, hole);
    }
    return { x, m, y: q > 0 ? high(m, 1.3) : stairs(m), speed, e, shot };
  }

  // What they're doing with themselves, over the top of running. turn(bone, x, z); w(hz, phase): each their own wobble
  pose(f, n, T, at, turn, w, down) {
    const fear = soft((T - A.swarm - 0.9 - 0.4 * some(n, 98)) / 0.4) * (1 - down);
    // (the magnet's over his left hand; and he's reaching for it)
    const carry = n ? 0 : 1 - soft((T - A.grab - 0.2) / 0.2);
    const reach = n ? 0 : soft((T - A.reach - 1.9) / 0.7) * (1 - soft((T - A.quiet - 1) / 0.6));
    for (const [b, s] of [['L', 1], ['R', -1]]) {
      const held = b === 'L' ? carry : 0;
      turn('UpperArm' + b, -1.5 * fear * (1 - held) - 1.15 * held - 0.5 * held * reach, s * (0.4 * fear * (1 - held) + 0.12 * held));
      turn('Forearm' + b, -0.8 * fear * (1 - held) - 0.45 * held * (1 - reach), 0);
    }
    turn('Head', -0.2 * reach, 0), turn('Spine', 0.16 * (at.shot === 'climb' || at.shot === 'top' ? 1 : 0) + 0.12 * reach, 0);
  }
  // which way they're looking, off straight ahead
  yaw(n, T, down) {
    const look = soft((T - A.quiet - 0.9 - 0.5 * some(n, 99)) / 0.5);
    const e = n % 2 ? -1 : 1;
    return (1 - down) * (look * e * (0.9 + 0.5 * some(n, 90)) + soft((T - A.swarm - 0.7) / 0.3) * e * 0.9);
  }
  // The magnet: over his hand, and wanting to be in there; then it's knocked out of it, and hangs there; and then it's got nothing left, and down it comes. lead: him
  carry(lead, T, time) {
    const { magnet: o, halo } = this;
    const on = Boolean(lead) && T < A.mark;
    (o.visible = halo.visible = on);
    if (!on) return;
    const hand = lead.bones.get('HandL') ?? lead.bones.get('ForearmL');
    const at = hand.getWorldPosition(_a), r = lead.root;
    // (over where his hand is, more or less: it'd jump about with every step)
    _b.set(-0.36, 1.32, 0.5).multiplyScalar(lead.tall).applyQuaternion(r.quaternion).add(r.position), at.lerp(_b, 0.6);
    at.y += 0.3 + 0.04 * Math.sin(time * 3.1);
    const want = soft((T - A.reach - 1.9) / 0.8);
    at.lerp(_b.set(0, SEAT, Z(64.8)), 0.16 * want);
    const lost = soft((T - A.grab - 0.3) / 0.7), dead = soft((T - A.drag - 2.6) / 1.5), drop = clamp((T - A.drag - 4) / 0.45) ** 2;
    if (lost > 0) at.lerp(_b.set(LOST[0], mix(LOST[1] + 0.25 * Math.sin(time * 2), 4.4, drop), Z(LOST[2])), lost), (at.y += 0.9 * Math.sin(Math.PI * lost));
    const bad = dead > 0 && dead < 1 && Math.sin(time * 41) * Math.sin(time * 17) > 0.1 ? 0.25 : 1; // (on, and off, and on)
    const live = (1 - dead) * bad;
    o.position.copy(at), o.scale.setScalar(mix(0.37, 2.3, lost)), o.rotation.set(0.25 * Math.sin(time * 1.3) * (1 - dead) + 1.35 * drop, time * 1.4 * (1 - dead) + 7 * lost, 0.2 * Math.sin(time * 1.7) * (1 - dead));
    const call = clamp((T - A.sprint) / (A.quiet - A.sprint)); // (and it knows where it's going: brighter, the nearer it gets)
    for (const h of this.hoops) { const u = (time * (0.5 + 0.8 * call) + h.userData.n / 5) % 1; h.rotation.set(h.userData.n * 1.3 + time * 0.7, h.userData.n * 2.1, 0), h.scale.setScalar(0.5 + 0.75 * u), (h.material.opacity = 0.6 * (1 - u) * Math.min(1, u * 5) * live); }
    halo.position.copy(at), halo.scale.setScalar((1.5 + 1.4 * call + 8.5 * lost) * (1 + 0.08 * Math.sin(time * 11))), (halo.material.opacity = mix(0.55, 0.95, lost) * live);
  }

  // Each of them that comes for you. o: one of ambushview.js SEA, and where it lives; first: it's one of the ones that get hold of you. Gives back where it is, which way it's going and what's up, or null; or 'home'
  come(o, T, first, time) {
    const { lie } = this.amb;
    const e = o.id < 0.5 ? -1 : 1;
    const t0 = A.swarm + 0.15 + (first ? 1.9 * some(o.n, 71) ** 1.3 - 0.55 : 0.5 + 4.6 * some(o.n, 71));
    const t = T - t0;
    if (t < 0) return null;
    // from right underneath, up the side, and over the edge of whichever tier it is
    const m0 = first ? 49.6 + 15.4 * some(o.n, 72) ** 1.4 : -(o.z - Z(0));
    const tier = m0 > 49 ? 2 : m0 > 27 ? 1 : 0;
    const [wide, top] = [[31, 24, 16][tier], tier * 2];
    const UP = 0.85;
    if (t < UP) {
      const k = t / UP;
      const y = mix(top - 8, top + 0.25, k);
      const under = soft(1 - k * 2.2); // (it was hanging on underneath)
      return { at: _a.set(e * (wide + 0.35 - 3.5 * under), y, Z(m0)), way: _b.set(0.3 * e * under, 1, 0.15 * Math.sin(time * 9 + o.n)), up: _c.set(e, 0.25, 0), gait: 1 };
    }
    const from = [e * (wide - 0.1), m0];
    if (!first) {
      const d = Math.hypot(o.x - from[0], -(o.z - Z(0)) - from[1]);
      const k = (t - UP) / (d / 15);
      if (k >= 1) return 'home';
      const [x, z] = [mix(from[0], o.x, k), o.z];
      return { at: _a.set(x, floorAt(x, z) + 0.05, z), way: _b.set(o.x - from[0], 0, 0.01), up: _c.set(0, 1, 0), gait: 1 };
    }
    // (and then it's on you, and round you, and it's got hold)
    const arrive = A.grab - 0.5 + 1.1 * some(o.n, 73);
    const k = clamp((T - t0 - UP) / Math.max(0.5, arrive - t0 - UP));
    const q = this.gone(T);
    const mid = this.mid(T);
    const swirl = o.a + 0.3 * Math.sin(time * 1.6 + o.id * 9);
    const ring = [mix(2.6, lie.w, q) + o.out * mix(1.15, 1, q), mix(1.7, lie.d, q) + o.out * mix(1.15, 1, q)];
    const [tx, tm] = [mix(0, lie.x, q) + Math.sin(swirl) * ring[0], Math.min(65, mid - Math.cos(swirl) * ring[1])];
    const [x, m] = [mix(from[0], tx, k), mix(from[1], tm, k)];
    const leap = clamp((k - 0.78) / 0.22);
    const y = high(m, 0.9) + 0.05 + 1.2 * Math.sin(leap * Math.PI) * (0.5 + some(o.k, 15)) + (k >= 1 ? 0.14 * Math.abs(Math.sin(time * 11 + o.k)) : 0);
    const pull = q > 0 && q < 1 ? 1 : 0;
    if (k < 1) _b.set(tx - from[0], 1.4 * Math.cos(leap * Math.PI) * (leap > 0 ? 1 : 0), from[1] - tm); else _b.set((q > 0 ? lie.x : 0) - x, 0, (m - mid) * (1 - 0.7 * pull) + 3 * pull);
    return { at: _a.set(x, y, Z(m)), way: _b, up: _c.set(0.12 * Math.sin(time * 9 + o.k), 1, 0.12 * Math.sin(time * 8 + o.k * 2)), gait: k < 1 || pull ? 1 : 0.7 };
  }

  // The three of them: one, and another, and another; out of nothing, round the magnet
  stand(T, time) {
    const eye = this.amb.eye ?? _c.set(0, 3, Z(5));
    this.lords.forEach((o, i) => {
      const t = T - A.drag - 1.15 - 0.6 * [0, 2, 1][i];
      const on = t > 0 && T < A.mark + 0.1;
      const k = soft(t / 0.7);
      (o.root.visible = on), (this.beams[i].visible = on && t < 1.9);
      if (!on) return;
      // (it flickers, and then it's there)
      const bad = t < 0.75 && Math.floor(time * 24 + i) % 3 === 0;
      const z = Z(o.m);
      o.root.position.set(o.x + (bad ? 0.25 : 0), high(o.m) + (o.n === 1 ? 0.25 + 0.15 * Math.sin(time * 1.3) : 0), z), o.root.rotation.set(0, [0.22, 0, -0.22][i] + 0.04 * Math.sin(time * 0.8 + i), 0), o.root.scale.set(mix(0.35, 1, k) * (bad ? 1.25 : 1), mix(0.05, 1, k), mix(0.35, 1, k)).multiplyScalar(o.size);
      (o.sway.value = 0.35 * Math.sin(time * 1.6 + i)), o.eyes.forEach((q) => q.scale.setScalar(q.userData.size * (1 + 2.2 * Math.exp(-(((t - 0.75) / 0.25) ** 2)))));
      const b = this.beams[i];
      b.position.set(o.x, 3.9, z), (b.rotation.y = Math.atan2(eye.x - o.x, eye.z - z)), b.scale.set(4.6 * (1 - 0.6 * soft((t - 0.6) / 1.2)), 24, 1), (b.material.opacity = 0.95 * Math.min(1, t * 9) * (1 - soft((t - 0.8) / 1.1)));
    });
  }

  // The camera. at(from, to, shake, up), light(sky, sun, lamps): ambushview.js film's. Gives back how wide
  film(shot, s, T, { at, light, tall, crew }) {
    const him = crew[0]?.root.position ?? V(0, 0, Z(5));
    const len = (a, b) => s / (A[b] - A[a]);
    const near = this.magnet.position;
    const cool = [0xbfd2ff, 0.8, 20, 30, 40];
    const plug = [0xb060ff, 60, 26, 0, 8, Z(61)];
    if (shot === 'hand') {
      // it's floating over his hand, and he's running
      const k = len('hand', 'sprint');
      at([near.x - mix(0.95, 0.5, soft(k)), near.y + mix(0.25, -0.05, k), near.z - mix(1.25, 0.95, k)], [near.x + 0.16, near.y + mix(-0.02, 0.1, k), near.z + 0.1], 0.012);
      light(0.85, cool, [[0xc080ff, 9, 5, near.x, near.y + 0.2, near.z - 0.4], [0xdfe8ff, 16, 9, near.x - 2, near.y + 2, near.z - 2], [0xffb060, 10, 10, 0, 2.6, Z(1)]]);
      return 46;
    }
    if (shot === 'sprint') {
      // right down on the deck, with their boots going by; and up, and up, and there it is
      const k = len('sprint', 'climb'), rise = soft((k - 0.3) / 0.62);
      at([mix(1.5, 0.3, rise), 0.16 + 3.9 * rise, him.z + mix(1.5, 4.4, soft(k * 1.2)) + 3.6 * rise], [mix(0.2, 0, rise), mix(0.75, 7, rise), mix(him.z - 6, Z(66), rise)], 0.03 * (1 - rise) + 0.006);
      light(0.9, cool, [[0xdfe8ff, 34, 14, him.x + 2, 4, him.z - 3], [0x8fd0ff, 24, 16, -5, 3, him.z - 8], plug]);
      return mix(74, 56, rise);
    }
    if (shot === 'climb') {
      // up the stairs, two at a time
      const k = len('climb', 'top'), [x] = LOWER;
      at([x + mix(1.1, -2.6, k), mix(3.1, 4.5, k), Z(mix(28.6, 31.6, soft(k)))], [x - 0.1, mix(1, 2.7, k), Z(mix(22.4, 25.8, k))], 0.02);
      light(0.95, cool, [[0xffe2c8, 34, 13, x - 2, 5.6, Z(29)], [0x8fd0ff, 34, 14, x + 2.5, 3.5, Z(19)], [0xdfe8ff, 20, 10, x, 4, Z(24)]]);
      return tall ? 60 : 64;
    }
    if (shot === 'top') {
      // and the next lot: from down beside them, and up after them, and there's the module, right there
      const k = len('top', 'reach'), [x] = UPPER;
      at([x + mix(-5.4, -3.4, k), mix(2.7, 5.6, soft(k)), Z(mix(42.6, 46.6, k))], tall ? [him.x - 0.6, him.y + 1.6, him.z - 0.8] : [mix(x - 0.2, x - 4.5, soft(k * 1.2 - 0.3)), mix(3.3, 6.2, k), Z(mix(45.4, 56, soft(k)))], 0.02); // (held upright, there's only room for him)
      light(0.95, cool, [[0xffe2c8, 34, 13, x - 3, 6.5, Z(44)], [0x8fd0ff, 26, 14, x + 3, 5, Z(42)], [0xc080ff, 70, 20, 2, 9, Z(60)]]);
      return 64;
    }
    if (shot === 'reach') {
      // the last of it: and it's nearly there, it's trying to get in by itself
      const k = len('reach', 'quiet'), close = soft((k - 0.45) / 0.4);
      const to = soft((k - 0.3) / 0.45);
      at([mix(3.4, -4.3, soft(k * 1.25)), mix(4.7, 5.5, k), Z(mix(58.6, 61.9, soft(k * 1.25)))], [mix(him.x, tall ? 0.6 : 0.35, to), mix(5.1, tall ? 6 : 6.3, close), mix(him.z, Z(tall ? 62.9 : 63.9), to)], 0.014 * (1 - close) + 0.003);
      light(0.9, cool, [[0xc080ff, 40 + 50 * close, 16, 0, 7.4, Z(63.6)], [0xffe2c8, 30, 13, -2, 7.4, Z(57.6)], [0xdfe8ff, 18, 10, 7, 7, Z(56)]]);
      return mix(66, 52, close);
    }
    if (shot === 'quiet') {
      // and nobody else, anywhere. Is there?
      const k = len('quiet', 'swarm');
      at([mix(-2.9, -2.5, k), mix(5.9, 5.75, k), Z(mix(64.4, 64.1, k))], [mix(1.6, 1.4, k), 5.1, Z(mix(58.4, 59, k))], 0.002);
      light(0.7, cool, [[0xc080ff, 26, 12, 0, 7.4, Z(63.6)], [0x8fd0ff, 8, 12, 6, 7, Z(55)]]);
      return mix(62, 54, soft(k));
    }
    if (shot === 'swarm') {
      // the edge of it, with a hand coming over; and out, and it's all of them
      const k = len('swarm', 'grab'), out = soft((k - 0.16) / 0.5);
      at([mix(12.3, 7, out), mix(5, 19, out), Z(mix(57.3, 38, out))], [mix(16.6, 0, out), mix(3.7, 3.4, out), Z(mix(52.4, 60, out))], 0.008 + 0.02 * out);
      light(0.8, cool, [[0x9fe4ff, 50, 20, 13, 7, Z(56)], [0x9fe4ff, 50, 20, -13, 7, Z(58)], [0xc080ff, 50, 20, 0, 9, Z(62)]]);
      return mix(58, 62, out);
    }
    if (shot === 'grab') {
      const k = len('grab', 'drag');
      const bump = 0.1 * Math.exp(-(((s - 0.35) / 0.18) ** 2));
      at([mix(3.6, 3, k), mix(7.2, 6.4, k), Z(mix(56.6, 57.4, k))], [0, mix(5, 4.5, k), Z(62.4)], 0.03 + bump);
      light(0.8, cool, [[0xdfe8ff, 30, 12, 3, 8, Z(59)], [0x7fd4f4, 30, 12, -5, 6.5, Z(61)], [0xc080ff, 40, 16, 0, 8, Z(63)]]);
      return 62;
    }
    // drag: from right by his head, looking back the way he's come, past his boots: and it's getting further away
    const k = len('drag', 'mark');
    const m = -(him.z - Z(0));
    const far = soft((k - 0.1) / 0.5);
    at([him.x + mix(0.5, 0.15, k), high(m, 1.6) + mix(1.25, 2.6, soft(k * 1.5)), him.z + mix(2.4, 3.9, k)], [mix(him.x, 0, far), mix(3.4, 6, far), Z(63)], 0.03 + 0.03 * Math.sin(Math.PI * k));
    const died = soft((T - A.drag - 2.6) / 1.5);
    light(0.8, cool, [[0xdfe8ff, 20, 10, him.x + 1.5, high(m) + 3.4, him.z + 1.5], [0x7fd4f4, 26, 12, him.x - 3, high(m) + 2.4, him.z - 2], [died > 0.2 ? 0x4fc4ff : 0xb060ff, 130 * (1 - 0.5 * died), 24, 0, 9, Z(58)]]);
    return mix(72, tall ? 52 : 36, soft((k - 0.3) / 0.6));
  }
  hide() {
    (this.magnet.visible = this.halo.visible = false);
    for (const o of [...this.lords.map((q) => q.root), ...this.beams]) o.visible = false;
  }
  dispose() {
    this.hide(), this.root.removeFromParent();
    for (const o of this.own) o.dispose();
  }
}
const [_a, _b, _c] = [V(), V(), V()];
