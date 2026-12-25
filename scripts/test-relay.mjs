// The relay (js/relay.js, relay/worker.js), with Cloudflare's end faked: who gets a login, what's in it, and that a room
// still opens without one. For the real thing: the game with ?relay=only on two devices (relay/README.md).
import assert from 'node:assert/strict';
import worker from '../relay/worker.js';
import { linkConfig } from '../js/relay.js';

const SITE = 'https://jrolatunji.github.io', URL_ = 'https://relay.test/', env = { TURN_KEY_ID: 'id', TURN_KEY_TOKEN: 'secret' };
let up = true, asked = null;
const cloudflare = async (url, init) => {
  asked = { url, init };
  return up ? Response.json({ iceServers: [
    { urls: ['stun:stun.cloudflare.com:3478', 'stun:stun.cloudflare.com:53'] },
    { urls: ['turn:turn.cloudflare.com:53?transport=udp', 'turn:turn.cloudflare.com:3478?transport=udp', 'turns:turn.cloudflare.com:443?transport=tcp'], username: 'u', credential: 'c' },
  ] }, { status: 201 }) : new Response('no', { status: 500 });
};
const ask = (origin, method = 'GET') => worker.fetch(new Request(URL_, { method, headers: origin ? { Origin: origin } : {} }), env);

globalThis.fetch = cloudflare;
for (const o of [null, 'https://elsewhere.example']) assert.equal((await ask(o)).status, 403);
assert.equal((await ask(SITE, 'POST')).status, 405);
assert.equal(asked, null, 'nobody else gets as far as Cloudflare');
const res = await ask(SITE), text = await res.text();
assert.equal(res.headers.get('access-control-allow-origin'), SITE);
assert.ok(asked.url.includes('/keys/id/') && asked.init.headers.Authorization === 'Bearer secret');
assert.ok(!text.includes('secret') && !/:53\b(?!\d)/.test(text), text);
assert.equal(JSON.parse(text).iceServers[1].username, 'u');

// the page's side, asking the Worker
globalThis.location = { search: '' };
const page = (url, init) => (url === URL_ ? ask(SITE) : cloudflare(url, init));
globalThis.fetch = page;
const turns = (c) => c.iceServers.flatMap((s) => s.urls).filter((u) => /^turns?:/.test(u)).length;
assert.equal(turns(await linkConfig(URL_)), 2);
assert.equal((await linkConfig(URL_, '?relay=only')).iceTransportPolicy, 'relay');
assert.equal((await linkConfig(URL_)).iceTransportPolicy, undefined);
console.warn = () => {};
up = false;
assert.equal(turns(await linkConfig(URL_)), 0, 'Cloudflare down: direct links only');
globalThis.fetch = async () => { throw new TypeError('offline'); };
const alone = await linkConfig(URL_);
assert.ok(turns(alone) === 0 && alone.iceServers.length, 'the function down: the same');
console.log('Relay passed • logins for our page only, no key given away, a room without it');
