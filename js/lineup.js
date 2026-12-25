import * as T from 'three';
import { PLAYER } from './sim.js';
import { roles as types } from './team.js';
import { profiles, guestRole, champagne, charge, flight, roles, throws } from './party.js';
import { KIT, LIGHT, POP, ATTACKS } from './combat.js';
import { partyEffect, updateFields } from './party-view.js';
import { showShield } from './money.js';

// The panel: their attack and their special
const POP_TEXT = 'Spray a wide cone that throws enemies back. Overfill the bottle and it blows up in your hand.';
const kits = {
  groom: ['Bottle smash', 'Swing the heavy end through nearby enemies.', 'Champagne Pop', POP_TEXT],
  bestman: ['Bottle smash', 'Swing the heavy end through nearby enemies.', 'Champagne Pop', POP_TEXT],
  manager: ['Cheque shove', 'A quick shove moves them along. A heavy one stuns the lot.', 'Fully Covered', 'Nothing can hurt you, or anyone near you, for a few seconds.'],
  crasher: ['Bottle swing', 'Swing a beer bottle at close range.', 'Beer grenade', 'Blast everything around where it lands.'],
  photo: ['Light rings', 'Shoot a ring of light at a distant target.', 'Film trap', 'Throw a reel that traps and damages enemies on the ground.'],
  caterer: ['Tomato strike', 'Club enemies with a sauce bottle.', 'Mustard squirt', 'Spray everything close. The toughest one changes sides, and acid turns to mustard.'],
  dj: ['Mic strike', 'Smack nearby enemies with the microphone.', 'Bass Drop', 'Knock enemies away in every direction.'],
  maid: ['Bouquet swing', 'Strike with a bridal bouquet.', 'Bouquet Toss', 'Heals everyone where it lands. Hotdogs stop to scramble for it.'],
  flower: ['Daisy throw', 'Throw a flower at a distant enemy.', 'Petal Burst', 'Heals everyone around you and blows hotdogs back.'],
  ring: ['Gleaming sword', 'Slash nearby enemies.', 'Ring of Invisibility', 'Hides you for a few seconds. You can still revive people and push the cart.'],
  bartender: ['Wine smash', 'Bash enemies. Elite kills can drop health.', 'Skull the Bottle', 'Heals you. The drunker you get, the faster you swing and the worse you see.'],
  ex: ['Broken nails', 'Claw faster as you lose health.', 'Sonic Scream', 'Stun and hurt everything in a wide cone ahead.'],
  mother: ['Handbag', 'Swing a heavy bag at nearby enemies.', 'Losing Her Temper', 'Nothing can hurt you for a few seconds. You hit harder, and everything near you is slowed, stunned and hurt.'],
};

// Decorative lights behind the live rig, drawn once for all seven guests.
function backdrop() {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 800;
  const ctx = canvas.getContext('2d');
  const glow = ctx.createRadialGradient(320, 360, 12, 320, 360, 395);
  glow.addColorStop(0, '#53627a');
  glow.addColorStop(0.68, '#202636');
  glow.addColorStop(1, '#0b0e13');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 640, 800);
  for (let i = 0; i < 23; i++) {
    const x = i * 30,
      h = 50 + Math.sin(i * 13) * 55 + Math.abs(i - 10) * 13;
    ctx.fillStyle = '#101420';
    ctx.fillRect(x, 664 - h, 31, h + 2);
    for (let y = 0; y < h - 14; y += 15)
      for (let a = 0; a < 3; a++) {
        ctx.fillStyle = Math.sin(y * 3 + i * 62 + a) > 0.43 ? '#d49b574f' : '#263043';
        ctx.fillRect(x + a * 9 + 3, 675 - h + y, 4, 7);
      }
  }
  ctx.fillStyle = '#10121b';
  ctx.fillRect(0, 664, 640, 136);
  for (const side of [-1, 1]) {
    const y = (x) => 32 + 120 * (1 - ((x - 320 - side * 240) / 340) ** 2);
    ctx.strokeStyle = '#101420';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let x = 0; x <= 640; x += 4) ctx.lineTo(x, y(x));
    ctx.stroke();
    for (let x = 12; x < 640; x += 44) {
      ctx.fillStyle = '#ffe9ae';
      ctx.shadowColor = '#ffa032';
      ctx.shadowBlur = 17;
      ctx.beginPath();
      ctx.arc(x, y(x) + 6, 4, 0, 2 * Math.PI);
      ctx.fill();
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }
  const t = new T.CanvasTexture(canvas);
  t.colorSpace = T.SRGBColorSpace;
  return t;
}

export class Lineup {
  constructor(game, panel, characters) {
    this.game = game;
    this.labels = new Map(characters);
    this.panel = panel;
    this.spin = panel.querySelector('.spin');
    this.buttons = [...panel.querySelectorAll('.move')];
    this.buttons.forEach((btn, i) => (btn.onclick = () => this.play(i)));
    panel.querySelectorAll('.turn-tools button').forEach((btn, i) => (btn.onclick = () => this.rotate(i ? 30 : -30)));
    const el = this.spin;
    el.onpointerdown = (e) => {
      el.setPointerCapture(e.pointerId);
      this.last = e.clientX;
    };
    el.onpointermove = (e) => {
      if (el.hasPointerCapture(e.pointerId)) {
        this.rotate(((e.clientX - this.last) * 300) / el.clientWidth);
        this.last = e.clientX;
      }
    };
    el.onkeydown = (e) => {
      if (['ArrowLeft', 'ArrowRight', 'Home'].includes(e.key)) {
        e.preventDefault();
        this.rotate(e.key === 'Home' ? -this.angle : e.key === 'ArrowLeft' ? -15 : 15);
      }
    };
    this.effects = [];
    this.sound = game.sound; // (you hear what you're picking)
    this.soundAt = (name) => this.sound.sfx(name);
  }
  rotate(degrees) {
    this.angle = (this.angle + degrees + 360) % 360;
    this.spin.setAttribute('aria-valuenow', Math.floor(this.angle));
  }
  setup() {
    this.scene = new T.Scene();
    this.scene.background = backdrop();
    this.camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.01, 20);
    this.camera.position.set(0, 1.75, 6);
    this.camera.lookAt(0, 0.96, 0);
    this.scene.add(new T.HemisphereLight(0xfff5e5, 0xc4cbff, 1.75));
    for (const [x, z, color, intensity] of [
      [-3, 4, 0xffe7cb, 2.1],
      [2, -3, 0xa3dcff, 3.5],
    ]) {
      const light = new T.DirectionalLight(color, intensity);
      light.position.set(x, 3, z);
      this.scene.add(light);
    }
    for (const [radius, y, h, color] of [
      [0.825, -0.082, 0.115, 0x141721],
      [0.817, -0.035, 0.014, 0xf5a524],
      [0.804, -0.018, 0.032, 0x32394b],
      [0.48, -0.001, 0.004, 0x222635],
    ]) {
      const plinth = new T.Mesh(new T.CylinderGeometry(radius, radius, h, 48), new T.MeshBasicMaterial({ color }));
      plinth.position.y = y;
      this.scene.add(plinth);
    }
  }
  select(id) {
    this.id = this.labels.has(id) ? guestRole(id) : 'groom';
    const kit = kits[this.id];
    const [hp, speed] = profiles[this.id] ?? [KIT.hp, PLAYER.walk];
    this.panel.querySelector('.eyebrow').textContent = id === 'playtest' ? 'INVINCIBLE' : `${types[this.id]} · ${hp} HP · ${speed} m/s`;
    this.panel.querySelector('h3').textContent = this.labels.get(id) ?? this.labels.get(this.id);
    this.buttons.forEach((b, i) => {
      b.querySelector('strong').textContent = kit[i * 2];
      b.querySelector('span').textContent = kit[i * 2 + 1];
      b.setAttribute('aria-label', 'Preview ' + kit[i * 2] + '. ' + kit[i * 2 + 1]);
    });
    const { min, max } = charge(this.id);
    this.buttons[1].querySelector('small').textContent = `Special · ${min} to ${max} ${roles[this.id][0]}`;
    this.angle = 0;
    this.rotate(22);
    this.play(null);
  }
  addEffect(life, draw, dispose) {
    this.effects.push({ life, draw, dispose, t: 0 });
  }
  play(index) {
    this.buttons.forEach((b, i) => b.classList.toggle('playing', index === i));
    this.action = index;
    this.t = 0;
    this.fired = false;
    for (const fx of this.effects) fx.dispose();
    this.effects = [];
    updateFields(this, {});
    if (this.avatar) this.avatar.act = 0;
  }
  preview(dt) {
    if (this.action === null) return;
    this.t += dt * 0.72;
    const special = this.action === 1,
      role = this.id;
    const age = this.t - (special ? ATTACKS.pop.at : ATTACKS.light.at);
    const yaw = this.avatar.group.rotation.y;
    const dx = -Math.sin(yaw),
      dz = -Math.cos(yaw);
    const toss = special && throws(role);
    if (toss && age >= 0 && (role === 'photo' || age < flight)) {
      updateFields(this, { 'c:preview': { role, field: { ox: 0, oy: 1.38, oz: 0, x: dx * 0.64, y: 0.05, z: dz * 0.64, age } } });
      const g = this.partyFields.get('c:preview');
      g.scale.setScalar(0.32);
      g.children[0].scale.setScalar(3);
      g.position.y -= 0.77 * Math.sin(Math.PI * Math.min(1, age / flight));
    } else updateFields(this, {});
    if (!this.fired && age >= (toss ? flight : 0)) {
      this.fired = true;
      if (!special && ['flower','photo'].includes(role)) partyEffect(this, { role,k: 'ringShot', x: 0, y: 1.42, z: 0, dx, dy: 0, dz, dist: 1.4 });
      if (special && role !== 'photo') {
        const beer = role === 'crasher' || role==='maid';
        partyEffect(this, {
          role,
          preview: true,
          foam: champagne(role),
          x: beer ? dx * 0.64 : 0,
          y: 0,
          z: beer ? dz * 0.64 : 0,
          yaw,
          radius: beer ? 0.53 : 1.08,
          half: role === 'caterer' ? 0.38 : 1,
        });
      }
    }
    for (const fx of this.effects) fx.draw(Math.min(1, (fx.t += dt * 0.72) / fx.life));
    if (this.t > (special ? 1.68 : 0.78)) this.play(null);
  }
  draw(dt) {
    if (!this.scene) this.setup();
    if (this.avatar?.char !== this.id) {
      if (this.avatar) {
        this.avatar.group.removeFromParent();
        this.avatar.figure?.dispose();
      }
      this.avatar = this.game.createAvatar(this.id, this.scene, (o) => new T.MeshLambertMaterial(o));
      this.panel.querySelector('.model-error').hidden = !!this.avatar.figure;
    }
    this.avatar.group.rotation.y = Math.PI + (this.angle * Math.PI) / 180;
    this.preview(dt);
    if (this.id === 'manager') showShield(this.avatar, this.action === 1 && this.t > ATTACKS.pop.at ? Math.max(0, 1.68 - this.t) * 1.8 : 0, this.t);
    const act = this.action === 1 && this.t < ATTACKS.pop.time ? POP : this.action === 0 && this.t < ATTACKS.light.time ? LIGHT : 0;
    // Show a complete right-left pair on one preview tap.
    const second = this.id === 'ex' && this.action === 0 && this.t >= ATTACKS.light.time;
    const age = second ? this.t - ATTACKS.light.time : this.t;
    this.game.poseAvatar(this.avatar, null, {
      act: second && age < ATTACKS.light.time ? LIGHT : act,
      actT: age * 1000, claw: second ? 2 : 1, hp: 150, ch: 0,
      rage: this.id === 'mother' && this.action === 1 && this.t > ATTACKS.pop.at ? Math.max(0, 1.68 - this.t) * 1.8 : 0
    }, dt);
    const r = this.game.renderer,
      box = this.spin.getBoundingClientRect(),
      aspect = box.width / box.height;
    if (!box.height || !box.width) return;
    const h = Math.max(2.4, 1.78 / aspect);
    Object.assign(this.camera, { top: h / 2, bottom: -h / 2, left: (-h * aspect) / 2, right: (h * aspect) / 2 });
    this.camera.updateProjectionMatrix();
    r.setRenderTarget(null);
    r.setViewport(box.left, innerHeight - box.bottom, box.width, box.height);
    r.render(this.scene, this.camera);
    r.setViewport(0, 0, innerWidth, innerHeight);
  }
}
