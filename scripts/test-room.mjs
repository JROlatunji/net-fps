// Substitute the connection only. Exercise the production session protocol,
// binary packer, compressed snapshots and guest prediction without signaling.
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { EventEmitter } from 'node:events';
import { pack, unpack } from 'peerjs-js-binarypack';
const peers = new Map();
class Link extends EventEmitter {
  open = true;
  close() {
    this.open = false;
  }
  send(m) {
    const buf = pack(m);
    queueMicrotask(() => this.other.emit('data', unpack(buf)));
  }
}
globalThis.TestPeer = class extends EventEmitter {
  constructor(id) {
    super();
    peers.set(id, this);
    queueMicrotask(() => this.emit('open'));
  }
  connect(id) {
    const a = new Link(),
      b = new Link();
    a.other = b;
    b.other = a;
    queueMicrotask(() => {
      peers.get(id).emit('connection', b);
      b.emit('open');
    });
    return a;
  }
  destroy() {
    this.destroyed = true;
  }
};
const result = await build({
  entryPoints: ['js/p2p.js'],
  bundle: true,
  write: false,
  format: 'esm',
  plugins: [
    {
      name: 'local',
      setup(b) {
        b.onResolve({ filter: /^peerjs$/ }, () => ({ path: 'peerjs', namespace: 'mock' }));
        b.onLoad({ filter: /.*/, namespace: 'mock' }, () => ({ contents: 'export const Peer=globalThis.TestPeer;' }));
      },
    },
  ],
});
const { hostGame, joinGame } = await import(
  'data:text/javascript;base64,' + Buffer.from(result.outputFiles[0].contents).toString('base64')
);
const host = await hostGame({ name: 'Host', char: 'groom' });
const join = (i) => joinGame({ code: host.code, name: 'Guest ' + i, char: 'dj' });
const guests = [];
try {
  guests.push(await join(1));
  guests.push(...(await Promise.all(Array.from({ length: 14 }, (_, i) => join(i + 2)))));
  await assert.rejects(join(17), /full/);
  for (const p of guests) p.input({ dt: 0.04, f: 1 });
  await new Promise((r) => setTimeout(r, 350));
  for (const p of guests) {
    // (one team: no squad seats or tables in the snapshot)
    assert.ok(p.entities()['d:0']);
    assert.equal(p.entities()['d:0'].seats, undefined);
    assert.equal(p.debug().pending, 0);
    assert.equal(Object.keys(p.roster()).length, 16);
  }
  await guests.pop().leave();
  await new Promise((r) => setTimeout(r, 160));
  assert.equal(host.debug().players.length, 14);
  console.log('Room passed • host, 15 guests, overflow refusal, inputs, snapshots and departure');
} finally {
  for (const p of guests) await p.leave();
  await host.leave();
}

// Hosted by an observer (the TV): no player of its own, so 16 guests fit; time
// waits for the first; the level can be replayed from it
const tv = await hostGame({ observer: true });
const crowd = [];
try {
  await new Promise((r) => setTimeout(r, 150));
  assert.equal(tv.world.time, 0);
  assert.deepEqual([tv.world.players.size, Object.keys(tv.roster()).length], [0, 0]);
  const enter = (i) => joinGame({ code: tv.code, name: i % 2 ? 'Best Man' : 'best man', char: 'bestman' });
  crowd.push(await enter(1));
  crowd.push(...(await Promise.all(Array.from({ length: 15 }, (_, i) => enter(i + 2)))));
  await assert.rejects(enter(17), /full/);
  await new Promise((r) => setTimeout(r, 300));
  assert.ok(tv.world.time > 0);
  assert.equal(tv.world.players.size, 16);
  assert.ok(!tv.world.players.has(tv.myId));
  assert.equal(Object.keys(crowd[0].roster()).length, 16);
  // (nobody shares a name, however many ask for the same one)
  const names = Object.values(tv.roster()).map((r) => r.name.toLowerCase());
  assert.equal(new Set(names).size, 16, names.join(', '));
  assert.ok(names.includes('best man') && names.includes('best man 16'), names.join(', '));
  // (nor a character, while there are any left: all thirteen are out, one groom)
  const chars = Object.values(tv.roster()).map((r) => r.char);
  assert.equal(new Set(chars).size, 13, chars.join(', '));
  assert.equal(chars.filter((c) => c === 'groom').length, 1);
  assert.equal(tv.world.players.get(crowd[1].myId).char, tv.roster()[crowd[1].myId].char);
  // (trouble with the matchmaking server must not close the room, nor must a
  // guest whose page is hidden, sending no inputs, be taken for gone)
  const [, line] = [...peers].find(([id]) => id?.endsWith(tv.code));
  line.emit('error', { type: 'network' });
  assert.ok(!line.destroyed, 'the room outlives an error');
  await new Promise((r) => setTimeout(r, 9000));
  assert.equal(tv.world.players.size, 16, 'silent guests stay in');
  tv.world.kills = 5;
  tv.replay();
  assert.equal(tv.world.kills, 5); // (not before it's over)
  tv.world.dir.stage = 'demo';
  tv.replay();
  assert.equal(tv.world.kills, 0);
  assert.notEqual(tv.world.dir.stage, 'demo');
  console.log('Observer passed • no player of its own, 16 guests, waits for the first, outlives an error, keeps silent guests, replay');
} finally {
  for (const p of crowd) await p.leave();
  await tv.leave();
}
