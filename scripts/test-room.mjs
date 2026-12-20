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
  destroy() {}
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
