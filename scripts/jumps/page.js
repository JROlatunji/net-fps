// Level 3's jumps, drawn (index.html). What's where, and what moves when: model.js
{
const T3 = THREE, $ = (id) => document.getElementById(id);
const V = (x, y, z) => new T3.Vector3(x, y, z);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const renderer = new T3.WebGLRenderer({ canvas: $('c'), antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
const scene = new T3.Scene(), SEA = new T3.Color('#1d5fc4');
scene.background = SEA.clone();
const cam = new T3.PerspectiveCamera(50, 1, 0.1, 900);
const orbit = new T3.OrbitControls(cam, $('c'));
orbit.enableDamping = true, (orbit.maxDistance = 330), (orbit.minDistance = 4);
const sky = new T3.HemisphereLight('#ffffff', '#5b8fe0', 2.1), sun = new T3.DirectionalLight('#ffffff', 2);
sun.castShadow = true, sun.shadow.mapSize.set(2048, 2048), (sun.shadow.bias = -0.0008), (sun.shadow.normalBias = 0.08);
Object.assign(sun.shadow.camera, { left: -45, right: 45, top: 45, bottom: -45, far: 160 });
scene.add(sky, sun, sun.target);
const mat = (color, o = {}) => new T3.MeshLambertMaterial({ color, ...o });
const M = {
  deck: mat('#f4f6fa'), low: mat('#c6d2e6'), lure: mat('#ffffff', { emissive: '#6f7683' }), shut: mat('#e0564a'), dark: mat('#33415f'), dim: mat('#a9b5cc'), crate: mat('#7e8fb3'), hull: mat('#dbe3f0'),
  glass: mat('#ffffff', { transparent: true, opacity: 0.16, depthWrite: false }), rail: mat('#ffd21f', { emissive: '#7a6000' }), rad: mat('#ff9f7a'), arm: mat('#e9edf4'), sail: mat('#f0b23a', { side: T3.DoubleSide }), ice: mat('#a8dcf5'), clear: mat('#0d3478'), cult: new T3.MeshBasicMaterial({ color: '#050608' }), cake: mat('#ff6fa8', { emissive: '#7a1f45' }),
};
const add = (g, m, x = 0, y = 0, z = 0, to = scene) => { const o = new T3.Mesh(g, m); o.position.set(x, y, z), (o.castShadow = o.receiveShadow = m !== M.glass), to.add(o); return o; };
const box = (w, h, d) => new T3.BoxGeometry(w, h, d);
const bar = (a, b, r, m = M.hull) => { const o = add(new T3.CylinderGeometry(r, r, a.distanceTo(b), 8), m); o.position.lerpVectors(a, b, 0.5), o.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); return o; };
for (const [x0, x1, y0, y1, z0, z1, m] of J.BOXES) add(box(x1 - x0, y1 - y0, z1 - z0), M[m], (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
// the station it's all bolted to
const tube = (r, a, b) => bar(a, b, r);
const hull = add(new T3.CylinderGeometry(9, 9, 78, 40).rotateX(Math.PI / 2), M.hull, 0, -9.06, -23);
add(box(4.6, 3.3, 9), M.hull, 0, 1.6, 5);
for (const [x, z] of [[-7, -53], [6, -53], [-7, -62], [6, -62]]) bar(V(x, 13.6, z), V(x * 0.8, -3, z + (z < -61 ? 3 : 0)), 0.35);
for (let z = -26; z > -42; z -= 5) bar(V(-13, -10, z), V(-8, -12.5, z), 0.14);
bar(V(-15.6, 4.4, -44.6), V(-6, -2, -44.6), 0.16);
add(box(5, 1.6, 2.4), M.hull, -10.5, -2.6, -60);
tube(5, V(-6, 15, -97), V(-6, -12, -97));
for (const x of [-24, -103]) bar(V(x, x < -50 ? 26 : 12.6, -112), V(x, -14, -106), 0.5);
bar(V(-20, 12, -106.5), V(-106, 29, -106.5), 0.7);
// sail posts, the way under
J.SAILS.forEach((s) => bar(V(s.x, s.y - 0.2, -106.5), V(s.x, s.y - 0.2, -109), 0.3));
const ramp = add(box(Math.hypot(71, 16.2), 0.4, 5), M.low, -63.5, 17.9, -124); ramp.rotation.z = -Math.atan2(16.2, 71);
const roof = add(box(Math.hypot(71, 16.2), 0.15, 5), M.glass, -63.5, 20.8, -124); roof.rotation.z = ramp.rotation.z;
// the cult: small and black, all facing the way the cake goes
const kneel = (x, y, z, s = 1) => { const g = new T3.Group(); add(new T3.ConeGeometry(0.42, 1.1, 6), M.cult, 0, 0.55, 0, g), add(new T3.IcosahedronGeometry(0.2, 0), M.cult, 0, 1.2, 0.05, g); g.position.set(x, y, z), g.scale.setScalar(s), scene.add(g); };
for (let i = 0; i < 14; i++) { const k = i / 14, x = -33 - 62 * k; kneel(x, 10 + (16.2 * (-28 - x)) / 71 + 0.2, -124 + 1.5 * Math.sin(i * 4)); }
for (const [x, z] of [[5, -12], [3.8, -18], [4.6, -25], [2, -31], [4, -38], [1, -45]]) kneel(x, -9 + Math.sqrt(81 - x * x), z);
for (const [x, y, z] of J.RAILS) { const g = new T3.Group(); for (const e of [-0.6, 0.6]) add(box(0.09, 0.95, 0.09), M.rail, e, 0.48, 0, g); add(box(1.4, 0.11, 0.11), M.rail, 0, 0.98, 0, g); g.position.set(x, y, z), scene.add(g); }
const slices = J.SLICES.map(([, x, y, z]) => { const o = add(new T3.CylinderGeometry(0.55, 0.55, 0.4, 3, 1, false, 0, 0.9), M.cake, x, y + 0.5, z); return o; });
// what moves
const rads = J.RADS.map(([z, y, far]) => { const o = add(box(1, 2.2, 2.4), M.rad, 0, y + 1.15, z); o.userData = { far, wall: y > -8 ? -8.4 : -9, puff: add(new T3.SphereGeometry(0.7, 8, 6), mat('#ffffff', { transparent: true, opacity: 0.75 }), -9.2, y + 1.2, z) }; return o; });
const arm = add(box(0.8, 0.8, J.ARM.long).translate(0, 0, J.ARM.long / 2), M.arm, J.ARM.x, J.ARM.y, J.ARM.z), palm = add(box(3.4, 0.4, 3.4), M.rad, 0, 0, 0);
const sails = J.SAILS.map((s) => { const g = new T3.Group(); add(box(s.w, 0.3, s.d), M.sail, 0, 0, 0, g); for (let i = -1; i < 2; i++) add(box(0.08, 0.34, s.d), M.clear, i * 1.5, 0, 0, g); g.position.set(s.x, s.y - 0.15, s.z), scene.add(g); return g; });
const watchers = J.WATCH.map((w, i) => { const g = new T3.Group(); add(new T3.IcosahedronGeometry(0.8, 1), M.cult, 0, 0, 0, g); for (let k = 0; k < 8; k++) { const f = add(box(0.16, 1.3, 0.16).translate(0, 1.2, 0), M.cult, 0, 0, 0, g); f.rotation.z = (k * Math.PI) / 4; } add(new T3.SphereGeometry(0.3, 8, 8), new T3.MeshBasicMaterial({ color: '#ffffff' }), 0, 0, 0.75, g); const cone = add(new T3.ConeGeometry(1.6, 10.5, 20, 1, true).rotateX(-Math.PI / 2).translate(0, 0, 5.4), new T3.MeshBasicMaterial({ color: '#e8f7ff', transparent: true, opacity: 0.3, side: T3.DoubleSide, depthWrite: false }), 0, 0, 0, g); cone.castShadow = false; scene.add(g); return g; });
const lamp = add(new T3.SphereGeometry(0.35, 12, 8), new T3.MeshBasicMaterial({ color: '#ffffff' }), -22.4, 15.4, -110.6);
bar(V(-22.4, 13, -110.6), V(-22.4, 15.2, -110.6), 0.06);
// the hatches
add(box(19.5, 9, 0.5), M.hull, -1.25, 16.2, -72.15);
const hatches = J.HATCH.map((h) => { add(box(2.4, 0.2, 1.7), M.deck, h.x, h.lip - 0.1, -71.2); add(new T3.TorusGeometry(h.r, 0.13, 8, 24), M.arm, h.x, h.lip + 0.95, -71.85); return add(new T3.CircleGeometry(h.r, 24), M.ice, h.x, h.lip + 0.95, -71.86); });
// whoever's running it
const man = new T3.Group();
add(new T3.CapsuleGeometry(0.3, 0.75, 4, 10), mat('#e23b2e'), 0, 0.72, 0, man), add(new T3.SphereGeometry(0.3, 14, 10), mat('#ffffff'), 0, 1.5, 0, man), add(box(0.4, 0.55, 0.22), mat('#ffffff'), 0, 0.95, -0.34, man), add(box(0.3, 0.18, 0.2), M.clear, 0, 1.52, 0.18, man);
const flame = add(new T3.ConeGeometry(0.2, 0.8, 8).rotateX(Math.PI), new T3.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.85 }), 0, 0.2, -0.36, man);
scene.add(man);
// a number on each of the six
const signs = [[0, 12, 6], [-17, 2, -21], [-21, 9, -51], [-1, 25, -66], [9, 23, -110], [-64, 29, -114]].map(([x, y, z], i) => {
  const c = Object.assign(document.createElement('canvas'), { width: 128, height: 128 }), g = c.getContext('2d');
  g.fillStyle = '#fff', g.beginPath(), g.arc(64, 64, 60, 0, 7), g.fill(), (g.fillStyle = '#0b1f44'), (g.font = '700 84px system-ui,sans-serif'), (g.textAlign = 'center'), (g.textBaseline = 'middle'), g.fillText(i + 1, 64, 69);
  const o = new T3.Sprite(new T3.SpriteMaterial({ map: new T3.CanvasTexture(c), sizeAttenuation: false, depthTest: false }));
  o.material.map.colorSpace = T3.SRGBColorSpace, o.position.set(x, y, z), o.scale.setScalar(0.052), scene.add(o);
  return o;
});

const TEXT = [
  ['The whole route', 'From the airlock at one end to the door of the first fight at the other. The yellow line is the way on, and the black shapes are the cult.', [['Jumping', 'You go up 2 m and stay up 1.3 seconds. Press jump again in the air for the puff: 3.1 m and 2 seconds. Every gap here can be done at walking pace.'], ['Falling', 'You’re back at the last yellow handrail in two seconds, and it doesn’t cost you any health.'], ['How long it takes', '']]],
  ['The way out', 'One gap to practise on, with a floor under it. Then a hole in the floor, and you’re outside.', [['It looks like', 'Along the lit-up boxes to the right. They go nowhere.'], ['The way on', 'Left, round the curve of the hull. You can’t see where you’ll land until you’re right at the edge.']]],
  ['The radiators', 'A narrow ledge, and panels that shoot out of the wall and shove you off. Each puffs frost a second before it goes.', [['It looks like', 'Straight on. That’s a dead end.'], ['The way on', 'Past three, then down to the left: there’s a second ledge underneath.'], ['Then', 'The last two go together, so you cross between them.']]],
  ['The arm', 'A robot arm 17 m long with a platform on its hand, down and up again every 12 seconds.', [['The way on', 'Ride it to the top, and step off on to the ledge tucked in beside you.'], ['For the brave', 'Get off halfway, on to the beam, for a slice of cake.']]],
  ['The hatches', 'Eight round hatches. One’s clear and lets you through. The other seven are iced over, and blow you back out into space.', [['The way on', 'You’ve got to be close to see which, and it’s a different one every game. So everybody takes one, and shouts.']]],
  ['The dark side', 'Night. In the game it’s black but for your own lamp; it’s only dim here so you can see it.', [['The way on', 'Keep the wall on your left all the way round, then a long jump to one small light.'], ['The Watchers', 'Two of them, each with a beam. Hide behind the crates till they’ve gone by.']]],
  ['The solar arrays', 'Two ways to one door. The Sun’s up, and everything’s gold.', [['Over', 'Up from sail to sail. Each lies flat for 6 seconds, then turns over.'], ['Under', 'A run up through the dark, with Kneelers that never stop coming. No jumps.']]],
];
// where to look from: [camera, looking at]
const VIEW = [[[46, 62, 58], [-38, 2, -58]], [[-26, 19, 27], [-1, 0, -1]], [[-37, 6, -9], [-10, -7.5, -25]], [[-44, 13, -35], [-11, 3, -53]], [[4, 24, -45], [-1, 15.5, -71]], [[29, 33, -131], [-3, 13, -101]], [[-42, 49, -72], [-64, 17, -117]]];
let [mode, sec, t, playing, hatch, under] = ['orbit', 0, 0, false, Math.floor(Math.random() * 8), false];
let R, line, fly = null;
const yellow = new T3.MeshBasicMaterial({ color: '#ffd21f' });
function plan() {
  R = J.run({ hatch, under });
  hatches.forEach((o, i) => (o.material = i === hatch ? M.clear : M.ice));
  if (line) scene.remove(line), line.traverse((o) => o.geometry?.dispose());
  line = new T3.Group();
  {
    const o = R;
    const pts = [];
    for (let q = 0; q < o.long; q += 0.12) { const p = V(...J.where(o, q).p).add(V(0, 0.25, 0)); if (!pts.length || pts.at(-1).distanceTo(p) > 0.25) pts.push(p); }
    line.add(new T3.Mesh(new T3.TubeGeometry(new T3.CatmullRomCurve3(pts), pts.length * 2, 0.09, 5), yellow));
  }
  scene.add(line);
}
const press = (id, on) => $(id).setAttribute('aria-pressed', on);
function setMode(m) {
  if (m !== 'orbit' && mode === 'orbit') fly = null;
  if (m === 'orbit' && mode !== 'orbit') { const p = J.where(R, t).p; cam.position.set(p[0] - 12, p[1] + 12, p[2] + 16), orbit.target.set(...p); }
  mode = m, (orbit.enabled = m === 'orbit');
  for (const k of ['orbit', 'follow', 'eyes']) press(k, k === m);
}
const fmt = (n) => Number(n.toFixed(1)) + ' m';
const el = (tag, text, cls) => { const o = document.createElement(tag); if (text) o.textContent = text; if (cls) o.className = cls; return o; };
function show(n, move = true) {
  sec = n;
  [...$('tabs').children].forEach((b, i) => b.setAttribute('aria-pressed', i === n));
  const [name, what, more] = TEXT[n];
  const dl = el('dl');
  for (const [a, b] of more) dl.append(el('dt', a), el('dd', a === 'How long it takes' ? `${Math.round(R.long)} seconds for somebody who knows the way and never falls. First time, with friends, a lot longer: the plan is six minutes.` : b));
  const s = J.SLICES.find((q) => q[0] === n);
  if (s) dl.append(el('dt', 'The slice of cake'), el('dd', s[4] + '.'));
  $('text').replaceChildren(el('h2', name), el('p', what), dl);
  $('gaps').replaceChildren(...(n ? R.jumps.filter((j) => j.sec === n) : [...R.jumps].sort((a, b) => b.gap - a.gap).slice(0, 4)).map((j) => {
    const li = el('li'), row = el('div', '', 'gap'), b = el('div', '', 'bar'), i = el('i');
    row.append(el('span', j.name), el('b', fmt(j.gap))), (i.style.width = Math.round((100 * j.needs) / j.reach) + '%'), b.append(i);
    li.append(row, b, el('small', `${j.dy > 0.1 ? fmt(j.dy) + ' up. ' : j.dy < -0.1 ? fmt(-j.dy) + ' down. ' : ''}${j.puff ? 'Needs the puff. ' : 'No puff needed. '}Takes ${Math.round((100 * j.needs) / j.reach)}% of the furthest you can get.`));
    return li;
  }));
  const pick = [];
  if (n === 4) { const b = el('button', 'A different hatch'); b.onclick = () => { hatch = (hatch + 1 + Math.floor(Math.random() * 7)) % 8; plan(); show(4, false); if (t > R.starts[3]) t = R.starts[3]; }; pick.push(b); }
  if (n === 6) for (const [a, u] of [['Over', false], ['Under', true]]) { const b = el('button', a); b.setAttribute('aria-pressed', under === u); b.onclick = () => { under = u; plan(); t = R.starts[5]; show(6, false); }; pick.push(b); }
  $('pick').replaceChildren(...pick);
  if (move) {
    t = n ? R.starts[n - 1] + 0.01 : 0;
    const [p, to] = VIEW[n].map((v) => V(...v));
    // (further back, on something tall and thin)
    p.sub(to).multiplyScalar(Math.max(1, 1.25 / Math.max(0.55, cam.aspect))).add(to);
    if (mode === 'orbit') fly = calm ? null : { k: 0, p0: cam.position.clone(), t0: orbit.target.clone(), p, to }, calm && (cam.position.copy(p), orbit.target.copy(to));
  }
}
TEXT.forEach((x, i) => { const b = el('button', i ? String(i) : 'All'); b.setAttribute('aria-label', x[0]); b.onclick = () => show(i); $('tabs').append(b); });
for (const m of ['orbit', 'follow', 'eyes']) $(m).onclick = () => setMode(m);
const setPlay = (v) => ((playing = v), ($('play').textContent = v ? 'Pause' : 'Play'));
$('play').onclick = () => { if (!playing && t >= R.long - 0.1) t = 0; setPlay(!playing); };
$('seek').oninput = (e) => { t = (e.target.value / 1000) * R.long; };
orbit.addEventListener('start', () => (fly = null));
addEventListener('keydown', (e) => { if (e.target.tagName === 'INPUT' || e.target.tagName === 'BUTTON') return; if (e.code === 'Space') $('play').click(), e.preventDefault(); if (/^[0-6]$/.test(e.key)) show(Number(e.key)); });

const size = () => { const { clientWidth: w, clientHeight: h } = $('view'); renderer.setSize(w, h, false), (cam.aspect = w / h), cam.updateProjectionMatrix(); };
let [yaw, pitch, was, idle, dim] = [Math.PI, 0, performance.now(), 0, 0];
const NIGHT = new T3.Color('#0b1c40');
function step(now) {
  const dt = Math.min(0.05, (now - was) / 1000);
  was = now;
  if (playing && (t += dt) >= R.long) (t = R.long), setPlay(false);
  idle += dt;
  // (paused, the station carries on: only whoever's running has stopped)
  const clock = playing || mode !== 'orbit' ? t : calm ? t : t + (idle % 36);
  if (playing) idle = 0;
  rads.forEach((o, i) => { const { frost, out } = J.radiator(i, clock), { far, wall, puff } = o.userData; const l = 0.25 + (wall - far) * out; o.scale.x = l, (o.position.x = wall - l / 2), (puff.visible = frost); });
  const h = J.hand(clock); arm.rotation.x = -h.a, palm.position.set(h.x, h.y - 0.2, h.z);
  sails.forEach((g, i) => (g.rotation.z = J.sail(i, clock).a));
  watchers.forEach((g, i) => { const w = J.watcher(i, clock); g.position.set(w.x, w.y, w.z); g.lookAt(i ? V(w.x, 14, -113.4) : V(4.9, 14, w.z)); });
  slices.forEach((o) => (o.rotation.y = now / 900));
  const { p, s } = J.where(R, t);
  man.position.set(...p);
  // which way they're going, or looking
  const next = s.look ?? J.where(R, Math.min(R.long, t + 0.35)).p;
  const [dx, dy, dz] = next.map((v, i) => v - p[i]);
  if (Math.hypot(dx, dz) > 0.05) {
    const [y, u] = [Math.atan2(dx, dz), s.look ? Math.atan2(dy - 0.9, Math.hypot(dx, dz)) : s.kind === 'jump' ? -0.32 : -0.12];
    const k = 1 - Math.exp(-dt * 6);
    yaw += Math.atan2(Math.sin(y - yaw), Math.cos(y - yaw)) * k, (pitch += (Math.max(-1.1, u) - pitch) * k);
  }
  man.rotation.y = yaw;
  const u = (t - s.t0) * 1; flame.visible = Boolean(s.puff) && u > 0.66 && u < 1.05;
  signs.forEach((o) => (o.visible = mode === 'orbit'));
  man.visible = mode !== 'eyes', (line.visible = mode !== 'eyes');
  const at = V(...p);
  if (mode === 'eyes') cam.position.copy(at).y += 1.6, cam.lookAt(at.x + Math.sin(yaw) * Math.cos(pitch), at.y + 1.6 + Math.sin(pitch), at.z + Math.cos(yaw) * Math.cos(pitch));
  else if (mode === 'follow') { const to = V(at.x - Math.sin(yaw) * 7, at.y + 4.4, at.z - Math.cos(yaw) * 7); cam.position.lerp(to, cam.position.distanceTo(to) > 30 ? 1 : 1 - Math.exp(-dt * 4)), cam.lookAt(at.x, at.y + 1.2, at.z); }
  else {
    if (fly) { fly.k = Math.min(1, fly.k + dt / 1.1); const e = fly.k * fly.k * (3 - 2 * fly.k); cam.position.lerpVectors(fly.p0, fly.p, e), orbit.target.lerpVectors(fly.t0, fly.to, e); if (fly.k === 1) fly = null; }
    else if (playing) { const d = at.clone().sub(orbit.target).multiplyScalar(1 - Math.exp(-dt * 2)); orbit.target.add(d), cam.position.add(d); }
    orbit.update();
  }
  const fov = mode === 'eyes' ? 75 : 50; if (cam.fov !== fov) (cam.fov = fov), cam.updateProjectionMatrix();
  // (night, on the dark side)
  dim += ((mode !== 'orbit' && s.sec === 5 ? 1 : 0) - dim) * (1 - Math.exp(-dt * 3));
  scene.background.copy(SEA).lerp(NIGHT, dim), (sky.intensity = 2.1 - 1.55 * dim), (sun.intensity = 2 - 1.8 * dim);
  const mid = mode === 'orbit' ? orbit.target : at; sun.target.position.copy(mid), sun.position.copy(mid).add(V(-34, 62, 40));
  if (playing && s.sec !== sec) show(s.sec, false);
  $('seek').value = Math.round((1000 * t) / R.long);
  $('now').textContent = mode === 'orbit' && !playing ? 'Drag to turn it, scroll or pinch to go in, two fingers or right-drag to move along.' : `${s.sec}. ${TEXT[s.sec][0]}`;
  renderer.render(scene, cam);
  requestAnimationFrame(step);
}
plan();
new ResizeObserver(size).observe($('view')); size();
{ const [p, to] = VIEW[0].map((v) => V(...v)); p.sub(to).multiplyScalar(Math.max(1, 1.25 / Math.max(0.55, cam.aspect))).add(to); cam.position.copy(p), orbit.target.copy(to); }
show(0, false);
$('load').remove();
window.__jumps = { set: (o) => { if (o.sec !== undefined) show(o.sec), (fly && (cam.position.copy(fly.p), orbit.target.copy(fly.to), (fly = null))); if (o.t !== undefined) t = o.t; if (o.mode) setMode(o.mode); }, get R() { return R; } };
requestAnimationFrame(step);
}
