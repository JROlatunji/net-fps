// The Mother of the Groom in a rage, as you see it (FURY in combat.js is the rules: none of this touches anybody): she changes bodies (both are
// in her model: scripts/guests/mother), a red aura goes up her like a fighter in a Japanese cartoon
// (the Groom's), and what she's shouting goes round her with the wind and the place cards.
import * as T from 'three';
import { bakeClip, groundSpeed } from './cast.js';

const TAU = Math.PI * 2;
const ease = T.MathUtils.smoothstep;
const GOING = 1; // s left when it starts to die down (hud.js blinks then too)
const STEP = 1 / 15; // s: it moves in the same stiff steps as everybody else

// ---------- which of her it is ----------

const CALM = { light: 'HandbagSwing', heavy: 'HandbagSlam', push: 'HandbagSwing', cork: 'RageTransform' };
const RAGE = { light: 'RageSwing', heavy: 'RageSwing', push: 'RageSwing', cork: 'RageTransform' };

// A model with both of her in it: the one she is now
function wear(root, mad) {
  root.traverse((o) => {
    if (o.isSkinnedMesh && (o.material.name === 'Calm' || o.material.name === 'Rage')) o.visible = (o.material.name === 'Rage') === mad;
  });
}

// whether she's in a rage → the body she isn't in then
function other(root) {
  const of = new Map();
  root.traverse((o) => o.isSkinnedMesh && (o.material.name === 'Calm' || o.material.name === 'Rage') && of.set(o.material.name === 'Calm', o.geometry));
  return of;
}

// Her figure (game.js poseCastAvatar), before it's posed. Returns what she plays for each move
export function dressMother(av, left, dt) {
  const F = av.figure;
  const mad = left > 0;
  if (av.mad !== mad) {
    const calmed = av.mad && !mad;
    av.mad = mad;
    wear(F.root, mad);
    // she stands and runs another way
    F.calmly ??= { loops: F.loops, speeds: F.speeds };
    if (!F.madly) {
      const [Idle, Walk] = ['RageIdle', 'RageRun'].map((n) => F.mixer.clipAction(F.a.clips.get(n)));
      F.madly = { loops: { Idle, Walk }, speeds: { Walk: groundSpeed(bakeClip(F.a, 'RageRun'), ['Foot.L', 'Foot.R']) } };
    }
    for (const a of Object.values(F.loops)) a.weight = 0;
    Object.assign(F, mad ? F.madly : F.calmly);
    for (const a of Object.values(F.loops)) a.play();
    // (it's over: she puts herself straight, if she isn't going anywhere)
    if (calmed && av.speed < 0.4 && !av.act) F.play('Compose');
  }
  if (F.move?.name === 'Compose' && av.speed > 0.6) {
    F.move.action.stop();
    F.move = null;
  }
  // (and the shape of her through a wall's whichever she is)
  for (const e of av.echo ?? []) if (e.geometry === (av.other ??= other(F.root)).get(mad)) e.visible = false;
  av.rageAge = mad ? (av.rageAge ?? 0) + dt : 0;
  show(av, av.group, left, av.rageAge, false);
  return mad ? RAGE : CALM;
}

// Your own hands: whether they're the ones she has in a rage, and what they do with themselves meanwhile
export function dressHands(rig, left) {
  const mad = left > 0;
  if (rig.mad !== mad) {
    const calmed = rig.mad && !mad;
    rig.mad = mad;
    wear(rig.root, mad);
    if (calmed) rig.play('Compose');
  }
  return mad;
}

// ---------- the aura ----------

const NOISE = `
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }
  // tongues of it, going up: d, how far inside the fire. Four flat reds, no blending: it's a drawing
  vec4 fire(float d, float thin) {
    if (d < 0.0) return vec4(0.0);
    if (d < 0.06) return vec4(0.3, 0.0, 0.01, 0.6);
    if (d < 0.17) return vec4(0.8, 0.0, 0.015, 0.85);
    if (d < 0.26) return vec4(1.0, 0.03, 0.02, 0.8);
    if (d < 0.3) return vec4(1.0, 0.3, 0.2, 0.75);
    return vec4(0.9, 0.0, 0.02, thin);
  }`;
const TAIL = `
    if (gl_FragColor.a < 0.02) discard;
    #include <colorspace_fragment>
  }`;

// Round her: a flat flame that always faces you, standing where she is, so her nearer half's in front of it
function flame(near) {
  const mat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    uniforms: { t: { value: 0 }, power: { value: 1 }, near: { value: near ? 1 : 0 } },
    vertexShader: `
      varying vec2 at;
      uniform float near;
      void main() {
        at = position.xy;
        vec4 v = modelViewMatrix * vec4(0.0, position.y, 0.0, 1.0);
        v.x += position.x;
        v.z += near * 0.5;
        gl_Position = projectionMatrix * v;
      }`,
    fragmentShader: `
      varying vec2 at;
      uniform float t, power, near;
      ${NOISE}
      void main() {
        vec2 p = floor(at * 26.0) / 26.0;
        float y = p.y / (2.75 * power);
        // wide at her knees and up to a point over her head. Its edge is spikes: each slow to come out, going up, and
        // sharp to go back in, so they all sweep upwards, one after another
        float wide = 1.0 * pow(max(0.0, 1.0 - y), 0.55) * (0.72 + 0.4 * smoothstep(0.0, 0.2, y)) * (0.75 + 0.25 * power);
        float s = noise(vec2(sign(p.x) * 9.0, p.y * 1.3 - t * 3.4));
        float up = fract(1.6 * (p.y - 0.9 * abs(p.x)) - t * 2.9 + 0.5 * step(0.0, p.x));
        float fine = fract(4.1 * (p.y - 0.8 * abs(p.x)) - t * 4.7 + 0.3 * step(0.0, p.x));
        float d = wide - abs(p.x) - 0.42 * (1.0 - up) * (0.4 + y) - 0.12 * (1.0 - fine) - 0.16 * s * y;
        // (and three points to the top of it)
        d = min(d, (1.0 - y) * 1.5 - 0.42 * abs(fract(p.x * 1.9 + 0.5 + 0.12 * sin(t * 9.0)) - 0.5) * 2.0 - 0.1 * s);
        gl_FragColor = fire(d, 0.1);
        gl_FragColor.a *= mix(1.0, 0.22 * step(d, 0.26), near);
        ${TAIL}`,
  });
  const mesh = new T.Mesh(new T.PlaneGeometry(3.2, 3.4).translate(0, 1.68, 0), mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = near ? 3 : 1;
  return mesh;
}

// Your own: the same fire, up the edges of what you see, and never in the middle of it
function edge() {
  const mat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    depthTest: false,
    uniforms: { t: { value: 0 }, power: { value: 1 } },
    vertexShader: 'varying vec2 at; void main() { at = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `
      varying vec2 at;
      uniform float t, power;
      ${NOISE}
      void main() {
        vec2 p = floor(at * vec2(96.0, 54.0)) / vec2(96.0, 54.0);
        float up = p.y * 0.5 + 0.5;
        float s = noise(vec2(abs(p.x) * 9.0 + sign(p.x) * 5.0, p.y * 2.2 - t * 4.2));
        float spike = abs(fract(p.y * 1.7 - t * 2.1 + 0.4 * sign(p.x) + 0.4 * s) - 0.5) * 2.0;
        float side = abs(p.x) - 0.99 + 0.26 * power * (1.0 - 0.45 * up) - 0.17 * spike - 0.12 * s;
        float tongue = noise(vec2(p.x * 11.0, t * 2.4)) * 0.6 + 0.4 * noise(vec2(p.x * 23.0, t * 4.0 - p.y * 2.0));
        float low = -0.98 - p.y + 0.34 * power * tongue;
        gl_FragColor = fire(max(side, low), 0.3);
        gl_FragColor.a *= 0.75;
        ${TAIL}`,
  });
  const mesh = new T.Mesh(new T.PlaneGeometry(2, 2), mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = 20;
  return mesh;
}

// ---------- what she's saying ----------

// (the Groom's own list, word for word. |: where a long one goes onto a second line)
const SAID = ['DO YOU KNOW|WHO I AM!?', 'EXCUSE ME!?', 'DO YOU KNOW WHO|MY HUSBAND IS!?', 'LET ME SPEAK TO|YOUR MANAGER!', 'THAT’S NOT|WHAT I ORDERED!', 'WE PAID A DEPOSIT!', 'IS THAT MUSTARD!?', 'WHO LET YOU IN!?'];
const INKS = ['#ffd84a', '#ff6a4a', '#fff2d8'];
let printed = null; // each line's own little picture, made once
function words() {
  if (printed) return printed;
  return (printed = SAID.map((text, n) => {
    const c = document.createElement('canvas');
    let g = c.getContext('2d');
    const font = '700 15px Rajdhani, "Arial Narrow", Arial, sans-serif';
    g.font = font;
    const rows = text.split('|');
    c.width = Math.ceil(Math.max(...rows.map((row) => g.measureText(row).width))) + 6;
    c.height = 5 + 15 * rows.length;
    g = c.getContext('2d');
    g.font = font;
    g.textBaseline = 'middle';
    g.textAlign = 'center';
    g.lineWidth = 4;
    g.lineJoin = 'round';
    g.strokeStyle = '#3a0508';
    rows.forEach((row, k) => g.strokeText(row, c.width / 2, 11 + 15 * k));
    g.fillStyle = INKS[n % 3];
    rows.forEach((row, k) => g.fillText(row, c.width / 2, 11 + 15 * k));
    // (hard edges, like every other picture in here)
    const px = g.getImageData(0, 0, c.width, c.height);
    for (let i = 3; i < px.data.length; i += 4) px.data[i] = px.data[i] > 110 ? 255 : 0;
    g.putImageData(px, 0, 0);
    const map = new T.CanvasTexture(c);
    map.colorSpace = T.SRGBColorSpace;
    map.magFilter = map.minFilter = T.NearestFilter;
    map.generateMipmaps = false;
    return { map, wide: c.width / 20, high: c.height / 20 };
  }));
}

const o = new T.Object3D();
const CARDS = 26;
// (place cards, napkins and confetti, and three winds: wider the higher they are)
function cyclone(own) {
  const root = new T.Group();
  const says = words().map(({ map, wide, high }) => {
    const s = new T.Sprite(new T.SpriteMaterial({ map, transparent: true, depthWrite: false, fog: false }));
    Object.assign(s.userData, { wide, high });
    s.renderOrder = 4;
    root.add(s);
    return s;
  });
  const cards = new T.InstancedMesh(new T.PlaneGeometry(0.13, 0.09), new T.MeshBasicMaterial({ side: T.DoubleSide }), CARDS);
  cards.frustumCulled = false;
  for (let i = 0; i < CARDS; i++) cards.setColorAt(i, new T.Color([0xf6efdd, 0xfff8ea, 0xe8b64a, 0xd8566a, 0x86a8d8][i % 5]));
  root.add(cards);
  const winds = [];
  for (let i = 0; i < (own ? 2 : 4); i++) {
    const m = new T.Mesh(new T.CylinderGeometry(1, 0.93, 0.09, 18, 1, true, 0, 4.2), new T.MeshBasicMaterial({ color: 0xffd9cc, transparent: true, opacity: 0.32, side: T.DoubleSide, depthWrite: false }));
    winds.push(m);
    root.add(m);
  }
  root.userData = { says, cards, winds };
  return root;
}

// age: s since it went up; left: s to go. own: round you, so it keeps off where you're looking
function whirl(root, age, left, own) {
  const { says, cards, winds } = root.userData;
  const come = ease(age, -STEP, 0.3);
  const go = 1 - Math.min(1, left / GOING);
  const size = come * (1 - ease(go, 0.3, 1));
  says.forEach((s, i) => {
    const a = i * 2.39996 + age * 2.4;
    let y = 0.4 + ((i * 3) % 8) * 0.25 + (((i * 3) % 8) > 4 ? 0.25 : 0) + // (a line each, and none over her face)
      0.07 * Math.sin(age * 5 + i);
    if (own) y = i % 2 ? 0.55 + (i % 4) * 0.12 : 2.25 + (i % 5) * 0.09;
    const r = (own ? 2.3 : 1.05 + 0.2 * y) + 1.2 * go;
    s.position.set(Math.sin(a) * r, y, Math.cos(a) * r);
    const h = 0.2 * size * (1 + 0.1 * Math.sin(age * 11 + i * 2)) * (own ? 1.15 : 1) + 1e-4;
    s.scale.set(h * s.userData.wide, h * s.userData.high, 1);
    s.material.rotation = 0.16 * Math.sin(i * 2.6);
    s.visible = size > 0.02;
  });
  for (let i = 0; i < CARDS; i++) {
    const up = (i / CARDS + age * 0.5) % 1;
    const a = i * 2.39996 + age * 6.5;
    const r = (own ? 1.7 : 0.55 + 0.75 * up) + (i % 3) * 0.12 + 1.5 * go;
    o.position.set(Math.sin(a) * r, own && up > 0.55 ? 2 + up * 0.6 : up * (own ? 1.7 : 2.3), Math.cos(a) * r);
    o.rotation.set(age * 7 + i, a, age * 5 + i * 2);
    o.scale.setScalar(size * ease(up, 0, 0.1) * (1 - ease(up, 0.85, 1)) + 1e-4);
    o.updateMatrix();
    cards.setMatrixAt(i, o.matrix);
  }
  cards.instanceMatrix.needsUpdate = true;
  winds.forEach((m, i) => {
    const y = own ? [0.35, 2.7][i] : 0.12 + i * 0.6;
    const r = (own ? 1.9 : 0.62 + 0.22 * i) * (1 + 0.6 * go);
    m.position.y = y;
    m.scale.set(r * come, 1, r * come);
    m.rotation.set(0.1 * Math.sin(age * 3 + i), age * (9 - i) + i * 2, 0.08 * Math.cos(age * 4 + i));
    m.material.opacity = 0.32 * size;
  });
}

// `on`: whose it is (an avatar, or the game itself for your own); `root`: what it goes round
function show(on, root, left, age, own) {
  if (!(left > 0)) {
    if (on.tirade) for (const m of on.tirade) m.visible = false;
    return;
  }
  if (!on.tirade) {
    on.tirade = own ? [cyclone(true), edge()] : [cyclone(false), flame(false), flame(true)];
    root.add(...on.tirade);
  }
  const t = Math.floor(age / STEP) * STEP;
  const [storm, ...fires] = on.tirade;
  for (const m of on.tirade) m.visible = true;
  whirl(storm, t, left, own);
  for (const f of fires) {
    // (up with a jump, then breathing, and down with her)
    f.material.uniforms.power.value = (ease(t, -STEP, 0.16) * (1 + 0.45 * Math.exp(-t * 4)) + 0.04 * Math.sin(t * 21)) * (0.25 + 0.75 * ease(left, 0, GOING));
    f.material.uniforms.t.value = t % 200;
  }
}
export function showOwnRage(game, left) {
  if (left > 0 && !(game.rageLeft > 0)) game.rageFrom = game.time;
  // (the wind of it, going round you)
  const beat = Math.floor((game.time - (game.rageFrom ?? 0)) / 0.5);
  if (left > 0 && beat !== game.rageBeat) game.sound.sfx('swingHeavy', 0.4, 0, 0.8);
  game.rageBeat = beat;
  game.rageLeft = left;
  show(game, game.scene, left, game.time - (game.rageFrom ?? 0), true);
  if (left > 0) game.tirade[0].position.copy(game.pos);
}

// It going up: two rings along the ground, close round her
export function rageBurst(game, e) {
  const rings = [0xff2a1c, 0xffb060].map((color) => {
    const m = new T.Mesh(new T.RingGeometry(0.9, 1, 28), new T.MeshBasicMaterial({ color, side: T.DoubleSide, transparent: true, depthWrite: false }));
    m.rotation.x = -Math.PI / 2;
    m.position.set(e.x, e.y + 0.06, e.z);
    game.scene.add(m);
    return m;
  });
  const draw = (k) => rings.forEach((m, i) => {
    m.scale.setScalar(Math.max(0.01, e.radius * (1 - (1 - Math.min(1, k * (1.8 - 0.6 * i))) ** 3)));
    m.material.opacity = 0.85 * (1 - k);
  });
  draw(0);
  game.addEffect(0.6, draw, () => {
    for (const m of rings) {
      m.removeFromParent();
      m.geometry.dispose();
      m.material.dispose();
    }
  });
  const s = game.sound;
  s.sfx('scream', 0.9, 0.02, 0.72);
  s.sfx('glare', 0.9);
  s.sfx('sdRoar', 0.5, 0.05, 1.5);
}
