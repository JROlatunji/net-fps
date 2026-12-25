// The recording of the wedding's bar (js/record.js): is what matters in it, and can it be read? node scripts/test-record.mjs
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { BotTeam } from '../js/bot.js';
import { CHEM_CP, LAB } from '../js/level2.js';
import { Recorder } from '../js/record.js';
import { createWorld, tickWorld } from '../js/sim.js';

const play = (rec, seed) => {
  const w = createWorld({ map: LAB, seed, startCp: CHEM_CP });
  const roster = {};
  const bots = new BotTeam({ world: w, observer: true, isHost: true, myId: null, roster: () => roster });
  for (const c of ['groom', 'maid', 'dj', 'mother']) bots.add(c);
  for (let t = 0; t < 300 && w.dir.stage !== 'bride'; t += 1 / 30) {
    bots.step(1 / 60);
    bots.step(1 / 60);
    tickWorld(w, 1 / 30);
    rec?.look(w, bots);
  }
  return JSON.stringify([w.time, [...w.players.values()].map((p) => [p.m.x, p.m.z, p.c.hp])]);
};
const rec = new Recorder();
play(rec, 3);
play(rec, 4);
const got = JSON.parse(rec.text());
assert.equal(got.looks.at(-1).g, 2, 'two games, one after another');
assert(got.looks.some((l) => l.c[0] === 'held' && l.p.some((p) => p[11]?.startsWith('carry'))), 'who has it, and that it’s their job');
assert(got.looks.some((l) => l.h?.length), 'the enemies');
assert(['chemthrow', 'chemtake'].every((k) => got.events.some((e) => e.k === k)));
const file = join(mkdtempSync(join(tmpdir(), 'bar-')), 'r.json.gz');
const zip = gzipSync(rec.text());
writeFileSync(file, zip);
const said = execFileSync('node', [new URL('./read-recording.mjs', import.meta.url).pathname, file, '4'], { encoding: 'utf8' });
assert(/bar 4/.test(said) && /GOT THERE/.test(said), said);
console.log(`ok: ${got.looks.length} looks, ${(zip.length / 1e6).toFixed(1)} MB`);
if (process.env.SHOW) console.log(said);
