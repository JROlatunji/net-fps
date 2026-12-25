// Checks the Level 2 models in models/level-2 against its README: size,
// facing-up, skeleton, texture, clips. Reads the .glb itself, needs nothing.
// node scripts/check-models.mjs [folder or .glb …]
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { basename, join } from 'node:path';

// height (m), most triangles, clips, sockets
const M = {
  Intern: [2, 600, 'Idle Walk Run Crawl Claw CrawlClaw Fall Land Hit Death Bound', 'HeadSocket NeckSocket HandSocket'],
  ...Object.fromEntries([1, 2, 3, 4].map((n) => ['Person' + n, [1.95, 950, 'Strapped Turning']])),
  Psycho: [2, 700, 'Idle Run Leap Claw Crawl Fall Land Hit Death'],
  Breakthrough: [1.9, 700, 'Idle Walk Swell Burst'],
  ControlGroup: [0.9, 700, 'Idle Gallop Pin Leap'],
  RatMaw: [1.9, 3600, 'Gnaw Frenzy Latch Off'], // (only ever five of them, up against your face: its middle's at 0, not its feet)
  PeerReview: [2.6, 600, 'Idle Walk Grab'],
  SecondOpinion: [3, 1200, 'Idle Walk Open Operate Slam Death'],
  Bride: [7, 3000, 'Idle Walk Stuck Open SitUp Sweep RingSlam Hit Death', 'RingSocket HeartSocket'],
  DrQuench: [1.8, 900, 'Idle Phone Despair PullLever Trapped'],
};
const THINGS = { Magnet: 0.12, PowerSupply: 0.25, Concoction: 0.3, TopHat: 0, Veil: 0, BowTie: 0, FlowerCrown: 0, PartyHat: 0, Balloons: 0 }; // (biggest side, m; 0: any)

const id4 = () => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
const mul = (a, b) => { const o = Array(16).fill(0); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]; return o; };
function local(n) {
  if (n.matrix) return n.matrix;
  const [x, y, z, w] = n.rotation ?? [0, 0, 0, 1], [a, b, c] = n.scale ?? [1, 1, 1], t = n.translation ?? [0, 0, 0];
  return [(1 - 2 * (y * y + z * z)) * a, 2 * (x * y + z * w) * a, 2 * (x * z - y * w) * a, 0, 2 * (x * y - z * w) * b, (1 - 2 * (x * x + z * z)) * b, 2 * (y * z + x * w) * b, 0,
    2 * (x * z + y * w) * c, 2 * (y * z - x * w) * c, (1 - 2 * (x * x + y * y)) * c, 0, ...t, 1];
}

function check(file) {
  const bad = [], note = [], name = basename(file, '.glb'), buf = readFileSync(file);
  if (buf.toString('latin1', 0, 4) !== 'glTF') return { name, bad: ['not a .glb'], note, facts: '' };
  const jl = buf.readUInt32LE(12), g = JSON.parse(buf.toString('utf8', 20, 20 + jl)), bin = buf.subarray(28 + jl);
  const acc = g.accessors ?? [], nodes = g.nodes ?? [];
  const world = []; const walk = (i, m) => { world[i] = mul(m, local(nodes[i])); for (const c of nodes[i].children ?? []) walk(c, world[i]); };
  for (const r of g.scenes?.[g.scene ?? 0]?.nodes ?? []) walk(r, id4());
  // the bind pose, as the game measures it: a skinned mesh goes by its joints, not its node
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; let tris = 0, prims = 0;
  const packed = (g.extensionsRequired ?? []).filter((e) => /draco|meshopt|basisu|quantization/i.test(e));
  if (packed.length) bad.push(`compressed (${packed.join(', ')})`);
  const read = (i) => {
    const a = acc[i], v = g.bufferViews[a.bufferView], n = { SCALAR: 1, VEC3: 3, VEC4: 4, MAT4: 16 }[a.type], s = { 5121: 1, 5123: 2, 5126: 4 }[a.componentType];
    const at = (v.byteOffset ?? 0) + (a.byteOffset ?? 0), step = v.byteStride ?? n * s, dv = new DataView(bin.buffer, bin.byteOffset);
    const one = (p) => (s === 4 ? dv.getFloat32(p, true) : s === 2 ? dv.getUint16(p, true) / (a.normalized ? 65535 : 1) : dv.getUint8(p) / (a.normalized ? 255 : 1));
    return (k) => Array.from({ length: n }, (_, c) => one(at + k * step + c * s));
  };
  nodes.forEach((n, ni) => {
    if (n.mesh === undefined || !world[ni] || /^(Field|Aura)/.test(n.name)) return; // (light, not the thing itself)
    const skin = n.skin === undefined ? null : g.skins[n.skin];
    const ibm = skin && read(skin.inverseBindMatrices), J = skin?.joints.map((j, k) => mul(world[j] ?? id4(), ibm(k)));
    for (const p of g.meshes[n.mesh].primitives) {
      prims++;
      tris += acc[p.indices ?? p.attributes.POSITION].count / 3;
      if (packed.length) continue;
      if (p.attributes.JOINTS_1 !== undefined) bad.push('more than 4 bones on some points');
      const P = read(p.attributes.POSITION), j = J && read(p.attributes.JOINTS_0), w = J && read(p.attributes.WEIGHTS_0);
      for (let k = 0; k < acc[p.attributes.POSITION].count; k++) {
        const v = P(k), ms = J ? j(k).map((q, c) => [J[q], w(k)[c]]) : [[world[ni], 1]];
        for (let c = 0; c < 3; c++) { let s = 0; for (const [m, f] of ms) if (f) s += f * (m[c] * v[0] + m[4 + c] * v[1] + m[8 + c] * v[2] + m[12 + c]); lo[c] = Math.min(lo[c], s); hi[c] = Math.max(hi[c], s); }
      }
    }
  });
  const size = hi.map((h, c) => h - lo[c]), clips = (g.animations ?? []).map((a) => a.name), want = M[name];
  if (!prims) bad.push('no mesh');
  for (const im of g.images ?? []) {
    if (im.bufferView === undefined) { bad.push('texture not packed into the file'); continue; }
    const at = g.bufferViews[im.bufferView].byteOffset ?? 0;
    if (im.mimeType !== 'image/png') { note.push(`texture is ${im.mimeType}, not PNG`); continue; }
    const px = [bin.readUInt32BE(at + 16), bin.readUInt32BE(at + 20)], most = name === 'Bride' ? 256 : 128;
    if (Math.max(...px) > most) bad.push(`texture ${px.join('×')}, should be ${most}×${most}`);
  }
  if (!g.images?.length) note.push('no texture');
  if (want) {
    const [h, most, cl, so] = want;
    if (!packed.length && Math.abs(size[1] / h - 1) > 0.25) bad.push(`${size[1].toFixed(2)} m tall, should be about ${h}`);
    if (!packed.length && name !== 'RatMaw' && Math.abs(lo[1]) > 0.1 * h) bad.push(`feet at ${lo[1].toFixed(2)} m, should be 0`);
    if (tris > most) note.push(`${tris} triangles, ${most} at most`);
    if (prims > 2) note.push(`${prims} meshes or materials: 1 draws fastest`);
    if (!g.skins?.length) bad.push('no skeleton');
    const gone = cl.split(' ').filter((c) => !clips.includes(c)); if (gone.length) bad.push(`no ${gone.join(', ')}`);
    const extra = clips.filter((c) => !cl.split(' ').includes(c)); if (extra.length) note.push(`also has ${extra.join(', ')}`);
    const no = (so ?? '').split(' ').filter((s) => s && !nodes.some((n) => n.name === s)); if (no.length) bad.push(`no ${no.join(', ')}`);
  } else if (name in THINGS) {
    const big = Math.max(...size), s = THINGS[name]; if (s && !packed.length && Math.abs(big / s - 1) > 0.5) bad.push(`${(big * 100).toFixed(0)} cm, should be about ${s * 100}`);
  } else note.push('not a name in the README');
  return { name, bad, note, facts: `${size.map((s) => s.toFixed(2)).join(' × ')} m, ${tris} triangles, clips: ${clips.join(' ') || 'none'}` };
}

const args = process.argv.slice(2), from = args.length ? args : [new URL('../models/level-2', import.meta.url).pathname];
const files = from.flatMap((p) => (statSync(p).isDirectory() ? readdirSync(p).filter((f) => f.endsWith('.glb')).map((f) => join(p, f)) : [p]));
let wrong = 0;
for (const f of files) {
  let r; try { r = check(f); } catch (e) { r = { name: basename(f), bad: [`can't be read: ${e.message}`], note: [], facts: '' }; }
  if (r.bad.length) wrong++;
  console.log(`${r.bad.length ? 'FIX' : 'ok '}  ${r.name}: ${r.facts}`); for (const b of r.bad) console.log(`       ✗ ${b}`); for (const n of r.note) console.log(`       · ${n}`);
}
if (!args.length) { const have = new Set(files.map((f) => basename(f, '.glb'))), left = [...Object.keys(M), ...Object.keys(THINGS)].filter((n) => !have.has(n)); console.log(left.length ? `Still to come: ${left.join(', ')}` : 'All here.'); }
process.exit(wrong ? 1 : 0);
