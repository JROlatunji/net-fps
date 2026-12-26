// The bride's end (docs/level-2.md 5, “Her end”), as it looks. With nothing feeding it the magnet quenches: all the helium in it boils off in a cloud, it lets go of her
// finger and rolls away. She gets as far as the altar, Dr Quench runs up to see what's the matter, and she goes down on top of him. He's under her from then on. church.js runs this;
// bridecut.js END is when each bit of it is, and SHOTS.fall films it.
import * as THREE from 'three';
import { BRIDE as K, GLASS, UP } from './level2.js';
import { END } from './bridecut.js';
import { waddle } from './outandabout.js';

const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (k) => k * k * (3 - 2 * k);
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// Where she gets to, and which way she's facing (a bit to one side: she falls that way, and there's a way out past her); and where he gets to
export const AT = { x: GLASS - 2.3, z: K.altar + 2.2, yaw: Math.PI + 0.42 };
export const HIS = { x: AT.x + Math.sin(AT.yaw) * 3 + 0.9, z: AT.z + Math.cos(AT.yaw) * 3 };
const OUT = 1.25; // (which way he's facing, under her: out at the side, at you)
const PUFFS = 34;

export class HerEnd {
  constructor(church) {
    this.church = church;
    const from = church.dust[0].material;
    this.cloud = Array.from({ length: PUFFS }, (_, n) => {
      const m = new THREE.Mesh(church.dust[0].geometry, from.clone());
      m.material.color.set(n % 3 ? 0xf2f6ff : 0xd9c8ff);
      m.visible = false;
      church.root.add(m);
      return m;
    });
    // (her chest's shut: her Death clip was made for when there was something in it to get out)
    this.doors = ['Door.L', 'Door.R'].map((n) => church.bone(n)).filter(Boolean).map((b) => [b, b.quaternion.clone(), b.position.clone()]);
  }
  shut() {
    for (const [b, q, p] of this.doors) b.quaternion.copy(q), b.position.copy(p);
  }

  // Her. t: s into it (99: it's over); b: where she was when it started
  her(t, [x, z, yaw]) {
    const { church } = this;
    const r = church.her.root;
    const k = soft(clamp((t - END.walk) / (END.there - END.walk)));
    r.position.set(x + (AT.x - x) * k, UP, z + (AT.z - z) * k);
    r.position.y -= 0.75 * soft(clamp((t - END.fall - 0.4) / (END.crush - END.fall - 0.4))); // (right down on top of him)
    r.rotation.y = yaw + Math.atan2(Math.sin(AT.yaw - yaw), Math.cos(AT.yaw - yaw)) * soft(clamp((t - END.turn) / 1.2));
    if (t < 0.6) church.pose('Hit', t * 0.9);
    // (her hand up, to see what's the matter with her ring)
    else if (t < END.turn - 0.3) church.pose('Feed', 0.24 * soft(clamp((t - 0.6) / 0.5)) + 0.014 * Math.sin(t * 40) * clamp(t / END.field));
    else if (t < END.there) church.pose('Walk', t * 0.8, true);
    else if (t < END.fall - 0.4) church.pose('Stuck', t * 1.6, true); // (doubled up)
    else church.pose('Death', 0.8 + (t - END.fall + 0.4) * 0.9);
    this.shut();
  }

  update(act, T, time, dt) {
    const { church } = this;
    const on = act === 'fall';
    const t = on ? T : ['loot', 'go'].includes(act) ? 99 : -1;
    this.puffs(t);
    this.himself(t, time, dt);
    // the magnet, on its way from her finger to where you pick it up
    if (!on || !church.ring) return;
    const ring = church.ring.root;
    const off = T >= END.ring;
    // (playing up: its lines come and go, quicker and quicker; and then there aren't any)
    church.worn?.root.traverse((o) => o.name === 'Field' && (o.visible = T < END.field && Math.sin(T * T * 7) > -0.3));
    if (church.worn) church.worn.root.visible = !off;
    ring.visible = off;
    ring.traverse((o) => o.name === 'Field' && (o.visible = false));
    if (!off) return void (this.from = null);
    this.from ??= church.bone('RingSocket').getWorldPosition(V(0, 0, 0));
    const f = this.from;
    const s = T - END.ring;
    const fall = END.down - END.ring;
    const all = 2.6; // s till it's stopped
    const k = clamp(s / all);
    const u = 1 - (1 - k) ** 2;
    ring.position.set(f.x + (K.loot[0] - f.x) * u, 0, f.z + (K.loot[1] - f.z) * u);
    // (down, and up again a couple of times, not so high)
    let y = f.y - (f.y - UP - 0.9) * (s / fall) ** 2;
    if (s > fall) {
      const [q, high] = s < fall + 0.55 ? [(s - fall) / 0.55, 1.1] : s < fall + 0.9 ? [(s - fall - 0.55) / 0.35, 0.35] : [1, 0];
      y = UP + 0.9 + 4 * high * q * (1 - q);
    }
    ring.position.y = y;
    ring.scale.setScalar(5);
    ring.rotation.set(Math.PI / 2 * (1 - k), 9 * u, 5 * (1 - k) * s);
  }

  // All the helium in it, boiling off
  puffs(t) {
    const { church } = this;
    const s = t < 90 ? t - END.field : -1;
    if (s > 0 && s < 0.1) this.vent = null;
    if (s > 0) (this.vent ??= church.bone('RingSocket')?.getWorldPosition(V(0, 0, 0)));
    this.cloud.forEach((m, n) => {
      const q = s - (n / PUFFS) * 1.7;
      m.visible = q > 0 && q < 2.4 && Boolean(this.vent);
      if (!m.visible) return;
      const k = q / 2.4;
      const a = n * 2.4;
      const out = 3.6 * Math.sqrt(k);
      // (out in all directions; and cold, so it falls)
      m.position.set(this.vent.x + Math.cos(a) * out, Math.max(UP + 0.4, this.vent.y + 1.6 * Math.sin(n * 1.7) * k + 0.8 * k - 7 * k * k), this.vent.z + Math.sin(a) * out);
      m.scale.setScalar(1.2 + 5 * Math.sqrt(k));
      m.material.opacity = 0.9 * (1 - k) * Math.min(1, q * 6);
      m.quaternion.copy(church.game.camera.quaternion);
    });
  }

  // Dr Quench: up the aisle as fast as he can go; and then he's under her
  himself(t, time, dt) {
    const { church } = this;
    const f = church.him;
    if (!f || t < 0) return void (this.was = null);
    this.was ??= t < 1 ? [f.root.position.x, f.root.position.z] : [HIS.x + 6, HIS.z + 30];
    const r = f.root;
    r.visible = true;
    church.throat.constant = 1e5;
    const under = t >= END.crush;
    const clip = under ? 'Trapped' : t < END.look ? 'Welcome' : 'Despair';
    if (church.hisClip !== clip) {
      f.mixer.stopAllAction();
      f.mixer.clipAction(f.a.clips.get(clip)).reset().play();
      church.hisClip = clip;
    }
    f.mixer.update(dt);
    r.scale.setScalar(1.15);
    r.rotation.order = 'YXZ';
    // (he looks at everybody; and then round, up at her)
    const face = under ? OUT : t < END.look ? 0.9 : AT.yaw - Math.PI;
    r.rotation.set(0, face, 0);
    if (t < END.him) {
      // (round the pews, down the side; and he only sets off once she has)
      const k = clamp((t - END.walk) / (END.him - END.walk));
      const [x, z] = this.was;
      const side = K.home.x + 9;
      const legs = [[x, z], [side, z - 3], [side - 1, HIS.z + 9], [HIS.x, HIS.z]];
      const n = Math.min(2, Math.floor(k * 3));
      const u = k * 3 - n;
      r.position.set(legs[n][0] + (legs[n + 1][0] - legs[n][0]) * u, UP, legs[n][1] + (legs[n + 1][1] - legs[n][1]) * u);
      if (k > 0 && k < 1) (r.rotation.y = Math.atan2(legs[n + 1][0] - legs[n][0], legs[n + 1][1] - legs[n][1])), waddle(r, time * 19);
      return;
    }
    r.position.set(HIS.x, UP, HIS.z);
  }
}
