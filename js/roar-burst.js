// What a dinotank's roar looks like (the Groom, Jan 2: “make a visual of the sound when the Dinotanks roar, a bursting from their mouths”): rings of it thrown out of the mouth, one after
// another, each as big and as ragged as the roar is loud just then (tank-voices.js gape: it's worked out from the recording), and spikes out of the mouth itself every time it gets louder.
// Everybody's machine draws everybody's. It's all one thing to draw, and nothing when nobody's roaring. The colours and the shapes are Claude's, NOT approved.
import * as T from 'three';

// by seat: T. rex, Triceratops, Brachiosaurus, Spinosaurus, Ankylosaurus, Stegosaurus, Dilophosaurus, Parasaurolophus
// color, and the inside of it; every: s between rings; out: how fast they go, m/s; wide: how quickly they open, m/s; teeth: how many points round each; rough: how far those stick out
export const ROARS = [
  { color: 0xff3b1f, pale: 0xffd23f, every: 0.135, out: 21, wide: 8.5, teeth: 11, rough: 0.3 },
  { color: 0xff8a1c, pale: 0xfff0a0, every: 0.189, out: 19, wide: 8, teeth: 3, rough: 0.26 },
  { color: 0x2f7df0, pale: 0x9fe8ff, every: 0.27, out: 15, wide: 10, teeth: 5, rough: 0.1 },
  { color: 0xd61f6b, pale: 0xffa0c8, every: 0.135, out: 23, wide: 7, teeth: 15, rough: 0.26 },
  { color: 0xb5651d, pale: 0xffc978, every: 0.216, out: 17, wide: 8.5, teeth: 7, rough: 0.34 },
  { color: 0x1f9d55, pale: 0xc8f562, every: 0.189, out: 18, wide: 8, teeth: 8, rough: 0.28 },
  { color: 0x12a5a0, pale: 0xd9ff4a, every: 0.13, out: 25, wide: 6, teeth: 19, rough: 0.2 },
  { color: 0x8b3fe0, pale: 0xffb0f5, every: 0.13, out: 21, wide: 6.5, teeth: 2, rough: 0.14 },
];
const ROUND = 38, LIFE = 0.62, MOST = 64, SPIKES = 9, SHARP = 0.2, BURSTS = 16;
const MOUTH = 1.5; // (ahead of where its jaw turns)
const V = () => new T.Vector3();
const [_x, _y, _a, _b, _c, _d, UP] = [V(), V(), V(), V(), V(), V(), new T.Vector3(0, 1, 0)];

export function roarBurst({ scene, kept, flat }) {
  const room = (MOST * ROUND * 4 + BURSTS * SPIKES * 2) * 9, pos = new Float32Array(room), col = new Float32Array(room);
  const geo = kept(new T.BufferGeometry()), skin = flat({ vertexColors: true, side: T.DoubleSide });
  geo.setAttribute('position', new T.BufferAttribute(pos, 3).setUsage(T.DynamicDrawUsage)), geo.setAttribute('color', new T.BufferAttribute(col, 3).setUsage(T.DynamicDrawUsage));
  const mesh = new T.Mesh(geo, skin);
  (mesh.frustumCulled = false), (mesh.visible = false), scene.add(mesh);
  const rings = [], bursts = [], tint = ROARS.map((r) => [new T.Color(r.color), new T.Color(r.pale)]);
  let n = 0;
  const put = (p, c) => { (pos[n] = p.x), (pos[n + 1] = p.y), (pos[n + 2] = p.z), (col[n] = c.r), (col[n + 1] = c.g), (col[n + 2] = c.b), (n += 3); };
  const across = (way) => (_x.crossVectors(UP, way).lengthSq() < 1e-4 ? _x.set(1, 0, 0) : _x.normalize(), _y.crossVectors(way, _x));
  return {
    rings, bursts,
    // t: a tank (hangar.js); jaw: its jaw, where it is now; loud: 0 to 1, how loud it is just now
    from(t, jaw, loud, dt) {
      t.ring_ = (t.ring_ ?? 0) - dt;
      if (loud < 0.12 || dt <= 0) { if (loud < 0.12) t.low = 0; return; }
      const R = ROARS[t.seat], next = t.ring_ <= 0 && rings.length < MOST, burst = loud - (t.low ?? 0) > 0.3 && bursts.length < BURSTS;
      // (how quiet it's been since it was last this loud)
      t.low = Math.min(t.low ?? 0, loud);
      if (!next && !burst) return;
      jaw.updateWorldMatrix(true, false);
      // (the way its head's pointing, and not its jaw, which is hanging open)
      const head = jaw.parent, way = V().set(0, 0, 1).transformDirection(head.matrixWorld), at = V().set(0, 0.06, MOUTH).applyMatrix4(jaw.matrixWorld);
      const along = t.hog.v.clone();
      if (next) (t.ring_ = R.every), rings.push({ seat: t.seat, at: at.clone(), way, v: way.clone().multiplyScalar(R.out).add(along), loud, t: 0, spin: Math.random() * 6.28, n: (t.rings = (t.rings ?? 0) + 1) });
      if (burst) (t.low = loud), bursts.push({ t_: t, jaw, seat: t.seat, loud, t: 0, spin: Math.random() * 6.28 });
    },
    step(dt) {
      n = 0;
      for (let i = rings.length - 1; i >= 0; i--) {
        const r = rings[i], R = ROARS[r.seat], [dark, pale] = tint[r.seat];
        r.t += dt;
        if (r.t > LIFE) { rings.splice(i, 1); continue; }
        // it slows down as it opens out, and it's gone by getting thinner: it's never see-through
        const k = r.t / LIFE, go = r.t * (1 - 0.45 * k), size = 0.45 + R.wide * r.loud * r.t * (1 - 0.25 * k), thick = (0.3 + 0.8 * r.loud) * Math.min(1, (1 - k) * 1.5) ** 1.2 * Math.min(1, 0.35 + size * 0.45), rough = R.rough * r.loud;
        _c.copy(r.at).addScaledVector(r.v, go), across(r.way);
        const edge = (j, out, in_) => {
          const a = (j / ROUND) * Math.PI * 2, wave = R.teeth > 9 ? (j % 2 ? 1 : -1) * (0.55 + 0.45 * Math.sin(a * R.teeth + r.spin)) : Math.sin(a * R.teeth + r.spin + k * 5), far = size * (1 + rough * wave);
          _d.copy(_x).multiplyScalar(Math.cos(a)).addScaledVector(_y, Math.sin(a));
          // (it's the shape of a bell, and not flat, or there's nothing of it from the side)
          out.copy(_c).addScaledVector(_d, far + thick * 0.45).addScaledVector(r.way, thick * 0.32), in_.copy(_c).addScaledVector(_d, Math.max(0.05, far - thick * 0.35)).addScaledVector(r.way, -thick * 0.32);
          return _d;
        };
        // a band of its colour, and a paler one inside that
        const [a0, a1, b0, b1, m0, m1] = EDGE;
        edge(0, a0, a1), m0.lerpVectors(a1, a0, 0.38);
        for (let j = 1; j <= ROUND; j++) {
          edge(j % ROUND, b0, b1), m1.lerpVectors(b1, b0, 0.38);
          put(a0, dark), put(b0, dark), put(m1, dark), put(a0, dark), put(m1, dark), put(m0, dark);
          put(m0, pale), put(m1, pale), put(b1, pale), put(m0, pale), put(b1, pale), put(a1, pale);
          a0.copy(b0), a1.copy(b1), m0.copy(m1);
        }
      }
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i], [dark, pale] = tint[b.seat];
        b.t += dt;
        if (b.t > SHARP) { bursts.splice(i, 1); continue; }
        // (these stay in its mouth, wherever that goes)
        const k = b.t / SHARP, far = (2.2 + 3.4 * b.loud) * Math.sin(Math.min(1, k * 1.5) * Math.PI * 0.5), fat = 0.6 * b.loud * (1 - k);
        b.jaw.updateWorldMatrix(true, false);
        const way = _a.set(0, 0, 1).transformDirection(b.jaw.parent.matrixWorld).clone();
        _c.set(0, 0.06, MOUTH - 0.3).applyMatrix4(b.jaw.matrixWorld), across(way);
        for (let j = 0; j < SPIKES; j++) {
          const a = (j / SPIKES) * Math.PI * 2 + b.spin, long = far * (0.65 + 0.35 * Math.sin(j * 5.3 + b.spin)), open = 0.34 + 0.16 * Math.sin(j * 2.1);
          _d.copy(_x).multiplyScalar(Math.cos(a)).addScaledVector(_y, Math.sin(a));
          const side = _b.crossVectors(way, _d).multiplyScalar(fat), [p, q, tip, mid] = EDGE;
          tip.copy(_c).addScaledVector(way, long).addScaledVector(_d, long * open), mid.copy(_c).addScaledVector(way, long * k * 0.8).addScaledVector(_d, long * k * open * 0.8 + 0.12);
          p.copy(mid).add(side), q.copy(mid).sub(side);
          put(p, dark), put(q, dark), put(tip, dark), put(p, pale), put(q, pale), put(_a.lerpVectors(mid, tip, 0.5), pale);
        }
      }
      mesh.visible = n > 0;
      if (!n) return;
      geo.setDrawRange(0, n / 3);
      for (const a of [geo.attributes.position, geo.attributes.color]) a.clearUpdateRanges(), a.addUpdateRange(0, n), (a.needsUpdate = true);
    },
  };
}
const EDGE = Array.from({ length: 6 }, V);
