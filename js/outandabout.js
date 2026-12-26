// Dr Quench, out in the church (three.js), for church.js: smacked out of the pump, up her throat and out of her mouth, and down by the buttons; round the room,
// saying hello to everybody; and off he goes again, the moment she breathes in. When: fluxpump.js DOC. He's only to look at: nothing hits him, and he's never in
// the way (the Groom's idea, Dec 26; how he does it is Claude's, NOT approved)
import { BRIDE as K, UP } from './level2.js';
import { DOCS, flyAt } from './bride.js';
import { DOC } from './fluxpump.js';
import { Squirt } from './squirt.js';

const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (v) => v * v * (3 - 2 * v);
// Where he goes, along the back of the church, and s at each
const ROUNDS = [DOC.spot[0], 21.5, 17.5, 8.2, 5.4, 10.4];
const STAY = 6.5;
const WALK = 2.6;
const UPSTAIRS = 0.75; // s of it that's still inside her

// Where he's got to, t s after he was smacked: [x, z, how far through a walk he is (0 to 1, or 0: stood still)]
export function roundsAt(t) {
  const s = Math.max(0, t - DOC.out - 2);
  const n = Math.floor(s / STAY);
  const k = clamp((s - n * STAY) / WALK);
  const [a, b] = [ROUNDS[n % ROUNDS.length], ROUNDS[(n + 1) % ROUNDS.length]];
  return [s ? a + (b - a) * soft(k) : DOC.spot[0], DOC.spot[1], s && k < 1 ? k : 0];
}
// A walk, for somebody whose model hasn't got one: a waddle, and quick about it. r: his root; s: how far through each step
export function waddle(r, s) {
  r.position.y += 0.09 * Math.abs(Math.sin(s));
  r.rotation.z = 0.13 * Math.sin(s);
}

export class OutAndAbout {
  constructor(church) {
    this.church = church;
    this.s = 9;
    // (and what comes up after him)
    this.squirt = new Squirt(church.root, { n: 260, lasts: 1.4, spurts: 4, floor: UP + 0.04 });
  }
  play(clip) {
    const { church } = this;
    if (church.hisClip === clip) return;
    const f = church.him;
    f.mixer.stopAllAction();
    f.mixer.clipAction(f.a.clips.get(clip)).reset().play();
    church.hisClip = clip;
  }
  // on: there's a fight; hq: where he is [DOCS, s of that]
  update(on, hq, time, dt) {
    const f = this.church.him;
    if (!f || !on || !hq) return this.squirt.update(-1, []);
    const at = DOCS[hq[0]];
    if (at !== this.at) (this.at = at), (this.s = hq[1]);
    else this.s = Math.abs(this.s + dt - hq[1]) > 0.35 ? hq[1] : this.s + dt;
    const t = this.s;
    const [ox, oy, oz] = K.vortex.mouth;
    this.squirt.update(at === 'out' ? t - UPSTAIRS : -1, [-3, 0.5, 3.5].map((x) => ({ from: [ox, oy, oz + 0.6], to: [ox + x, UP, oz + 9 + Math.abs(x)], s: 1.05 })), this.church.game.camera.position);
    const r = f.root;
    r.visible = at === 'back' || (at === 'out' && t > UPSTAIRS);
    if (!r.visible) return;
    this.church.throat.constant = 1e5;
    r.scale.setScalar(1.15);
    r.rotation.order = 'YXZ';
    f.mixer.update(dt);
    const [mx, my, mz] = K.vortex.mouth;
    if (at === 'back') {
      // (from wherever that was)
      const [x, z] = this.last ?? DOC.spot;
      const k = clamp(t / DOC.back);
      this.play('Struggle');
      r.position.set(...flyAt({ x, z }, k));
      r.rotation.set(-1.2 * soft(clamp(k * 3)), Math.PI + 7 * k * k, 0.5 * Math.sin(k * 11));
      return;
    }
    if (t < DOC.out) {
      const k = (t - UPSTAIRS) / (DOC.out - UPSTAIRS);
      this.play('Struggle');
      r.position.set(mx + (DOC.spot[0] - mx) * k, my + (UP - my) * k + 15 * k * (1 - k), mz + (DOC.spot[1] - mz) * k);
      r.rotation.set(TAU * 2 * k - 0.2, 0, 0);
      return;
    }
    const [x, z, walking] = roundsAt(t);
    this.last = [x, z];
    const eye = this.church.game.camera.position;
    const s = t - DOC.out;
    this.play(s < 1.2 ? 'Welcome' : this.church.game.hud?.speaker === 'Dr Quench' || Math.floor(t / STAY) % 3 === 2 ? 'Show' : 'Welcome');
    const way = roundsAt(t + 0.1)[0] > x ? 1 : -1;
    const want = walking ? (way * Math.PI) / 2 : Math.abs(eye.z - z) < 30 ? Math.atan2(eye.x - x, eye.z - z) : Math.PI;
    this.yaw = s < 0.1 ? Math.PI : (this.yaw ?? want) + Math.atan2(Math.sin(want - (this.yaw ?? want)), Math.cos(want - (this.yaw ?? want))) * Math.min(1, dt * 6);
    r.position.set(x, UP, z);
    // (flat on his back, and up he gets)
    r.rotation.set((-Math.PI / 2) * (1 - soft(clamp((s - 0.5) / 0.7))), this.yaw, 0);
    if (walking) waddle(r, time * 11);
  }
}
const TAU = Math.PI * 2;
