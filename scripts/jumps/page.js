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
const cam = new T3.PerspectiveCamera(50, 1, 0.08, 3000);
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
  lit: mat('#5fb8e0', { emissive: '#1c86c4' }), black: mat('#2b3444'), floor: mat('#b9c4d4'), dome: mat('#7f93b0', { emissive: '#0d3a58' }), moss: mat('#6fae4e'), post: mat('#a9b5cc'), drum: mat('#9fb4c8'),
  rail: mat('#ffd21f', { emissive: '#a88200' }), rad: mat('#ff9f7a'), dark: mat('#0d3478'), ice: mat('#6d8494', { emissive: '#14242c' }), ring: new T3.MeshBasicMaterial({ color: '#bfeaf0', fog: false }), cult: new T3.MeshBasicMaterial({ color: '#040507' }), blue: glow('#38c8ff'), white: glow('#fff6df'),
};
// walls: from outside you see through them
const WALLS = Object.fromEntries([['wall', '#56657c'], ['inside', '#8fa1ac'], ['blocks', '#8496a0'], ['pale', '#e6ece8'], ['concrete', '#8d9094'], ['rock', '#5a5f78'], ['green', '#7d9c94'], ['cliff', '#8fb4c4']].map(([k, c]) => [k, (M[k] = mat(c))]));
const hidden = [];
const add = (g, m, x = 0, y = 0, z = 0, to = scene) => { const o = new T3.Mesh(g, m); o.position.set(x, y, z), (o.castShadow = o.receiveShadow = !Object.values(WALLS).includes(m) && !m.isMeshBasicMaterial), to.add(o); return o; };
const cube = (w, h, d) => new T3.BoxGeometry(w, h, d);
const bar = (a, b, r, m = M.post) => { const o = add(new T3.CylinderGeometry(r, r, a.distanceTo(b), 8), m); o.position.lerpVectors(a, b, 0.5), o.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); return o; };
const edges = (w, d, m, to, y = 0) => { for (const [a, b, x, z] of [[w, 0.09, 0, d / 2], [w, 0.09, 0, -d / 2], [0.09, d, w / 2, 0], [0.09, d, -w / 2, 0]]) add(cube(a, 0.09, b), m, x, y - 0.04, z, to); };
for (const b of J.B) {
  if (b.m === 'dome') continue;
  const o = add(cube(b.x1 - b.x0, b.y1 - b.y0, b.z1 - b.z0), M[b.m], (b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, (b.z0 + b.z1) / 2);
  if (WALLS[b.m]) hidden.push(o);
  if (b.m === 'lit') { const g = new T3.Group(); g.position.set(o.position.x, b.y1, o.position.z), scene.add(g), edges(b.x1 - b.x0, b.z1 - b.z0, M.blue, g); }
}
const [DOWN, FWD] = [Math.PI / 2, (h) => V(J.WAY[h][0][0], 0, J.WAY[h][0][1])], SIDE = (h) => V(J.WAY[h][1][0], 0, J.WAY[h][1][1]);
// the round ones you go over the top of: flat enough on top to stand on
for (const [x, , z, y, r] of J.DOMES) add(new T3.SphereGeometry(r, 32, 20), M.dome, x, y - r * 0.92, z).scale.y = 0.92;
for (const c of J.CYL) hidden.push(add(new T3.CylinderGeometry(c.r, c.r, c.y1 - c.y0, 64), M.cliff, c.x, (c.y0 + c.y1) / 2, c.z));
for (const [x, y, z] of J.RAILS) { const g = new T3.Group(); for (const e of [-0.4, 0.4]) add(cube(0.08, 0.95, 0.08), M.rail, e, 0.48, 0, g); add(cube(0.9, 0.1, 0.1), M.rail, 0, 0.98, 0, g); g.position.set(x, y, z), scene.add(g); }
// the cult, where there's somebody to fight in the clip. They only stand there
for (const [x, y, z] of J.CULT) { const g = new T3.Group(); add(new T3.ConeGeometry(0.5, 1.9, 7), M.cult, 0, 0.95, 0, g), add(new T3.IcosahedronGeometry(0.26, 0), M.cult, 0, 1.95, 0, g), add(new T3.SphereGeometry(0.13, 8, 8), M.white, 0, 1.95, 0, g).scale.setScalar(2.1), g.position.set(x, y, z), scene.add(g); }
for (const o of J.TUBES) {
  const [x, y, z] = o.p;
  if (o.square) {
    // the shaft: stood on its corner
    for (let k = 0; k < 4; k++) { const g = new T3.Group(); g.position.set(x, y - 2, z), scene.add(g); const m = add(cube(o.long, 1, o.square * 2).translate(0, -o.square, 0), M.blocks, 0, 0, 0, g); hidden.push(m), g.rotation.x = Math.PI / 4 + (k * Math.PI) / 2; for (let i = 0; i < 9; i++) hidden.push(add(cube(3 + ((i * 7 + k * 3) % 5) * 2.4, 1 + ((i * 5 + k) % 3), 1.6 + ((i * 3 + k) % 4)), M.blocks, -30 + i * 7.4, -o.square + 0.8, -13 + ((i * 11 + k * 5) % 27), g)); }
    // light coming in at the side of it
    const g = add(cube(12, 0.1, 9), M.blue, x + 3, y + 7, z - 9.6); g.rotation.x = Math.PI / 4;
    const l = new T3.PointLight('#5fd0ff', 70, 40, 1.3); l.position.set(x + 4, y + 4, z - 6), scene.add(l);
    continue;
  }
  const out = SIDE(o.h).multiplyScalar(-o.side), g = new T3.Group();
  g.position.set(x, y, z), g.lookAt(x + out.x, y, z + out.z), scene.add(g);
  add(new T3.TorusGeometry(o.shut ? 1.9 : 1.75, o.shut ? 0.35 : 0.16, 10, 36), o.shut ? M.ice : M.ring, 0, 0, 0.25, g), add(new T3.TorusGeometry(o.shut ? 1.3 : 2.1, 0.1, 8, 36), M.ring, 0, 0, 0.35, g);
  if (o.shut) add(new T3.CircleGeometry(1.8, 32), M.ice, 0, 0, 0.2, g);
  else { const l = new T3.PointLight('#c8fff4', 40, 26, 1.3); l.position.set(x + out.x * 1.5, y, z + out.z * 1.5), scene.add(l); add(new T3.CylinderGeometry(1.5, 1.5, 6, 28, 1, true).rotateX(DOWN), new T3.MeshBasicMaterial({ color: '#79b9b0', side: T3.BackSide }), 0, 0, -3, g); }
}
// what comes out of the wall
const pushers = J.PUSH.map((o) => { const g = new T3.Group(); g.position.set(o.c[0], o.c[1], o.c[2]), g.lookAt(o.c[0] + o.n[0], o.c[1], o.c[2] + o.n[1]), scene.add(g); const k = add(o.ball ? new T3.SphereGeometry(o.h / 2, 24, 16) : cube(o.w, o.h, 1), M.rad, 0, o.h / 2 - (o.ball ? 0.2 : 0), 0, g); return { o, k, puff: add(new T3.SphereGeometry(o.ball ? 1.2 : 0.6, 10, 8), mat('#ffffff', { transparent: true, opacity: 0.7, emissive: '#667788' }), 0, o.h / 2, 0.4, g) }; });
// the V, with the light behind it
{ const [a, h] = [(f, r, u) => V(189 + f, u, 57 + r), 7]; for (const [p, q] of [[a(204, 9, -40), a(204, 34, 30)], [a(204, 9, -40), a(204, -8, 30)]]) hidden.push(bar(p, q, 1.8, M.wall)); add(cube(0.2, 26, 18), glow('#49a8d8'), 189 + 205.6, 14, 57 + 13); const l = new T3.PointLight('#5fc8ff', 220, 110, 1.1); l.position.set(189 + 190, 16, 57 + 8), scene.add(l); }
// lights: the green room, the slot, the shaft at the end, and the fight
for (const [f, r, u, c, i, d] of [[493, 122, 9, '#a8e0d4', 70, 40], [493, 104, 2, '#a8e0d4', 24, 24], [493, 138, -4.6, '#ffffff', 14, 16], [493, 155, -4.6, '#ffffff', 14, 16]]) { const l = new T3.PointLight(c, i, d, 1.2); l.position.set(f, u, r), scene.add(l); }
for (const [p, c, i] of [[[502.3, -5.6, 247], '#ffc27a', 16], [[506, -8, 281], '#e8eeff', 26], [[498, -10, 300], '#e8eeff', 20], [[502, -14, 318], '#5fd0ff', 26]]) { const l = new T3.PointLight(c, i, 26, 1.2); l.position.set(...p), scene.add(l); }
add(cube(0.12, 4.4, 0.12), M.white, 503.35, -6.6, 243), add(cube(0.12, 4.4, 0.12), M.white, 501.45, -6.6, 243);
const goal = add(new T3.TorusGeometry(1.1, 0.12, 8, 30), M.blue, J.GOAL[0], J.GOAL[1] + 1.3, J.GOAL[2] + 3.4);
// whoever's running it
const man = new T3.Group();
add(new T3.CapsuleGeometry(0.3, 0.75, 4, 10), mat('#e23b2e', { emissive: '#3a0c08' }), 0, 0.72, 0, man), add(new T3.SphereGeometry(0.3, 14, 10), mat('#ffffff', { emissive: '#30343c' }), 0, 1.5, 0, man), add(cube(0.4, 0.55, 0.22), mat('#ffffff'), 0, 0.95, -0.34, man), add(cube(0.3, 0.18, 0.2), M.dark, 0, 1.52, 0.18, man);
const flames = [-0.14, 0.14].map((x) => add(new T3.ConeGeometry(0.12, 0.9, 8).rotateX(Math.PI), new T3.MeshBasicMaterial({ color: '#9fe8ff', transparent: true, opacity: 0.9, fog: false }), x, 0.15, -0.36, man));
scene.add(man);
const signs = J.SPOT.map((p, i) => { const c = Object.assign(document.createElement('canvas'), { width: 128, height: 128 }), g = c.getContext('2d'); g.fillStyle = '#fff', g.beginPath(), g.arc(64, 64, 60, 0, 7), g.fill(), (g.fillStyle = '#0b1f44'), (g.font = '700 80px system-ui,sans-serif'), (g.textAlign = 'center'), (g.textBaseline = 'middle'), g.fillText(i + 1, 64, 69); const o = new T3.Sprite(new T3.SpriteMaterial({ map: new T3.CanvasTexture(c), sizeAttenuation: false, depthTest: false, fog: false })); o.material.map.colorSpace = T3.SRGBColorSpace, o.position.set(...p), o.scale.setScalar(0.05), scene.add(o); return o; });

const TEXT = [
  ['The whole route', 'Your clip, beat for beat: the same order, the same turns, the wall on the same side. The bright slabs are the way on, where the clip has red light.', [['How you jump', 'Jump. Press again in the air for a push. Keep holding it and your suit’s jets lift you, then let you down slowly for 3 seconds.'], ['Falling', 'You’re back at the last yellow handrail. Those are mine: you never see where you’d come back to in the clip.'], ['How long it takes', ''], ['Not in it', 'Anything to fight. The black figures stand where there’s somebody in the clip.']]],
  ['The way in', 'Through the hole, left round a pillar, and out on to a black shelf over a drop.', [['The way on', 'A lit slab on the right-hand wall. Then a tunnel past the end of it, and a ledge up to the corner.']], '0:00 to 0:39'],
  ['Round the wall', 'Off the corner, to the right, without seeing where to. Then two of the longest leaps, always with the wall on your right.', [['At the end', 'A ledge that sticks straight out, with somebody on it. Then up on to a great block.']], '0:39 to 1:07'],
  ['The island', 'Off the wall altogether, out to one leaning rock, up it, and over to the corner of the next wall.', [], '1:07 to 1:20'],
  ['The pushers', 'A thin black ledge. You wait, pressed against the wall, for what comes out of it.', [['The way on', 'A puff of frost a second before each one goes. Cross when it’s gone back in.']], '1:20 to 2:12'],
  ['The round ones', 'Across to the other wall, so it’s on your left now. Under a round one, up over the top of the next, and along to a square block.', [['Then you wait', 'Till the wall lets you on to the little block, and off it again.']], '2:12 to 2:48'],
  ['The shaft', 'A quiet corridor, then a huge square shaft stood on its corner, with light pouring in at the side.', [['The way on', 'Out and down to a dark ledge, a lit strip, and all the way to a hole at the far end.']], '2:48 to 3:14'],
  ['The pillars', 'Left, right, left, right, from pillar to pillar, being shot at.', [['The end of it', 'Down to a small slab, the next, and a leap into a thin slot in the end wall.']], '3:14 to 4:01'],
  ['The round holes', 'A hall with round holes all over both walls. Only one goes anywhere.', [['The way on', 'Over to the right, along underneath them, over the top of a round one, up a step, and up into the one that’s wide open.']], '4:01 to 4:38'],
  ['The green room', 'A black pipe, then somewhere green and calm. Down a crack in the floor, and through white rooms and a crawlway.', [['Nothing happens', 'It’s the rest in the middle.']], '4:38 to 5:17'],
  ['The mist', 'Out into bright mist with the wall on your left. Round the belly of a great drum, under the next, and the longest leap there is, at a slot with a light in it.', [], '5:17 to 5:42'],
  ['The concrete', 'A crack, a room, and a tall narrow shaft. You go down it by a thin ledge on the left, a block on the right, and a block on the left.', [['The end', 'A hole with light in it, and the first fight.']], '5:42 to 6:12'],
];
let [mode, sec, t, playing, fly, R, line] = ['orbit', 0, 0, false, null];
const path = new T3.MeshBasicMaterial({ color: '#ffd21f' });
function plan() {
  R = J.run();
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
  for (const [k, m] of Object.entries(WALLS)) Object.assign(m, inside ? { transparent: false, opacity: 1, depthWrite: true } : { transparent: true, opacity: k === 'wall' ? 0.07 : 0.14, depthWrite: false }), (m.needsUpdate = true);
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
  const to = b.getCenter(V(0, 0, 0)), l = b.getSize(V(0, 0, 0)).length(), h = n ? new T3.Vector3(...[[-0.75, 0.6, 0.45], [-0.35, 0.55, -0.8], [-0.35, 0.55, -0.8], [0.8, 0.6, 0.2], [-0.8, 0.6, 0.35], [-0.35, 0.7, 0.75], [-0.5, 0.65, 0.8], [-0.6, 0.6, -0.65], [0.8, 0.7, 0.2], [-0.8, 0.6, 0.2], [-0.8, 0.6, 0.3]][n - 1]) : V(-0.25, 0.8, 0.75);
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
  Object.assign(G, { on: true, me: J.start(J.RAILS[i].slice(0, 3)), rail: i, best: i, from: i, t: 0, falls: 0, out: 0, done: false, yaw: J.RAILS[i][3], pitch: 0, sec: J.RAILS[i][4], acc: 0, note: 0, dip: 0 });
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
  if (G.out > 0) { if ((G.out -= dt) <= 0) { const r = J.RAILS[G.rail]; (G.me = J.start(r.slice(0, 3))), (G.yaw = r[3]), (G.pitch = 0); } return; }
  let f = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0) + stick[1], r = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0) + stick[0];
  const l = Math.hypot(f, r); if (l > 1) (f /= l), (r /= l);
  const [s, c] = [Math.sin(G.yaw), Math.cos(G.yaw)];
  J.step(m, { x: -s * f + c * r, z: -c * f - s * r, run: Boolean(keys.ShiftLeft || keys.ShiftRight || runs), jump: Boolean(keys.Space || hop) }, G.t, dt);
  J.RAILS.forEach(([x, y, z,, n], i) => { if (m.on && i > G.rail && Math.hypot(m.p[0] - x, m.p[2] - z) < 4 && Math.abs(m.p[1] - y) < 1) { G.rail = i; if (n !== G.sec) (G.sec = n), say(TEXT[n][0]); else say('Handrail', 1); } });
  if (m.p[1] < J.RAILS[G.rail][1] - 26) (G.falls += 1), (G.out = 1);
  if (!G.done && Math.hypot(m.p[0] - J.GOAL[0], m.p[2] - J.GOAL[2]) < 3 && m.p[1] < J.GOAL[1] + 2) (G.done = true), say(`That’s it. ${clock(G.t)}, and ${G.falls} ${G.falls === 1 ? 'fall' : 'falls'}`, 60);
}

const size = () => { const { clientWidth: w, clientHeight: h } = $('view'); renderer.setSize(w, h, false), (cam.aspect = w / h), cam.updateProjectionMatrix(); };
// what it's like inside each: [the dark, how far you can see, how light it is]
const AIR = [null, ['#030913', 130, 0.2], ['#17303a', 130, 0.5], ['#1b3740', 150, 0.55], ['#05080e', 70, 0.13], ['#173039', 120, 0.45], ['#0a1016', 110, 0.4], ['#0d1c28', 170, 0.45], ['#0c1822', 120, 0.45], ['#050d0c', 60, 0.35], ['#8fc4d6', 120, 1.8], ['#0b0d10', 80, 0.4]].map((o) => o && [new T3.Color(o[0]), o[1], o[2]]);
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
  pushers.forEach(({ o, k, puff }, i) => { const { frost, out } = J.push(i, q), l = o.far * out; if (o.ball) k.position.z = -o.h / 2 + 0.25 + l; else (k.scale.z = 0.25 + l), (k.position.z = l / 2); puff.visible = frost; });
  goal.rotation.y = now / 1500;
  const { p, s } = J.where(R, t);
  const inside = mode !== 'orbit', here = mine ? G.sec : s.sec;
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
  lamp.intensity = inside && here !== 10 ? 15 : 0;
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
