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
const cam = new T3.PerspectiveCamera(50, 1, 0.08, 1500);
const orbit = new T3.OrbitControls(cam, $('c'));
orbit.enableDamping = true, (orbit.maxDistance = 620), (orbit.minDistance = 4);
const sky = new T3.HemisphereLight('#ffffff', '#5b8fe0', 2.1), sun = new T3.DirectionalLight('#ffffff', 2);
sun.castShadow = true, sun.shadow.mapSize.set(2048, 2048), (sun.shadow.bias = -0.001), (sun.shadow.normalBias = 0.1);
Object.assign(sun.shadow.camera, { left: -70, right: 70, top: 70, bottom: -70, far: 230 });
const lamp = new T3.SpotLight('#dceaff', 0, 46, 0.62, 0.7, 1.1);
scene.add(sky, sun, sun.target, lamp, lamp.target);
const mat = (color, o = {}) => new T3.MeshLambertMaterial({ color, ...o });
const glow = (color) => new T3.MeshBasicMaterial({ color, fog: false });
const M = {
  deck: mat('#eef2f8'), floor: mat('#c9d4e6'), lip: mat('#eef2f8'), ledge: mat('#eef2f8'), lure: mat('#ffffff', { emissive: '#8f949c' }), post: mat('#a9b5cc'), grass: mat('#5fa858'), bed: mat('#2f7a3c'),
  wall: mat('#d5e2f7'), tank: mat('#c3d0e6'), glass: mat('#ffffff', { transparent: true, opacity: 0.13, depthWrite: false }), rail: mat('#ffd21f', { emissive: '#a88200' }), rad: mat('#ff9f7a'), sail: mat('#f0b23a', { side: T3.DoubleSide }), dark: mat('#0d3478'),
  ice: mat('#a8dcf5', { emissive: '#1c4658' }), clear: mat('#0a2348'), cult: new T3.MeshBasicMaterial({ color: '#040507' }), cake: mat('#ff6fa8', { emissive: '#7a1f45' }), blue: glow('#38c8ff'), white: glow('#fff6df'),
};
const add = (g, m, x = 0, y = 0, z = 0, to = scene) => { const o = new T3.Mesh(g, m); o.position.set(x, y, z), (o.castShadow = o.receiveShadow = m !== M.glass && m !== M.wall && !m.isMeshBasicMaterial), to.add(o); return o; };
const cube = (w, h, d) => new T3.BoxGeometry(w, h, d);
const bar = (a, b, r, m = M.post) => { const o = add(new T3.CylinderGeometry(r, r, a.distanceTo(b), 8), m); o.position.lerpVectors(a, b, 0.5), o.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); return o; };
const edges = (w, d, m, to, y = 0) => { for (const [a, b, x, z] of [[w, 0.09, 0, d / 2], [w, 0.09, 0, -d / 2], [0.09, d, w / 2, 0], [0.09, d, -w / 2, 0]]) add(cube(a, 0.09, b), m, x, y - 0.04, z, to); };
const hidden = [];
for (const b of J.B) {
  const o = add(cube(b.x1 - b.x0, b.y1 - b.y0, b.z1 - b.z0), M[b.m], (b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, (b.z0 + b.z1) / 2);
  if (b.m === 'wall') hidden.push(o);
  // the cult's light, round everything that's the way on; and an ordinary lamp's, round what isn't
  if (['deck', 'lip', 'ledge', 'lure'].includes(b.m)) { const g = new T3.Group(); g.position.set(o.position.x, b.y1, o.position.z), scene.add(g), edges(b.x1 - b.x0, b.z1 - b.z0, b.m === 'lure' ? M.white : M.blue, g); }
}
const K = J.TANK;
add(new T3.CylinderGeometry(K.r, K.r, K.y1 - K.y0, 56), M.tank, K.x, (K.y0 + K.y1) / 2, K.z);
for (const [x, y, z] of J.RAILS) { const g = new T3.Group(); for (const e of [-0.5, 0.5]) add(cube(0.09, 0.95, 0.09), M.rail, e, 0.48, 0, g); add(cube(1.2, 0.11, 0.11), M.rail, 0, 0.98, 0, g); g.position.set(x, y, z), scene.add(g); }
const slices = J.SLICES.map(([, x, y, z]) => add(new T3.CylinderGeometry(0.5, 0.5, 0.4, 3, 1, false, 0, 0.9), M.cake, x, y + 0.5, z));
// the cult: kneeling, small and black, up on things you can't get to
const kneel = (x, y, z) => { const g = new T3.Group(); add(new T3.ConeGeometry(0.42, 1.1, 6), M.cult, 0, 0.55, 0, g), add(new T3.IcosahedronGeometry(0.2, 0), M.cult, 0, 1.2, 0.05, g), add(new T3.SphereGeometry(0.07, 6, 6), M.white, 0, 1.2, 0.24, g); g.position.set(x, y, z), scene.add(g); };
for (let i = 0; i < 9; i++) kneel(129.5, 26, -60 - i * 13), kneel(200 + i * 4.4, -6, -313);
for (let i = 0; i < 7; i++) kneel(K.x + 17 * Math.cos(i * 0.5), K.y1, K.z - 17 * Math.sin(i * 0.5));
// what moves
const bits = J.MOVE.map((m) => { const g = new T3.Group(); add(cube(m.w, 0.8, m.d), M.deck, 0, -0.4, 0, g), add(cube(m.w * 0.5, 2.6, m.d * 0.4), M.post, 0.6, -2, 0, g).rotation.z = 0.3, edges(m.w, m.d, M.blue, g), scene.add(g); return g; });
for (const [x, y, z] of [[62, 6.5, -62], [104, 7, -66]]) add(cube(3.4, 5, 3), M.post, x, y - 3, z).rotation.set(0.2, 0.4, 0.3);
const pushers = J.PUSH.map((o) => { const g = add(o.ball ? new T3.SphereGeometry(o.h / 2, 24, 16) : cube(1, o.h, o.w), M.rad, 0, o.y + o.h / 2 - (o.ball ? 0.2 : 0), o.z); g.userData.puff = add(new T3.SphereGeometry(o.ball ? 1.2 : 0.6, 10, 8), mat('#ffffff', { transparent: true, opacity: 0.7, emissive: '#667788' }), 127.6, o.y + o.h / 2, o.z); return g; });
const sails = J.SAILS.map((s) => { const g = new T3.Group(); add(cube(s.w, 0.3, s.d), M.sail, 0, 0, 0, g); for (let i = -1; i < 2; i++) add(cube(0.08, 0.34, s.d), M.dark, i * 1.5, 0, 0, g); edges(s.w, s.d, M.blue, g, 0.2), g.position.set(s.x, s.y - 0.15, s.z), scene.add(g), bar(V(s.x, s.y - 0.3, s.z - s.d / 2), V(s.x, s.y - 0.3, s.z - s.d / 2 - 12), 0.25); return g; });
bar(V(178, -17.6, -409), V(92, -11.6, -409), 0.7);
const eye = new T3.Group(); add(new T3.IcosahedronGeometry(1.6, 1), M.cult, 0, 0, 0, eye), add(new T3.SphereGeometry(0.6, 10, 10), M.white, 0, 0, 1.5, eye); for (let k = 0; k < 9; k++) add(cube(0.3, 2.6, 0.3).translate(0, 2.3, 0), M.cult, 0, 0, 0, eye).rotation.z = (k * 6.283) / 9;
{ const l = 46, c = add(new T3.ConeGeometry(2.4, l, 20, 1, true).rotateX(-Math.PI / 2).translate(0, 0, l / 2 + 1), new T3.MeshBasicMaterial({ color: '#cfeeff', transparent: true, opacity: 0.2, side: T3.DoubleSide, depthWrite: false, fog: false }), 0, 0, 0, eye); c.castShadow = false; } scene.add(eye);
const holes = J.HATCH.map((h) => add(cube(h.w, h.h, 0.1), M.ice, h.x, h.y + h.h / 2, -312.3));
// a light in a doorway, a long way off; and where you're going at the very end
const door = new T3.PointLight('#ffdca0', 60, 30, 1.2); door.position.set(92, -12, -390), scene.add(door);
add(cube(0.12, 2.6, 0.12), M.white, 95.6, -12.6, -391.1), add(cube(0.12, 2.6, 0.12), M.white, 95.6, -12.6, -388.9), add(cube(0.12, 0.12, 2.3), M.white, 95.6, -11.25, -390);
for (const [x, y, z, c] of [[218, -11, -346, '#d8ffd0'], [142, 9, -190, '#bfe6ff']]) { const o = new T3.PointLight(c, 40, 34, 1.1); o.position.set(x, y, z), scene.add(o); }
const goal = add(new T3.TorusGeometry(2, 0.18, 8, 30), M.white, 27.6, -9.6, -391); goal.rotation.y = Math.PI / 2;
// whoever's running it
const man = new T3.Group();
add(new T3.CapsuleGeometry(0.3, 0.75, 4, 10), mat('#e23b2e', { emissive: '#3a0c08' }), 0, 0.72, 0, man), add(new T3.SphereGeometry(0.3, 14, 10), mat('#ffffff', { emissive: '#30343c' }), 0, 1.5, 0, man), add(cube(0.4, 0.55, 0.22), mat('#ffffff'), 0, 0.95, -0.34, man), add(cube(0.3, 0.18, 0.2), M.dark, 0, 1.52, 0.18, man);
const flames = [-0.14, 0.14].map((x) => add(new T3.ConeGeometry(0.12, 0.9, 8).rotateX(Math.PI), new T3.MeshBasicMaterial({ color: '#9fe8ff', transparent: true, opacity: 0.9, fog: false }), x, 0.15, -0.36, man));
scene.add(man);
const SPOT = [[0, 16, -44], [72, 20, -58], [128, 32, -88], [128, 32, -152], [186, 10, -190], [232, -4, -240], [218, 4, -313], [218, 2, -346], [160, 4, -398], [66, 16, -391]];
const signs = SPOT.map((p, i) => { const c = Object.assign(document.createElement('canvas'), { width: 128, height: 128 }), g = c.getContext('2d'); g.fillStyle = '#fff', g.beginPath(), g.arc(64, 64, 60, 0, 7), g.fill(), (g.fillStyle = '#0b1f44'), (g.font = '700 80px system-ui,sans-serif'), (g.textAlign = 'center'), (g.textBaseline = 'middle'), g.fillText(i + 1, 64, 69); const o = new T3.Sprite(new T3.SpriteMaterial({ map: new T3.CanvasTexture(c), sizeAttenuation: false, depthTest: false, fog: false })); o.material.map.colorSpace = T3.SRGBColorSpace, o.position.set(...p), o.scale.setScalar(0.05), scene.add(o); return o; });

const TEXT = [
  ['The whole route', 'Ten sections, from the vent you crawl out of to the first fight. Big empty spaces with something tight after each one. The blue edges are the cult’s light, and they’re the way on.', [['How you jump', 'Jump. Press again in the air for a push. Keep holding it and your suit’s jets lift you, then let you down slowly for 3 seconds. The long leaps need all three.'], ['Falling', 'You’re back at the last yellow handrail. They’re further apart than before, so a fall costs you a few jumps.'], ['How long it takes', '']]],
  ['The well', 'Squeeze out through a vent into a huge black space between two hulls, and go round the inside of it.', [['It looks like', 'To the right, along the ledges with proper lights on. That’s a dead end.'], ['The way on', 'Left, from one blue edge to the next, and out through a hole in the far side wall.']]],
  ['The wreckage', 'Out into the open. What’s left of something, going slowly round and round, with nothing under it.', [['What’s hard', 'Two of the pieces drift. Jump at where they’re going to be. You go along with them once you’re on.']]],
  ['The pushers', 'A ledge a bit over a metre wide, in the dark. Panels shoot out of the wall and shove you off it.', [['The way on', 'Wait, watch for the frost a second before, and go one at a time. There are two holes in the ledge as well.'], ['The last two', 'They go together, so you cross between them.']]],
  ['The drums', 'The same wall, but leaps this time, and great round drums that slam out over each ledge.', [['What’s hard', 'You can’t stand and wait under one. Set off at the right moment, and keep going.']]],
  ['The shaft', 'A quiet corridor to get your breath back. Then a long way down, from beam to beam.', [['What’s hard', 'It’s falling, not jumping. Use the jets to stop yourself going past.']]],
  ['The masts', 'Up from the top of one mast to the next, with a Watcher’s light going up and down them.', [['The Watcher', 'If the light’s on you for a second, it throws you off. There’s a post on each mast to stand behind.'], ['What’s hard', 'Every one’s higher than the last, so you need nearly all your jets.']]],
  ['The hatches', 'Eight hatches in a wall, and a leap at any of them. One goes through. Seven are iced over, and blow you back out.', [['The way on', 'You can’t tell which till you’re close. It’s a different one every game.']]],
  ['The garden', 'A black room full of pipes, and then the station’s greenhouse. Nothing happens here. It’s the longest rest there is.', [['The way on', 'Up the steps at the far end.']]],
  ['The mist', 'Bright after all that dark. Round the outside of a tank on a thin ledge, over three turning sails, and then the biggest leap of all, at a small lit doorway.', [['The sails', 'Each lies flat for 6 seconds, then turns over.'], ['The doorway', 'Nearly as far as you can possibly go. Push at the top, and don’t let go.']]],
  ['The beams', 'Tight, high and narrow. Short jumps, on to beams just under a metre wide. Then you drop down into the first fight.', [['What’s hard', 'You’ve got used to floating, and here it’s how you overshoot.']]],
];
const VIEW = [[[-70, 215, 62], [118, -30, -190]], [[-62, 56, 26], [0, 0, -46]], [[62, 40, 14], [72, 4, -58]], [[86, 26, -58], [127, 5, -90]], [[84, 28, -112], [126, 6, -152]], [[176, 34, -124], [186, -12, -190]], [[284, 8, -190], [224, -24, -240]], [[196, 2, -262], [218, -19, -308]], [[256, 14, -322], [218, -20, -345]], [[158, 40, -322], [160, -16, -388]], [[84, 34, -352], [66, -11, -391]]];
let [mode, sec, t, playing, hatch, fly, R, line] = ['orbit', 0, 0, false, Math.floor(Math.random() * 8), null];
const path = new T3.MeshBasicMaterial({ color: '#ffd21f' });
function plan() {
  R = J.run({ hatch });
  if (line) scene.remove(line), line.geometry.dispose();
  const pts = [];
  for (let q = 0; q < R.long; q += 0.15) { const p = V(...J.where(R, q).p).add(V(0, 0.25, 0)); if (!pts.length || pts.at(-1).distanceTo(p) > 0.5) pts.push(p); }
  line = new T3.Mesh(new T3.TubeGeometry(new T3.CatmullRomCurve3(pts), pts.length * 2, 0.14, 5), path), scene.add(line);
}
const press = (id, on) => $(id).setAttribute('aria-pressed', on);
// from outside it's a model: pale, and you can see through the walls. From inside it's dark
function lights() {
  const inside = mode !== 'orbit';
  for (const o of hidden) (o.renderOrder = inside ? 0 : 2);
  Object.assign(M.wall, inside ? { transparent: false, opacity: 1, depthWrite: true } : { transparent: true, opacity: 0.1, depthWrite: false }), (M.wall.needsUpdate = true);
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
  const [name, what, more] = TEXT[n], dl = el('dl');
  for (const [a, b] of more) dl.append(el('dt', a), el('dd', a === 'How long it takes' ? `${clock(R.long)} with no falls and no looking for the way. It’s meant to be about 10 minutes for most people. That’s a guess till somebody’s played it.` : b));
  const s = J.SLICES.find((q) => q[0] === n);
  if (s) dl.append(el('dt', 'The slice of cake'), el('dd', s[4] + '.'));
  $('text').replaceChildren(el('h2', name), el('p', what), dl);
  $('gaps').replaceChildren(...(n ? R.jumps.filter((j) => j.sec === n) : [...R.jumps].sort((a, b) => b.d / b.reach - a.d / a.reach).slice(0, 5)).map((j) => {
    const li = el('li'), row = el('div', '', 'gap'), b = el('div', '', 'bar'), i = el('i'), pc = Math.round((100 * j.d) / j.reach);
    row.append(el('span', j.name), el('b', num(j.gap) + ' m')), (i.style.width = pc + '%'), b.append(i);
    li.append(row, b, el('small', `${num(j.T)} seconds in the air${j.dy > 0.4 ? `, ${num(j.dy)} m up` : j.dy < -0.4 ? `, ${num(-j.dy)} m down` : ''}. ${j.float ? 'Push and float' : j.push ? 'Needs the push' : 'Just a jump'}. ${pc}% of the furthest you can go.`));
    return li;
  }));
  const pick = [];
  if (n === 7) { const b = el('button', 'A different hatch'); b.onclick = () => { hatch = (hatch + 1 + Math.floor(Math.random() * 7)) % 8; plan(), show(7, false); }; pick.push(b); }
  $('pick').replaceChildren(...pick);
  if (move) {
    t = n ? R.starts[n - 1] + 0.01 : 0;
    const [p, to] = view(n);
    if (mode === 'orbit') (fly = { k: calm ? 0.999 : 0, p0: cam.position.clone(), t0: orbit.target.clone(), p, to });
  }
}
const view = (n) => { const [p, to] = VIEW[n].map((v) => V(...v)); p.sub(to).multiplyScalar(Math.max(1, 1.3 / Math.max(0.5, cam.aspect))).add(to); return [p, to]; };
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
  Object.assign(G, { on: true, me: J.start(J.RAILS[i].slice(0, 3)), rail: i, best: i, from: i, t: 0, falls: 0, out: 0, seen: 0, done: false, hatch: Math.floor(Math.random() * 8), yaw: J.RAILS[i][3], pitch: 0, sec: J.RAILS[i][4], acc: 0, note: 0, dip: 0 });
  setPlay(false), setMode('mine'), document.body.classList.add('in'), document.body.classList.toggle('touch', touch), say(TEXT[G.sec][0]);
  if (!touch) lock();
}
const lock = () => { try { $('c').requestPointerLock?.()?.catch?.(() => {}); } catch {} };
function end() { G.on = false; document.body.classList.remove('in', 'touch'); document.exitPointerLock?.(); t = R.starts[G.sec - 1] + 0.01; setMode('orbit'), show(G.sec, false); }
function say(text, s = 2.5) { $('say').textContent = text, (G.note = s); }
$('keys').append(...(touch ? [['Move', 'The ring on the left. Push it all the way to run.'], ['Look', 'Drag anywhere else.'], ['Jump', 'The yellow button. Press it again in the air for a push, and hold it to float.']] : [['Move', 'W A S D or the arrow keys. Hold Shift to run.'], ['Look', 'Move the mouse, or drag if it doesn’t turn.'], ['Jump', 'Space. Press it again in the air for a push, and hold it to float.'], ['Stop', 'Esc gives you your mouse back, and then there’s a Stop button.']]).concat([['Falling', 'You go back to the last yellow handrail you touched. The blue edges are the way on.']]).flatMap(([a, b]) => [el('dt', a), el('dd', b)]));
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
  if (G.out > 0) { if ((G.out -= dt) <= 0) { const r = J.RAILS[G.rail]; (G.me = J.start(r.slice(0, 3))), (G.yaw = r[3]), (G.pitch = 0), (G.seen = 0); } return; }
  let f = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0) + stick[1], r = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0) + stick[0];
  const l = Math.hypot(f, r); if (l > 1) (f /= l), (r /= l);
  const [s, c] = [Math.sin(G.yaw), Math.cos(G.yaw)];
  const what = J.step(m, { x: -s * f + c * r, z: -c * f - s * r, run: Boolean(keys.ShiftLeft || keys.ShiftRight || runs), jump: Boolean(keys.Space || hop) }, G.t, dt, G.hatch);
  if (what === 'blown') say('Iced over', 1.5);
  // the Watcher's light
  G.seen = J.seen(m.p, G.t) ? G.seen + dt : Math.max(0, G.seen - dt * 2);
  if (G.seen > 0.9) (G.seen = 0), (m.v = [-14, 6, 0]), (m.on = false), (m.pushed = true), (m.fuel = 0), say('It saw you', 1.5);
  J.RAILS.forEach(([x, y, z,, n], i) => { if (m.on && i > G.rail && Math.hypot(m.p[0] - x, m.p[2] - z) < 2.6 && Math.abs(m.p[1] - y) < 1) { G.rail = i; if (n !== G.sec) (G.sec = n), say(TEXT[n][0]); else say('Handrail', 1); } });
  if (m.p[1] < J.RAILS[G.rail][1] - (G.sec === 5 ? 48 : 26)) (G.falls += 1), (G.out = 1);
  if (!G.done && m.p[0] < 37 && m.p[2] < -380 && m.p[1] > -13) (G.done = true), say(`That’s it. ${clock(G.t)}, and ${G.falls} ${G.falls === 1 ? 'fall' : 'falls'}`, 60);
}

const size = () => { const { clientWidth: w, clientHeight: h } = $('view'); renderer.setSize(w, h, false), (cam.aspect = w / h), cam.updateProjectionMatrix(); };
// what it's like inside each: [the dark, how far you can see, how light it is]
const AIR = [null, ['#02060f', 120, 0.16], ['#030a1c', 170, 0.3], ['#010308', 60, 0.08], ['#04101f', 120, 0.22], ['#0a1016', 120, 0.3], ['#050c1e', 170, 0.3], ['#030813', 100, 0.18], ['#06140c', 60, 0.5], ['#a9c9dc', 150, 1.9], ['#07080b', 70, 0.22]].map((o) => o && [new T3.Color(o[0]), o[1], o[2]]);
const SEA = new T3.Color('#1d5fc4'), air = [SEA.clone(), 9000, 2.1];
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
  J.PUSH.forEach((o, i) => { const { frost, out } = J.push(i, q), g = pushers[i], f = 128 - o.far * out; if (o.ball) g.position.x = 128 + o.h / 2 - 0.25 - (o.far + 0.2) * out; else { const l = 0.25 + 128 - f; (g.scale.x = l), (g.position.x = 128.1 - l / 2); } g.userData.puff.visible = frost; });
  J.MOVE.forEach((_, i) => bits[i].position.set(...J.drift(i, q)));
  J.SAILS.forEach((_, i) => (sails[i].rotation.z = J.sail(i, q).a));
  { const w = J.watch(q); eye.position.set(w.x, w.y, w.z), eye.lookAt(...w.to); }
  slices.forEach((o) => (o.rotation.y = now / 900));
  const { p, s } = J.where(R, t);
  const inside = mode !== 'orbit', here = mine ? G.sec : s.sec;
  // (which hatch it is, you only see from close to; or from outside)
  const me = mine ? G.me.p : p;
  J.HATCH.forEach((h, i) => (holes[i].material = i === (mine ? G.hatch : hatch) && (!inside || Math.hypot(me[0] - h.x, me[2] + 312) < 13) ? M.clear : M.ice));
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
  const [c, far, up] = inside ? AIR[here] : [SEA, 9000, 2.1], k = inside && !snap ? 1 - Math.exp(-dt * 2.5) : 1;
  snap = false;
  air[0].lerp(c, k), (air[1] += (far - air[1]) * k), (air[2] += (up - air[2]) * k);
  scene.background.copy(air[0]), scene.fog.color.copy(air[0]), (scene.fog.far = air[1]), (scene.fog.near = inside ? 4 : 5000), (sky.intensity = air[2]), (sun.intensity = inside ? air[2] * 0.6 : 2);
  lamp.intensity = inside && here !== 9 ? 26 : 0;
  if (inside) { const f = V(0, 0, -1).applyQuaternion(cam.quaternion); if (mode === 'follow') lamp.position.copy(at).y += 1.7, lamp.target.position.set(at.x + Math.sin(yaw) * 9, at.y + 0.4, at.z + Math.cos(yaw) * 9); else lamp.position.copy(cam.position), lamp.target.position.copy(cam.position).addScaledVector(f, 10); }
  const mid = mode === 'orbit' ? orbit.target : cam.position; sun.target.position.copy(mid), sun.position.copy(mid).add(V(-50, 95, 62));
  if (playing && s.sec !== sec) show(s.sec, false);
  $('seek').value = Math.round((1000 * t) / R.long);
  $('now').textContent = mode === 'orbit' ? 'Drag to turn it, pinch or scroll to zoom.' : `${s.sec}. ${TEXT[s.sec][0]}`;
  renderer.render(scene, cam);
  requestAnimationFrame(frame);
}
plan(), lights();
new ResizeObserver(size).observe($('view')), size();
{ const [p, to] = view(0); cam.position.copy(p), orbit.target.copy(to); }
show(0, false);
$('load').remove();
window.__jumps = { G, keys, begin, end, set: (o) => { if (o.sec !== undefined) show(o.sec), fly && (cam.position.copy(fly.p), orbit.target.copy(fly.to), (fly = null)); if (o.t !== undefined) t = o.t; if (o.mode) setMode(o.mode); if (o.begin !== undefined) begin(o.begin); }, get R() { return R; } };
requestAnimationFrame(frame);
}
