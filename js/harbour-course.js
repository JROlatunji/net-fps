// Driving from Wellington to Eastbourne (the Groom, Jan 2: “put the Dinotanks at the beginning of this asset and let us drive”). The road and everything beside it's Codex's (eastbourne.js), but for Petone (petone.js); this is
// what's solid about it, where the tanks stand, and who follows who. **Nothing happens at the end of it, yet** (his: it's a draft). hangar.js has the rest, the same as in the white room. Everything here's by how far along the road it is (d, m)
// and how far off the middle of it (side, m: + is the harbour's). The numbers are Claude's, NOT approved.
import * as T from 'three';
import { frame, length, makeHarbour, shore, width } from './eastbourne.js';
import { FROM, SOLID, TO, mouth, taken } from './petone.js';
import { raised } from './proving.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// The road, every two metres, and which bits of it are anywhere near where
const STEP = 2, CELL = 64, N = Math.floor(length / STEP);
const road = Array.from({ length: N + 1 }, (_, i) => { const d = i * STEP, p = frame(d), [x, y, z] = p(), [a, , b] = p(0, 0, 1); return { d, x, y, z, fx: a - x, fz: b - z, ...shore(d) }; });
const near = new Map(), key = (x, z) => Math.floor(x / CELL) * 4096 + Math.floor(z / CELL);
for (const s of road) for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) { const k = key(s.x + i * CELL, s.z + j * CELL); near.has(k) ? near.get(k).push(s) : near.set(k, [s]); }
const last = { x: NaN, z: NaN, at: null };
// Where on it somewhere is: { d, side, y: how high the road is there, s: that bit of it, over: how far past either end }
export function locate(x, z) {
  if (last.x === x && last.z === z) return last.at;
  let s = null, best = Infinity;
  for (const o of near.get(key(x, z)) ?? road) { const q = (o.x - x) ** 2 + (o.z - z) ** 2; if (q < best) (best = q), (s = o); }
  const [dx, dz] = [x - s.x, z - s.z], on = dx * s.fx + dz * s.fz, n = road[clamp(Math.round(s.d / STEP) + (on < 0 ? -1 : 1), 0, N)], k = clamp(Math.abs(on) / STEP, 0, 1), d = s.d + clamp(on, -STEP, STEP);
  const over = s.d <= 0 && on < 0 ? on : s.d >= N * STEP && on > 0 ? on : 0;
  Object.assign(last, { x, z, at: { d, side: -dx * s.fz + dz * s.fx, y: s.y + (n.y - s.y) * k, s, over } });
  return last.at;
}
const bridge = (d) => d > 2538 && d < 2602;
const SEA = -2.6; // (as far under as a tank goes before it's fetched out)
// --- Petone (petone.js): what you can run into there, and get on top of ---
const facing = (d) => { const s = road[clamp(Math.round(d / STEP), 0, N)]; return Math.atan2(s.fx, s.fz); };
const things = raised(SOLID.map((o) => { const p = frame(o.d)(o.side); return { x: p[0], y: p[1] + (o.y ?? 0), z: p[2], w: o.w, l: o.l, h: o.h, flat: true, yaw: facing(o.d) }; }));
export function height(x, z, at = Infinity) {
  const { d, side, y, s } = locate(x, z);
  if (bridge(d) && Math.abs(side) > s.w + 2) return SEA;
  const out = side > s.coast ? y - (13 * (side - s.coast)) / (2 + s.beach * 19) : side < -s.bank ? y + (-side - s.bank) * 0.9 : y;
  const low = Math.max(SEA, out);
  // (its streets are a bit above the grass)
  return s.town ? things.over(x, z, at, side < -s.w - 2 ? low + 0.16 * s.town : low) : low;
}
// How far off the middle you can get: inland, and out (nothing stops you, on a beach)
const inland = (d, w) => (d > FROM + 20 && d < TO - 20 ? 216 : bridge(d) ? w + 0.7 : d < 440 ? w + 6 : d < 1910 ? w + 3 : (d > 2010 && d < 2475) || d > 3490 ? w + 1.5 : d > 3060 ? w + 0.6 : d < 2640 || d > 3040 ? w + 6 : w + 4.5);
const rail = (d) => d >= 425 && !(d > 2010 && d < 2470) && d <= 3900;
const seaward = (d, w) => (bridge(d) ? w + 0.7 : d < 425 ? w + 6.5 : rail(d) ? w + 0.8 : Infinity);
// The lamp posts and the trees along the front, as eastbourne.js puts them: [x, z, how thick]
const posts = new Map();
const post = (d, side, r) => { const [x, , z] = frame(d)(side), k = key(x, z); posts.has(k) ? posts.get(k).push([x, z, r]) : posts.set(k, [[x, z, r]]); };
for (let d = 12; d < length; d += 8) if (d < 425 || (d > 2010 && d < 2470) || d > 3900) {
  const w = width(d);
  const inTown = d > FROM && d < TO;
  if (d % 32 === 12 && d > 30) for (const k of [-1, 1]) if (!(inTown && (k < 0 ? mouth(d) : taken(d)))) post(d, k * (w + 1), 0.2);
  if (d % 24 === 4 && Math.abs(d - 4250) > 15 && !(inTown && taken(d))) post(d, w + 6.4, 0.45);
}
export function shove(x, z, y, radius) {
  const { d, side, s, over, y: level } = locate(x, z);
  let [a, b] = [0, 0]; // (across, and along)
  const [l, r] = [inland(d, s.w), seaward(d, s.w)];
  if (side - radius < -l) a += -l + radius - side;
  if (side + radius > r && y > level - 3) a -= side + radius - r;
  if (over < 0 || d < radius) b += radius - d - over;
  if (over > 0 || d > length - 8 - radius) b -= d + over - (length - 8 - radius);
  let [dx, dz] = [-s.fz * a + s.fx * b, s.fx * a + s.fz * b];
  for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const [px, pz, t] of posts.get(key(x + i * CELL, z + j * CELL)) ?? []) { const [u, v] = [x - px, z - pz], q = Math.hypot(u, v); if (q < radius + t && q > 1e-4) (dx += (u / q) * (radius + t - q)), (dz += (v / q) * (radius + t - q)); }
  const o = s.town ? things.shove(x, z, y, radius) : null;
  if (o) (dx += o[0]), (dz += o[1]);
  return dx || dz ? [dx, dz] : null;
}
// (for the Esc menu: the road's adapted from their map, and it has to say so somewhere)
const CREDIT = 'Road and Petone adapted from <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a>';
const on = (d, side) => { const [x, , z] = frame(d)(side); return [x, z]; };

// --- Keeping to the road, for whoever isn't a person ---
// As fast as you can take what's coming: the sharpest of the next bit of it, with time to slow down for it
const bend = road.map((_, i) => { const [a, b] = [road[Math.max(0, i - 4)], road[Math.min(N, i + 4)]], t = Math.atan2(a.fx * b.fz - a.fz * b.fx, a.fx * b.fx + a.fz * b.fz); return Math.abs(t) / (8 * STEP) + 1e-4; });
const fastest = (d) => { let v = 31; for (let i = 0; i < 46; i += 2) { const k = bend[clamp(Math.round(d / STEP) + i, 0, N)]; v = Math.min(v, Math.sqrt(10 / k + 2 * 9 * Math.max(0, i * STEP - 6))); } return v; };
// hog: what you're driving; behind: how far along you should be by now, if you're following somebody; lane: which part of the road you keep to, -1 (inland) to 1
export function steer(hog, { behind = Infinity, pace = 31, lane = 0 } = {}) {
  const { d, s } = locate(hog.p.x, hog.p.z), v = Math.max(0, hog.speed), ahead = clamp(d + 9 + v * 0.62, 0, length), w = width(ahead);
  const side = lane * (bridge(ahead) ? 0.6 : 0.78) * (w - 3);
  const [x, z] = on(ahead, side), look = Math.atan2(x - hog.p.x, z - hog.p.z), want = Math.min(fastest(d), behind === Infinity ? 31 : clamp(pace + (behind - d) * 0.5, 0, 31));
  // (round the wrong way: it backs out of it)
  const off = Math.abs(Math.atan2(Math.sin(look - hog.heading), Math.cos(look - hog.heading)));
  void s;
  return off > 2 && v < 3 ? { throttle: -1, look: hog.heading } : { throttle: v < want - 0.5 ? clamp((want - v) * 0.5, 0.25, 1) : v > want + 2.5 ? -0.8 : 0, look, brake: want < 0.5 && v < 2 };
}

const ABREAST = [1, 0, 6, 3, 4, 7, 5, 2]; // (all eight in a line across it, as they are in the white room)
export const HARBOUR = {
  name: 'harbour', credit: CREDIT, height, shove, locate, steer,
  bounds: { x0: -400, x1: 2700, z0: -1700, z1: 700, high: 160 },
  // (boards along the edge of the road, this side and that)
  targets: [
    ...Array.from({ length: 22 }, (_, i) => { const d = 190 + i * 183, w = width(d), left = i % 2; return [...on(d, left ? -w + 2.5 : w - 2.5), facing(d) + Math.PI]; }),
    ...[[2120, 70], [2150, 95], [2200, 60], [2262, 85], [2290, 55], [2340, 95], [2390, 60], [2171, 205], [2106, -150], [2198, -84], [2250, -150], [2340, -150], [2424, -150], [2093, -110], [2309, -110], [2124, -70]].map(([d, side]) => [...on(d, side), facing(d) + Math.PI + side]),
  ],
  park: (seat) => [...on(44, (ABREAST.indexOf(seat) - 3.5) * 7), facing(44)],
  home: (n) => [...on(20 + (n % 2) * 2, (n - 3.5) * 2.4), facing(20)],
  idle: (i) => [...on(25 + (i % 3) * 2.4, [-14, -9, -4.5, 4.5, 9, 14, 18][i]), facing(25) + Math.sin(i * 7) * 0.8],
  // (somewhere along it, on the right side of it)
  at: (d, lane = 0) => [...on(d, lane * 0.7 * width(d)), facing(d)],
  // how far along it
  along: (p) => locate(p.x, p.z).d,
  // out of the harbour: back on the road, a bit before where you went in
  wet: (p) => p.y < 0.4,
  rescue: (x, z) => { const d = clamp(locate(x, z).d - 6, 4, length - 20), side = Math.min(width(d) * 0.6, locate(x, z).side); return [...on(d, side), facing(d)]; },
  // --- What there is to see: all eastbourne.js's, under the sky eastbourne-view.js has over it ---
  draw({ scene, ps1, kept }) {
    scene.fog = new T.FogExp2(0xffddbf, 0.00104), scene.background = new T.Color(0xffb577);
    const sky = new T.Mesh(kept(new T.SphereGeometry(3200, 48, 32)), kept(new T.ShaderMaterial({
      side: T.BackSide, depthWrite: false,
      vertexShader: 'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec3 v;
 float hash(vec2 p){return fract(sin(dot(p,vec2(45.3,78.1)))*725.4);}
 void main(){
 vec3 dir=normalize(v);
 float y=max(0.,dir.y);
 vec3 c=mix(vec3(1.,.71,.47),vec3(.19,.58,.85),smoothstep(.0,.29,y));
 c=mix(c,vec3(.034,.21,.59),smoothstep(.22,.87,y));
 float sun=distance(dir,normalize(vec3(-.65,.21,-.8)));
 c+=vec3(1.,.65,.28)*pow(max(0.,1.-sun),6.);
 if(sun<.071)c=vec3(1.,.99,.73);
 vec2 p=dir.xz/max(.01,y)*vec2(1.8,4.);
 float f=hash(floor(p))+.45*hash(floor(p*3.));
 if(y>.09&&f>1.08&&hash(floor(p*.35))>.65)c=mix(c,vec3(1.,.9,.78),.8);
 gl_FragColor=vec4(c,1.);}`,
    })));
    sky.renderOrder = -1, (sky.frustumCulled = false);
    const sea = new T.Mesh(kept(new T.PlaneGeometry(7000, 7000)), kept(new T.MeshBasicMaterial({ color: 0x1585a4 })));
    (sea.rotation.x = -Math.PI / 2), scene.add(sky, sea);
    const had = new Set(scene.children);
    makeHarbour(scene, ps1);
    for (const m of scene.children) if (!had.has(m)) kept(m.geometry), kept(m.material), m.material.map && kept(m.material.map);
    return { near: 0.24, far: 4200, fine: true, sun: [-0.65, 0.5, -0.8], frame: (camera) => sky.position.copy(camera.position) };
  },
};
