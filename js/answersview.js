// What you see and hear of the portals' answers (answers.js has the rules): each lights up and sings as it's led; the one that won't stays dark, he bows to it, and the music drops away
// under him till it's over. The music's kept in step with the level's clock for as long as you're in front of them, so what's led is led on the beat, and it's the same bar for everybody.
import * as THREE from 'three';
import { BEAT, PAIRS, ROUND, facing, singing, turned } from './answers.js';
import { MUSIC_URL } from './audio.js';

// Another song? Put it in here: at: s into the file that a phrase starts; long: s of it to go round, a whole number of rounds. (Its phrase isn't ROUND s long? Change ROUND and BEAT.) One that
// isn't in here still plays, and drops away, but not in step
const SONGS = { [MUSIC_URL]: { at: 0.085, long: 176 } }; // (Titan Maw: 120 beats a minute, and it comes round every 8 s)
const NOTES = [164.8, 196, 220, 246.9, 293.7, 329.6]; // Hz, a pair each; the one on his left's a fifth up
const LOUD = 0.2; // a voice: under the music, or you'd never notice it go
const QUIET = 0.06; // how much of the music's left while he bows
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const [SHUT, LIT, OPEN] = [[0x1f5f80, 0x04101a, 0.88], [0xe2faff, 0xc4f1ff, 0.95], [0x59d3e8, 0x2f9fb8, 0.6]].map(([a, b, c]) => [new THREE.Color(a), new THREE.Color(b), c]);
const ease = (k) => ((k = Math.max(0, Math.min(1, k))), k * k * (3 - 2 * k));

export class Answers {
  constructor(look) {
    this.look = look;
    this.rings = look.rings.map((g, i) => {
      const own = [0, 1].map((k) => {
        const m = new THREE.MeshBasicMaterial({ fog: false, ...(k ? { transparent: true, depthWrite: false, side: THREE.DoubleSide } : {}) });
        look.mats.set(`answer${i}${k}`, m); // (so it goes with the rest of them)
        return (g.children[k].material = m);
      });
      return { g, rim: own[0], in: own[1] };
    });
    // the light of his face, on the one that's home
    const m = new THREE.MeshBasicMaterial({ color: 0x9fdcf5, transparent: true, opacity: 0, depthWrite: false, fog: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending });
    look.mats.set('answerbeam', m);
    this.beam = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 0.5, 1, 14, 1, true), m);
    this.beam.visible = false, (this.beam.frustumCulled = false);
    this.beam.userData.moves = true;
    look.root.add(this.beam);
  }

  // lord: him (leapshorror.js)
  update(T, d, away, lord) {
    const { sound, camera } = this.look.game;
    const { x, y, z } = camera.position;
    const [way, sung] = d.lp?.c ?? [-1, -1];
    const at = singing(T);
    const home = at.b >= 0 && PAIRS[at.b].includes(way);
    this.rings.forEach((o, i) => {
      const lit = at.b >= 0 && i !== way && PAIRS[at.b].includes(i) ? 1 - 0.6 * at.k ** 2 : 0;
      const from = at.open ? OPEN : SHUT;
      o.rim.color.lerpColors(from[0], LIT[0], lit), o.in.color.lerpColors(from[1], LIT[1], lit), (o.in.opacity = from[2] + (LIT[2] - from[2]) * lit);
    });
    const here = !away && facing(x, y - 1.5, z);
    if (lord && !away && z > 5 && z < 80 && way >= 0) this.lead(lord, at, home, turned(T, sung), this.rings[way].g.position);
    else this.beam.visible = false;
    if (!here) return void ((this.cue = undefined), (this.off = 0));
    keep(sound, T, (this.off ??= 0), (n) => (this.off = n));
    const cue = at.n * 10 + at.b;
    if (cue === this.cue) return;
    const first = this.cue === undefined;
    this.cue = cue;
    if (first || at.b < 0 || at.k > 0.5) return;
    // (who's to your left and who's to your right)
    camera.getWorldDirection(_v);
    for (const i of PAIRS[at.b]) {
      if (i === way) continue;
      const p = this.rings[i].g.position;
      const l = Math.hypot(p.x - x, p.z - z) || 1;
      sing(sound, NOTES[at.b] * (i % 6 < 3 ? 1 : 1.498), (-(p.x - x) * _v.z + (p.z - z) * _v.x) / l, home ? 0.6 : 1);
    }
    if (home) hush(sound, BEAT * (1 - at.k));
  }

  // Him: his arms go up for each of them; and down he goes, all of him, for the one
  lead(lord, at, home, shows, to) {
    const { root } = lord;
    const bow = home ? ease(at.k * 3) * ease((1 - at.k) * 4) : 0;
    const p = root.position;
    const side = Math.atan2(to.x - p.x, to.z - p.z);
    const back = Math.atan2(Math.sin(side - Math.PI), Math.cos(side - Math.PI));
    root.rotation.set(0.42 * bow, Math.PI + back * (shows ? 1.6 : 0), 0, 'YXZ');
    lord.sway.value = home ? 0.3 - 1.3 * bow : at.b >= 0 ? 0.3 + 0.9 * Math.sin(at.k * Math.PI) : 0.3;
    this.beam.visible = shows;
    if (!shows) return;
    root.updateMatrixWorld();
    const face = lord.eyes[0] ? lord.eyes[0].getWorldPosition(_a) : _a.set(p.x, p.y + 40, p.z);
    _b.copy(to).sub(face);
    const l = _b.length();
    this.beam.position.copy(face).addScaledVector(_b, 0.5), this.beam.scale.set(1, l, 1), this.beam.quaternion.setFromUnitVectors(UP, _b.divideScalar(l));
    this.beam.material.opacity = home ? 0.42 : 0.2;
  }
}
const UP = V(0, 1, 0);
const [_v, _a, _b] = [V(0, 0, 0), V(0, 0, 0), V(0, 0, 0)];

// One of them answering: a voice, more or less
function sing(sound, hz, pan, loud) {
  const { ctx, fx } = sound ?? {};
  if (!ctx || !fx || ctx.state !== 'running') return;
  const t = ctx.currentTime;
  const out = ctx.createGain();
  out.gain.setValueAtTime(0, t), out.gain.linearRampToValueAtTime(LOUD * loud, t + 0.05), out.gain.setTargetAtTime(0, t + 0.38, 0.13);
  const side = ctx.createStereoPanner?.();
  if (side) (side.pan.value = Math.max(-0.9, Math.min(0.9, pan))), out.connect(side).connect(fx);
  else out.connect(fx);
  const mouths = [[620, 7, 1], [1050, 9, 0.6], [2500, 9, 0.2]].map(([f, q, g]) => {
    const b = Object.assign(ctx.createBiquadFilter(), { type: 'bandpass' });
    const v = ctx.createGain();
    (b.frequency.value = f), (b.Q.value = q), (v.gain.value = g), b.connect(v).connect(out);
    return b;
  });
  const all = [0.5, 0.996, 1, 1.005].map((k) => {
    const o = Object.assign(ctx.createOscillator(), { type: 'sawtooth' });
    o.frequency.setValueAtTime(hz * k * 0.94, t), o.frequency.exponentialRampToValueAtTime(hz * k, t + 0.07);
    for (const b of mouths) o.connect(b);
    o.start(t), o.stop(t + 1.1);
    return o;
  });
  all[0].onended = () => (out.disconnect(), side?.disconnect());
}

// The music: on for as long as you're here, whether anybody's fighting or not (audio.js followFight), and in step. off: s it's been out of step for
function keep(sound, T, off, set) {
  const { ctx } = sound ?? {};
  if (!ctx || !sound.musicOut || typeof sound.track?.getChannelData !== 'function') return;
  const t = ctx.currentTime;
  sound.started = true, (sound.lastFight = t);
  const song = SONGS[sound.song] ?? { at: 0, long: sound.track.duration, any: true };
  if (!sound.music) return; // (it's on its way)
  if (sound.answering?.src === sound.music) {
    if (song.any || sound.answering.goes > 2) return; // (a machine that can't keep up: better out of step than jumping about)
    const by = (((t - sound.answering.t0 - T + ROUND / 2) % ROUND) + ROUND) % ROUND - ROUND / 2;
    if (Math.abs(by) < 0.07) return void (off && set(0));
    if (!off) return void set(t);
    if (t - off < 0.6) return; // (the clock's only catching up)
  }
  // the same song, from as near as there is to where it had got to
  const goes = sound.answering?.src === sound.music ? sound.answering.goes + 1 : 0;
  const was = (((t - sound.musicT0 - song.at) % song.long) + song.long) % song.long;
  const from = song.any ? was : (Math.floor(was / ROUND) * ROUND + (((T % ROUND) + ROUND) % ROUND)) % song.long;
  const src = Object.assign(ctx.createBufferSource(), { buffer: sound.track, loop: true, loopStart: song.at, loopEnd: Math.min(sound.track.duration, song.at + song.long) });
  const dip = ctx.createGain();
  dip.gain.setValueAtTime(0, t), dip.gain.linearRampToValueAtTime(1, t + 0.06);
  src.connect(dip).connect(sound.musicOut);
  src.onended = () => dip.disconnect();
  src.start(t, song.at + from);
  sound.music.stop(t + 0.03);
  (sound.music = src), (sound.musicT0 = t - song.at - from), (sound.answering = { src, dip, t0: t - from, goes });
  set(0);
}
function hush(sound, s) {
  const { ctx, answering } = sound ?? {};
  if (!ctx || !answering || answering.src !== sound.music) return;
  const [g, t] = [answering.dip.gain, ctx.currentTime];
  g.cancelScheduledValues(t), g.setTargetAtTime(QUIET, t, 0.025), g.setTargetAtTime(1, t + Math.max(0.1, s), 0.02);
}
