// What the dinotanks sound like: recordings (animals, engines, tracks, guns; Freesound, CC0), layered and packed by scripts/dinotanks.py into audio/dinotanks.bin.
// This reads the pack, once, and only when level 4 wants it (nothing's fetched before: it's 1 MB the rest of the game doesn't need). tank-sound.js plays it.
// Whatever isn't in the pack yet still comes from the old sums (tank-synth.js), till all eight have theirs.
import { THROATS as OLD, gape as oldGape } from './tank-synth.js';

export const BANK = 'audio/dinotanks.bin';
// Which of the T. rex's takes, while he picks (?rex=abca: its roar, engine, tracks and gun). Only for trying them: nothing on the screen says so
const pick = typeof location === 'object' ? new URLSearchParams(location.search).get('rex') ?? '' : '';
export const REX = [...'roar engine tracks chain'.split(' ')].reduce((o, k, i) => ((o[k] = 'abc'.indexOf(pick[i] ?? 'a') >= 0 ? 'abc'.indexOf(pick[i] ?? 'a') : 0), o), {});

let index = null, bytes = null, loading = null;
export const loaded = () => Boolean(index);
export function loadBank() {
  loading ??= fetch(BANK)
    .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(BANK + ': ' + r.status))))
    .then(useBank)
    .catch((e) => ((loading = null), console.warn(e)));
  return loading;
}
// (and from anywhere: scripts/test-voices.mjs hands it the file)
export function useBank(data) {
  const size = new DataView(data).getUint32(0, true);
  index = JSON.parse(new TextDecoder().decode(new Uint8Array(data, 4, size)));
  bytes = new Uint8Array(data, 4 + size);
  return index;
}
export const has = (name) => Boolean(index?.[name]);
export const info = (name) => index?.[name];
// Its samples, as they were packed (IMA ADPCM, 4 bits each: as js/audio.js's), and how loud to play them back
export function samples(name, take = 0) {
  const e = index?.[name], t = e?.t[take];
  if (!t) return null;
  const out = new Float32Array(t[1]);
  unpack(bytes, t[0], out, t[4]);
  return { pcm: out, rate: e.r, gain: t[2], loop: Boolean(e.loop) };
}
const INDEX = [-1, -1, -1, -1, 2, 4, 6, 8];
const STEPS = [7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 19, 21, 23, 25, 28, 31, 34, 37, 41, 45, 50, 55, 60, 66, 73, 80, 88, 97, 107, 118, 130, 143, 157, 173, 190, 209, 230, 253, 279, 307, 337, 371, 408, 449, 494, 544, 598, 658, 724, 796, 876, 963, 1060, 1166, 1282, 1411, 1552, 1707, 1878, 2066, 2272, 2499, 2749, 3024, 3327, 3660, 4026, 4428, 4871, 5358, 5894, 6484, 7132, 7845, 8630, 9493, 10442, 11487, 12635, 13899, 15289, 16818, 18500, 20350, 22385, 24623, 27086, 29794, 32767];
// (from: where the 4 bits start, for a loop: where its own end leaves them)
export function unpack(b, at, out, [v, k] = [0, 0]) {
  for (let i = 0; i < out.length; i++) {
    const c = i & 1 ? b[at + (i >> 1)] >> 4 : b[at + (i >> 1)] & 15, s = STEPS[k];
    const d = (s >> 3) + (c & 4 ? s : 0) + (c & 2 ? s >> 1 : 0) + (c & 1 ? s >> 2 : 0);
    v = Math.max(-32768, Math.min(32767, c & 8 ? v - d : v + d));
    k = Math.max(0, Math.min(88, k + INDEX[c & 7]));
    out[i] = v / 32768;
  }
}

// The eight, by seat: their names, and how long each one's roar is (the recorded one's, once it's here)
export const roarOf = (seat) => (seat === 0 ? REX.roar : 0);
export const THROATS = OLD.map((v, seat) => ({
  name: v.name,
  get long() { const e = index?.['roar ' + seat]; return e ? e.t[roarOf(seat)][1] / e.r : v.long; },
}));
// How far open its mouth is, t seconds into its roar: 0 to 1 (60 a second, from how loud the recording is as it goes)
export function gape(seat, t) {
  const e = index?.['roar ' + seat];
  if (!e) return oldGape(seat, t);
  const m = e.t[roarOf(seat)][3];
  if (!(t >= 0) || !m) return 0;
  const i = t * 60, a = Math.floor(i);
  return a + 1 >= m.length ? 0 : m[a] + (m[a + 1] - m[a]) * (i - a);
}
