import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { clone } from 'three/addons/utils/SkeletonUtils.js';
import { plainTanks } from './plain-tanks.js';
import { coat } from './bridal-forge.js';
import { Leviathan, REST } from './leviathan.js';
import { frame, width } from './eastbourne.js';
import frankBytes from '../models/roster/Frank.glb';
import massBytes from '../models/roster/FrankenMass.glb';

const V = (...args) => new T.Vector3(...args);
export function vehicle(scene, ps1) {
  const shape = plainTanks()[0],
    root = new T.Group();
  const paint = ps1.patch(new T.MeshLambertMaterial(coat('groom', false)));
  for (const g of [shape.body, ...shape.belts, ...shape.wheels]) root.add(new T.Mesh(g, paint));
  if (shape.steel) root.add(new T.Mesh(shape.steel, ps1.patch(new T.MeshLambertMaterial(coat('groom', true)))));
  const parts = {};
  for (const [name, { shape: g, at, lie }] of Object.entries(shape.parts)) {
    const node = (parts[name] = new T.Group()),
      mesh = new T.Mesh(g, paint);
    mesh.applyMatrix4(lie);
    node.add(mesh);
    node.position.copy(at);
    root.add(node);
  }
  parts.Head.add(parts.Jaw);
  parts.Jaw.position.sub(parts.Head.position);
  const scale = 3.4 / shape.box.getSize(V()).x;
  root.scale.setScalar(scale);
  scene.add(root);
  const shadow = new T.Mesh(
    new T.CircleGeometry(1, 9),
    new T.MeshBasicMaterial({ color: 0x140b18, transparent: true, opacity: 0.65, depthWrite: false }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.scale.set(2, 2.8, 1);
  scene.add(shadow);
  return {
    root,
    update(s, dt, time, pitch) {
      const at = frame(s.d),
        p = at(s.x),
        next = at(s.x, 0, 1);
      root.position.set(p[0], s.y + 0.05, p[2]);
      shadow.position.set(p[0], p[1] + 0.1, p[2]);
      shadow.visible = !s.air && !s.miss;
      root.rotation.set(-pitch, Math.atan2(next[0] - p[0], next[2] - p[2]) - s.vx * 0.018, -s.vx * 0.007, 'YXZ');
      for (let i = 0; i < 2; i++) shape.roll(i, (s.v * dt) / scale);
      parts.Head.rotation.x = 0.055 * Math.sin(9 * time);
      parts.Jaw.rotation.x = 0.1 + 0.13 * Math.sin(4 * time);
      if (parts.Tail) parts.Tail.rotation.y = 0.15 * Math.sin(time * 5);
      root.visible = s.miss < 0.64;
    },
  };
}

// Reuse the finale's celestial creature with the level four idle / roar poses.
export function skyline(scene) {
  const clock = { value: 0 };
  const boss = new Leviathan({
    game: { lambert: (o) => new T.MeshLambertMaterial(o) },
    keep: (o) => o,
    shade: (o) => new T.ShaderMaterial({ ...o, uniforms: { T: clock, ...o.uniforms } }),
    put(g, m, parent, order) {
      const mesh = new T.Mesh(g, m);
      mesh.frustumCulled = false;
      mesh.renderOrder = order;
      parent.add(mesh);
      return mesh;
    },
  });
  const size = 10;
  boss.root.scale.setScalar(size);
  boss.root.rotation.y = 0.92;
  boss.root.position
    .set(620, 134, -564)
    .sub(REST.clone().applyQuaternion(boss.root.quaternion).multiplyScalar(size));
  scene.add(boss.root);
  return (time, d) => {
    boss.root.visible = d < 945 || d > 2600;
    if (!boss.root.visible) return;
    clock.value = time;
    boss.act(time, 'roar', time % 8);
    boss.halo.visible = false;
  };
}

export async function attackers(scene, ps1) {
  const loader = new GLTFLoader();
  const [frank, mass] = await Promise.all(
    [frankBytes, massBytes].map((bytes) => loader.parseAsync(bytes.buffer, '')),
  );
  for (const asset of [frank, mass])
    asset.scene.traverse((o) => {
      if (o.isMesh) {
        o.material.side = T.DoubleSide;
        ps1.patch(o.material);
        o.material.emissive?.setHex(0x210b12);
      }
    });
  const actors = [];
  function actor(asset, d, x, h, clip, face) {
    const model = clone(asset.scene),
      root = new T.Group();
    root.add(model);
    const bounds = new T.Box3().setFromObject(model);
    model.position.y = -bounds.min.y;
    root.scale.setScalar(h / bounds.getSize(V()).y);
    const mixer = new T.AnimationMixer(model);
    const action = mixer.clipAction(T.AnimationClip.findByName(asset.animations, clip));
    action.play();
    action.time = (d % 7) * 0.12;
    const p = frame(d);
    root.position.set(...p(x));
    root.lookAt(...p(x + face, 0, face ? -1.1 : -1));
    root.traverse((o) => {
      if (o.isMesh) o.frustumCulled = false;
    });
    scene.add(root);
    actors.push({ d, x, root, mixer, action, small: asset === frank, dead: false });
  }
  for (const [d, x, h] of [
    [69, 15, 14],
    [113, -15, 13],
    [212, -17, 19],
    [226, 19, 15],
    [335, -17, 13],
    [553, 16, 18],
    [936, 19, 22],
    [1410, -15, 14],
    [2050, -10, 10],
    [2296, -12, 12],
    [2652, -12, 14],
    [2850, 14, 19],
    [3526, -9, 9],
    [3974, -9, 11],
  ]) {
    actor(mass, d, x, h, 'TentacleLash', Math.sign(x));
    for (let n = 0; n < 4; n++)
      actor(frank, d + n * 3 - 14, Math.sign(x) * (width(d) + 1.5), 2.5, 'Claw', Math.sign(x));
  }
  const packs = [
    86, 239, 455, 610, 760, 1055, 1185, 1360, 1550, 1700, 1970, 2240, 2470, 2670, 2890, 3090, 3340, 3550, 3740,
    3890, 4180,
  ];
  for (const d of packs)
    for (let i = 0; i < 3; i++) actor(frank, d + i * 5, (i - 1) * width(d) * 0.46, 2.3, 'Walk', 0);
  const tracer = new T.Mesh(new T.BoxGeometry(1, 1, 1), new T.MeshBasicMaterial({ color: 0xffed89 }));
  scene.add(tracer);
  let cooldown = 0,
    flash = 0;
  return (s, dt, sound) => {
    let target = null;
    for (const a of actors) {
      const dist = a.d - s.d;
      if ((dist > 100 || s.d <= 16) && a.dead) a.dead = false;
      a.root.visible = !a.dead && dist < 175 && dist > -24;
      if (!a.root.visible) continue;
      // Time the lash to land as the driver enters the demolition zone.
      if (!a.small && dist > 30 && dist < 80) {
        a.action.time = (a.action.getClip().duration * (80 - dist)) / 85;
        a.mixer.update(0);
      } else a.mixer.update(dt);
      if (a.small && Math.abs(a.x) < width(a.d) && dist > 0 && dist < 41 && (!target || target.d > a.d))
        target = a;
    }
    cooldown -= dt;
    flash -= dt;
    if (target && cooldown <= 0 && s.v > 0 && !s.miss) {
      const p = frame(s.d)(s.x, 0, 2.2);
      p[1] = s.y + 1.8;
      const from = V(...p),
        to = target.root.position.clone().add(V(0, 1.25, 0));
      tracer.position.lerpVectors(from, to, 0.5);
      tracer.lookAt(to);
      tracer.scale.set(0.085, 0.085, to.distanceTo(from));
      sound('chain', 0.38);
      flash = 0.09;
      cooldown = 0.19;
      target.dead = true;
    }
    tracer.visible = flash > 0;
  };
}
