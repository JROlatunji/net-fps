// Down, and watching the others (js/downcam.js), no browser: when it comes on, when it doesn't, and that your own
// place and the way you face are left alone.
//   node scripts/test-downcam.mjs
import assert from 'node:assert/strict';
import { rmSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build } from 'esbuild';

const out = join(tmpdir(), `downcam-${process.pid}.mjs`);
await build({ stdin: { contents: `export * from './downcam.js'; export { Vector3 } from 'three';`, resolveDir: fileURLToPath(new URL('../js/', import.meta.url)) }, bundle: true, format: 'esm', platform: 'node', outfile: out, logLevel: 'error' });
globalThis.document = { body: { classList: { add() {}, remove() {} } } };
const { DOWN_FOR, Vector3, fromDownCam, stopDownCam, updateDownCam } = await import(pathToFileURL(out)).finally(() => rmSync(out, { force: true }));

const game = (over) => ({ net: { myId: 'me' }, obs: null, explore: false, pos: new Vector3(1, 0, 2), yaw: 0.5, cam: { fovSet: 80, punch: 1 }, ...over });
// (each is up: 0, or down: 1)
const view = (who) => Object.fromEntries(Object.entries(who).flatMap(([id, down]) => [[id, {}], ['c:' + id, { down }]]));
let now = 0;
const run = (g, who, s) => { for (let t = 0; t < s; t += 0.05) updateDownCam(g, view(who), (now += 0.05)); return Boolean(g.watch); };

let g = game();
assert.ok(!run(g, { me: 0, a: 0 }, 5), 'not while you’re up');
assert.ok(!run(g, { me: 1, a: 0 }, DOWN_FOR - 0.2), 'not straight away');
assert.ok(run(g, { me: 1, a: 0 }, 0.3), 'after 2 s');
assert.ok(run(g, { me: 1, a: 1 }, 1), 'it stays on if they go down too');
fromDownCam(g, () => { assert.equal(g.obs, g.watch); g.pos.set(9, 9, 9); g.yaw = 3; });
assert.deepEqual([g.obs, ...g.pos.toArray(), g.yaw], [null, 1, 0, 2, 0.5], 'your own place and facing are left alone');
assert.deepEqual([...g.watch.pos.toArray(), g.watch.yaw], [9, 9, 9, 3], 'and the camera’s are kept');
assert.ok(!run(g, { me: 0, a: 0 }, 0.05), 'off as soon as you’re up');
assert.equal(g.cam.fovSet, 0, 'with your own view put back');
assert.ok(!run(g, { me: 1, a: 0 }, 1), 'and the 2 s start again');
assert.ok(!run(game(), { me: 1 }, 5), 'not on your own');
assert.ok(!run(game(), { me: 1, a: 1 }, 5), 'nor with everybody down');
assert.ok(!run(game({ obs: {} }), { a: 0 }, 5), 'the TV’s its own');
assert.ok(!run(game({ again: true }), { me: 1, a: 0 }, 5), 'nor over the bride’s own scene');
g = game();
run(g, { me: 1, a: 0 }, 3);
stopDownCam(g);
assert.equal(g.watch, null, 'gone with the game');
console.log('down for 2 s, then the TV’s camera till you’re up: ok');
