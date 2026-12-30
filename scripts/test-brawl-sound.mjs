// node scripts/test-brawl-sound.mjs: what the Covenant's fight sounds like,
// without a browser. A pretend audio context counts every sample that starts,
// while bots play a whole fight; a guest hears it from the same snapshots sent
// over the wire (JSON), so the two have to hear the same things.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Brawl } from '../js/ragdoll.js';
import { helpers } from '../js/limbs.js';
import { BrawlSound } from '../js/brawl-sound.js';

const root = new URL('..', import.meta.url);
globalThis.fetch = async url => {
  const bytes = readFileSync(new URL(url, root));
  return { ok: true, arrayBuffer: async () => bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) };
};
const param = () => ({ value: 1, setTargetAtTime(v) { this.value = v; } });
const node = () => ({ connect: n => n, gain: param() });
function fakeAudio(heard) {
  return class {
    constructor() { this.state = 'running'; this.currentTime = 0; this.destination = node(); }
    resume() {}
    createGain() { return node(); }
    createDynamicsCompressor() { return { connect() {}, threshold: {}, knee: {}, ratio: {}, attack: {}, release: {} }; }
    createBuffer(c, n) { const d = new Float32Array(n); return { getChannelData: () => d, duration: n / 22050 }; }
    decodeAudioData(data, ok) { ok({ duration: 84 }); }
    createBufferSource() {
      const src = { ...node(), playbackRate: param(), start() { heard.push(src.buffer?.name ?? (src.loop ? 'song' : '?')); } };
      return src;
    }
  };
}
async function listen(round) {
  const heard = [];
  globalThis.window = { AudioContext: fakeAudio(heard) };
  const sound = new BrawlSound();
  sound.unlock();
  await new Promise(ok => setTimeout(ok, 50));
  // Name each decoded take after its sample, to read back what played.
  for (const [name, takes] of sound.takes) for (const [buffer] of takes) buffer.name = name;
  const sim = new Brawl();
  const docks = [1.2, 2, 2.8, 3.6, 4.1, 4.5, 4.9];
  sound.hear(round({ ...sim.snapshot(), phase: 'title', link: 6, end: 0 }), docks);
  for (let link = 0; link <= 6; link += 0.05) sound.hear(round({ ...sim.snapshot(), phase: 'link', link, end: 0 }), docks);
  while (sim.hp && sim.enemy && sim.t < 120) {
    sim.step(helpers(sim.t, sim.boss.getPosition().x - sim.torso.getPosition().x));
    sound.hear(round({ ...sim.snapshot(), phase: 'fight', link: 6, end: 0 }), docks);
  }
  sound.hear(round({ ...sim.snapshot(), phase: 'over', link: 6, end: 0 }), docks);
  return heard;
}
const count = (heard, name) => heard.filter(n => n === name).length;
const host = await listen(s => s);
const guest = await listen(s => JSON.parse(JSON.stringify(s)));
assert.deepEqual(guest, host, 'a guest hears what the host hears');
assert.equal(count(host, 'song'), 1, 'the music starts once');
assert.equal(count(host, 'uiStart'), 1);
assert.equal(count(host, 'clang') >= 7, true, 'every guest docks with a clang');
assert.ok(count(host, 'heavy') >= 3, 'blows land');
assert.ok(count(host, 'stepMetal') >= 6, 'it walks');
assert.ok(count(host, 'sdLash') >= 1, 'it is shot at');
assert.ok(count(host, 'sdChoke') === 1 && count(host, 'clear') === 1, 'Yog-Sausoth goes down');
assert.ok(count(host, 'sdRear') === 1, 'it rages once');
console.log('Fight sounds OK:', Object.entries(host.reduce((a, n) => (a[n] = (a[n] || 0) + 1, a), {})).map(e => e.join(' ')).join(', '));
