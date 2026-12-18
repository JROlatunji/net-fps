// The party minigames' view (game.js owns one and hands it the session when
// the world is a minigame's): "The usual?" for now (rules in usual.js).
//
// Its own three.js scene: one block of street at golden hour, in the retro
// PS1 look (the Groom's pick, Dec 18: low resolution, snapping vertices,
// dithering, warm fog). It draws the order items the cart flings, the
// zombie hotdogs, the other players (game.js's avatars, moved into this
// scene), sauce shots and splats, and a first-person sauce blaster. The HUD
// is its own block of markup (#party-hud, built here) on top of game.js's
// crosshair, hit marker, drink banner and title card.

import * as THREE from 'three';
import { PLAYER, STEP_DT } from './sim.js';
import { ARENA, BOXES, ITEMS, ITEM_NAMES, TEAMS, TEAM_COLORS, TEST, useUsualGeometry } from './usual.js';
import { pixelTexture } from './ps1.js';
import * as models from './models.js';
import { PC } from './pcmodels.js';

const PARTY_HEIGHT = 300; // px tall: retro, but name tags and items still read
const SKY_TOP = '#e9824a';
const SKY_LOW = '#ffd9a0';
const FOG = 0xf0b27c;
const WEAPON_LAYER = 1;
const HEX = (c) => `#${c.toString(16).padStart(6, '0')}`;
const ITEM_COLORS = { bun: '#d99a4e', sausage: '#b5432a', mustard: '#f2c21b', sauce: '#d8261c', onions: '#f1ead2', pickle: '#5f9a2a' };

const _v = new THREE.Vector3();
const _w = new THREE.Vector3();
const m4 = () => new THREE.Matrix4();
const at = (x, y, z) => m4().makeTranslation(x, y, z);
const VM_SCALE = 0.5; // the blaster's size on screen (1 filled a quarter of it)
const turn = (rx, ry, rz, x, y, z) => m4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)).premultiply(at(x, y, z));
// several already-coloured geometries (position, normal, color) into one, each moved by its matrix
function joinGeometries(list) {
  const out = { position: [], normal: [], color: [] };
  for (const [src, matrix] of list) {
    const g = src.index ? src.toNonIndexed() : src.clone();
    if (matrix) g.applyMatrix4(matrix);
    for (const k of Object.keys(out)) out[k].push(...g.getAttribute(k).array);
    g.dispose();
  }
  const geo = new THREE.BufferGeometry();
  for (const [k, v] of Object.entries(out)) geo.setAttribute(k, new THREE.Float32BufferAttribute(v, 3));
  return geo;
}

export class PartyView {
  constructor(game) {
    this.game = game;
    this.ps1 = game.ps1;
    this.on = false;
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog(FOG, 16, 70);
    this.camera = new THREE.PerspectiveCamera(80, 1, 0.03, 300);
    this.camera.rotation.order = 'YXZ';
    this.scene.add(this.camera);
    this.items = new Map(); // item id → { mesh, ring, kind }
    this.dogs = [];
    this.discs = new Map(); // player id → team disc under their feet
    this.lastSeq = 0;
    this.fireT = 0;
    this.kick = 0;
    this.bobT = 0;
    this.flashT = 0;
    this.effects = [];

    this.buildSky();
    this.buildLights();
    this.buildStreet();
    this.buildCart();
    this.buildItemModels();
    this.buildWeapon();
    this.buildHud();
  }

  lambert(o) {
    return this.ps1.patch(new THREE.MeshLambertMaterial(o));
  }

  // ---------- Scene ----------

  buildSky() {
    const tex = pixelTexture(64, (g, s) => {
      const gr = g.createLinearGradient(0, 0, 0, s);
      gr.addColorStop(0, SKY_TOP);
      gr.addColorStop(0.55, '#f6a764');
      gr.addColorStop(1, SKY_LOW);
      g.fillStyle = gr;
      g.fillRect(0, 0, s, s);
    });
    const dome = new THREE.Mesh(new THREE.SphereGeometry(200, 12, 8), new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false, depthWrite: false }));
    dome.renderOrder = -1;
    this.sky = dome;
    this.scene.add(dome);
    // a big low sun at the end of the street, and a skyline needle (the Empire State)
    const sun = new THREE.Mesh(new THREE.CircleGeometry(10, 12), new THREE.MeshBasicMaterial({ color: 0xfff0b0, fog: false }));
    sun.position.set(-8, 14, -150);
    this.scene.add(sun);
    const tower = this.lambert({ color: 0x9a6a58 });
    const esb = new THREE.Mesh(new THREE.BoxGeometry(6, 60, 6), tower);
    esb.position.set(14, 30, -120);
    const top = new THREE.Mesh(new THREE.ConeGeometry(1.6, 14, 6), tower);
    top.position.set(14, 67, -120);
    this.scene.add(esb, top);
  }

  buildLights() {
    const hemi = new THREE.HemisphereLight(0xffdcb0, 0x5a3c2c, 1.5);
    const sun = new THREE.DirectionalLight(0xffc98a, 2.6);
    sun.position.set(-18, 16, -30);
    hemi.layers.enable(WEAPON_LAYER);
    sun.layers.enable(WEAPON_LAYER);
    this.scene.add(hemi, sun);
  }

  buildStreet() {
    const len = ARENA.south - ARENA.north + 60;
    const mid = (ARENA.south + ARENA.north) / 2;
    // (Level 1's asphalt is near black for its night look; golden hour wants a sunlit warm grey)
    const asphalt = pixelTexture(64, (g, sz) => {
      g.fillStyle = '#6e5e56';
      g.fillRect(0, 0, sz, sz);
      let a = 7;
      const rnd = () => ((a = (a * 9301 + 49297) % 233280) / 233280);
      for (let i = 0; i < 260; i++) {
        const v = 84 + rnd() * 40;
        g.fillStyle = `rgb(${v + 14},${v},${v - 8})`;
        g.fillRect(Math.floor(rnd() * sz), Math.floor(rnd() * sz), 2, 2);
      }
      g.strokeStyle = 'rgba(40,30,28,0.8)';
      g.beginPath();
      g.moveTo(6, 40); g.lineTo(20, 33); g.lineTo(30, 38); g.lineTo(46, 29);
      g.stroke();
    });
    asphalt.repeat.set(3, len / 6);
    const road = new THREE.Mesh(new THREE.PlaneGeometry(ARENA.halfW * 2, len), this.lambert({ map: asphalt, color: 0xd8b8a0 }));
    road.rotation.x = -Math.PI / 2;
    road.position.z = mid;
    this.scene.add(road);
    // lane dashes and a crosswalk
    const paint = this.lambert({ color: 0xf2d27a });
    for (let z = ARENA.north - 20; z < ARENA.south + 20; z += 5) {
      const d = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 2.2), paint);
      d.rotation.x = -Math.PI / 2;
      d.position.set(0, 0.01, z);
      this.scene.add(d);
    }
    const white = this.lambert({ color: 0xeee6d6 });
    for (let x = -ARENA.halfW + 3.5; x <= ARENA.halfW - 3.5; x += 1.1) {
      const s = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 2.6), white);
      s.rotation.x = -Math.PI / 2;
      s.position.set(x, 0.012, 2.5);
      this.scene.add(s);
    }
    // sidewalks along the buildings
    const side = models.sidewalkTexture();
    side.repeat.set(1, len / 3);
    for (const sx of [-1, 1]) {
      const walk = new THREE.Mesh(new THREE.BoxGeometry(3, 0.18, len), this.lambert({ map: side, color: 0xe8c8a8 }));
      walk.position.set(sx * (ARENA.halfW - 1.5), 0.09, mid);
      this.scene.add(walk);
    }
    // buildings: a row of warm brick fronts, each its own height and colour
    const bricks = ['#8c4a32', '#9a6a4a', '#7a5a48', '#a0583c', '#6f5a4e', '#8a6a3a'];
    let n = 0;
    for (const sx of [-1, 1]) {
      for (let z = ARENA.north - 26; z < ARENA.south + 26; z += 8.5) {
        const h = 10 + ((n * 7) % 5) * 3;
        const color = bricks[n++ % bricks.length];
        const tex = facade(color, n);
        tex.repeat.set(1, h / 10);
        const b = new THREE.Mesh(new THREE.BoxGeometry(6, h, 8.4), this.lambert({ map: tex }));
        b.position.set(sx * (ARENA.halfW + 3), h / 2, z + 4);
        this.scene.add(b);
      }
    }
    // shop signs
    const signs = [['BODEGA', '#1e4d2b', '#f2e6b8', -1, -4], ['HOT DOGS', '#7a1a14', '#ffd34a', 1, -14], ['LAUNDROMAT', '#23395a', '#e8eef8', -1, 8], ['DELI', '#4a2a10', '#f2c070', 1, 6]];
    for (const [text, bg, fg, sx, z] of signs) {
      const t = models.signTexture(text, bg, fg);
      const s = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.9, 3.6), this.lambert({ map: t }));
      s.position.set(sx * (ARENA.halfW - 0.05), 3.4, z);
      s.rotation.y = sx < 0 ? 0 : Math.PI;
      this.scene.add(s);
    }
    // the solid boxes from usual.js that aren't buildings: barriers, cover, kiosks
    const looks = {
      barrier: this.lambert({ map: stripes('#d8261c', '#f2ede0'), color: 0xffffff }),
      crate: this.lambert({ map: models.crateTexture?.() ?? null, color: 0xd8a868 }),
      bench: this.lambert({ color: 0x5a3a24 }),
      kiosk: this.lambert({ color: 0x2f5a44 }),
    };
    for (const b of BOXES) {
      const m = looks[b.kind];
      if (!m) continue;
      const w = b.max.x - b.min.x, h = b.max.y - b.min.y, d = b.max.z - b.min.z;
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
      mesh.position.set((b.min.x + b.max.x) / 2, h / 2, (b.min.z + b.max.z) / 2);
      this.scene.add(mesh);
    }
    // parked cabs, for the look
    for (const [x, z, r] of [[-6.8, -20, 0.05], [6.6, 12, Math.PI]]) this.scene.add(this.cab(x, z, r));
  }

  cab(x, z, ry) {
    const geo = models.mergeParts([
      [new THREE.BoxGeometry(1.9, 0.75, 4.4), '#f2b820', at(0, 0.75, 0)],
      [new THREE.BoxGeometry(1.75, 0.65, 2.2), '#2a2a30', at(0, 1.45, -0.2)],
      [new THREE.BoxGeometry(0.8, 0.22, 0.3), '#f8f0d8', at(0, 1.88, -0.2)],
      ...[[-0.95, 1.4], [0.95, 1.4], [-0.95, -1.4], [0.95, -1.4]].map(([wx, wz]) => [new THREE.CylinderGeometry(0.36, 0.36, 0.28, 8), '#1a1a1a', turn(0, 0, Math.PI / 2, wx, 0.36, wz)]),
    ]);
    const mesh = new THREE.Mesh(geo, this.lambert({ vertexColors: true }));
    mesh.position.set(x, 0, z);
    mesh.rotation.y = ry;
    return mesh;
  }

  // The cart, its striped umbrella, and the cart guy (the Caterer's model)
  buildCart() {
    const c = ARENA.cart;
    const g = new THREE.Group();
    const body = models.mergeParts([
      [new THREE.BoxGeometry(2.8, 1.1, 1.4), '#c9ccd2', at(0, 0.95, 0)],
      [new THREE.BoxGeometry(2.9, 0.08, 1.5), '#9aa0a8', at(0, 1.52, 0)],
      [new THREE.BoxGeometry(2.4, 0.4, 0.04), '#c42415', at(0, 1.0, 0.72)],
      [new THREE.CylinderGeometry(0.04, 0.04, 2.2, 5), '#8a8a8a', at(0, 2.6, 0)],
      ...[-1, 1].map((wx) => [new THREE.CylinderGeometry(0.34, 0.34, 0.14, 8), '#202020', turn(Math.PI / 2, 0, 0, wx, 0.34, 0.72)]),
    ]);
    g.add(new THREE.Mesh(body, this.lambert({ vertexColors: true })));
    const umb = new THREE.Mesh(new THREE.ConeGeometry(2.2, 0.9, 8, 1, true), this.lambert({ map: stripes('#d8261c', '#f2c21b', true), side: THREE.DoubleSide }));
    umb.position.y = 3.6;
    g.add(umb);
    const label = models.signTexture('THE USUAL?', '#c42415', '#fff4d8');
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 0.4), this.lambert({ map: label }));
    sign.position.set(0, 1.0, 0.75);
    g.add(sign);
    try {
      const guy = PC.build('caterer', 'act', { rig: false });
      guy.traverse((o) => { if (o.isMesh) for (const m of [o.material].flat()) this.ps1.patch(m); });
      guy.position.set(0, 0, -1.1);
      g.add(guy);
    } catch (error) {
      console.warn('cart guy:', error);
    }
    g.position.set(c.x, 0, c.z);
    this.scene.add(g);
    this.cart = g;
  }

  // One low-poly model per order item, plus a ring that marks your team's next one
  buildItemModels() {
    const cap = (r, h, n = 6) => new THREE.CapsuleGeometry(r, h, 2, n);
    const parts = {
      bun: [[cap(0.15, 0.55), '#d99a4e', turn(0, 0, Math.PI / 2, 0, 0.11, 0)], [cap(0.15, 0.55), '#b87a36', turn(0, 0, Math.PI / 2, 0, -0.11, 0)]],
      sausage: [[cap(0.12, 0.65), '#b5432a', turn(0, 0, Math.PI / 2, 0, 0, 0)]],
      mustard: [[new THREE.CylinderGeometry(0.13, 0.15, 0.45, 7), '#f2c21b', at(0, 0, 0)], [new THREE.ConeGeometry(0.09, 0.22, 6), '#c42415', at(0, 0.33, 0)]],
      sauce: [[new THREE.CylinderGeometry(0.13, 0.15, 0.45, 7), '#d8261c', at(0, 0, 0)], [new THREE.ConeGeometry(0.09, 0.22, 6), '#f2ede0', at(0, 0.33, 0)]],
      onions: [[new THREE.TorusGeometry(0.17, 0.06, 4, 8), '#f1ead2', at(0, 0, 0)], [new THREE.TorusGeometry(0.12, 0.05, 4, 8), '#e2d6b0', turn(0.6, 0, 0, 0.08, 0.1, 0)]],
      pickle: [[cap(0.11, 0.45), '#5f9a2a', turn(0, 0, 1.1, 0, 0, 0)], [cap(0.06, 0.3), '#8cc04a', turn(0, 0, 1.1, 0.02, 0.06, 0.06)]],
    };
    this.itemGeo = Object.fromEntries(ITEMS.map((k) => [k, models.mergeParts(parts[k])]));
    this.itemMat = this.lambert({ vertexColors: true });
    // a ring that always faces you, drawn over everything: "this one!"
    this.ringTex = pixelTexture(32, (g, s) => {
      g.strokeStyle = '#fff6b0';
      g.lineWidth = 3;
      g.beginPath();
      g.arc(s / 2, s / 2, s / 2 - 3, 0, Math.PI * 2);
      g.stroke();
    });
    // hotdogs
    // (a hotdog's body, legs and arms come apart for animating; here they're one static piece)
    const dp = models.hotdogParts(0);
    this.dogGeo = joinGeometries([
      [dp.body],
      [dp.leg, at(0.1, models.HIP, 0)],
      [dp.leg, at(-0.1, models.HIP, 0)],
      [dp.arms, turn(-0.5, 0, 0, 0, models.SHOULDER, 0)],
    ]);
    this.dogMat = this.lambert({ vertexColors: true, emissive: 0x000000 });
    this.dogHit = this.lambert({ vertexColors: true, emissive: 0x884400 });
    // splats
    this.splatGeo = new THREE.CircleGeometry(0.22, 7);
  }

  // The sauce blaster: a squeeze bottle held like the cork gun, in your team's colour
  buildWeapon() {
    this.vm = new THREE.Group();
    this.vmMesh = null;
    this.vm.position.set(0.22, -0.21, -0.42);
    this.vm.scale.setScalar(VM_SCALE);
    this.camera.add(this.vm);
    this.muzzle = new THREE.Object3D();
    this.muzzle.position.set(0, 0.04, -0.36);
    this.vm.add(this.muzzle);
    const flashTex = pixelTexture(16, (g, s) => {
      const gr = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
      gr.addColorStop(0, 'rgba(255,255,255,1)');
      gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr;
      g.fillRect(0, 0, s, s);
    });
    this.flash = new THREE.Sprite(new THREE.SpriteMaterial({ map: flashTex, color: 0xffffff, transparent: true, depthTest: false, fog: false }));
    this.flash.scale.setScalar(0.12);
    this.flash.position.copy(this.muzzle.position);
    this.flash.visible = false;
    this.vm.add(this.flash);
  }

  setTeam(team) {
    if (this.team === team) return;
    this.team = team;
    const color = HEX(TEAM_COLORS[team] ?? TEAM_COLORS[0]);
    const lying = (z) => turn(-Math.PI / 2, 0, 0, 0, 0.04, z);
    const geo = models.mergeParts([
      [new THREE.BoxGeometry(0.115, 0.115, 0.05), '#2a2a30', at(0.01, -0.03, 0.12)],
      [new THREE.BoxGeometry(0.09, 0.11, 0.1), '#c79673', at(0, -0.02, 0.06)],
      [new THREE.CylinderGeometry(0.065, 0.07, 0.26, 8), color, lying(-0.1)],
      [new THREE.CylinderGeometry(0.035, 0.065, 0.06, 8), '#f2ede0', lying(-0.26)],
      [new THREE.ConeGeometry(0.02, 0.08, 6), '#f2ede0', turn(-Math.PI / 2, 0, 0, 0, 0.04, -0.32)],
    ]);
    if (this.vmMesh) {
      this.vm.remove(this.vmMesh);
      this.vmMesh.geometry.dispose();
    }
    this.vmMesh = new THREE.Mesh(geo, this.lambert({ vertexColors: true }));
    this.vm.add(this.vmMesh);
    this.vm.traverse((o) => o.layers.set(WEAPON_LAYER));
    this.flash.material.color.set(TEAM_COLORS[team] ?? 0xffffff);
    this.splatMat = this.lambert({ color: TEAM_COLORS[team] });
  }

  // ---------- HUD ----------

  buildHud() {
    const el = document.createElement('div');
    el.id = 'party-hud';
    el.className = 'hidden';
    el.innerHTML = `
      <div class="ph-top"><div class="ph-round" data-p="round"></div><div class="ph-clock" data-p="clock"></div><div class="ph-call">"The usual?" Shoot your team's next item out of the air</div></div>
      <div class="ph-order ph-mine" data-p="mine"></div>
      <div class="ph-order ph-theirs" data-p="theirs"></div>
      <div class="ph-ammo"><span data-p="ammo"></span><small data-p="ammo-hint">R · refill</small></div>
      <div class="ph-slimed hidden" data-p="slimed">Slimed!</div>
      <div class="ph-board" data-p="board"></div>
      <div class="ph-results hidden" data-p="results"></div>`;
    document.getElementById('hud').appendChild(el);
    this.$ = Object.fromEntries([...el.querySelectorAll('[data-p]')].map((n) => [n.dataset.p, n]));
    this.$root = el;
    this.hudCache = {};
    // the winner's pick: tap a name, or press 1-4
    this.$.results.addEventListener('click', (e) => {
      const b = e.target.closest('[data-slot]');
      if (b) this.pick(Number(b.dataset.slot));
    });
    document.addEventListener('keydown', (e) => {
      if (!this.on) return;
      const n = Number(e.key);
      if (n >= 1 && n <= 9) this.pick(n - 1);
    });
  }

  pick(slot) {
    if (!this.canPick) return;
    this.game.pickSlot = slot;
    this.game.pickCount = (this.game.pickCount ?? 0) + 1;
  }

  // a piece of HUD markup, only touched when it changes
  put(key, html) {
    if (this.hudCache[key] === html) return;
    this.hudCache[key] = html;
    this.$[key].innerHTML = html;
  }

  // ---------- Session ----------

  start(session) {
    this.on = true;
    this.net = session;
    useUsualGeometry();
    this.game.avatarScene = this.scene;
    this.retroWas = this.game.retroSetting ?? false;
    this.ps1.retro = true;
    this.ps1.height = PARTY_HEIGHT;
    this.ps1.resize(...this.ps1.size);
    this.lastSeq = Math.max(0, ...(session.entities()['u:0']?.ev ?? []).map((e) => e.seq));
    this.team = null;
    this.hudCache = {};
    this.canPick = false;
    this.$root.classList.remove('hidden');
    document.body.classList.add('party');
    this.game.hud.setMode('');
    // on a phone the Swap button refills the tank here
    this.swapBtn = document.querySelector('[data-touch="swap"]');
    this.swapWas = this.swapBtn?.textContent;
    if (this.swapBtn) this.swapBtn.textContent = 'Refill';
  }

  stop() {
    if (!this.on) return;
    this.on = false;
    this.net = null;
    this.game.avatarScene = null;
    this.ps1.retro = this.retroWas;
    for (const it of this.items.values()) this.scene.remove(it.mesh, it.ring);
    this.items.clear();
    for (const d of this.discs.values()) this.scene.remove(d);
    this.discs.clear();
    for (const e of this.effects) e.done();
    this.effects.length = 0;
    this.$root.classList.add('hidden');
    document.body.classList.remove('party');
    if (this.swapBtn) this.swapBtn.textContent = this.swapWas;
  }

  resize(w, h) {
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  // ---------- Each frame ----------

  update(dt) {
    const game = this.game;
    const net = this.net;
    // inputs at a fixed rate, as game.updatePlay sends them
    game.stepAcc = Math.min(game.stepAcc + dt, 0.25);
    while (game.stepAcc >= STEP_DT) {
      game.stepAcc -= STEP_DT;
      const input = game.active ? game.sampleInput(STEP_DT) : {
        f: 0, s: 0, yaw: game.yaw, pitch: game.pitch, dt: STEP_DT, sw: game.swapCount, pk: game.pickCount ?? 0, ps: game.pickSlot ?? 0,
      };
      this.localFire(input, STEP_DT);
      net.input(input);
      if (!this.net) return; // (the input ended the game)
    }

    const view = net.entities();
    const u = view['u:0'];
    const me = view[net.myId];
    if (me) game.applyState(me);
    const gun = view[`g:${net.myId}`];
    if (gun) this.setTeam(gun.t);
    this.gun = gun;
    this.u = u;
    if (!u) return;

    game.updateRemotePlayers(view, net.roster(), dt);
    this.updateDiscs(view);
    this.updateItems(u, dt);
    this.updateDogs(u, dt);
    this.handleEvents(u.ev);
    this.updateEffects(dt);
    this.updateHud(u, gun, net.roster());
    this.syncCamera(dt);
  }

  // Your own shots show the moment you pull the trigger (the host decides what they hit)
  localFire(input, dt) {
    this.fireT = Math.max(0, this.fireT - dt);
    const g = this.gun;
    if (!input.atk || !g || this.u?.ph !== 'play' || g.s || g.r || g.a <= 0 || this.fireT > 0) return;
    this.fireT = TEST.fireEvery;
    this.kick = 1;
    this.flashT = 0.05;
    this.game.sound.cork?.(0.8);
  }

  updateDiscs(view) {
    for (const [id, d] of this.discs) {
      if (!view[id]) {
        this.scene.remove(d);
        this.discs.delete(id);
      }
    }
    for (const [id, e] of Object.entries(view)) {
      if (id.includes(':') || id === this.net.myId) continue;
      const team = view[`g:${id}`]?.t ?? 0;
      let d = this.discs.get(id);
      if (!d || d.userData.team !== team) {
        if (d) this.scene.remove(d);
        d = new THREE.Mesh(new THREE.RingGeometry(0.45, 0.62, 10), new THREE.MeshBasicMaterial({ color: TEAM_COLORS[team], fog: false }));
        d.rotation.x = -Math.PI / 2;
        d.userData.team = team;
        this.discs.set(id, d);
        this.scene.add(d);
      }
      const av = this.game.remote.get(id);
      const p = av ? av.group.position : e;
      d.position.set(p.x, (p.y ?? 0) + 0.03, p.z);
    }
  }

  updateItems(u, dt) {
    const seen = new Set();
    const myTeam = this.gun?.t ?? 0;
    const need = u.o?.[myTeam]?.[u.pr?.[myTeam]];
    const k = 1 - Math.exp(-25 * dt);
    for (let i = 0; i < u.it.length; i += 5) {
      const id = u.it[i];
      const kind = ITEMS[u.it[i + 1]];
      seen.add(id);
      let it = this.items.get(id);
      if (!it) {
        const mesh = new THREE.Mesh(this.itemGeo[kind], this.itemMat);
        const ring = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.ringTex, depthTest: false, transparent: true, fog: false }));
        ring.scale.setScalar(1.3);
        ring.renderOrder = 5;
        mesh.position.set(u.it[i + 2] / 100, u.it[i + 3] / 100, u.it[i + 4] / 100);
        it = { mesh, ring, kind, spin: (Math.random() - 0.5) * 8 };
        this.items.set(id, it);
        this.scene.add(mesh, ring);
      }
      it.mesh.position.lerp(_v.set(u.it[i + 2] / 100, u.it[i + 3] / 100, u.it[i + 4] / 100), k);
      it.mesh.rotation.y += it.spin * dt;
      it.mesh.rotation.z += it.spin * 0.5 * dt;
      it.ring.position.copy(it.mesh.position);
      it.ring.visible = u.ph === 'play' && kind === need;
    }
    for (const [id, it] of this.items) {
      if (seen.has(id)) continue;
      this.scene.remove(it.mesh, it.ring);
      it.ring.material.dispose();
      this.items.delete(id);
    }
  }

  updateDogs(u, dt) {
    const n = u.dg.length / 4;
    while (this.dogs.length < n) {
      const mesh = new THREE.Mesh(this.dogGeo, this.dogMat);
      mesh.scale.setScalar(1.15);
      this.scene.add(mesh);
      this.dogs.push({ mesh, t: Math.random() * 6 });
    }
    const k = 1 - Math.exp(-15 * dt);
    for (let i = 0; i < this.dogs.length; i++) {
      const d = this.dogs[i];
      if (i >= n) {
        d.mesh.visible = false;
        continue;
      }
      const x = u.dg[i * 4] / 100, z = u.dg[i * 4 + 1] / 100, yaw = u.dg[i * 4 + 2] / 100, st = u.dg[i * 4 + 3];
      d.mesh.visible = true;
      const far = Math.hypot(d.mesh.position.x - x, d.mesh.position.z - z) > 3;
      if (far) d.mesh.position.set(x, 0, z); // (respawned at the end of the street)
      else d.mesh.position.lerp(_v.set(x, 0, z), k);
      d.mesh.rotation.y = yaw;
      d.t += dt;
      // stiff PS1 shamble, or lying flat
      const down = st === 1;
      d.mesh.rotation.x = down ? -Math.PI / 2 + 0.1 : Math.sin(Math.floor(d.t * 8) / 8 * 6) * 0.08;
      d.mesh.position.y = down ? 0.25 : Math.abs(Math.sin(Math.floor(d.t * 8) / 8 * 6)) * 0.05;
      d.mesh.material = st === 2 ? this.dogHit : this.dogMat;
    }
  }

  // What happened since the last frame: shots, splats, orders, drinks
  handleEvents(list) {
    if (!list) return;
    const me = this.net.myId;
    const roster = this.net.roster();
    const who = (id) => (id === me ? 'You' : id === 'cpu' ? 'Team Mustard (CPU)' : roster[id]?.name ?? 'Someone');
    const hud = this.game.hud;
    const sound = this.game.sound;
    for (const e of list) {
      if (e.seq <= this.lastSeq) continue;
      this.lastSeq = e.seq;
      switch (e.k) {
        case 'shot': {
          const mine = e.p === me;
          const from = mine ? this.muzzle.getWorldPosition(_w) : _w.set(e.x, e.y - 0.25, e.z);
          this.tracer(from, _v.set(e.tx, e.ty, e.tz), TEAM_COLORS[e.team]);
          if (!mine) sound.cork?.(0.35);
          if (e.item) {
            this.burst(e.tx, e.ty, e.tz, ITEM_COLORS[e.item], 10);
            sound.squelch?.(mine ? 1 : 0.4);
            if (mine) hud.hitmarker(Boolean(e.good));
          } else if (e.dog !== undefined) {
            this.burst(e.tx, e.ty, e.tz, '#b5432a', 6);
            sound.thwack?.(0.6, mine ? 1 : 0.4);
          } else {
            this.splat(e.tx, e.ty, e.tz, e.team);
          }
          break;
        }
        case 'got':
          if (e.team === this.gun?.t) hud.alert(`${ITEM_NAMES[e.kind]}! ${e.by === me ? '' : `(${who(e.by)})`}`, 1.2);
          sound.refill?.();
          break;
        case 'wrong':
          if (e.team === this.gun?.t) {
            hud.alert(e.lost ? `Wrong! ${ITEM_NAMES[e.kind]}: the ${ITEM_NAMES[e.lost].toLowerCase()} fell off` : `Wrong! That's ${ITEM_NAMES[e.kind].toLowerCase()}`, 1.6);
            sound.sfx?.('clang', 0.8);
          }
          break;
        case 'stole':
          if (e.team !== this.gun?.t) hud.alert(`${who(e.by)} shot your ${ITEM_NAMES[e.kind].toLowerCase()}!`, 1.6);
          break;
        case 'order':
          hud.title(`Order up! Team ${TEAMS[e.team]}`);
          sound.sfx?.('checkpoint');
          break;
        case 'slimed':
          if (e.p === me) {
            hud.hurt?.();
            sound.squelch?.(1);
          }
          break;
        case 'dogdown':
          sound.thwack?.(1.2, 0.8);
          this.burst(e.x, 0.8, e.z, '#d99a4e', 14);
          break;
        case 'end':
          sound.sfx?.('cheers');
          break;
        case 'drink':
          if (e.p === me) hud.drink('sip', e.n > 1 ? `${e.n} sips · ${e.why}${e.by ? ` (${who(e.by)})` : ''}` : e.why);
          sound.sfx?.('clink');
          break;
        case 'round':
          hud.title(`Round ${e.n}`);
          break;
      }
    }
  }

  updateHud(u, gun, roster) {
    const me = this.net.myId;
    const mine = gun?.t ?? 0;
    const name = (id) => (id === me ? 'You' : roster[id]?.name ?? '…');
    this.put('round', `Round ${u.rd} · rounds won ${u.w[0]}–${u.w[1]}`);
    const m = Math.floor(u.tl / 60), s = String(u.tl % 60).padStart(2, '0');
    this.put('clock', u.ph === 'play' ? `${m}:${s}` : '');
    const card = (t, label) => {
      const order = u.o[t] ?? [];
      const chips = order.map((k, i) => `<span class="ph-chip ${i < u.pr[t] ? 'done' : i === u.pr[t] ? 'next' : ''}" style="--c:${ITEM_COLORS[k]}">${i < u.pr[t] ? '✓ ' : ''}${ITEM_NAMES[k]}</span>`).join('');
      return `<div class="ph-team" style="--t:${HEX(TEAM_COLORS[t])}">${label} · Team ${TEAMS[t]}<b>${u.sc[t]}</b></div><div class="ph-chips">${chips}</div>`;
    };
    this.put('mine', card(mine, u.solo ? 'You' : 'Your team'));
    this.put('theirs', card(1 - mine, u.solo ? 'CPU' : 'Them'));
    this.put('ammo', gun ? (gun.r ? 'Refilling…' : `${gun.a}<em>/${TEST.tank}</em>`) : '');
    this.$.slimed.classList.toggle('hidden', !gun?.s);
    // who owes what (the drinks board)
    const rows = Object.entries(u.dr).sort((a, b) => b[1] - a[1]).map(([id, n]) => `<div><span>${name(id)}${id === u.gr ? ' 🤵' : ''}</span><b>${n}</b></div>`).join('');
    this.put('board', `<h4>Sips owed</h4>${rows}`);

    // results: who won, the winner's pick of who drinks
    const r = u.ph === 'results' ? u.re : null;
    this.$.results.classList.toggle('hidden', !r);
    this.canPick = Boolean(r && r.by === me && !r.sent && r.ch.length);
    if (!r) return;
    const head = r.win === -1 ? 'A tie! Everybody drinks.' : u.solo ? (r.win === 0 ? 'You win!' : 'Team Mustard (CPU) wins') : `Team ${TEAMS[r.win]} wins!`;
    let body = `<div class="ph-score">${u.sc[0]} – ${u.sc[1]}</div>`;
    if (r.mvp && r.win >= 0) body += `<p>Best shot: <b>${name(r.mvp)}</b></p>`;
    if (r.sent) {
      body += r.sent.to ? `<p class="ph-sent">${name(r.sent.by)} handed ${TEST.handout} sips to <b>${name(r.sent.to)}</b></p>` : `<p class="ph-sent">${name(r.sent.by)}: hand out ${TEST.handout} sips to anyone in the room</p>`;
    } else if (this.canPick) {
      body += `<p>Who drinks? Hand out ${TEST.handout} sips (${r.left}s):</p><div class="ph-picks">${r.ch.map((id, i) => `<button data-slot="${i}"><kbd>${i + 1}</kbd> ${name(id)}${id === u.gr ? ' (the Groom)' : ''}</button>`).join('')}</div>`;
    } else if (r.by) {
      body += `<p>${name(r.by)} is picking who drinks… (${r.left}s)</p>`;
    }
    if (r.gd) body += `<p class="ph-groom">The Groom's team lost: one more for the Groom.</p>`;
    body += `<p class="ph-next">Next round in ${u.tl}s</p>`;
    this.put('results', `<h2>${head}</h2>${body}`);
  }

  syncCamera(dt) {
    const g = this.game;
    this.camera.position.set(g.pos.x, g.pos.y + PLAYER.eye, g.pos.z);
    this.camera.rotation.set(g.pitch + this.kick * 0.02, g.yaw, 0);
    if (Math.abs(this.camera.fov - g.baseFov) > 0.01) {
      this.camera.fov = g.baseFov;
      this.camera.updateProjectionMatrix();
    }
    // the blaster: walk bob and a kick on each shot
    const speed = Math.hypot(g.vel.x, g.vel.z);
    this.bobT += dt * (4 + speed * 1.2);
    const bob = Math.min(1, speed / PLAYER.walk) * g.motion;
    this.kick *= Math.exp(-dt * 14);
    const slimed = this.gun?.s ? 1 : 0;
    const reloading = this.gun?.r ? 1 : 0;
    this.vm.position.set(0.2 + Math.sin(this.bobT) * 0.012 * bob, -0.17 - Math.abs(Math.cos(this.bobT)) * 0.01 * bob - reloading * 0.06 - slimed * 0.1, -0.42 + this.kick * 0.03);
    this.vm.rotation.set(this.kick * 0.12 + reloading * 0.6, 0, reloading * 0.3);
    this.flashT -= dt;
    this.flash.visible = this.flashT > 0;
  }

  // ---------- Effects ----------

  addEffect(life, tick, done) {
    this.effects.push({ age: 0, life, tick, done });
  }

  updateEffects(dt) {
    for (let i = this.effects.length - 1; i >= 0; i--) {
      const e = this.effects[i];
      e.age += dt;
      const k = Math.min(1, e.age / e.life);
      e.tick(k, dt);
      if (k >= 1) {
        e.done();
        this.effects.splice(i, 1);
      }
    }
  }

  // a stream of sauce blobs from the muzzle to where the shot went
  tracer(from, to, color) {
    const n = 7;
    const mat = new THREE.MeshBasicMaterial({ color, transparent: true });
    const blobs = [];
    for (let i = 0; i < n; i++) {
      const b = new THREE.Mesh(this.blobGeo ??= new THREE.IcosahedronGeometry(0.06, 0), mat);
      b.position.lerpVectors(from, to, i / n);
      blobs.push(b);
      this.scene.add(b);
    }
    this.addEffect(0.16, (k) => { mat.opacity = 1 - k; }, () => {
      for (const b of blobs) this.scene.remove(b);
      mat.dispose();
    });
  }

  burst(x, y, z, color, count) {
    const mat = new THREE.MeshBasicMaterial({ color, transparent: true });
    const bits = [];
    for (let i = 0; i < count; i++) {
      const b = new THREE.Mesh(this.blobGeo ??= new THREE.IcosahedronGeometry(0.06, 0), mat);
      b.position.set(x, y, z);
      b.userData.v = new THREE.Vector3(Math.random() - 0.5, Math.random() * 0.8, Math.random() - 0.5).multiplyScalar(6);
      bits.push(b);
      this.scene.add(b);
    }
    this.addEffect(0.6, (k, dt) => {
      mat.opacity = 1 - k;
      for (const b of bits) {
        b.userData.v.y -= 14 * dt;
        b.position.addScaledVector(b.userData.v, dt);
        if (b.position.y < 0.02) b.position.y = 0.02;
      }
    }, () => {
      for (const b of bits) this.scene.remove(b);
      mat.dispose();
    });
  }

  // a sauce splat where a shot hit the street or a wall (fades after a while)
  splat(x, y, z, team) {
    const mat = this.lambert({ color: TEAM_COLORS[team], transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 });
    const s = new THREE.Mesh(this.splatGeo, mat);
    s.position.set(x, Math.max(0.02, y), z);
    if (y < 0.1) s.rotation.x = -Math.PI / 2;
    else {
      // facing back along the street from a wall or a box: the nearest face's normal
      const b = BOXES.find((o) => x >= o.min.x - 0.02 && x <= o.max.x + 0.02 && z >= o.min.z - 0.02 && z <= o.max.z + 0.02 && y <= o.max.y + 0.02);
      if (b) {
        const dx = Math.min(Math.abs(x - b.min.x), Math.abs(x - b.max.x));
        const dz = Math.min(Math.abs(z - b.min.z), Math.abs(z - b.max.z));
        const top = Math.abs(y - b.max.y) < 0.03;
        if (top) s.rotation.x = -Math.PI / 2;
        else if (dx < dz) s.rotation.y = Math.abs(x - b.min.x) < Math.abs(x - b.max.x) ? -Math.PI / 2 : Math.PI / 2;
        else s.rotation.y = Math.abs(z - b.min.z) < Math.abs(z - b.max.z) ? Math.PI : 0;
      }
    }
    s.scale.setScalar(0.8 + Math.random() * 0.8);
    this.scene.add(s);
    this.addEffect(6, (k) => { mat.opacity = k < 0.8 ? 0.9 : 0.9 * (1 - (k - 0.8) / 0.2); }, () => {
      this.scene.remove(s);
      mat.dispose();
    });
  }

  // ---------- Drawing ----------

  render() {
    const r = this.game.renderer;
    this.ps1.begin();
    this.sky.position.copy(this.camera.position);
    this.camera.layers.set(0);
    r.render(this.scene, this.camera);
    r.autoClear = false;
    r.clearDepth();
    this.camera.layers.set(WEAPON_LAYER);
    r.render(this.scene, this.camera);
    r.autoClear = true;
    this.camera.layers.set(0);
    this.ps1.end();
  }
}

// Warm brick fronts with lit and dark windows, 64 px, PS1 style
function facade(base, seed) {
  let a = seed * 9301 + 49297;
  const rnd = () => ((a = (a * 9301 + 49297) % 233280) / 233280);
  return pixelTexture(64, (g, s) => {
    g.fillStyle = base;
    g.fillRect(0, 0, s, s);
    for (let i = 0; i < 160; i++) {
      g.fillStyle = `rgba(0,0,0,${rnd() * 0.18})`;
      g.fillRect(rnd() * s, rnd() * s, 2, 1);
    }
    for (let y = 6; y < s - 6; y += 16) {
      for (let x = 5; x < s - 5; x += 14) {
        g.fillStyle = '#2a1a14';
        g.fillRect(x - 1, y - 1, 9, 12);
        g.fillStyle = rnd() < 0.35 ? '#ffd27a' : rnd() < 0.5 ? '#f6a764' : '#5a6878';
        g.fillRect(x, y, 7, 10);
      }
    }
  }, true);
}

function stripes(a, b, radial = false) {
  return pixelTexture(32, (g, s) => {
    for (let i = 0; i < 8; i++) {
      g.fillStyle = i % 2 ? b : a;
      if (radial) g.fillRect((i * s) / 8, 0, s / 8, s);
      else g.fillRect(0, (i * s) / 8, s, s / 8);
    }
  }, true);
}
