#!/usr/bin/env node
// How long each line's recording is, in seconds, into js/voice-lengths.js: Grace and everybody take turns by it (js/grace.js lineTime). The build runs it, so
// it's always right; commit the file when it changes. A real recording wins over a placeholder, as in the game.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
export const FILE = join(root, 'js', 'voice-lengths.js');

// An mp3's length, by counting its frames (any of MPEG 1, 2 and 2.5, layer 3)
function mp3(b) {
  let i = b.toString('latin1', 0, 3) === 'ID3' ? 10 + ((b[6] << 21) | (b[7] << 14) | (b[8] << 7) | b[9]) : 0;
  const RATE = [[0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320], [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160]];
  let s = 0;
  while (i < b.length - 4) {
    const [v, layer, r, f] = [(b[i + 1] >> 3) & 3, (b[i + 1] >> 1) & 3, b[i + 2] >> 4, (b[i + 2] >> 2) & 3];
    if (b[i] !== 0xff || (b[i + 1] & 0xe0) !== 0xe0 || layer !== 1 || !r || r === 15 || f === 3 || v === 1) {
      i++;
      continue;
    }
    const hz = [44100, 48000, 32000][f] / (v === 3 ? 1 : v === 2 ? 2 : 4);
    const n = v === 3 ? 1152 : 576;
    s += n / hz;
    i += Math.floor(((n / 8) * RATE[v === 3 ? 0 : 1][r] * 1000) / hz) + ((b[i + 2] >> 1) & 1);
  }
  return s;
}

export function lengths() {
  const out = {};
  for (const dir of ['placeholder', 'grace']) {
    const at = join(root, 'audio', dir);
    if (existsSync(at)) for (const f of readdirSync(at)) if (f.endsWith('.mp3')) out[f.slice(0, -4)] = Math.round(mp3(readFileSync(join(at, f))) * 100) / 100;
  }
  // (each guest hears their own: as long as the longest)
  out.start2 = Math.max(0, ...Object.entries(out).filter(([id]) => id.startsWith('start2')).map(([, s]) => s));
  return out;
}
export const text = () => `// Made by scripts/voice-lengths.mjs, from the recordings: don't edit it. s, by line\nexport const LENGTHS = ${JSON.stringify(Object.fromEntries(Object.entries(lengths()).sort(([a], [b]) => (a < b ? -1 : 1))), null, 1)};\n`;
export function write() {
  const now = text();
  if (!existsSync(FILE) || readFileSync(FILE, 'utf8') !== now) writeFileSync(FILE, now);
}
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) write();
