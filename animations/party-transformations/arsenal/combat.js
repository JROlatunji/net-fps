// Wedding Arsenal range. All positions and hit points are in station coordinates.
// The viewmodel follows a separate camera-relative transform, so recoil never moves a target.
import * as T from 'three';
import { Implosions, gulp } from '../../../js/implode.js';
const V = (...a) => new T.Vector3(...a),
  { sin, cos, PI, exp, min, max, abs } = Math;
const clamp = (x, l = 0, h = 1) => min(h, max(l, x));
const ease = (x, a, b) => {
  let u = clamp((x - a) / (b - a));
  return u * u * (3 - 2 * u);
};
const damp = (x, y, s, d) => x + (y - x) * (1 - exp(-s * d));
const seed = (n) => Math.abs(sin(n * 87.473) * 746.27) % 1;
const $ = (s) => document.querySelector(s);

// Orbital sky, a halo at the far altar, and embedded lights give the rush depth cues.
function station(arena) {
  const sky = new T.Mesh(
    new T.SphereGeometry(85, 48, 32),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      vertexShader:
        'varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec3 ray;void main(){
 vec3 d=normalize(ray);float h=d.y+.31*d.x*d.x-.122;
 float limb=exp(-abs(h)*31.);
 vec3 c=mix(vec3(.046,.02,.135),vec3(.002,.003,.018),smoothstep(.0,.5,h));
 c+=limb*vec3(.09,.42,.91)+pow(limb,5.)*vec3(.82,.9,1.);
 if(h<0.) c+=vec3(.02,.045,.12)*(.8+.2*sin(d.x*131.+h*43.));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`,
    }),
  );
  sky.renderOrder = -3;
  arena.add(sky);
  const boxes = [],
    lamps = [];
  for (let j = -2; j < 10; j++)
    for (const sign of [-1, 1]) {
      const x = sign * 7.65,
        z = -3 * j;
      boxes.push(
        [x, 0.05, z, 1.02, 3.2, 0.89, 0x253459],
        [x, -0.94, z, 0.99, 1.21, 3, 0x0c1229],
        [x, 1.61, z, 1.26, 0.18, 1.12, 0x9c855b],
      );
      lamps.push(
        [x - sign * 0.53, 0.09, z, 0.05, 2.18, 0.12, 0x8edfff],
        [x - sign * 0.55, -0.67, z, 0.064, 0.044, 2.94, 0xf5b251],
        [sign * 5.76, -1.535, z, 0.035, 0.015, 2.85, 0xffc071],
      );
      for (let k = 0; k < 4; k++) lamps.push([sign * 3.5, -1.535, z + k * 0.14, 0.21, 0.01, 0.045, 0x7897c6]);
    }
  for (const [list, mat] of [
    [boxes, new T.MeshLambertMaterial()],
    [lamps, new T.MeshBasicMaterial()],
  ]) {
    const m = new T.InstancedMesh(new T.BoxGeometry(), mat, list.length);
    list.forEach(([x, y, z, w, h, d, c], j) => {
      m.setMatrixAt(j, new T.Matrix4().makeScale(w, h, d).setPosition(x, y, z));
      m.setColorAt(j, new T.Color(c));
    });
    arena.add(m);
  }
  for (let j = 0; j < 3; j++) {
    const ring = new T.Mesh(
      new T.TorusGeometry(3 + j * 0.29, j ? 0.036 : 0.1, 8, 100),
      new T.MeshBasicMaterial({ color: [0xfff7ca, 0xef94ff, 0xffc160][j] }),
    );
    ring.position.set(0, 2.15, -24);
    arena.add(ring);
  }
}
// Add per-runner animation channels only to the lab's cloned Swarm geometry.
// Only living runners use this shader. Keep the face intact through nonfatal stagger.
function reactions(swarm) {
  const state = new T.InstancedBufferAttribute(new Float32Array(swarm.n * 2), 2);
  for (const m of swarm.parts.slice(0, 2)) {
    m.geometry.setAttribute('reaction', state);
    const s = m.material;
    s.vertexShader =
      'attribute vec2 reaction; varying vec2 react;\n' +
      s.vertexShader.replace('void main() {', 'void main() { react=reaction;');
    s.fragmentShader = 'varying vec2 react;\n' + s.fragmentShader;

    s.vertexShader = s.vertexShader.replace(
      'vL = p',
      `
 float front=smoothstep(-.14,.24,p.z);
 float paw=(1.-smoothstep(.14,.96,position.y))*reaction.x;
 p.x+=sign(position.x)*paw*(.12+front*.33);
 p.y+=paw*(front*.84+.13);
 p.z+=paw*(front*.4-.28);
 vL = p`,
    );
    s.fragmentShader = s.fragmentShader.replace(/}\s*$/, ' gl_FragColor.rgb+=react.y*vec3(1.,.59,.28); }');
  }
  return state;
}
// Impact audio has a short, pitched crack and a separate filtered debris tail.
// Melee casts sweep upwards, then the contact sound drops into a bass thump.
function sound(ctx, kind) {
  if (!ctx) return;
  const [f, to, length, vol, hz] = {
    cast: [83, 740, 0.29, 0.16, 1500],
    slam: [170, 37, 0.44, 0.38, 700],
    crit: [2350, 1340, 0.18, 0.105, 6200],
    body: [245, 85, 0.113, 0.14, 2200],
    break: [740, 108, 0.3, 0.2, 4200],
    gun: [158, 52, 0.103, 0.14, 1400],
  }[kind];
  const t = ctx.currentTime,
    o = ctx.createOscillator(),
    g = ctx.createGain(),
    src = ctx.createBufferSource(),
    filter = ctx.createBiquadFilter();
  const buf = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * length), ctx.sampleRate),
    a = buf.getChannelData(0);
  for (let j = 0; j < a.length; j++) a[j] = 2 * Math.random() - 1;
  src.buffer = buf;
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(hz, t);
  filter.frequency.exponentialRampToValueAtTime(kind === 'cast' ? 6000 : hz * 0.21, t + length);
  src.connect(filter).connect(g);
  o.connect(g);
  g.connect(ctx.destination);
  o.frequency.setValueAtTime(f, t);
  o.frequency.exponentialRampToValueAtTime(to, t + length);
  g.gain.setValueAtTime(0.001, t);
  g.gain.linearRampToValueAtTime(vol, t + (kind === 'cast' ? 0.12 : 0.004));
  g.gain.exponentialRampToValueAtTime(0.0001, t + length);
  src.start(t);
  o.start(t);
  o.stop(t + length);
}

export function combat({ arena, swarm, cult, cam, canvas, scene }) {
  station(arena);
  // Use the game's runner death, including its own light anchor, limb motion and flash.
  const deaths = new Implosions(cult, arena);
  let deathBus,
    lastGulp = -10;
  const state = reactions(swarm),
    view = new T.Group();
  scene.add(view);
  const hud = $('#hud'),
    ctx = hud.getContext('2d');
  const keys = new Set(),
    aim = new T.Vector2(),
    player = V(),
    velocity = V();
  const fx = [],
    runners = [],
    forward = V(),
    up = V();
  // The contact shadow contracts with the body and is gone by the eye flash.
  const pad = document.createElement('canvas');
  pad.width = pad.height = 64;
  const pc = pad.getContext('2d'),
    gradient = pc.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, '#ffffff');
  gradient.addColorStop(0.54, '#ffffffa0');
  gradient.addColorStop(1, '#ffffff00');
  pc.fillStyle = gradient;
  pc.fillRect(0, 0, 64, 64);
  const shadow = new T.InstancedMesh(
    new T.CircleGeometry(1, 24),
    new T.MeshBasicMaterial({
      color: 0x08071b,
      transparent: true,
      map: new T.CanvasTexture(pad),
      opacity: 0.92,
      depthWrite: false,
    }),
    swarm.n,
  );
  arena.add(shadow);
  // Split-second light on the floor at the point of contact.
  const flash = new T.PointLight(0xffbb77, 0, 5);
  arena.add(flash);
  let t = 0,
    active = false,
    focus = false,
    ads = 0,
    auto = true,
    yaw = 0,
    pitch = -0.08,
    foot = 0,
    walk = 0,
    hop = 0,
    air = 0,
    kick = 0,
    side = 0,
    sway = 0,
    tilt = 0,
    cast = -10,
    combo = 0,
    landed = false,
    shake = 0,
    last = -10,
    critical = false,
    kills = 0,
    shot = -10,
    color = '#fff',
    audio,
    drawAt = -2;
  const locked = () => document.pointerLockElement === canvas;
  function spawn(j, initial) {
    const lane = (j % 7) - 3;
    return {
      lane,
      z: initial ? -5 - 5 * Math.floor(j / 7) - abs(lane) * 0.71 : -17 - seed(j + t) * 5,
      x: lane * 1.69,
      hp: 100,
      at: -10,
      pose: new T.Matrix4(),
      gait: 1,
      id: j * 0.073,
      death: null,
      side: 1,
      power: 0,
      point: V(),
      vel: 0,
    };
  }
  // Reset transient state when changing weapons; old impacts never follow a new model.
  function reset() {
    fx.length = 0;
    for (const o of deaths.all) o.root.visible = o.on = false;
    deathBus?.disconnect();
    deathBus = null;
    lastGulp = -10;
    cast = shot = last = -10;
    kills = 0;
    shake = kick = side = 0;
    drawAt = t;
    for (let j = 0; j < swarm.n; j++) runners[j] = spawn(j, true);
  }
  function mode(on) {
    active = on;
    hud.hidden = !on;
    document.body.classList.toggle('playing', on);
    keys.clear();
    focus = false;
    ads = 0;
    auto = true;
    aim.set(0, 0);
    yaw = 0;
    pitch = -0.08;
    player.set(0, 0, 0);
    velocity.set(0, 0, 0);
    hop = air = walk = 0;
    if (!on && locked()) document.exitPointerLock();
    view.position.set(0, 0, 0);
    view.quaternion.identity();
    cam.rotation.set(0, 0, 0);
    reset();
  }
  function clear() {
    keys.clear();
    focus = false;
  }
  window.addEventListener('blur', clear);
  window.addEventListener('keydown', (e) => {
    if (!active) return;
    keys.add(e.code);
    if (e.code === 'KeyE') focus = true;
    if (e.code === 'KeyT') {
      if (locked()) document.exitPointerLock();
      auto = true;
      aim.set(0, 0);
    }
    if (e.code === 'KeyQ' && !e.repeat && hop === 0) air = 5.6;
  });
  window.addEventListener('keyup', (e) => {
    keys.delete(e.code);
    if (e.code === 'KeyE') focus = false;
  });
  $('#focus').onclick = () => (focus = !focus);
  $('#lock').onclick = async () => {
    try {
      await canvas.requestPointerLock();
    } catch {
      $('#lock').textContent = 'Use cursor';
    }
  };
  document.addEventListener('pointerlockchange', () => {
    auto = !locked();
    aim.set(0, 0);
    clear();
  });
  canvas.oncontextmenu = (e) => e.preventDefault();
  window.addEventListener('pointerup', (e) => {
    if (e.button === 2) focus = false;
  });
  // Assisted aiming remains active until the first canvas press. Free look centres
  // the reticle while cursor mode tracks pointer position, including touch drags.
  function pointer(e) {
    if (!active) return;
    if (e.button === 2) focus = true;
    if (auto && e.type === 'pointermove' && !locked()) return;
    auto = false;
    if (locked()) {
      const speed = 0.0022 * (1 - 0.52 * ads);
      yaw = clamp(yaw - e.movementX * speed, -1.4, 1.4);
      pitch = clamp(pitch - e.movementY * speed, -0.88, 0.61);
      aim.set(0, 0);
    } else {
      const r = canvas.getBoundingClientRect();
      aim.set(clamp((e.clientX - r.left) / r.width) * 2 - 1, 1 - 2 * clamp((e.clientY - r.top) / r.height));
    }
    sway = clamp(sway + e.movementX * 0.00035, -0.055, 0.055);
    tilt = clamp(tilt + e.movementY * 0.0003, -0.04, 0.04);
  }
  function melee(now, context) {
    if (!active || now - cast < 0.73) return;
    audio = context;
    combo = now - cast < 1.68 ? (combo + 1) % 3 : 0;
    cast = now;
    landed = false;
    sound(audio, 'cast');
  }
  function damage(e, point, n, crit, magic) {
    if (e.hp <= 0) return;
    e.hp -= n;
    e.at = t;
    e.side = point.x < e.point.x ? 1 : -1;
    e.power = magic ? 1.17 : crit ? 0.73 : 0.56;
    e.vel = magic ? 13 : crit ? 4.4 : 3.3;
    const dead = e.hp <= 0;
    if (dead) {
      // Hand off the last rendered pose and exact stride rather than spawning a
      // second upright model. Magic sends the same shoulder impulse farther back.
      e.death = deaths.go('runner', e.pose, {
        gait: e.gait,
        id: e.id,
        v: V(e.side * e.power * 1.7, 0.44 * e.power, -e.vel),
      });
      e.baseY = e.death.from.elements[13];
      // Simultaneous kills share the rising gulp and closing pop to avoid clipping.
      if (audio && t - lastGulp > 0.17) {
        if (!deathBus) {
          deathBus = audio.createGain();
          deathBus.connect(audio.destination);
        }
        gulp(audio, deathBus, audio.currentTime, 0.19, e.death.slow);
        lastGulp = t;
      }
      kills++;
    }
    last = t;
    critical = crit;
    fx.push({ p: point.clone(), start: t, n, dead, crit, magic, color, seed: Math.random() * 31 });
    flash.position.copy(point);
    flash.position.z += 0.46;
    flash.color.set(crit ? '#ffe28a' : color);
    flash.intensity = dead ? 8 : 3;
    if (!magic) sound(audio, dead ? 'break' : crit ? 'crit' : 'body');
  }
  // Ray test in world space. Resolve front to back, including the offset face.
  // Each shotgun pellet gets its own direction. Misses terminate on the deck or a wall.
  function shoot(now, index, tint, context) {
    t = shot = now;
    color = tint;
    audio = context;
    const heavy = [2, 3, 7, 8, 10, 12].includes(index),
      scatter = index === 3 || index === 10;
    kick = min(1.8, kick + (heavy ? 1.55 : 0.84));
    side += (Math.random() - 0.5) * 0.9;
    shake += heavy ? 0.44 : 0.12;
    sound(audio, 'gun');
    const ray = new T.Raycaster(),
      count = scatter ? (index === 3 ? 5 : 7) : 1;
    const candidates = runners.filter((e) => e.hp > 0).sort((a, b) => b.z - a.z);
    for (let j = 0; j < count; j++) {
      const screen = aim.clone();
      if (j) {
        const spread = (0.042 + 0.016 * (j % 3)) * (1 - 0.46 * ads);
        screen.x += (sin(j * 2.4) * spread) / cam.aspect;
        screen.y += cos(j * 2.4) * spread;
      }
      ray.setFromCamera(screen, cam);
      const { origin, direction: d } = ray.ray;
      let dist = min(
        32,
        d.y < 0 ? (-1.54 - origin.y) / d.y : 99,
        abs(d.x) > 0.001 ? (Math.sign(d.x) * 7.1 - origin.x) / d.x : 99,
      );
      let target,
        crit = false;
      for (const e of candidates) {
        if (e.hp <= 0) continue;
        const center = e.point.clone().sub(origin),
          depth = center.dot(d);
        if (depth < 0.4 || depth > dist + 0.25) continue;
        const delta = center.addScaledVector(d, -depth);
        const face = delta.length() < 0.255;
        if (!face && (delta.x / 0.64) ** 2 + ((delta.y - 0.254) / 0.82) ** 2 + (delta.z / 0.8) ** 2 > 1)
          continue;
        target = e;
        dist = depth;
        crit = face;
      }
      const point = ray.ray.at(dist, V());
      fx.push({ start: t, p: point, color, trail: true, miss: !target });
      if (target)
        damage(target, point, Math.round((scatter ? 24 : heavy ? 105 : 39) * (crit ? 1.65 : 1)), crit, false);
    }
  }
  // Wind up, lunge on the contact frame, then let the gauntlet and camera settle separately.
  function update(now, dt, index, tint, reloading) {
    t = now;
    color = tint;
    const u = t - cast,
      attack = ease(u, 0.04, 0.225) - ease(u, 0.32, 0.65);
    ads = damp(ads, focus && !reloading && u > 0.67 ? 1 : 0, 16, dt);
    kick *= exp(-dt * 15);
    side *= exp(-dt * 13);
    sway *= exp(-dt * 9);
    tilt *= exp(-dt * 9);
    shake *= exp(-dt * 13);
    flash.intensity *= exp(-dt * 17);
    // Ground acceleration and a short jet hop drive independent gait and landing impulses.
    const x = +keys.has('KeyD') - keys.has('KeyA'),
      z = +keys.has('KeyS') - keys.has('KeyW');
    const speed = (keys.has('ShiftLeft') ? 6 : 3.9) * (1 - 0.55 * ads);
    const intent = V(x, 0, z)
      .normalize()
      .applyAxisAngle(V(0, 1, 0), yaw)
      .multiplyScalar(speed);
    velocity.lerp(intent, 1 - exp(-dt * 12));
    player.addScaledVector(velocity, dt);
    player.x = clamp(player.x, -5.35, 5.35);
    player.z = clamp(player.z, -3, 3);
    if (air || hop) {
      air -= dt * 15;
      hop += dt * air;
      if (hop <= 0) {
        hop = air = 0;
        shake = 0.56;
      }
    }
    walk = damp(walk, min(1, velocity.length() / 4) * (hop ? 0 : 1), 10, dt);
    foot += dt * velocity.length() * 2.65;
    cam.position.set(player.x, hop + 0.038 * walk * sin(foot * 2), player.z - 0.44 * attack);
    cam.rotation.set(
      pitch + 0.018 * kick + 0.011 * shake * sin(t * 147),
      yaw + 0.013 * side,
      0.012 * walk * sin(foot) + 0.014 * shake * cos(111 * t) - 0.025 * attack,
      'YXZ',
    );
    cam.fov = 65 - ads * (index === 8 ? 34 : 18) + attack * 7 + walk * 2;
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
    view.position.copy(cam.position);
    view.quaternion.copy(cam.quaternion);
    // Stagger: planted feet, shoulder twist, overextension and a delayed recovery.
    // The launch arcs back down before the pull. Keep the moving eye and every
    // vertex in the same pose space so the hands and feet converge on that eye.
    for (const e of runners)
      if (e.death) {
        const age = e.death.age + dt;
        e.death.from.elements[13] = e.baseY + max(0, age * (3.7 * e.power - 8.2 * age));
      }
    deaths.update(dt);
    cult.time.value = t * 1.65;
    swarm.begin();
    let nearest = Infinity;
    for (let j = 0; j < runners.length; j++) {
      let e = runners[j];
      // A dead slot stays untargetable until the eye has flashed and switched off.
      // Live GPU instances are packed separately from these stable gameplay slots.
      if (e.death?.on) {
        const o = e.death;
        shadow.setMatrixAt(
          j,
          new T.Matrix4()
            .makeRotationX(-PI / 2)
            .scale(V(1.01, 1.38, 1).multiplyScalar(1 - o.u.t.value))
            .setPosition(o.at.x, -1.521, o.at.z),
        );
        continue;
      }
      if (e.death || e.z > player.z - 0.74) e = runners[j] = spawn(j, false);
      const a = t - e.at,
        flinch = e.power * (1 - exp(-a * 52)) * exp(-4.5 * a);
      e.vel *= exp(-dt * 5.1);
      // Keep a moving queue in each lane. A fallen leader frees the next runner.
      const gap = max(0, player.z - e.z);
      let space = 10;
      for (const next of runners)
        if (next.lane === e.lane && next.hp > 0 && next.z > e.z) space = min(space, next.z - e.z);
      const lane = clamp(e.lane * min(1.75, 1.28 + gap * 0.044) + player.x * 0.37, -6.45, 6.45);
      const phase = j * 2.37 + t * (3.35 + seed(j));
      e.x = damp(e.x, lane + sin(phase) * 0.22, 3.7, dt) + e.side * flinch * dt;
      e.z +=
        dt *
        (clamp((gap - 3.05 - abs(e.lane) * 0.32) * 1.7, 0, 2.7 + seed(j) * 1.2) *
          (1 - ease(flinch, 0.05, 0.49)) *
          ease(space, 1.86, 2.7) -
          e.vel -
          3 * max(0, 1.86 - space));
      const lift = 0.07 * sin(phase * 6) + 0.26 * flinch + 0.41 * max(0, sin(phase * 0.68)) ** 13;
      const turn = Math.atan2(player.x - e.x, max(1, player.z - e.z)) * 0.72;
      const q = new T.Quaternion().setFromEuler(
        new T.Euler(
          0.081 * sin(phase * 4) - flinch * 1.26,
          turn + 0.64 * e.side * flinch,
          0.094 * cos(phase * 5) + e.side * (0.68 * flinch),
          'YXZ',
        ),
      );
      const at = V(e.x, -1.55 + lift, e.z)
        .add(V(0, 0.88, 0))
        .sub(V(0, 0.88, 0).applyQuaternion(q));
      e.point.copy(at).add(V(0, 1.07, 0.62).applyQuaternion(q));
      const slot = swarm.count;
      e.gait = 1 - flinch;
      e.pose.makeRotationFromQuaternion(q).setPosition(at);
      swarm.put(
        at,
        forward.set(0, 0, 1).applyQuaternion(q),
        up.set(0, 1, 0).applyQuaternion(q),
        1,
        e.gait,
        e.id,
        true,
      );
      state.setXY(slot, flinch, exp(-a * 23) * 0.85);
      shadow.setMatrixAt(
        j,
        new T.Matrix4()
          .makeRotationX(-PI / 2)
          .scale(V(1.01, 1.38, 1))
          .setPosition(e.x, -1.521, e.z),
      );
      if (auto && e.hp > 0) {
        const projected = e.point.clone().project(cam);
        const score = Math.hypot(projected.x * cam.aspect, projected.y) * 3 + gap * 0.14;
        if (score < nearest && projected.z < 1) {
          nearest = score;
          aim.set(projected.x, projected.y);
        }
      }
    }
    state.needsUpdate = true;
    shadow.instanceMatrix.needsUpdate = true;
    swarm.end();
    // The three-beat combo widens from a palm strike into a crescent and a radial detonation.
    if (auto && nearest === Infinity) aim.set(0, 0);
    if (!landed && u >= 0.217 && u < 0.72) {
      landed = true;
      shake = 1;
      sound(audio, 'slam');
      const ray = new T.Raycaster();
      ray.setFromCamera(aim, cam);
      const targets = runners
        .filter(
          (e) =>
            e.hp > 0 &&
            e.point.distanceTo(cam.position) < [6, 6.6, 8][combo] &&
            (combo === 2 || ray.ray.distanceToPoint(e.point) < [1.94, 3.24][combo]),
        )
        .sort((a, b) => a.point.distanceTo(cam.position) - b.point.distanceTo(cam.position));
      for (const e of targets.slice(0, [3, 6, 13][combo])) damage(e, e.point, 140 + combo * 40, false, true);
    }
  }
  // Viewmodel inertia: movement, look lag, ADS, spring-back and the off-hand cast overlap.
  function pose(root, now, aspect) {
    const u = now - cast,
      punch = ease(u, 0, 0.17) - ease(u, 0.38, 0.71),
      draw = 1 - ease(now - drawAt, 0, 0.37);
    const bob = walk * (1 - 0.8 * ads),
      s = min(1, aspect);
    root.scale.setScalar(0.152);
    root.rotation.set(
      0.027 + side * 0.045 - 0.63 * punch - 0.39 * draw + tilt,
      -PI / 2 + (0.201 - 0.177 * ads) * s + sway + 0.23 * punch,
      -0.093 + 0.071 * ads - 0.074 * kick + 0.036 * bob * sin(foot) + 0.36 * punch + 0.43 * draw,
      'YXZ',
    );
    root.position.set(
      (0.276 - 0.235 * ads + 0.021 * bob * sin(foot) + punch * 0.25) * s - sway,
      -0.257 +
        0.04 * ads +
        0.005 * sin(5 * t) +
        0.017 * bob * cos(2 * foot) -
        0.17 * punch -
        0.29 * draw +
        tilt,
      -0.72 + 0.057 * kick - 0.09 * ads,
    );
    return { age: u, combo, aspect: s };
  }
  // Project world contacts afresh each frame so sparks, hit numbers and lightning stay
  // attached to the impact, even while the player strafes or the camera is recoiling.
  function paint(from, hand) {
    const w = canvas.width,
      h = canvas.height;
    if (hud.width !== w || hud.height !== h) {
      hud.width = w;
      hud.height = h;
    }
    ctx.clearRect(0, 0, w, h);
    function xy(v) {
      const n = v.clone().project(cam);
      return [(1 + n.x) * w * 0.5, (1 - n.y) * h * 0.5];
    }
    function line(x, y, a, b, c, l = 1) {
      ctx.strokeStyle = c;
      ctx.lineWidth = l;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(a, b);
      ctx.stroke();
    }
    function circle(x, y, r, c, l = 1, arc = PI * 2) {
      ctx.strokeStyle = c;
      ctx.lineWidth = l;
      ctx.beginPath();
      ctx.arc(x, y, max(0, r), 0, arc);
      ctx.stroke();
    }
    function glow(x, y, r, c) {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.12, c + 'dd');
      g.addColorStop(0.44, c + '40');
      g.addColorStop(1, c + '00');
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    }
    const [mx, my] = xy(from),
      [hx, hy] = xy(hand),
      cx = ((aim.x + 1) * w) / 2,
      cy = ((1 - aim.y) * h) / 2;
    const u = t - cast;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    // Narrow tracer cores and broad halos fade faster than the shower of fragments.
    if (t - shot < 0.086) glow(mx, my, max(2, h * 0.16 * (1 - (t - shot) / 0.09)), color);
    for (let n = fx.length - 1; n >= 0; n--) {
      const f = fx[n],
        a = t - f.start;
      ctx.globalAlpha = 1;
      if (a > 0.69) {
        fx.splice(n, 1);
        continue;
      }
      if (f.p.clone().project(cam).z > 1) continue;
      const [x, y] = xy(f.p);
      const c = f.crit ? '#ffce64' : f.color;
      if (f.trail) {
        if (a < 0.082) {
          ctx.globalAlpha = 1 - a / 0.082;
          line(mx, my, x, y, c + '65', 5);
          line(mx, my, x, y, '#fff', 1.3);
        }
        if (f.miss && a < 0.14) glow(x, y, 14, c);
        continue;
      }
      ctx.globalAlpha = 1;
      const r = clamp(h / (cam.position.distanceTo(f.p) * 1.18), 22, 175);
      if (a < 0.18) {
        glow(x, y, (f.dead ? 0.84 : 0.48) * r * (1 - a / 0.19), c);
        circle(x, y, r * (0.14 + 2.45 * a), c, 1.7 * (1 - a / 0.18));
      }
      // Forked tethers connect only enemies actually struck by the gauntlet.
      if (f.magic && a < 0.2) {
        for (let b = 0; b < 2; b++) {
          let px = hx,
            py = hy;
          for (let j = 1; j <= 12; j++) {
            const l = j / 12,
              amp = sin(l * PI) * min(24, Math.hypot(hx - x, hy - y) * 0.16);
            const ax = hx + (x - hx) * l + amp * sin(211 * t + j * 7 + b),
              ay = hy + (y - hy) * l + amp * cos(117 * t + j * 3 + b);
            line(px, py, ax, ay, c + '50', 6);
            line(px, py, ax, ay, b ? c : '#fff', 1.4);
            px = ax;
            py = ay;
          }
        }
      }
      ctx.globalAlpha = 1 - ease(a, 0.1, 0.51);
      for (let j = 0; j < (f.dead ? 33 : 13); j++) {
        const b = f.seed + j * 2.4,
          speed = r * (1 + seed(j + f.seed) * 3.3),
          dx = cos(b) * speed,
          dy = sin(b) * speed - r * 0.37;
        const X = x + dx * a,
          Y = y + dy * a + 3.1 * r * a * a;
        line(X, Y, X + dx * 0.035, Y + (dy + 6.2 * r * a) * 0.035, j % 3 ? c : '#fff', j % 2 ? 1.45 : 2.3);
      }
      ctx.globalAlpha = 1 - ease(a, 0.28, 0.55);
      ctx.font = 'bold ' + (f.crit ? 20 : 15) + 'px Arial';
      ctx.fillStyle = f.crit ? '#ffcf65' : '#fff';
      ctx.fillText(f.n, x + 18 + seed(f.seed) * 32, y - 17 - 65 * a);
      ctx.globalAlpha = 1;
    }
    ctx.globalAlpha = 1;
    // Interlocked rotating vow rings follow the real palm, then expand off the fist.
    if (u >= 0 && u < 0.63) {
      const charge = ease(u, 0, 0.17) * (1 - ease(u, 0.32, 0.63)),
        radius = h * (0.057 + 0.037 * combo) * charge;
      ctx.globalAlpha = 0.38;
      glow(hx, hy, max(1, radius * 1.41), color);
      ctx.globalAlpha = 0.92;
      ctx.save();
      ctx.translate(hx, hy);
      ctx.rotate(u * 7);
      for (let j of [-1, 1]) circle(j * radius * 0.34, 0, radius * 0.73, '#ffe49c', 1.7);
      circle(0, 0, radius * 1.29, color, 2);
      for (let j = 0; j < 12; j++) {
        ctx.rotate(PI / 6);
        line(radius, 0, radius * 1.46, 0, j % 2 ? color : '#fff', 1.65);
      }
      ctx.restore();
      if (u > 0.2) {
        const a = (u - 0.2) / 0.43;
        ctx.globalAlpha = 1 - a;
        if (combo === 1) {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(-1.15 + a * 3.2);
          for (let j = 0; j < 6; j++)
            circle(0, 0, h * (0.32 + j * 0.008), j === 3 ? '#fff' : color, 3, PI * 0.96);
          ctx.restore();
        } else circle(cx, cy, h * (0.05 + a * (combo === 2 ? 1.1 : 0.55)), color, 4 * (1 - a));
      }
    }
    ctx.restore();
    // Reticle opens with recoil. Gold ticks confirm a precision hit.
    const gap = 6 + kick * 6 - ads * 3;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.shadowBlur = 4;
    ctx.shadowColor = 'black';
    for (let j = 0; j < 4; j++) {
      ctx.rotate(PI / 2);
      line(gap, 0, gap + 5, 0, 'white', 1.6);
      if (t - last < 0.126) line(4, 4, 11, 11, critical ? '#ffd369' : '#fff', 2.3);
    }
    ctx.fillStyle = 'white';
    ctx.fillRect(-1, -1, 2, 2);
    ctx.restore();
    $('#tip').textContent =
      (auto ? 'Assist' : locked() ? 'Free look' : 'Cursor') + '   /   ' + kills + ' down';
    $('#melee').textContent = u < 0.73 ? '…' : u < 1.68 ? ['Arc', 'Nova', 'Palm'][combo] : 'Melee';
    $('#focus').classList.toggle('on', focus);
  }
  return { mode, reset, pointer, melee, shoot, update, pose, paint, view, busy: (now) => now - cast < 0.7 };
}
