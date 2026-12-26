// Level 3's jumps, drawn, and to play (index.html). What's where, what moves when, and how you jump: model.js
{
const T3 = THREE, $ = (id) => document.getElementById(id);
const V = (x, y, z) => new T3.Vector3(x, y, z);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const el = (tag, text, cls) => { const o = document.createElement(tag); if (text) o.textContent = text; if (cls) o.className = cls; return o; };
const renderer = new T3.WebGLRenderer({ canvas: $('c'), antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
const scene = new T3.Scene();
scene.background = new T3.Color('#1d5fc4');
scene.fog = new T3.Fog('#1d5fc4', 5000, 9000);
const cam = new T3.PerspectiveCamera(50, 1, 0.1, 6000);
const orbit = new T3.OrbitControls(cam, $('c'));
orbit.enableDamping = true, (orbit.maxDistance = 1500), (orbit.minDistance = 4);
const sky = new T3.HemisphereLight('#ffffff', '#5b8fe0', 2.1), sun = new T3.DirectionalLight('#ffffff', 2);
sun.castShadow = true, sun.shadow.mapSize.set(2048, 2048), (sun.shadow.bias = -0.001), (sun.shadow.normalBias = 0.1);
Object.assign(sun.shadow.camera, { left: -70, right: 70, top: 70, bottom: -70, far: 230 });
const lamp = new T3.SpotLight('#dceaff', 0, 46, 0.62, 0.7, 1.1);
scene.add(sky, sun, sun.target, lamp, lamp.target);
const mat = (color, o = {}) => new T3.MeshLambertMaterial({ color, ...o });
const glow = (color) => new T3.MeshBasicMaterial({ color, fog: false });
const M = {
  sail: mat('#ffffff', { emissive: '#2a1a04', map: (() => { const c = Object.assign(document.createElement('canvas'), { width: 64, height: 64 }), g = c.getContext('2d'); (g.fillStyle = '#c98a22'), g.fillRect(0, 0, 64, 64), (g.fillStyle = '#f3d088'); for (let i = 0; i < 64; i += 16) g.fillRect(i, 0, 1, 64), g.fillRect(0, i, 64, 1); const t = new T3.CanvasTexture(c); t.colorSpace = T3.SRGBColorSpace; return t; })() }), lit: mat('#f3ecdc', { emissive: '#4a4032' }), black: mat('#4a4f5a'), floor: mat('#b9c4d4'), dome: mat('#7f93b0', { emissive: '#0d3a58' }), moss: mat('#6fae4e'), hedge: mat('#3f7d36'), bed: mat('#c9628f'), lip: mat('#8f9fb8'), glass: mat('#cfe8ff', { transparent: true, opacity: 0.12, depthWrite: false }), post: mat('#a9b5cc'), tile: mat('#6f818e'), array: null,
  rail: mat('#ffd21f', { emissive: '#a88200' }), rad: mat('#ff9f7a'), dark: mat('#0d3478'), ice: mat('#6d8494', { emissive: '#14242c' }), ring: new T3.MeshBasicMaterial({ color: '#bfeaf0', fog: false }), cult: new T3.MeshBasicMaterial({ color: '#040507' }), blue: glow('#ffb52e'), white: glow('#fff6df'),
};
// walls: from outside you see through them
const WALLS = Object.fromEntries([['wall', '#56657c'], ['inside', '#8fa1ac'], ['blocks', '#8496a0'], ['pale', '#e6ece8'], ['concrete', '#8d9094'], ['rock', '#5a5f78'], ['green', '#7d9c94'], ['cliff', '#8fb4c4']].map(([k, c]) => [k, (M[k] = mat(c))]));
// (panels, bolts and stripes on the outside of the station: laid on in metres, whichever way a face is turned)
const plating = (() => { const c = Object.assign(document.createElement('canvas'), { width: 256, height: 256 }), g = c.getContext('2d'); (g.fillStyle = '#c9ced6'), g.fillRect(0, 0, 256, 256); for (let i = 0; i < 26; i++) { const n = (k) => { const q = Math.sin(i * 57.3 + k * 91.1) * 9999; return q - Math.floor(q); }, x = Math.floor(n(1) * 8) * 32, y = Math.floor(n(2) * 8) * 32; (g.fillStyle = ['#b4bac4', '#dde1e6', '#a3aab6', '#d8cfae', '#8d95a3'][i % 5]), g.fillRect(x, y, 32 * (1 + Math.floor(n(3) * 3)), 32 * (1 + Math.floor(n(4) * 2))); } (g.strokeStyle = '#7d8592'), (g.lineWidth = 2); for (let i = 0; i <= 256; i += 32) g.beginPath(), g.moveTo(i, 0), g.lineTo(i, 256), g.moveTo(0, i), g.lineTo(256, i), g.stroke(); (g.fillStyle = '#6b7380'); for (let i = 0; i < 64; i++) g.fillRect((i % 8) * 32 + 5, (i >> 3) * 32 + 5, 3, 3); const t = new T3.CanvasTexture(c); t.wrapS = t.wrapT = T3.RepeatWrapping, (t.colorSpace = T3.SRGBColorSpace); return t; })();
WALLS.hull = M.hull = mat('#8b95a8', { map: plating });
// Solar wings, the way they look on the real one (his photo, Dec 26): dark cells, thousands of them, gold lines and a ragged orange edge; and a lattice mast. And netting
const drawn = (w, h, f) => { const c = Object.assign(document.createElement('canvas'), { width: w, height: h }); f(c.getContext('2d')); const t = new T3.CanvasTexture(c); (t.colorSpace = T3.SRGBColorSpace), (t.anisotropy = 8), (t.wrapS = t.wrapT = T3.RepeatWrapping); return t; };
M.array = mat('#ffffff', { emissive: '#ffffff', emissiveIntensity: 0.28, map: drawn(256, 256, (g) => {
  (g.fillStyle = '#4a2c0c'), g.fillRect(0, 0, 256, 256), (g.fillStyle = '#7d5015');
  for (let x = 14; x < 242; x += 5) for (let y = 2; y < 256; y += 5) g.fillRect(x, y, 2, 2);
  (g.fillStyle = '#c98f1e'); for (const y of [0, 64, 128, 192]) g.fillRect(0, y, 256, y ? 2 : 5); for (const x of [70, 127, 184]) g.fillRect(x, 0, 2, 256);
  (g.fillStyle = '#ff9d12'), g.fillRect(0, 0, 9, 256), g.fillRect(247, 0, 9, 256), (g.fillStyle = '#ffc93a'); for (let y = 0; y < 256; y += 64) g.fillRect(0, y + 8, 6, 40), g.fillRect(250, y + 8, 6, 40);
}) });
M.array.emissiveMap = M.array.map;
M.ends = mat('#ffd21c', { emissive: '#6b5200' });
M.mast = mat('#dfe6f0', { emissive: '#4a5262', alphaTest: 0.4, side: T3.DoubleSide, map: drawn(64, 128, (g) => { (g.strokeStyle = '#fff'), (g.lineWidth = 7), g.strokeRect(2, 0, 60, 64), g.strokeRect(2, 64, 60, 64), (g.lineWidth = 4), g.beginPath(); for (const y of [0, 64]) g.moveTo(0, y), g.lineTo(64, y + 64), g.moveTo(64, y), g.lineTo(0, y + 64); g.stroke(); }) });
M.net = new T3.MeshBasicMaterial({ color: '#b4c0cf', transparent: true, depthWrite: false, side: T3.DoubleSide, map: drawn(128, 128, (g) => { (g.strokeStyle = '#fff'), (g.lineWidth = 3), g.beginPath(); for (let i = 0; i <= 128; i += 32) g.moveTo(i, 0), g.lineTo(i, 128), g.moveTo(0, i), g.lineTo(128, i); g.stroke(); }) });
const metres = (g, w, h, d) => { const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv; for (let i = 0; i < p.count; i++) Math.abs(n.getX(i)) > 0.5 ? u.setXY(i, p.getZ(i) / 8, p.getY(i) / 8) : Math.abs(n.getY(i)) > 0.5 ? u.setXY(i, p.getX(i) / 8, p.getZ(i) / 8) : u.setXY(i, p.getX(i) / 8, p.getY(i) / 8); return g; };
const hidden = [], small = []; // (small: not worth drawing from a long way off)
const add = (g, m, x = 0, y = 0, z = 0, to = scene) => { const o = new T3.Mesh(g, m); o.position.set(x, y, z), (o.castShadow = o.receiveShadow = !Object.values(WALLS).includes(m) && !m.isMeshBasicMaterial), to.add(o); return o; };
const cube = (w, h, d) => new T3.BoxGeometry(w, h, d);
const bar = (a, b, r, m = M.post) => { const o = add(new T3.CylinderGeometry(r, r, a.distanceTo(b), 8), m); o.position.lerpVectors(a, b, 0.5), o.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); return o; };
const edges = (w, d, m, to, y = 0) => { for (const [a, b, x, z] of [[w, 0.09, 0, d / 2], [w, 0.09, 0, -d / 2], [0.09, d, w / 2, 0], [0.09, d, -w / 2, 0]]) add(cube(a, 0.09, b), m, x, y - 0.04, z, to); };
for (const b of J.B) {
  if (['can', 'cap', 'panel', 'net'].includes(b.m)) continue; // (drawn round: DRESS)
  const o = add(b.m === 'hull' ? metres(cube(b.x1 - b.x0, b.y1 - b.y0, b.z1 - b.z0)) : cube(b.x1 - b.x0, b.y1 - b.y0, b.z1 - b.z0), M[b.m], (b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, (b.z0 + b.z1) / 2);
  if (WALLS[b.m]) hidden.push(o);
  if (Math.max(b.x1 - b.x0, b.y1 - b.y0, b.z1 - b.z0) < 30) small.push(o);
  if (b.m === 'lit' || b.m === 'black') { const g = new T3.Group(); g.position.set(o.position.x, b.y1, o.position.z), scene.add(g), small.push(g), edges(b.x1 - b.x0, b.z1 - b.z0, M.blue, g); }
}
for (const c of J.CYL) hidden.push(add(new T3.CylinderGeometry(c.r, c.r, c.y1 - c.y0, 90), M.hull, c.x, (c.y0 + c.y1) / 2, c.z));
for (const [x, y, z] of J.RAILS) { const g = new T3.Group(); for (const e of [-0.4, 0.4]) add(cube(0.08, 0.95, 0.08), M.rail, e, 0.48, 0, g); add(cube(0.9, 0.1, 0.1), M.rail, 0, 0.98, 0, g); g.position.set(x, y, z), scene.add(g); }
// the cult: behind you at the start, and up over the tiny hole
const figure = (x, y, z, to = scene) => { const g = new T3.Group(); add(new T3.ConeGeometry(0.5, 1.9, 7), M.cult, 0, 0.95, 0, g), add(new T3.IcosahedronGeometry(0.26, 0), M.cult, 0, 1.95, 0, g), add(new T3.SphereGeometry(0.24, 8, 8), M.white, 0, 1.95, 0, g).scale.setScalar(1.15), g.position.set(x, y, z), to.add(g); return g; };
for (const p of J.CULT) figure(...p);
const den = Array.from({ length: 9 }, (_, i) => figure(J.DEN[0] + 5 * Math.cos(i * 0.7), J.DEN[1], J.DEN[2] + 5 * Math.sin(i * 0.7)));
const lampAt = (p, c, i, d) => { const l = new T3.PointLight(c, i, d, 1.2); l.position.set(...p), scene.add(l); return l; };
// what comes out of the wall
const pushers = J.PUSH.map((o) => { const g = new T3.Group(); g.position.set(...o.c), g.lookAt(o.c[0] + o.n[0], o.c[1], o.c[2] + o.n[1]), scene.add(g); return { o, k: add(cube(o.w, o.h, 1), M.rad, 0, o.h / 2, 0, g), puff: add(cube(o.w * 0.9, 0.5, 0.3), mat('#ffffff', { transparent: true, opacity: 0.75, emissive: '#8899aa' }), 0, o.h * 0.6, 0.3, g) }; });
// the rest of the station: girders, cans and sails. (Round it, and never in the way)
for (const [what, a, b, k] of J.DRESS) {
  const [p, q] = [V(...a), V(...b)], long = p.distanceTo(q), g = new T3.Group(); g.position.lerpVectors(p, q, 0.5), g.quaternion.setFromUnitVectors(V(0, 1, 0), q.clone().sub(p).normalize()), scene.add(g);
  if (what === 'can') { const m = new T3.CylinderGeometry(k, k, long, 28); const u = m.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * Math.round((k * 6.28) / 8), (u.getY(i) * long) / 8); hidden.push(add(m, M.hull, 0, 0, 0, g)); for (const e of [-1, 1]) add(new T3.CylinderGeometry(e > 0 ? k * 0.55 : k, e > 0 ? k : k * 0.55, k * 0.5, 28), M.post, 0, e * (long / 2 + k * 0.25), 0, g); for (let y = -long / 2 + 3; y < long / 2; y += 7) add(new T3.TorusGeometry(k + 0.05, 0.16, 6, 28).rotateX(Math.PI / 2), M.post, 0, y, 0, g); }
  else if (what === 'girder') { const n = Math.max(2, Math.round(long / (k * 2))), parts = []; for (const x of [-1, 1]) for (const z of [-1, 1]) parts.push([x * k, 0, z * k, 0.16, long, 0.16, 0, 0]); for (let i = 0; i < n; i++) for (const e of [-1, 1]) { const y = -long / 2 + ((i + 0.5) * long) / n, h = Math.hypot(2 * k, long / n), t = Math.atan2(2 * k, long / n) * (i % 2 ? 1 : -1); parts.push([0, y, e * k, 0.1, h, 0.1, 0, t], [e * k, y, 0, 0.1, h, 0.1, t, 0]); } const m = new T3.InstancedMesh(cube(1, 1, 1), M.post, parts.length), d = new T3.Object3D(); parts.forEach(([x, y, z, a1, b1, c1, rx, rz], i) => { d.position.set(x, y, z), d.scale.set(a1, b1, c1), d.rotation.set(rx, 0, rz), d.updateMatrix(), m.setMatrixAt(i, d.matrix); }); m.frustumCulled = false, g.add(m); }
  else { add(cube(0.5, long, 0.5), M.post, 0, 0, 0, g); const h = (long - 8) / 4, m = new T3.InstancedMesh(new T3.BoxGeometry(1, 1, 0.12), M.sail, 8), d = new T3.Object3D(); for (let i = 0; i < 8; i++) d.position.set((i % 2 ? 1 : -1) * (k / 2 + 0.6), -long / 2 + 7 + ((i >> 1) + 0.5) * h, 0), d.scale.set(k, h - 0.6, 1), d.updateMatrix(), m.setMatrixAt(i, d.matrix); (m.frustumCulled = false), g.add(m); }
}
// round backs on everything you're not to stand on
for (const c of J.CAPS) { const g = new T3.CylinderGeometry(1, 1, c.long, 20, 1, false, -Math.PI / 2, Math.PI).rotateX(-Math.PI / 2), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, (u.getX(i) * c.half * 3) / 8, (u.getY(i) * c.long) / 8); const o = add(g, WALLS[c.m], c.x, c.y, c.z); o.scale.set(c.half, c.high, 1), (o.rotation.y = c.along ? 0 : Math.PI / 2), hidden.push(o), (o.userData.cap = c); }
const caps = hidden.filter((o) => o.userData.cap);
// or solar arrays, stood all round the tops of it. (Which: keep)
const arrays = new T3.Group(); scene.add(arrays);
function dress() {
  for (const o of caps) o.visible = o.userData.cap.on;
  for (const o of [...arrays.children]) arrays.remove(o), o.dispose?.();
  const cells = [], ends = [], masts = [], wires = [], edge = [], [at, uv, ix] = [[], [], []];
  for (const b of [...J.PANELS.filter((o) => o.m === 'panel'), ...J.B.filter((o) => o.m === 'net')]) {
    const turn = b.z1 - b.z0 > b.x1 - b.x0 ? Math.PI / 2 : 0, w = turn ? b.z1 - b.z0 : b.x1 - b.x0, h = b.y1 - b.y0, [cx, cz] = [(b.x0 + b.x1) / 2, (b.z0 + b.z1) / 2], put = (u) => [cx + (turn ? 0 : u), cz + (turn ? u : 0)];
    if (b.m === 'net') {
      // (a frame, wires every few metres, and the mesh)
      const k = at.length / 3;
      for (const [u, y] of [[-w / 2, b.y0], [w / 2, b.y0], [w / 2, b.y1], [-w / 2, b.y1]]) { const [x, z] = put(u); at.push(x, y, z), uv.push((turn ? z : x) / 2, y / 2); }
      ix.push(k, k + 1, k + 2, k, k + 2, k + 3);
      const [a, c] = [Math.max(1, Math.round(w / 7)), Math.max(1, Math.round(h / 7))];
      for (let i = 0; i <= a; i++) { const [x, z] = put((i / a - 0.5) * w); (i % a ? wires : edge).push([x, b.y0 + h / 2, z, turn, i % a ? 0.1 : 0.16, h, i % a ? 0.1 : 0.16]); }
      for (let i = 0; i <= c; i++) (i % c ? wires : edge).push([cx, b.y0 + (i / c) * h, cz, turn, w, i % c ? 0.07 : 0.16, i % c ? 0.07 : 0.16]);
      continue;
    }
    // (a wing's a lattice mast, with a blanket of cells either side of it, and they're each turned a touch: never one big wall. The gaps are all too small for you)
    const n = Math.max(1, Math.round(w / 10)), one = w / n, m = Math.round(h / 4);
    for (let i = 0; i < n; i++) {
      const c = (i + 0.5) * one - w / 2, wide = one / 2 - 0.95, [px, pz] = put(c), up = i % 2 ? 1.6 : 0, tall = h + up - 1.8;
      for (let y = b.y0; y < b.y0 + h + up; y += 2.4) masts.push([px, y + 1.2, pz, turn, 1.1, 2.4, 0.8]);
      for (const e of [-1, 1]) {
        const [x, z] = put(c + e * (0.75 + wide / 2)), lean = turn + (i % 2 ? 1 : -1) * 0.06;
        for (let j = 0; j < m; j++) cells.push([x, b.y0 + 0.9 + ((j + 0.5) * tall) / m, z, lean, wide, tall / m, 1]);
        for (const y of [b.y0 + 0.45, b.y0 + h + up - 0.45]) ends.push([x, y, z, lean, wide, 0.9, 0.22]);
      }
    }
  }
  const d = new T3.Object3D(), lots = (g, m, list) => { const o = new T3.InstancedMesh(g, m, Math.max(1, list.length)); list.forEach(([x, y, z, t, a, b, c], i) => { d.position.set(x, y, z), d.rotation.set(0, t, 0), d.scale.set(a, b, c), d.updateMatrix(), o.setMatrixAt(i, d.matrix); }); (o.count = list.length), (o.frustumCulled = false), arrays.add(o); };
  lots(cube(1, 1, 0.1), M.array, cells), lots(cube(1, 1, 1), M.ends, ends), lots(cube(1, 1, 1), M.mast, masts), lots(cube(1, 1, 1), M.post, wires), lots(cube(1, 1, 1), M.lip ?? M.ends, edge);
  const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(at, 3)), g.setAttribute('uv', new T3.Float32BufferAttribute(uv, 2)), g.setIndex(ix);
  const o = new T3.Mesh(g, M.net); (o.frustumCulled = false), (o.renderOrder = 1), arrays.add(o), (arrays.visible = true);
  if (them) them.visible = !cells.length;
}
let them = null;
// a light round each way in
for (const [p, wide, high, h] of J.FRAME) { const g = new T3.Group(); g.position.set(...p), g.rotation.y = h === 1 ? Math.PI / 2 : 0, scene.add(g); for (const e of [-1, 1]) add(cube(0.16, high + 0.16, 0.16), M.blue, e * (wide / 2 + 0.08), high / 2, 0, g); add(cube(wide + 0.32, 0.16, 0.16), M.blue, 0, high + 0.08, 0, g); }
// the cult, on top of it all. (No marks on the hull, for now: the Groom, Dec 26, design first)
{
  const kneel = [], d = new T3.Object3D(); let i = 0;
  const top = (x, y, z) => { const q = Math.sin(++i * 127.1) * 43758.5, n = q - Math.floor(q); if (n > 0.5 && !J.RAILS.some((k) => Math.hypot(k[0] - x, k[1] - y, k[2] - z) < 4)) kneel.push([x, y, z, n * 6.283]); };
  for (const c of J.CAPS) if (c.half > 1.5) for (let u = -c.long / 2 + 2; u < c.long / 2 - 1; u += 4) top(c.x + (c.along ? 0 : u), c.y + c.high, c.z + (c.along ? u : 0));
  for (const [what, a, b, k] of J.DRESS) if (what === 'can') { const [p, q] = [V(...a), V(...b)], long = p.distanceTo(q); for (let u = 2.5; u < long; u += 5) { const o = p.clone().lerp(q, u / long); top(o.x, o.y + k, o.z); } }
  const [body, face] = [new T3.InstancedMesh(new T3.ConeGeometry(0.42, 1.15, 7).translate(0, 0.57, 0), M.cult, kneel.length), new T3.InstancedMesh(new T3.SphereGeometry(0.15, 8, 6).translate(0, 1.15, 0.22), M.white, kneel.length)];
  kneel.forEach(([x, y, z, yaw], k) => { d.position.set(x, y, z), d.rotation.set(0, yaw, 0), d.scale.setScalar(1.15), d.updateMatrix(), body.setMatrixAt(k, d.matrix), face.setMatrixAt(k, d.matrix); });
  body.frustumCulled = face.frustumCulled = false, (them = new T3.Group()), them.add(body, face), scene.add(them);
}
// the machine: a square shaft on its corner, and every bit of its walls is on the move. In its own frame: z is on, x is left, y is up from the middle of it
const mach = new T3.Group(), MC = J.MACH, slabs = [];
{
  mach.position.set(...MC.at), scene.add(mach);
  const wide = MC.half * Math.SQRT2, away = MC.half / Math.SQRT2, long = MC.to - MC.from, mid = (MC.to + MC.from) / 2;
  const rnd = (i, k) => { const q = Math.sin(i * 127.1 + k * 311.7) * 43758.5; return q - Math.floor(q); };
  const tex = [mat('#5d6f7c'), mat('#7d929e'), mat('#3c4852')];
  // 0: up and left, 1: up and right, 2: down and right (the slope), 3: down and left (torn open)
  [[1, 1], [-1, 1], [-1, -1], [1, -1]].forEach(([x, y], k) => {
    const g = new T3.Group(); g.rotation.z = Math.atan2(y, x) - Math.PI / 2, mach.add(g); // (now its own y is out through the wall)
    for (const [a, b] of k === 3 ? [[MC.from, MC.open[0]], [MC.open[1], MC.to]] : k === 2 ? [[MC.from, MC.shut[0]], [MC.shut[1], MC.to]] : [[MC.from, MC.to]]) hidden.push(add(cube(wide + 2, 0.8, b - a), WALLS.blocks, 0, away + 0.45, (a + b) / 2, g));
    const list = [];
    for (let i = 0; i < 230; i++) { const l = 1 + 6 * rnd(i, k) ** 2, h = 0.35 + 1.3 * rnd(i, k + 5), z = MC.from + 1 + rnd(i, k + 9) * (long - 2), deep = k === 2 ? 0.05 + 0.12 * rnd(i, 3) : 0.25 + 1.5 * rnd(i, k + 13) ** 2.4; if (k === 2 && z > MC.shut[0] - l / 2 && z < MC.shut[1] + l / 2) continue; if (k === 3 && z > MC.open[0] - l / 2 && z < MC.open[1] + l / 2) continue; const across = rnd(i, k + 17) > 0.72, X = (rnd(i, k + 21) - 0.5) * (wide - 1.5), at = (o) => { const f = o.h[2] - MC.at[2], r = MC.at[0] - o.h[0], top = (r - (k === 2 ? 4.5 : -4.5)) * Math.SQRT2; return Math.abs(z - f) < o.wide / 2 + l / 2 + 0.3 && (k === 2 ? X > top - o.long - 1.6 && X < top + 1.4 : X > top - 1.4 && X < top + o.long + 1.6); }; if ((k === 2 || k === 3) && J.FLAP.some((o) => (o.h[0] < MC.at[0]) === (k === 2) && at(o))) continue; list.push({ x: X, z, l: across ? h : l, h: across ? Math.min(l, 3) : h, deep, move: rnd(i, k + 25) > 0.45 ? (k === 2 ? 0.8 : 1) : 0, rate: 0.35 + rnd(i, k + 29) * 0.9, at: rnd(i, k + 33) * 6.3, how: k === 2 || rnd(i, k + 37) > 0.5 }); }
    tex.forEach((m, n) => { const mine = list.filter((_, i) => i % 3 === n), o = new T3.InstancedMesh(cube(1, 1, 1), m, mine.length); (o.frustumCulled = false), g.add(o), slabs.push({ o, list: mine, away }); });
  });
  // the edges of the hole in it, all teeth; and the light that comes in by it
  for (let i = 0; i < 44; i++) { const z = MC.open[0] + (i / 44) * (MC.open[1] - MC.open[0]), up = i % 2, o = add(cube(0.7, 1 + 3 * rnd(i, 60) ** 2, 0.5 + rnd(i, 61)), M.black, up ? MC.half - 0.6 : 0.4, up ? -1 : -MC.half + 0.2, z, mach); o.rotation.z = -Math.PI / 4; }
  const ray = add(new T3.PlaneGeometry(26, MC.open[1] - MC.open[0]).rotateX(Math.PI / 2), new T3.MeshBasicMaterial({ color: '#39b6ff', transparent: true, opacity: 0.16, side: T3.DoubleSide, depthWrite: false, fog: false, blending: T3.AdditiveBlending }), 12, -11, (MC.open[0] + MC.open[1]) / 2, mach); ray.rotation.z = Math.PI / 4;
  for (const z of [40, 56, 74]) { const l = new T3.PointLight('#3fb4ff', 190, 34, 1.3); l.position.set(9, -8, z), mach.add(l); }
  // the ragged way out, hung with bits
  for (let i = 0; i < 26; i++) { const x = ((i / 25) * 2 - 1) * 7.6, top = MC.half - Math.abs(x), l = 0.8 + 3 * rnd(i, 70); add(cube(0.45, l, 0.5), M.black, x, top - l / 2, MC.to - 0.3 - rnd(i, 71), mach); }
}
// what you stand on in there; and the slabs that come down across it, with a lamp on the end of each
const flaps = J.FLAP.map((o) => {
  const g = new T3.Group(); g.position.set(...o.h), g.rotation.y = Math.atan2(o.n[0], o.n[1]), scene.add(g);
  const k = new T3.Group(); g.add(k);
  // (its top's the same stuff as the rest of the slope, so it's only ground till it moves)
  add(cube(o.wide, 0.45, o.long), M.dome, 0, -0.23, o.long / 2, k); for (let i = 0; i < 7; i++) add(cube(o.wide * (0.25 + 0.12 * (i % 3)), 0.06, o.long / 8), i % 2 ? M.post : M.tile, ((i % 3) - 1) * o.wide * 0.27, 0.0, ((i + 0.6) * o.long) / 7.2, k);
  const edge = new T3.Group(), amber = new T3.MeshBasicMaterial({ color: '#ffb52e', fog: false, transparent: true }); k.add(edge); edge.position.z = o.long / 2, edges(o.wide, o.long, amber, edge, 0.06);
  // the hole it leaves; and what pushes it
  const hole = new T3.Group(); hole.rotation.x = Math.PI / 4, g.add(hole), add(new T3.PlaneGeometry(o.wide, o.long).rotateX(-Math.PI / 2), M.cult, 0, -0.32, o.long / 2, hole);
  const rams = [-1, 1].map((e) => add(new T3.CylinderGeometry(0.13, 0.13, 1, 8), M.post, e * o.wide * 0.3, 0, 0, g));
  return { o, k, amber, rams };
});
const beams = MC.beams.map((z) => { const g = new T3.Group(); g.rotation.z = -Math.PI / 4 - Math.PI / 2, g.position.z = z, mach.add(g); const k = new T3.Group(); g.add(k), add(cube(15, 9.6, 1.4), M.dome, -7.5, 0, 0, k); for (let i = 0; i < 6; i++) add(cube(13, 0.5, 1.6), i % 2 ? M.black : M.post, -7.8, -3.9 + i * 1.55, 0, k); add(cube(0.2, 5, 0.5), M.white, 0.05, 0, 0, k), add(cube(0.8, 9.8, 1.8), M.rad, -0.4, 0, 0, k); return k; });
// the lift; the floors that tip; the gates
const lift = new T3.Group(), L = J.LIFT; add(cube(L.x1 - L.x0, 0.8, L.z1 - L.z0), M.dome, 0, -0.4, 0, lift), edges(L.x1 - L.x0, L.z1 - L.z0, M.blue, lift), lift.position.set((L.x0 + L.x1) / 2, 0, (L.z0 + L.z1) / 2), scene.add(lift);
const plates = J.TILT.map((o) => { if (o.slick) return null; const g = new T3.Group(), long = o.n[0] ? o.z1 - o.z0 : o.x1 - o.x0; g.position.set(o.n[0] ? o.h[0] : (o.x0 + o.x1) / 2, o.y, o.n[0] ? (o.z0 + o.z1) / 2 : o.h[2]), g.rotation.y = Math.atan2(o.n[0], o.n[1]), scene.add(g); const k = new T3.Group(); g.add(k), add(cube(long, 0.25, o.wide), o.every ? M.rad : M.lit, 0, -0.13, o.wide / 2, k); for (let i = 0; i < 5; i++) add(cube(0.12, 0.05, o.wide), M.dark, -long / 2 + (long * (i + 0.5)) / 5, 0.01, o.wide / 2, k); return k; });
const gates = J.GATE.filter((o) => !o.beam).map((o) => { const [x, y, z] = [(o.x0 + o.x1) / 2, o.y0, (o.z0 + o.z1) / 2], h = o.y1 - o.y0, d = [o.x1 - o.x0, o.z1 - o.z0]; const half = (up) => { const g = new T3.Group(); g.position.set(x, y, z), scene.add(g); const t = o.jaws ? h / 2 : h; add(cube(d[0], t, d[1]), M.rad, 0, up ? h - t / 2 : t / 2, 0, g); if (o.jaws) for (let i = 0; i < 6; i++) add(new T3.ConeGeometry(0.3, 0.7, 4), M.white, -d[0] / 2 + (d[0] * (i + 0.5)) / 6, up ? h / 2 : h / 2, 0, g).rotation.x = up ? Math.PI : 0; return g; }; return { o, h, up: half(true), low: o.jaws ? half(false) : null }; });
// the shafts, leaning in, and what goes off on them
for (const [[x, y, z], [a, b]] of J.SHAFT) hidden.push(bar(V(x - a * 7, y - 27, z - b * 7), V(x + a * 8, y + 31, z + b * 8), 1.5, M.hull));
const blasts = J.BLAST.map((o) => add(new T3.SphereGeometry(1, 20, 14), new T3.MeshBasicMaterial({ color: '#dff6ff', transparent: true, depthWrite: false, fog: false }), ...o.c));
{ const p = J.BLAST[3].c; lampAt([p[0] - 4, p[1] + 14, p[2] - 20], '#5fc8ff', 300, 110); }
// the bit of a ledge round the drum
for (const o of J.RING) { const g = new T3.RingGeometry(o.r0, o.r1, 90, 1).rotateX(-Math.PI / 2); add(g, M.lit, o.x, o.y, o.z), add(new T3.CylinderGeometry(o.r1, o.r1, 0.5, 90, 1, true), M.blue, o.x, o.y - 0.25, o.z).castShadow = false; }
// the view: the Earth, bits of the station floating off, and a great shaft of light; and the dozen of them
const SKY = new T3.Group(); scene.add(SKY);
{
  const o = J.PORTAL[2].e;
  const c = document.createElement('canvas'), g = c.getContext('2d'), n = (i, k) => { const q = Math.sin(i * 91.7 + k * 37.1) * 9999; return q - Math.floor(q); }; (c.width = 2048), (c.height = 1024);
  (g.fillStyle = '#0c4aa6'), g.fillRect(0, 0, 2048, 1024);
  for (let i = 0; i < 260; i++) (g.fillStyle = ['#1259bb', '#0a3f92', '#1b6cc9'][i % 3]), g.beginPath(), g.ellipse(n(i, 1) * 2048, n(i, 2) * 1024, 40 + n(i, 3) * 120, 14 + n(i, 4) * 40, 0, 0, 7), g.fill();
  for (let i = 0; i < 46; i++) { const [x, y] = [n(i, 5) * 2048, 80 + n(i, 6) * 860]; for (let k = 0; k < 26; k++) (g.fillStyle = ['#2f6b46', '#4b7d4a', '#7d8a55', '#b79f6a'][(i + (k >> 3)) % 4]), g.beginPath(), g.ellipse(x + (n(i * 40 + k, 7) - 0.5) * 150, y + (n(i * 40 + k, 8) - 0.5) * 90, 8 + n(k, i) * 30, 5 + n(k, i + 9) * 17, n(k, 3) * 3, 0, 7), g.fill(); }
  for (let i = 0; i < 900; i++) { const b = Math.floor(n(i, 9) * 60), x = n(b, 10) * 2048 + (n(i, 11) - 0.5) * 260, y = n(b, 12) * 1024 + (n(i, 13) - 0.5) * 70; (g.fillStyle = `rgba(255,255,255,${0.1 + n(i, 14) * 0.35})`), g.beginPath(), g.ellipse(x, y, 10 + n(i, 15) * 44, 3 + n(i, 16) * 10, 0.3 * (n(b, 17) - 0.5), 0, 7), g.fill(); }
  const tex = new T3.CanvasTexture(c); (tex.colorSpace = T3.SRGBColorSpace), (tex.wrapS = tex.wrapT = T3.RepeatWrapping), tex.repeat.set(3, 2);
  // (far too big to see round, and right underneath)
  const [ex, ez] = [140, -90], R = 2400, y = -2700;
  const earth = add(new T3.SphereGeometry(R, 160, 100), new T3.MeshBasicMaterial({ map: tex, fog: false }), ex, y, ez, SKY); earth.rotation.x = 0.4, (SKY.userData.earth = earth);
  const d = -y, near = R / d, ring = R * Math.sqrt(1 - near * near), top = y + R * near;
  for (const [k, w, col, op] of [[1.0, 14, '#d8f4ff', 0.9], [1.012, 26, '#6fc6ff', 0.5], [1.035, 46, '#2f7fe0', 0.28], [1.07, 60, '#1a45a8', 0.16]]) { const h = add(new T3.TorusGeometry(ring * k, w / 2, 8, 200).rotateX(Math.PI / 2), new T3.MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false, fog: false, blending: T3.AdditiveBlending }), ex, top + 2, ez, SKY); h.renderOrder = 1; }
  const p = new Float32Array(3 * 2600); for (let i = 0; i < 2600; i++) { const u = n(i, 21) * 2 - 1, a = n(i, 22) * 6.283, q = Math.sqrt(1 - u * u); p.set([q * Math.cos(a) * 4200, u * 4200, q * Math.sin(a) * 4200], i * 3); }
  const st = new T3.Points(new T3.BufferGeometry().setAttribute('position', new T3.BufferAttribute(p, 3)), new T3.PointsMaterial({ color: '#dfe9ff', size: 1.7, sizeAttenuation: false, fog: false })); (st.frustumCulled = false), (SKY.userData.stars = st), SKY.add(st);
  const sunny = new T3.Sprite(new T3.SpriteMaterial({ map: (() => { const k = Object.assign(document.createElement('canvas'), { width: 128, height: 128 }), x = k.getContext('2d'), v = x.createRadialGradient(64, 64, 2, 64, 64, 64); v.addColorStop(0, '#fff'), v.addColorStop(0.14, '#fffbe8'), v.addColorStop(0.24, '#fff2c04a'), v.addColorStop(1, '#fff0'), (x.fillStyle = v), x.fillRect(0, 0, 128, 128); return new T3.CanvasTexture(k); })(), fog: false, depthWrite: false, blending: T3.AdditiveBlending })); sunny.scale.setScalar(900), (SKY.userData.sun = sunny), SKY.add(sunny);
  const ray = add(new T3.ConeGeometry(60, 260, 30, 1, true), new T3.MeshBasicMaterial({ color: '#7fdcff', transparent: true, opacity: 0.1, side: T3.DoubleSide, depthWrite: false, fog: false }), o[0] + 70, o[1] + 60, o[2] + 130, SKY); ray.rotation.z = -0.6;
  for (let i = 0; i < 26; i++) { const a = i * 2.4, d = 45 + ((i * 37) % 90), m = add(new T3.DodecahedronGeometry(3 + (i % 5) * 2, 0), mat('#6f7f9c', { emissive: '#101a30' }), o[0] + Math.cos(a) * d, o[1] - 30 + ((i * 53) % 80), o[2] + 50 + Math.abs(Math.sin(a)) * d, SKY); m.scale.y = 1.6 + (i % 3), (m.rotation.z = 0.3 * Math.sin(i)); }
}
const rings = J.PORTAL.map((o) => { const g = new T3.Group(); g.position.set(o.c[0], o.c[1] + 1.35, o.c[2]), g.lookAt(o.i[0], o.c[1] + 1.35, o.i[2]), scene.add(g), add(new T3.TorusGeometry(1.5, 0.16, 10, 40), M.ring, 0, 0, 0, g), add(new T3.TorusGeometry(1.85, 0.3, 8, 40), M.ice, 0, 0, -0.1, g); return add(new T3.CircleGeometry(1.42, 36), new T3.MeshBasicMaterial({ color: '#2f9fb8', side: T3.DoubleSide, fog: false }), 0, 0, -0.05, g); });
// the garden, and what's behind you as you come in
{ const [x, y, z] = [J.BEHIND[0] - 0.8, J.BEHIND[1], J.BEHIND[2]]; for (const [f, r, h] of [[15, -8, 6], [33, 2, 8], [25, -10, 7], [23, 9.5, 6], [16, 9, 5]]) { const X = x + f, Z = z + r; bar(V(X, y, Z), V(X + 0.4, y + h, Z), 0.28, M.hedge); for (let i = 0; i < 4; i++) add(new T3.IcosahedronGeometry(1.7, 1), M.moss, X + 1.3 * Math.cos(i * 1.7), y + h + 0.5 * i - 0.6, Z + 1.3 * Math.sin(i * 1.7)); } add(new T3.CylinderGeometry(3, 3, 0.08, 40), glow('#5fd0e8'), x + 26, y + 0.03, z - 0.5).visible = false; lampAt([x + 24, y + 12, z], '#fff1c8', 120, 44); }
// the door, a long way down: a speck. And the room behind it
const G2 = J.GOAL, DOOR = J.DOOR; const inRoom = (p) => p[1] < -80 && p[0] < DOOR.x0 && p[0] > DOOR.x0 - 21;
for (const z of [-0.95, 0.95]) add(cube(0.14, 2.6, 0.14), M.white, DOOR.x0 - 21.2, -86.7, (DOOR.z0 + DOOR.z1) / 2 + 0.3 + z);
const speck = add(new T3.PlaneGeometry(1.7, 2.5), new T3.MeshBasicMaterial({ color: '#fff0c4', fog: false, side: T3.DoubleSide }), DOOR.x0 - 21.25, -86.75, (DOOR.z0 + DOOR.z1) / 2 + 0.3); speck.rotation.y = Math.PI / 2;
lampAt([DOOR.x0 - 22.5, -86, (DOOR.z0 + DOOR.z1) / 2], '#ffe2a8', 14, 22), lampAt([DOOR.x0 - 10, -84, (DOOR.z0 + DOOR.z1) / 2], '#eaf2ff', 22, 30), lampAt([DOOR.x0 + 12, -85.4, (DOOR.z0 + DOOR.z1) / 2], '#5fc8ff', 40, 20);
const slide = add(cube(DOOR.x1 - DOOR.x0, DOOR.y1 - DOOR.y0, DOOR.z1 - DOOR.z0), M.rad, (DOOR.x0 + DOOR.x1) / 2, (DOOR.y0 + DOOR.y1) / 2, (DOOR.z0 + DOOR.z1) / 2);
const GUEST = ['#e23b2e', '#3a78c8', '#d8a01e', '#3a9a5a', '#c04fb0', '#f07a2a', '#5fb8c8', '#8a5fd0', '#e08aa8', '#7a8a30', '#b03a4a', '#2f5fa0', '#c8b060', '#50a088', '#a06a40', '#d0d4da'];
const pads = J.PADS.map(([x, y, z], i) => { add(new T3.TorusGeometry(0.75, 0.07, 6, 28).rotateX(Math.PI / 2), M.ring, x, y + 0.04, z); const g = new T3.Group(); add(new T3.CapsuleGeometry(0.3, 0.75, 4, 10), mat(GUEST[i], { emissive: '#181818' }), 0, 0.72, 0, g), add(new T3.SphereGeometry(0.3, 14, 10), mat('#ffffff', { emissive: '#30343c' }), 0, 1.5, 0, g), g.position.set(x, y, z), (g.visible = false), scene.add(g); return g; });
const boardC = Object.assign(document.createElement('canvas'), { width: 512, height: 128 }), boardT = new T3.CanvasTexture(boardC); boardT.colorSpace = T3.SRGBColorSpace;
{ const o = add(new T3.PlaneGeometry(5.6, 1.4), new T3.MeshBasicMaterial({ map: boardT, fog: false }), DOOR.x0 - 0.15, -83.7, (DOOR.z0 + DOOR.z1) / 2); o.rotation.y = -Math.PI / 2; }
let wrote = '';
const board = (text) => { if (text === wrote) return; wrote = text; const g = boardC.getContext('2d'); (g.fillStyle = '#06122b'), g.fillRect(0, 0, 512, 128), (g.fillStyle = '#ffd21f'), (g.font = '700 50px system-ui,sans-serif'), (g.textAlign = 'center'), (g.textBaseline = 'middle'), g.fillText(text, 256, 66, 490), (boardT.needsUpdate = true); };
// how many are in, s after you got there; and how long till the door goes. (In the game it's half of you, and then 20 s. It's hurried along here)
const FULL = 6, HURRY = 7;
function waiting(s) { const n = s < 0 ? 0 : Math.min(FULL, 1 + Math.floor(s / 1.1)); pads.forEach((o, i) => (o.visible = i > 0 && i < n)); const left = Math.ceil(HURRY - s); board(s < 0 ? 'Wait here' : left > 0 ? (n < FULL ? `${n} of ${FULL} here` : `Door opens in ${left}`) : 'Go'); return s >= HURRY; }
const goal = add(new T3.TorusGeometry(1.1, 0.12, 8, 30), M.blue, G2[0] + 3.4, G2[1] + 1.3, G2[2]); goal.rotation.y = Math.PI / 2;
// what they shoot
const bolts = Array.from({ length: 12 }, () => { const o = add(new T3.SphereGeometry(0.22, 10, 8), M.white, 0, -999, 0); o.userData = { v: V(0, 0, 0), t: 0 }; return o; });
let shot = 0;
// whoever's running it
const man = new T3.Group();
add(new T3.CapsuleGeometry(0.3, 0.75, 4, 10), mat('#e23b2e', { emissive: '#3a0c08' }), 0, 0.72, 0, man), add(new T3.SphereGeometry(0.3, 14, 10), mat('#ffffff', { emissive: '#30343c' }), 0, 1.5, 0, man), add(cube(0.4, 0.55, 0.22), mat('#ffffff'), 0, 0.95, -0.34, man), add(cube(0.3, 0.18, 0.2), M.dark, 0, 1.52, 0.18, man);
const flames = [-0.14, 0.14].map((x) => add(new T3.ConeGeometry(0.12, 0.9, 8).rotateX(Math.PI), new T3.MeshBasicMaterial({ color: '#9fe8ff', transparent: true, opacity: 0.9, fog: false }), x, 0.15, -0.36, man));
scene.add(man);
const signs = J.SPOT.map((p, i) => { const c = Object.assign(document.createElement('canvas'), { width: 128, height: 128 }), g = c.getContext('2d'); g.fillStyle = '#fff', g.beginPath(), g.arc(64, 64, 60, 0, 7), g.fill(), (g.fillStyle = '#0b1f44'), (g.font = '700 80px system-ui,sans-serif'), (g.textAlign = 'center'), (g.textBaseline = 'middle'), g.fillText(i + 1, 64, 69); const o = new T3.Sprite(new T3.SpriteMaterial({ map: new T3.CanvasTexture(c), sizeAttenuation: false, depthTest: false, fog: false })); o.material.map.colorSpace = T3.SRGBColorSpace, o.position.set(...p), o.scale.setScalar(0.05), scene.add(o); return o; });

const TEXT = [
  ['The whole route', 'From side to side across the outside of the station, with the Earth underneath. Built from your 48 screenshots and what you said about each.', [['Why not walk on the station?', 'There’s nowhere to land. Solar wings 44 m tall stand along the station, and where you need to see through there’s debris netting: steel mesh, for catching space junk. The only ways on are the doors in it.'], ['How you jump', 'Jump. Press again in the air for a push. Keep holding it and your suit’s jets lift you, then let you down slowly for 3 seconds.'], ['Falling', 'You’re back at the last yellow handrail.'], ['How long it takes', '']]],
  ['The hole', 'Out through a hole in the station to get away from the cult, and straight on to a jump.', [['The first gap', 'Between two uprights, at a slant. Too far either way and you hit one.'], ['Then', 'The first leap down, across to a narrow shelf on the left.']], '0:00 to 0:27'],
  ['The blocks', 'A corridor there’s barely room for one of you in, then the first blocks. Then a massive leap down, right across to the other side.', [['What’s hard', 'The shelf you’re leaping at has blocks on it too. Look before you jump, and land between them.']], '0:27 to 0:53'],
  ['Out and down', 'Two things sticking out over the abyss, one on the left and one away to the right, each further down than it looks. The second’s hardly there at all.', [['Then', 'Left again, to the corner of the next module.']], '0:53 to 1:32'],
  ['The squeeze', 'A ledge as wide as you are, with a roof on it, so there’s no jumping.', [['The long ones', 'They stay in for about as long as it takes to run past. Go the moment one’s back in, and don’t stop.']], '1:32 to 2:14'],
  ['The lift', 'Left, over a tall slope. Right, on to a lift that doesn’t wait. Left, to next to nothing, and right again.', [['The slope', 'Stand about on it and you slide off.'], ['Off the lift', 'On to next to nothing.']], '2:14 to 2:49'],
  ['The machine', 'A huge square shaft stood on its corner, and its walls never stop moving. There’s no floor: the bottom left of it’s torn open to space.', [['What you stand on', 'Pieces of the slope itself. One swings up on its top edge till it’s level, and stays for a few seconds. Then it shudders, blinks, and swings back down to being the slope, and you slide left into the abyss.'], ['What’s in the way', 'Slabs that slide down across it, with a light on the end. Jump as one’s going back up.'], ['The end of it', 'Down to the bottom, through the jaws, and out.']], '2:49 to 3:28'],
  ['The slanted shafts', 'From here they line up as a V. There’s one small platform on each.', [['It goes off', 'Every platform does: it glows for a second and a bit, then blows you off.'], ['The way out', 'A tiny hole in the end wall, with three of the cult over it, shooting.']], '3:28 to 3:56'],
  ['The portals', 'A tight squeeze, a leap over a chasm, and then look at that. A dozen portals, and only one goes anywhere.', [['The wrong ones', 'Some throw you out into the abyss. The others put you in a room full of the cult.'], ['Which one', 'It’s a different one every go.']], '3:56 to 4:45'],
  ['The garden', 'It’s no business being on a space station.', [['The way on', 'There’s a hole, hidden behind the hedge in the far right corner.']], '4:45 to 5:15'],
  ['The leap of faith', 'Round a drum on a ledge you can hardly get your feet on. At the end of it there’s nothing, and a speck of light 51 m down.', [['The speck', 'It’s a door. Jump, push, float, and don’t let go too soon.']], '5:15 to 5:42'],
  ['The staging area', 'Through the door, and everybody waits here for the rest. The window looks back up at the leap, so you can watch your friends do it.', [['The door', 'Once half of you are in, it opens 20 seconds later, and anybody still out there is pulled in. Here it’s hurried along, with five stand-ins.'], ['After it', 'A plain corridor to the first of the three fights.']]],
];
const way0 = 3;
let [mode, sec, t, playing, fly, R, line] = ['orbit', 0, 0, false, null];
const path = new T3.MeshBasicMaterial({ color: '#ffd21f' }), low = [];
function plan() {
  R = J.run({ way: way0 });
  if (line) scene.remove(line);
  line = new T3.Group();
  let pts = [];
  const lay = () => { if (pts.length > 1) line.add(new T3.Mesh(new T3.TubeGeometry(new T3.CatmullRomCurve3(pts), pts.length * 2, 0.12, 5), path)); pts = []; };
  for (let q = 0; q < R.long; q += 0.12) { const { p: a, s } = J.where(R, q), p = V(...a).add(V(0, 0.25, 0)), d = pts.length ? pts.at(-1).distanceTo(p) : 9; low[s.sec] = Math.min(low[s.sec] ?? 99, a[1]); if (d > 9 && pts.length) lay(); if (!pts.length || d > 0.4) pts.push(p); }
  lay(), scene.add(line);
}
const press = (id, on) => $(id).setAttribute('aria-pressed', on);
// from outside it's a model: pale, and you can see through the walls. From inside it's dark
function lights() {
  const inside = mode !== 'orbit';
  for (const o of hidden) (o.renderOrder = inside ? 0 : 2);
  for (const [k, m] of Object.entries(WALLS)) Object.assign(m, inside ? { transparent: false, opacity: 1, depthWrite: true } : { transparent: true, opacity: k === 'wall' ? 0.07 : 0.14, depthWrite: false }), (m.needsUpdate = true);
  for (const m of [M.array, M.ends]) Object.assign(m, { transparent: !inside, opacity: inside ? 1 : 0.3, depthWrite: inside }), (m.needsUpdate = true);
  M.net.opacity = inside ? 0.5 : 0.2;
  sun.castShadow = !inside;
}
function setMode(m) {
  if (m === 'orbit' && mode !== 'orbit') { const p = J.where(R, t).p; cam.position.set(p[0] - 16, p[1] + 16, p[2] + 22), orbit.target.set(...p); }
  if (m !== 'orbit') fly = null;
  mode = m, (orbit.enabled = m === 'orbit'), (snap = true), lights();
  for (const k of ['orbit', 'follow', 'eyes']) press(k, k === m);
}
const num = (n) => Number(n.toFixed(n < 10 ? 1 : 0));
const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
function show(n, move = true) {
  sec = n;
  [...$('tabs').children].forEach((b, i) => b.setAttribute('aria-pressed', i === n));
  const [name, what, more, when] = TEXT[n], dl = el('dl');
  if (when) dl.append(el('dt', 'In your clip'), el('dd', when));
  for (const [a, b] of more) dl.append(el('dt', a), el('dd', a === 'How long it takes' ? `${clock(R.long)} with no falls and no looking for the way. For most people it should be about 10 minutes. That’s a guess till somebody’s played it.` : b));
  $('text').replaceChildren(el('h2', name), el('p', what), dl);
  $('gaps').replaceChildren(...(n ? R.jumps.filter((j) => j.sec === n) : [...R.jumps].sort((a, b) => b.d / b.reach - a.d / a.reach).slice(0, 5)).map((j) => {
    const li = el('li'), row = el('div', '', 'gap'), b = el('div', '', 'bar'), i = el('i'), pc = Math.round((100 * j.d) / j.reach);
    row.append(el('span', j.name), el('b', num(j.d) + ' m')), (i.style.width = pc + '%'), b.append(i);
    li.append(row, b, el('small', `${num(j.T)} seconds in the air${j.dy > 0.4 ? `, ${num(j.dy)} m up` : j.dy < -0.4 ? `, ${num(-j.dy)} m down` : ''}. ${j.float ? 'Push and float' : j.push ? 'Needs the push' : 'Just a jump'}. ${pc}% of the furthest you can go.`));
    return li;
  }));
  if (move) {
    t = n ? R.starts[n - 1] + 0.01 : 0;
    const [p, to] = view(n);
    if (mode === 'orbit') (fly = { k: calm ? 0.999 : 0, p0: cam.position.clone(), t0: orbit.target.clone(), p, to });
  }
}
const view = (n) => {
  const b = new T3.Box3(), [a, z] = n ? [R.starts[n - 1], R.starts[n] ?? R.long] : [0, R.long];
  for (let q = a; q < z; q += 0.5) b.expandByPoint(V(...J.where(R, q).p));
  const to = b.getCenter(V(0, 0, 0)), l = b.getSize(V(0, 0, 0)).length(), h = n ? new T3.Vector3(...[[-0.8, 0.55, 0.35], [-0.8, 0.5, 0.3], [-0.8, 0.5, 0.3], [-0.35, 0.45, -0.8], [0.3, 0.5, 0.8], [0.85, 0.35, -0.2], [0.9, 0.12, -0.1], [0.4, 0.6, -0.75], [-0.6, 0.7, 0.5], [-0.35, 0.45, 0.85], [-0.8, 0.5, 0.5]][n - 1]) : V(-0.7, 0.75, 0.35);
  return [h.normalize().multiplyScalar(l * (n ? 0.85 : 0.95) * Math.max(1, 1.35 / Math.max(0.5, cam.aspect))).add(to), to];
};
TEXT.forEach((x, i) => { const b = el('button', i ? String(i) : 'All'); b.setAttribute('aria-label', x[0]); b.onclick = () => show(i); $('tabs').append(b); });
for (const m of ['orbit', 'follow', 'eyes']) $(m).onclick = () => setMode(m);
const setPlay = (v) => ((playing = v), ($('play').textContent = v ? 'Pause' : 'Watch a run'));
$('play').onclick = () => { if (!playing && t >= R.long - 0.1) t = 0; if (!playing && mode === 'orbit') setMode('follow'); setPlay(!playing); };
$('seek').oninput = (e) => { t = (e.target.value / 1000) * R.long; };
orbit.addEventListener('start', () => (fly = null));

// --- Playing it ---
const touch = matchMedia('(pointer:coarse)').matches;
const keys = {}, G = { on: false };
let stick = [0, 0], hop = false, runs = false;
function begin(s = 0) {
  const i = s ? J.RAILS.findIndex((r) => r[4] === s) : 0;
  Object.assign(G, { on: true, me: J.start(J.RAILS[i].slice(0, 3)), rail: i, best: i, from: i, t: 0, falls: 0, out: 0, done: false, way: Math.floor(Math.random() * 12), den: 0, room: -1, yaw: J.RAILS[i][3], pitch: 0, sec: J.RAILS[i][4], acc: 0, note: 0, dip: 0 });
  setPlay(false), setMode('mine'), document.body.classList.add('in'), document.body.classList.toggle('touch', touch), say(TEXT[G.sec][0]);
  if (!touch) lock();
}
const lock = () => { try { $('c').requestPointerLock?.()?.catch?.(() => {}); } catch {} };
function end() { G.on = false; document.body.classList.remove('in', 'touch'); document.exitPointerLock?.(); t = R.starts[G.sec - 1] + 0.01; setMode('orbit'), show(G.sec, false); }
function say(text, s = 2.5) { $('say').textContent = text, (G.note = s); }
$('keys').append(...(touch ? [['Move', 'The ring on the left. Push it all the way to run.'], ['Look', 'Drag anywhere else.'], ['Jump', 'The yellow button. Press it again in the air for a push, and hold it to float.']] : [['Move', 'W A S D or the arrow keys. Hold Shift to run.'], ['Look', 'Move the mouse, or drag if it doesn’t turn.'], ['Jump', 'Space. Press it again in the air for a push, and hold it to float.'], ['Stop', 'Esc gives you your mouse back, and then there’s a Stop button.']]).concat([['What you can stand on', 'Anything flat, with an orange edge. There’s nothing to hold on to on the station itself.'], ['Falling', 'You go back to the last yellow handrail you touched.']]).flatMap(([a, b]) => [el('dt', a), el('dd', b)]));
$('try').onclick = () => { $('go').textContent = sec > 1 ? `Go, from section ${sec}` : 'Go'; $('ask').classList.add('on'); };
$('go').onclick = () => { $('ask').classList.remove('on'), begin(sec); };
$('no').onclick = () => $('ask').classList.remove('on');
$('stop').onclick = end;
addEventListener('keydown', (e) => {
  keys[e.code] = true;
  if (G.on) { if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault(); return; }
  if (!['INPUT', 'BUTTON'].includes(e.target.tagName) && e.code === 'Space') $('play').click(), e.preventDefault();
});
addEventListener('keyup', (e) => { keys[e.code] = false; if (G.on && e.code === 'Space') e.preventDefault(); });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; (hop = false), (stick = [0, 0]); });
document.addEventListener('pointerlockchange', () => { if (G.on && !document.pointerLockElement) say('Click to carry on', 4); });
const turn = (x, y, k) => { (G.yaw -= x * k), (G.pitch = J.clamp(G.pitch - y * k, -1.5, 1.5)); };
let drag = null, thumb = null;
$('c').addEventListener('pointerdown', (e) => { if (!G.on) return; if (!touch) lock(); if (drag === null) (drag = e.pointerId), (G.px = e.clientX), (G.py = e.clientY), $('c').setPointerCapture(e.pointerId); });
$('c').addEventListener('pointermove', (e) => { if (!G.on) return; if (document.pointerLockElement === $('c')) turn(e.movementX, e.movementY, 0.0023); else if (e.pointerId === drag) turn(e.clientX - G.px, e.clientY - G.py, touch ? 0.0062 : 0.004), (G.px = e.clientX), (G.py = e.clientY); });
for (const k of ['pointerup', 'pointercancel']) $('c').addEventListener(k, (e) => { if (e.pointerId === drag) drag = null; });
const shove = (e) => { const b = $('stick').getBoundingClientRect(); let x = (e.clientX - b.left - 64) / 50, y = (e.clientY - b.top - 64) / 50; const l = Math.hypot(x, y); if (l > 1) (x /= l), (y /= l); (runs = l > 0.92), (stick = l < 0.15 ? [0, 0] : [x, -y]), ($('stick').firstElementChild.style.transform = `translate(${x * 40}px,${y * 40}px)`); };
$('stick').addEventListener('pointerdown', (e) => { e.preventDefault(), (thumb = e.pointerId), $('stick').setPointerCapture(thumb), shove(e); });
$('stick').addEventListener('pointermove', (e) => e.pointerId === thumb && shove(e));
for (const k of ['pointerup', 'pointercancel']) $('stick').addEventListener(k, () => { (thumb = null), (stick = [0, 0]), ($('stick').firstElementChild.style.transform = ''); });
$('hop').addEventListener('pointerdown', (e) => { e.preventDefault(), $('hop').setPointerCapture(e.pointerId), (hop = true); });
for (const k of ['pointerup', 'pointercancel']) $('hop').addEventListener(k, () => (hop = false));
$('hop').addEventListener('contextmenu', (e) => e.preventDefault());

function tick(dt) {
  const m = G.me;
  G.t += dt;
  if (G.out > 0) { if ((G.out -= dt) <= 0) { const r = J.RAILS[G.rail]; (G.me = J.start(r.slice(0, 3))), (G.yaw = r[3]), (G.pitch = 0); } return; }
  let f = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0) + stick[1], r = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0) + stick[0];
  const l = Math.hypot(f, r); if (l > 1) (f /= l), (r /= l);
  const [s, c] = [Math.sin(G.yaw), Math.cos(G.yaw)];
  const what = J.step(m, { x: -s * f + c * r, z: -c * f - s * r, run: Boolean(keys.ShiftLeft || keys.ShiftRight || runs), jump: Boolean(keys.Space || hop) }, G.t, dt, G.open);
  if (what === 'shoved') say('Shoved', 0.8);
  if (m.slip && G.out <= 0) say('No grip', 0.4);
  if (what === 'stranded') (G.falls += 1), (G.out = 0.8);
  if (what === 'blown') say('Boom', 0.8);
  if (what === 'portal') {
    const n = m.portal, o = J.PORTAL[n];
    if (n === G.way) (G.me = J.start(J.BEHIND)), (G.yaw = -1.5708), (G.pitch = 0), say('That’s the one', 2);
    else if (o.cult) (G.me = J.start(J.DEN)), (G.den = 2.6), say('Not that one', 2);
    else (m.v = [o.n[0] * 24, 7, o.n[1] * 24]), (m.on = false), (m.pushed = true), (m.fuel = 0), say('Not that one', 1.5);
  }
  if (G.den > 0 && (G.den -= dt) <= 0) (G.falls += 1), (G.out = 1), say('They’ve got you', 1.4);
  if (inRoom(m.p)) G.room = G.room < 0 ? 0 : G.room + dt;
  G.open = G.room >= HURRY;
  J.RAILS.forEach(([x, y, z,, n], i) => { if (m.on && i > G.rail && !G.den && Math.hypot(m.p[0] - x, m.p[2] - z) < J.GRAB && Math.abs(m.p[1] - y) < 1) { G.rail = i; if (n !== G.sec) (G.sec = n), say(TEXT[n][0]); else say('Handrail', 1); } });
  if (m.p[1] < Math.min(low[G.sec], low[G.sec + 1] ?? 99) - 14) (G.falls += 1), (G.out = 1);
  if (!G.done && Math.hypot(m.p[0] - J.GOAL[0], m.p[2] - J.GOAL[2]) < 3 && m.p[1] < J.GOAL[1] + 2) (G.done = true), say(`That’s it. ${clock(G.t)}, and ${G.falls} ${G.falls === 1 ? 'fall' : 'falls'}`, 60);
}

const size = () => { const { clientWidth: w, clientHeight: h } = $('view'); renderer.setSize(w, h, false), (cam.aspect = w / h), cam.updateProjectionMatrix(); };
// what it's like inside each: [the dark, how far you can see, how light it is]
const OUT = (light, sun) => ['#01030a', 1400, light, sun];
const AIR = [null, OUT(0.5, 2), OUT(0.5, 2), OUT(0.5, 2), ['#01030a', 1400, 0.4, 1.5], OUT(0.5, 2), ['#050d14', 170, 0.34, 0], OUT(0.5, 2), OUT(0.6, 2), ['#9fd0d8', 90, 1.1, 0.7], OUT(0.5, 2), ['#0c1420', 170, 0.4, 0.3]].map((o) => o && [new T3.Color(o[0]), o[1], o[2], o[3]]);
const SEA = new T3.Color('#1d5fc4'), air = [SEA.clone(), 9000, 2.1, 2];
let snap = false;
let [yaw, pitch, was, idle] = [Math.PI, 0, performance.now(), 0];
function frame(now) {
  const dt = Math.min(0.05, (now - was) / 1000);
  was = now;
  const mine = G.on;
  if (mine) { for (G.acc += dt; G.acc > 0; G.acc -= 1 / 60) tick(1 / 60); if (G.note > 0 && (G.note -= dt) <= 0) $('say').textContent = ''; }
  if (playing && (t += dt) >= R.long) (t = R.long), setPlay(false);
  idle = playing ? 0 : idle + dt;
  const q = mine ? G.t : playing || calm ? t : t + (mode === 'orbit' ? idle : 0);
  pushers.forEach(({ o, k, puff }, i) => { const { frost, out } = J.push(i, q), l = o.far * out; (k.scale.z = 0.25 + l), (k.position.z = l / 2), (puff.visible = frost); });
  lift.position.y = J.lift(q);
  // the machine, going: only while anybody can see it
  const now6 = mine ? G.sec : J.where(R, t).s.sec;
  if (mode === 'orbit' || (now6 > 4 && now6 < 8)) {
    const d = (slabs.d ??= new T3.Object3D());
    for (const { o, list, away } of slabs) { list.forEach((b, i) => { const w = b.move && Math.sin(q * b.rate + b.at), s = b.move ? Math.sign(w) * Math.min(1, Math.abs(w) * 1.7) * b.move : 0, deep = b.how ? b.deep * (1 + 0.8 * s) : b.deep; d.position.set(b.x, away - deep / 2 + 0.06, b.z + (b.how ? 0 : 1.6 * s)), d.scale.set(b.h, deep, b.l), d.updateMatrix(), o.setMatrixAt(i, d.matrix); }), (o.instanceMatrix.needsUpdate = true); }
    for (const { o, k, amber, rams } of flaps) {
      const a = J.flapped(o, q), p = (((q - o.late) % o.every) + o.every) % o.every, soon = p > o.stay - 0.9 && p < o.stay, level = 1 - a / (Math.PI / 4);
      k.rotation.x = a + (soon ? 0.012 * Math.sin(q * 70) : 0), (amber.opacity = level * (soon ? 0.35 + 0.65 * Math.abs(Math.sin(q * 12)) : 1)); // (it shudders and blinks, before it goes)
      const from = V(0, -Math.SQRT1_2 * o.long * 0.55 - 0.2, Math.SQRT1_2 * o.long * 0.55), to = V(0, -Math.sin(a) * o.long * 0.75 - 0.3, Math.cos(a) * o.long * 0.75);
      for (const m of rams) { const x = m.position.x, l = from.distanceTo(to); m.position.lerpVectors(from, to, 0.5).x = x, (m.scale.y = Math.max(0.05, l)), m.quaternion.setFromUnitVectors(V(0, 1, 0), to.clone().sub(from).normalize()); }
    }
    J.GATE.filter((o) => o.beam).forEach((o, i) => (beams[i].position.x = 6.4 - 14 * J.lifted(o, q)));
  }
  J.TILT.forEach((o, i) => plates[i] && (plates[i].rotation.x = J.tip(o, q)));
  for (const { o, h, up, low: down } of gates) { const k = J.lifted(o, q); up.position.y = o.y0 + k * (o.jaws ? h * 0.42 : h * 0.96); if (down) down.position.y = o.y0 - k * h * 0.56; }
  J.BLAST.forEach((o, i) => { const { warn, bang } = J.blast(o, q), b = blasts[i]; (b.visible = warn > 0 || bang > 0), b.scale.setScalar(bang > 0 ? 1 + 2.4 * (1 - bang) : 0.15 + 0.5 * warn), (b.material.opacity = bang > 0 ? bang : 0.35 + 0.5 * warn * Math.abs(Math.sin(q * 14))); });
  rings.forEach((o, i) => o.material.color.setHSL(0.5 + 0.02 * Math.sin(q + i), 0.6, 0.36 + 0.1 * Math.sin(q * 2 + i * 1.7)));
  if (mine && G.den > 0) den.forEach((o, i) => { const k = 1 + 4 * (G.den / 2.6); o.position.set(J.DEN[0] + k * Math.cos(i * 0.7), J.DEN[1], J.DEN[2] + k * Math.sin(i * 0.7)); });
  goal.rotation.y = now / 1500;
  const { p, s } = J.where(R, t);
  const inside = mode !== 'orbit', here = mine ? G.sec : s.sec;
  slide.position.y = (DOOR.y0 + DOOR.y1) / 2 + (waiting(mine ? G.room : t - room0) ? 3.3 : 0);
  (speck.visible = !inside || here === 10);
  // they shoot, once you're near enough
  const mark = mine ? G.me.p : p, gun = J.GUN[1];
  if (inside && here === 7 && gun[2] - mark[2] < 62 && (shot -= dt) < 0) { shot = 0.9; const o = bolts.find((b) => b.userData.t <= 0), g = J.GUN[Math.floor(Math.random() * 3)]; if (o) o.position.set(g[0], g[1] + 1.9, g[2]), o.userData.v.set(mark[0] - g[0], mark[1] + 1 - g[1] - 1.9, mark[2] - g[2]).setLength(19), (o.userData.t = 4); }
  for (const o of bolts) { const u = o.userData; if (u.t > 0) { (u.t -= dt), o.position.addScaledVector(u.v, dt); if (mine && G.out <= 0 && o.position.distanceTo(V(mark[0], mark[1] + 0.9, mark[2])) < 0.95) (u.t = 0), (G.me.v[0] += u.v.x * 0.35), (G.me.v[2] += u.v.z * 0.35), (G.me.on = false), say('Hit', 0.7); } if (u.t <= 0) o.position.y = -999; }
  man.visible = !mine && mode !== 'eyes', (line.visible = mode === 'orbit'), signs.forEach((o) => (o.visible = mode === 'orbit'));
  if (!mine) {
    man.position.set(...p);
    const next = s.look ?? J.where(R, Math.min(R.long, t + 0.35)).p, [dx, dy, dz] = next.map((v, i) => v - p[i]);
    if (Math.hypot(dx, dz) > 0.05) { const [y, u] = [Math.atan2(dx, dz), s.look ? Math.atan2(dy - 0.9, Math.hypot(dx, dz)) : s.kind === 'jump' ? -0.35 : -0.12], k = 1 - Math.exp(-dt * 6); (yaw += Math.atan2(Math.sin(y - yaw), Math.cos(y - yaw)) * k), (pitch += (Math.max(-1.1, u) - pitch) * k); }
    man.rotation.y = yaw;
    const u = t - s.t0; flames.forEach((o) => ((o.visible = Boolean(s.push) && u > 0.66 && u < 1 + (s.float ?? 0)), (o.scale.y = 0.8 + 0.3 * Math.sin(now / 30))));
  }
  const at = V(...p);
  if (mine) {
    const m = G.me, jet = m.floating || m.lit > 0 ? 0.012 : 0;
    cam.position.set(m.p[0], m.p[1] + 1.6 + jet * Math.sin(now / 17), m.p[2]);
    cam.rotation.set(G.pitch, G.yaw, 0, 'YXZ');
    $('clock').replaceChildren(document.createTextNode(clock(G.t)), el('small', `${G.falls} ${G.falls === 1 ? 'fall' : 'falls'}`), el('small', `${G.sec}. ${TEXT[G.sec][0]}`));
    $('jets').firstElementChild.style.width = (m.on ? 100 : m.pushed ? (100 * Math.max(0, m.fuel)) / J.P.fuel : 100) + '%';
  } else if (mode === 'eyes') cam.position.copy(at).y += 1.6, cam.lookAt(at.x + Math.sin(yaw) * Math.cos(pitch), at.y + 1.6 + Math.sin(pitch), at.z + Math.cos(yaw) * Math.cos(pitch));
  else if (mode === 'follow') { const to = V(at.x - Math.sin(yaw) * 7, at.y + 3.6, at.z - Math.cos(yaw) * 7); cam.position.lerp(to, cam.position.distanceTo(to) > 30 ? 1 : 1 - Math.exp(-dt * 5)), cam.lookAt(at.x, at.y + 1.2, at.z); }
  else {
    if (fly) { fly.k = Math.min(1, fly.k + dt / 1.1); const e = fly.k * fly.k * (3 - 2 * fly.k); cam.position.lerpVectors(fly.p0, fly.p, e), orbit.target.lerpVectors(fly.t0, fly.to, e); if (fly.k === 1) fly = null; }
    else if (playing) { const d = at.clone().sub(orbit.target).multiplyScalar(1 - Math.exp(-dt * 2)); orbit.target.add(d), cam.position.add(d); }
    orbit.update();
  }
  const fov = mine || mode === 'eyes' ? (cam.aspect < 1 ? 88 : 75) : 50; if (cam.fov !== fov) (cam.fov = fov), cam.updateProjectionMatrix();
  // the light
  const [c, far, up, day] = inside ? AIR[here] : [SEA, 9000, 2.1, 2], k = inside && !snap ? 1 - Math.exp(-dt * 2.5) : 1;
  snap = false;
  air[0].lerp(c, k), (air[1] += (far - air[1]) * k), (air[2] += (up - air[2]) * k);
  scene.background.copy(air[0]), scene.fog.color.copy(air[0]), (scene.fog.far = air[1]), (scene.fog.near = inside ? (far > 1000 ? 300 : 4) : 5000), (sky.intensity = air[2]), sky.groundColor.set(inside && here !== 9 ? '#3f86e8' : '#5b8fe0'), (air[3] += (day - air[3]) * k), (sun.intensity = air[3]);
  SKY.visible = inside && here !== 9, SKY.userData.stars.position.copy(cam.position), SKY.userData.sun.position.set(cam.position.x - 2100, cam.position.y + 2300, cam.position.z + 2600), (SKY.userData.earth.rotation.y = now / 400000);
  lamp.intensity = inside && here !== 9 ? (here === 6 ? 13 : 6) : 0;
  if (inside) { const f = V(0, 0, -1).applyQuaternion(cam.quaternion); if (mode === 'follow') lamp.position.copy(at).y += 1.7, lamp.target.position.set(at.x + Math.sin(yaw) * 9, at.y + 0.4, at.z + Math.cos(yaw) * 9); else lamp.position.copy(cam.position), lamp.target.position.copy(cam.position).addScaledVector(f, 10); }
  const mid = mode === 'orbit' ? orbit.target : cam.position; sun.target.position.copy(mid), sun.position.copy(mid).add(V(-50, 95, 62));
  if (playing && s.sec !== sec) show(s.sec, false);
  $('seek').value = Math.round((1000 * t) / R.long);
  $('now').textContent = mode === 'orbit' ? 'Drag to turn it, pinch or scroll to zoom.' : `${s.sec}. ${TEXT[s.sec][0]}`;
  for (const o of small) o.visible = !inside || o.position.distanceTo(cam.position) < (here === 6 ? 95 : Math.min(air[1], 230)) + 15;
  renderer.render(scene, cam);
  requestAnimationFrame(frame);
}
dress();
plan(), lights();
const room0 = R.segs.find((o) => o.sec === 11 && inRoom(o.pos(1, o.t1))).t0;
new ResizeObserver(size).observe($('view')), size();
{ const [p, to] = view(0); cam.position.copy(p), orbit.target.copy(to); }
show(0, false);
$('load').remove();
window.__jumps = { calls: () => renderer.info.render.calls, G, keys, begin, end, set: (o) => { if (o.sec !== undefined) show(o.sec), fly && (cam.position.copy(fly.p), orbit.target.copy(fly.to), (fly = null)); if (o.t !== undefined) t = o.t; if (o.mode) setMode(o.mode); if (o.begin !== undefined) begin(o.begin); }, get R() { return R; } };
requestAnimationFrame(frame);
}
