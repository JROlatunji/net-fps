import { bridalRig } from './bridal-rig.js';
// The Covenant. All dimensions are in metres. Each shell is one flat-shaded
// mesh, built in its joint's space. +Z faces the camera, Y is up.
import * as THREE from 'three';
import { armSpan, chains, legSpan, shieldHeight, shieldOffset } from './limbs.js';
import { ARMS, gunOf } from './guns.js';

const ink = 0x141629, steel = 0x434961, pearl = 0xf3eee0, gold = 0xffbf48, brass = 0xa55a21;
const ice = 0x8cffff;
const sides = [-1, 1];
export const group = (parent, x = 0, y = 0, z = 0) => {
  const o = new THREE.Group();
  parent.add(o);
  o.position.set(x, y, z);
  return o;
};

// Cut-corner sections, connected in order. Bevelled appliqués are convex
// polygons in the XY plane. Reverse faces are lit from the other side.
class Shell {
  xyz = [];
  rgb = [];
  tri(a, b, c, color) {
    this.xyz.push(...a, ...b, ...c);
    const rgb = new THREE.Color(color).toArray();
    this.rgb.push(...rgb, ...rgb, ...rgb);
  }
  cap(loop, color) {
    for (let i = 2; i < loop.length; i++) this.tri(loop[0], loop[i - 1], loop[i], color);
  }
  join(a, b, color) {
    for (let i = 0; i < a.length; i++) {
      const j = (i + 1) % a.length;
      this.tri(a[i], a[j], b[j], color);
      this.tri(b[j], b[i], a[i], color);
    }
  }
  hull(color, ...rows) {
    let last;
    for (const [y, w, d, x = 0, z = 0, trim = color] of rows) {
      const loop = [[-0.64,1],[0.64,1],[1,0.6],[1,-0.6],[0.64,-1],[-0.64,-1],[-1,-0.6],[-1,0.6]]
        .map(([a,b]) => [x + a*w, y, z + b*d]);
      if (last) this.join(last, loop, trim);
      else this.cap(loop, color);
      last = loop;
    }
    this.cap(last, color);
  }
  plate(color, edge, z, rise, xy, side = 1) {
    const x = xy.reduce((a,p) => a + p[0], 0) / xy.length;
    const y = xy.reduce((a,p) => a + p[1], 0) / xy.length;
    const loop = (k, depth) => xy.map(([a,b]) => [side*(x+(a-x)*k), y+(b-y)*k, depth]);
    const face = loop(0.79, z + rise);
    this.join(loop(1,z), face, edge);
    this.cap(face, color);
    this.cap(loop(1,z), edge);
  }
  mesh(parent, material) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(this.xyz, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(this.rgb, 3));
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, material);
    parent.add(m);
    return m;
  }
}

export function covenant(crew, lambert, split = false, bridal = false) {
  const root = new THREE.Group();
  const alloy = lambert({ vertexColors: true, side: THREE.DoubleSide, flatShading: true });
  const light = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide });
  function build(parent, draw, glow = false) {
    const b = new Shell();
    draw(b);
    return b.mesh(parent, glow ? light : alloy);
  }
  const band = new THREE.MeshStandardMaterial({ color: gold, metalness: 0.38, roughness: 0.32 });
  function ring(parent, radius, thickness, y, z) {
    const m = new THREE.Mesh(new THREE.TorusGeometry(radius, thickness, 6, 40), band);
    parent.add(m);
    m.position.set(0, y, z);
    return m;
  }

  // A player and the machine share this origin. The joint folds out around
  // the pilot's seat. The first five sockets exist even with a short party.
  const units = [];
  function unit(name, x, y, z, station=units.length) {
    const n = units.length;
    const who = crew[station]?.char;
    const colors = ARMS[gunOf(who) - 1]?.colours ?? [0x46425b, 0xe9dec9, pearl, gold, ice];
    const travel = group(root);
    travel.name = name;
    const frame = group(travel);
    const seat = group(frame, x, y, z);
    const u = { n, travel, frame, seat, colors, station, pilot: crew[station] };
    units.push(u);
    return u;
  }
  // The cockpit's gasket and raised collar stay with the moving armour.
  function port(u, size) {
    const [dark, paint,, trim, lamp] = u.colors;
    const mount = group(u.seat);
    mount.scale.setScalar(size);
    build(mount, b => {
      b.hull(dark, [-0.53,0.58,0.37,0,-0.2], [0.3,0.66,0.36,0,-0.23], [0.68,0.42,0.31,0,-0.22,paint]);
      b.hull(ink, [-0.43,0.44,0.39,0,-0.09], [-0.19,0.35,0.3,0,-0.13], [0.58,0.43,0.28,0,-0.23]);
      b.hull(steel, [-0.39,0.35,0.32,0,0.17], [-0.21,0.29,0.29,0,0.13]);
      b.hull(trim, [-0.68,0.42,0.46], [-0.41,0.73,0.51,0,0,paint], [-0.31,0.68,0.53]);
      for (const s of sides) {
        b.plate(paint, trim, 0.03, 0.32, [[0.34,-0.57],[0.77,-0.24],[0.73,0.52],[0.46,0.28]], s);
        b.plate(lamp, ink, 0.36, 0.05, [[0.48,-0.22],[0.61,-0.1],[0.61,0.18],[0.48,0.08]], s);
      }
    });
    u.size = size;
    if (!u.pilot) build(mount, b => b.plate(ice, gold, 0.14, 0.26, [[0,0.47],[0.34,0],[0,-0.33],[-0.34,0]]), true);
  }

  if (bridal && split) return bridalRig({root, units, unit, group, build, lambert});
  const core = unit('Heart', 0, 3.03, 0.84);
  if(bridal)core.colors=[0x621738,0xfff7df,0xffe4f3,0xffb433,0xff4681];
  const [dark, enamel, pale, trim, lamp] = core.colors;
  if (split) core.pilot = null;
  else port(core, 1.19);
  build(core.frame, b => {
    b.hull(ink, [-2.65,1.08,0.65], [-1.96,1.57,0.88,0,0,dark], [-1.55,1.42,0.84,0,0,trim], [-1.3,1,0.67], [0,1.36,0.91]);
    for (let i=0; i<3; i++) {
      const y = -1.43 + i*0.39;
      b.hull(steel, [y,1.11,0.83], [y+0.25,1.32,0.96,0,0,dark], [y+0.32,1.29,0.95]);
    }
    b.hull(enamel, [-0.6,1.24,0.97], [0.48,2.37,1.25], [1.62,2.55,1.04], [2,1.36,0.8,0,0,pale], [2.22,0.78,0.65,0,0,ink]);
    for (const s of sides) {
      // Peaked lapels and split coat tails
      b.plate(ink, trim, 0.91, 0.48, [[0,-0.74],[2.46,1.22],[2.55,2.16],[1.54,1.9]], s);
      b.plate(pearl, pale, 1.36, 0.15, [[0,0.1],[1.68,2.03],[0.34,1.85]], s);
      b.plate(enamel, dark, -0.89, 0.43, [[0.72,-1.47],[1.52,-1.56],[2.87,-5.22],[1.24,-4.16]], s);
      b.plate(dark, trim, 0.65, 0.4, [[0.43,-1.74],[1.53,-1.62],[2.08,-3.1],[1.01,-2.8]], s);
      b.plate(trim, brass, 1.5, 0.18, [[0,1.62],[0.85,1.97],[0.81,1.31]], s);
    }
    b.plate(lamp, trim, 0.96, 0.25, [[0,-1.35],[0.45,-1.9],[0,-2.32],[-0.45,-1.9]]);
  });
  const rings = sides.map(s => {
    const m = ring(core.frame, 0.69, 0.135, 0.54, 1.65);
    m.position.x = s*0.45;
    m.rotation.x = s*0.32;
    return m;
  });
  const jewel = build(core.frame, b => b.plate(ice, lamp, 1.77, 0.37, [[0,1],[0.31,0.61],[0,0.06],[-0.31,0.61]]), true);

  // Helmet, rising faceplate, and two hinged combs.
  build(core.seat, b => {
    b.hull(dark, [-0.75,0.62,0.56,0,-0.57], [0.33,1.03,0.76,0,-0.65], [0.88,0.78,0.67,0,-0.55,enamel], [1.19,0.29,0.35,0,-0.58,trim]);
    for (const s of sides)
      b.hull(trim, [-0.47,0.13,0.42,s*0.97,-0.16], [0.48,0.24,0.48,s,-0.21], [0.97,0.05,0.22,s*1.22,-0.42]);
  });
  const mask = group(core.seat);
  build(mask, b => {
    b.plate(ink, enamel, 0.26, 0.44, [[-1,0.5],[0,1.07],[1,0.5],[0.72,-0.36],[0,-0.91],[-0.72,-0.36]]);
    for (const s of sides) {
      for (let i=0; i<3; i++) {
        const y = -0.36-i*0.11;
        b.plate(ink, steel, 1.01, 0.015, [[0.05,y],[0.32-i*0.05,y+0.08],[0.28-i*0.05,y+0.01],[0.05,y-0.08]], s);
      }
    }
    b.plate(pearl, pale, 0.7, 0.31, [[0,0.02],[0.57,-0.25],[0.4,-0.68],[0,-0.89],[-0.4,-0.68],[-0.57,-0.25]]);
    b.plate(trim, brass, 0.7, 0.28, [[0,1.18],[0.29,0.58],[0,0.12],[-0.29,0.58]]);
    for (const s of sides) {
      b.plate(enamel, trim, 0.71, 0.13, [[0,0.21],[0.94,0.51],[0.93,0.82],[0,0.59]], s);
      b.plate(dark, gold, 0.71, 0.19, [[0.39,-0.78],[0.95,-0.53],[0.92,0.21],[0.57,-0.13]], s);
    }
  });
  const eyes = build(mask, b => {
    for (const s of sides) b.plate(0xffffff, ice, 0.72, 0.035, [[0.07,0.12],[0.78,0.37],[0.6,0.06],[0.19,-0.05]], s);
  }, true);
  const combs = sides.map(s => build(core.seat, b => {
    b.plate(gold, brass, 0.14, 0.23, [[0.62,0.33],[1.2,0.41],[2.2,2.04],[0.78,0.94]], s);
    b.plate(pearl, trim, 0, 0.2, [[0.8,0.09],[1.47,0.28],[1.93,1.06],[1,0.63]], s);
  }));

  const ivory=[0x9d7591,0xfff1ef,0xffffff,gold,0xff447c];
  for (const arm of [true,false]) for (const s of sides) {
    const u = unit((s < 0 ? 'Right ' : 'Left ') + (arm ? 'gauntlet' : 'boot'), 0, -0.83, 1.04);
    const [shade, paint, bright, foil, beam] = bridal && arm ? ivory : split && arm ?
      ARMS[gunOf(crew[chains[u.n-1][0]].char)-1].colours : u.colors;
    u.side = s;
    u.arm = arm;
    const [proximal,distal] = split ? (arm ? armSpan : legSpan) : [arm ? 2.04 : 2.43,2.68];
    u.hinge = group(u.frame, 0, -proximal);
    u.hinge.add(u.seat);
    port(u, 1);
    u.upper = build(u.frame, b => {
      const [shade, paint, bright, foil, beam] = bridal && arm ? ivory : split ?
        ARMS[gunOf(crew[chains[u.n-1][0]].char)-1].colours : u.colors;
      b.hull(ink, [-2.65,0.43,0.48], [-2,0.62,0.68], [-0.3,0.79,0.74,0,0,steel], [0.25,0.55,0.6]);
      b.hull(bright, [-1.87,0.6,0.66], [-1.63,0.8,0.76,0,0,foil], [-0.42,0.84,0.84]);
      b.plate(shade, paint, 0.73, 0.19, [[-0.48,-0.46],[0.48,-0.46],[0.33,-1.47],[0,-1.7],[-0.33,-1.47]]);
      if (split) {
        // Two exposed rams separate the shoulder or hip shell from the pivot.
        b.hull(ink, [-proximal,.45,.5], [-2.4,.53,.59], [-1.78,.57,.64]);
        b.hull(paint, [-2.38,.64,.68], [-2.22,.74,.74,0,0,foil], [-1.79,.65,.66]);
        for (const d of sides) {
          const x=d*.41;
          b.hull(steel, [.19-proximal,.17,.17,x,.39], [-2.34,.17,.17,x,.39,pearl]);
          b.hull(foil, [.45-proximal,.22,.22,x,.39], [.62-proximal,.22,.22,x,.39]);
        }
      }
      if (arm) {
        b.hull(paint, [-0.83,1,0.96], [-0.67,1.42,1.13,0.2*s,0,foil], [0.44,1.62,1.3,0.38*s], [1.09,1.16,1.04,0.44*s,0,shade]);
        b.plate(paint, foil, 1.05, 0.41, [[-0.9,0.68],[2.36,1.75],[1.72,-0.49],[0,-1.04]], s);
        b.plate(bright, shade, 1.46, 0.08, [[-0.34,0.34],[1.71,1.06],[1.15,0.33],[0,-0.19]], s);
        for (let i=0; i<3; i++) {
          const x = 0.1+i*0.37;
          b.plate(beam, ink, 1.46, 0.06, [[x,-0.49],[x+0.16,-0.43],[x+0.32,0.01],[x+0.16,-0.05]], s);
        }
      }
    });
    build(u.hinge, b => {
      b.hull(shade, [-2.82,0.69,0.69], [-2.52,0.96,0.94,0,0,foil], [-0.71,1.1,1.06,0,0,paint], [0.18,0.84,0.86], [0.43,0.58,0.63,0,0,bright]);
      for (const d of sides) {
        b.plate(paint, foil, 0.81, 0.35, [[0.25,-2.51],[1,-2.14],[1.24,0.27],[0.7,-0.21]], d);
        b.plate(bright, shade, 0.31, 0.31, [[0.86,-2.21],[1.42,-1.48],[1.55,0.31],[0.9,-0.41]], d);
      }
      b.plate(bright, foil, 1.02, 0.14, [[0,-1.27],[0.55,-1.71],[0,-2.45],[-0.55,-1.71]]);
    });
    if (split) {
      // Keep the pilot, gauntlet and boot at their original size. Only the
      // connecting sleeve and its inlaid stripe follow the extra reach.
      build(u.hinge,b=>{
        b.hull(ink, [-distal,.54,.55], [.51-distal,.66,.68,0,0,steel], [-2.54,.72,.73]);
        b.hull(paint, [.36-distal,.67,.69], [.53-distal,.81,.83,0,0,foil], [-2.55,.9,.91]);
        for (const d of sides) {
          b.plate(bright,shade,.72,.21,[[.07,-2.58],[.58,-2.48],[.43,.76-distal],[.07,.52-distal]],d);
          b.plate(beam,foil,.93,.04,[[.07,-2.68],[.41,-2.61],[.07,.78-distal]],d);
        }
      });
    }
    u.end = group(u.hinge, 0, -distal);
    build(u.end, b => {
      if (arm) {
        b.hull(ink, [-1.28,0.71,0.61], [-0.33,0.8,0.78], [0.13,0.64,0.66,0,0,steel]);
        for (let i=0; i<4; i++) {
          const x = (i-1.5)*0.39;
          b.hull(bright, [-1.39,0.15,0.43,x,0.22], [-0.98,0.18,0.51,x,0.4,steel], [-0.53,0.18,0.43,x,0.43]);
        }
        b.hull(shade, [-1,0.24,0.3,-0.62*s,0.81], [-0.52,0.31,0.35,-0.74*s,0.67], [-0.24,0.21,0.3,-0.7*s,0.4,foil]);
      } else {
        b.hull(ink, [-1.31,1.12,1.61,0,0.46], [-1.03,1.17,1.65,0,0.46], [-0.87,1.14,1.62,0,0.46,foil], [-0.39,1.02,1.4,0,0.37,paint], [0.14,0.73,0.82,0,0,shade]);
        b.plate(bright, shade, 1.77, 0.37, [[-0.81,-0.88],[0.81,-0.88],[0.62,-0.51],[0,-0.25],[-0.62,-0.51]]);
      }
    });
  }

  // The pilot in each tool rides its guard. Each shaft continues back
  // through the fist so it stays in the hand at full extension.
  function equip(u,sword) {
    u.tool=sword ? 'sword' : 'shield';
    u.name=u.travel.name=sword ? 'Sword' : 'Shield';
    u.body=sword ? 14 : 16;
    u.guards=[];
    u.plates=[];
    const [shade,paint,bright,foil,beam]=bridal ? ivory : u.colors;
    const face=u.face=group(u.frame);
    face.add(u.seat);
    u.seat.position.set(0,sword ? 1.32 : .22,sword ? .49 : .53);
    if (sword) {
      build(face,b=>{
        b.hull(ink,[-2.24,.2,.2],[-2.04,.26,.25],[1.36,.26,.25]);
        b.hull(brass,[-2.53,.11,.11],[-2.24,.38,.38,0,0,gold],[-1.94,.26,.26]);
        for(let i=0;i<10;i++){
          const y=-1.8+i*.29;
          b.hull(steel,[y,.27,.26],[y+.09,.27,.26,0,0,foil]);
        }
        b.hull(shade,[.76,.43,.37],[1.06,.83,.49,0,0,gold],[1.71,.76,.48,0,0,paint],[2,.49,.31,0,0,foil]);
      });
      // A bevelled silver blade, a luminous fuller and a split crown.
      u.blade=group(face,0,1.72,0);
      build(u.blade,b=>{
        for(const d of sides){
          for(const z of [-1,1]){
            const steelSide=d===z ? 0x799cd3 : 0xd8edff;
            const a=[0,0,.22*z], c=[0,4.27,.19*z], tip=[0,5.48,0];
            const l=[d*.48,0,0], m=[d*.66,.72,0], r=[d*.41,4.38,0];
            b.tri(a,l,m,steelSide);
            b.tri(a,m,c,steelSide);
            b.tri(m,r,c,steelSide);
            b.tri(c,r,tip,pearl);
          }
          b.plate(gold,brass,.16,.09,[[.04,.12],[.54,.26],[.41,1.26],[.11,.67]],d);
        }
        b.plate(ink,steel,.21,.05,[[0,.44],[.19,.85],[.095,3.95],[0,4.79],[-.095,3.95],[-.19,.85]]);
      });
      build(u.blade,b=>b.plate(ice,0x26c7ed,.268,.018,[[0,.71],[.1,.95],[0,4.31],[-.1,.95]]),true);
      u.fins=sides.map(d=>{
        const fin=group(face,d*.42,1.26,0);
        build(fin,b=>{
          b.plate(gold,brass,-.28,.61,[[0,-.36],[1.06,-.23],[1.64,.62],[.64,.23],[0,.4]],d);
          b.plate(paint,shade,.34,.1,[[.07,-.18],[.93,-.09],[1.29,.34],[.38,.03]],d);
          b.plate(beam,foil,.44,.04,[[.46,-.09],[.98,.05],[.79,-.1]],d);
        });
        return fin;
      });
    } else {
      const shaft=group(u.frame);
      shaft.rotation.x=Math.PI/2;
      build(shaft,b=>b.hull(steel,[-1.84,.21,.21],[1.18,.24,.24],[1.44,.61,.61,0,0,brass]));
      shaft.scale.y=shieldOffset/1.47;
      face.position.z=shieldOffset;
      // Enlarge the armour while keeping the pilot at the original scale.
      const panel=group(face);
      panel.scale.set(1.6,shieldHeight/5.05,1);
      // Chevrons project along the physical normal rather than the
      // decorative cant of the front plates. Only the shield pilot sees them.
      const aim=u.aim=group(u.frame,0,0,shieldOffset+1.85);
      aim.rotation.y=-Math.PI/2;
      for(const x of [0,.8]) for (const d of sides) {
        build(aim,b=>b.plate(ink,ink,0,.1,[[x-.3,.82*d],[x+.1,.82*d],[x+.86,0],[x+.28,0]]));
        build(aim,b=>b.plate(ice,beam,.11,.03,[[x-.11,.7*d],[x+.05,.7*d],[x+.7,0],[x+.43,0]]),true);
      }
      // A folding kite shield with a raised rim and a central spine.
      build(panel,b=>{
        b.hull(ink,[-2.59,.04,.06],[-1,.65,.32,0,0,brass],[1.71,.63,.32,0,0,shade],[2.46,.05,.09,0,0,gold]);
        b.plate(foil,gold,.32,.14,[[0,-2.54],[.42,-.98],[0,2.36],[-.42,-.98]]);
        b.plate(beam,bright,.46,.05,[[0,-1.87],[.14,-1.19],[0,-.82],[-.14,-1.19]]);
      });
      u.fins=sides.map(d=>{
        const fin=group(panel,d*.06,0,0);
        build(fin,b=>{
          b.plate(gold,brass,-.29,.52,[[0,-2.53],[1.65,-1.06],[2.12,1.46],[0,2.43]],d);
          b.plate(paint,shade,.23,.12,[[.12,-2.08],[1.45,-.92],[1.89,1.32],[.12,2.09]],d);
          b.plate(bright,foil,.35,.07,[[.14,1.04],[1.75,1.26],[1.43,.54],[.15,-.22]],d);
          b.plate(shade,ink,.35,.1,[[.24,-1.64],[1.21,-.77],[1.51,.18],[.25,-.52]],d);
          b.plate(beam,foil,.45,.02,[[.49,-1.12],[1.2,-.48],[1.06,-.46],[.49,-.88]],d);
        });
        return fin;
      });
    }
  }

  if (split) {
    const limbs = units.slice(1);
    for (const [i,lower] of limbs.entries()) {
      const { arm, side } = lower;
      const upper = unit(arm ? 'Shoulder' : 'Thigh',arm ? side*0.4 : 0,arm ? 0.22 : -1.19,arm ? 1.61 : 0.98,chains[i][0]);
      upper.frame.add(lower.upper);
      port(upper,arm ? 1.02 : 0.83);
      upper.body=1+3*i;
      upper.depth=lower.depth=-side*(arm ? 3.02 : 1.07);
      if (arm) {
        // The shoulder pilot brings both arm segments and the hand.
        upper.forearm=lower.hinge;
        upper.frame.add(upper.forearm);
        upper.hand=lower.end;
        delete lower.end;
        equip(lower,i===0);
      } else {
        lower.hinge.position.setScalar(0);
        lower.body=upper.body+1;
      }
      // Two hinged cheeks close over each pilot. The telescoping rail and
      // pin at the far end remain visible when the joint starts turning.
      for (const u of arm ? [upper] : [upper,lower]) {
        const [shade,paint,bright,foil,beam]=u.colors;
        const width=u===lower ? 0.99 : 0.74;
        const length=(arm ? armSpan : legSpan)[u===lower ? 1 : 0];
        u.plates=sides.map(d=>{
          const flap=group(u.frame,d*width,-0.37,width*0.54);
          build(flap,b=>{
            b.plate(paint,foil,0,0.22,[[-0.2,0.26],[0.32,0.48],[0.32,-0.84],[0,-1.45],[-0.16,-0.69]],d);
            b.plate(bright,shade,0.22,0.06,[[-0.12,0.09],[0.25,0.28],[0.25,-0.29],[0,-0.5]],d);
            b.plate(beam,ink,0.22,0.04,[[0,-0.69],[0.23,-0.49],[0.19,-0.71],[0,-0.88]],d);
          });
          return flap;
        });
        // The two halves of the gorget slide in over the folded suit.
        const h=u===upper && !arm ? .77 : 1.06;
        u.guards=sides.map(d=>{
          const jaw=group(u.seat,0,-.41,.52);
          build(jaw,b=>{
            b.plate(paint,shade,0,.18,[[0,-.12],[.61,.08],[.54,-h*.54],[0,-h]],d);
            b.plate(foil,ink,.18,.07,[[0,-.12],[.61,.08],[.53,-.15],[0,-.32]],d);
            b.plate(beam,bright,.19,.055,[[0,-.41],[.28,-.32],[0,-h*.82]],d);
          });
          return jaw;
        });
        u.axle=group(u.frame,0,-length,0);
        const radius=u===upper ? .77 : .54;
        const span=u===upper ? 2.72 : width*2.3;
        for (const [r,len,mat] of [[radius,span,ink],[radius*.78,span+.1,foil],[radius*.56,span+.15,steel],[radius*.29,span+.2,beam]]) {
          const pin=new THREE.Mesh(new THREE.CylinderGeometry(r,r,len,10),lambert({color:mat,flatShading:true}));
          pin.rotation.z=Math.PI/2;
          u.axle.add(pin);
        }
      }
    }
    return { root, units, mask, eyes, combs, jewel, rings };
  }

  // Eight suits make a pair of articulated wings and a separate breastplate.
  // Their sockets stay fixed while the individual flight feathers pivot.
  if (crew.length === 8) {
    const spine = build(root, b => {
      b.hull(steel, [-0.14,1.14,0.74,0,-1.3],[1.6,1.65,0.72,0,-1.37],[2.2,0.82,0.55,0,-1.5,ink]);
      for (const s of sides) {
        b.plate(dark, gold, -2.15, 0.42, [[0.4,0.93],[2.97,1.54],[3.45,2.89],[1.71,2.36]], s);
        b.plate(pearl, trim, -1.8, 0.19, [[1.4,1.7],[2.85,1.89],[3.12,2.54]], s);
      }
    });
    const halo = ring(root, 2.78, 0.095, 3.04, -1.91);
    const inner = ring(halo, 2.59, 0.024, 0, 0);
    inner.material = new THREE.MeshBasicMaterial({ color:0xffe39a });
    const wings = sides.map(s => {
      const u = unit(s < 0 ? 'Right wing' : 'Left wing', 0, 0, 0.69);
      u.side = s;
      u.dock = new THREE.Vector3(4.62*s, 3.7, -1.21);
      const [shade, paint, bright, foil, beam] = u.colors;
      port(u, 1.1);
      build(u.frame, b => {
        // A two-piece spar from the back to a gold-rimmed shoulder turbine.
        b.plate(shade, foil, -0.79, 0.64, [[-3.17,-2.26],[-2.4,-2.54],[0.62,-0.55],[0,0.56]], s);
        b.plate(bright, paint, -0.25, 0.31, [[-2.54,-1.85],[-0.81,-0.07],[-0.32,-0.56]], s);
        b.hull(shade, [-1.12,0.57,0.45], [-0.43,1.11,0.58,0,0,paint], [0.56,1,0.62], [1.04,0.49,0.4,0,0,foil]);
        b.plate(paint, foil, 0.23, 0.22, [[-0.55,0.55],[-0.13,1.66],[0.45,0.67],[0,-0.03]], s);
        b.plate(beam, bright, 0.46, 0.09, [[-0.32,0.66],[-0.13,1.3],[0.21,0.69]], s);
      });
      ring(u.frame, 0.89, 0.096, 0, 0.62);
      u.feathers = [5.74,6.15,5.75,5.28,4.62,3.74].map((length,i) => {
        const pivot = group(u.frame, s*0.38, 0.29-0.12*i, -0.08-0.12*i);
        const h = length;
        build(pivot, b => {
          b.plate(shade, foil, -0.39, 0.27, [[0,-0.31],[h*0.46,-0.68],[h-0.37,-0.36],[h,0.25],[h*0.48,0.64],[0,0.31]], s);
          b.plate(i%2 ? paint : bright, pearl, -0.13, 0.2, [[0.14,-0.13],[h*0.46,-0.42],[h-0.72,-0.19],[h,0.25],[h*0.4,0.51]], s);
          b.plate(paint, shade, 0.07, 0.18, [[0,-0.34],[h*0.29,-0.42],[h*0.69,0.09],[h*0.32,0.52],[0,0.28]], s);
          b.plate(gold, brass, 0.23, 0.1, [[0.32,0.01],[1.34,-0.29],[1.77,0.05],[1.15,0.38]], s);
        });
        build(pivot, b => {
          b.plate(beam, pearl, 0.27, 0.055, [[h*0.36,-0.09],[h*0.86,0.12],[h*0.38,0.18]], s);
        }, true);
        return pivot;
      });
      return u;
    });

    const clasp = unit('Ring lock', 0, 0, 0.41);
    clasp.dock = new THREE.Vector3(0,0.39,1.88);
    const [shade, paint, bright, foil, beam] = clasp.colors;
    port(clasp, 1.08);
    build(clasp.frame, b => {
      b.plate(shade, gold, -0.46, 0.64, [[0,1.03],[1.18,0.48],[0.99,-0.69],[0,-1.48],[-0.99,-0.69],[-1.18,0.48]]);
      b.plate(beam, foil, 0.18, 0.26, [[0,-0.58],[0.4,-0.89],[0,-1.37],[-0.4,-0.89]]);
    });
    clasp.latches = sides.map(s => build(clasp.frame, b => {
      b.plate(paint, foil, -0.27, 0.52, [[0.46,-0.66],[1.59,-0.21],[2.44,1.19],[0.96,0.59]], s);
      b.plate(bright, ink, 0.23, 0.16, [[0.71,-0.25],[1.57,0.04],[2.01,0.78],[0.88,0.28]], s);
      b.plate(beam, foil, 0.37, 0.08, [[1.05,-0.06],[1.5,0.15],[1.74,0.54],[1.09,0.21]], s);
    }));
    clasp.band = ring(clasp.frame, 0.98, 0.14, 0, 0.53);
    return { root, units, mask, eyes, combs, jewel, rings, halo, spine, wings, clasp };
  }

  // The remaining eleven places are individual vanes in a cathedral fan.
  // The empty vanes take their colours from the central suit.
  const spine = build(root, b => {
    b.hull(ink, [-0.25,0.94,0.67,0,-1.25],[1.73,1.4,0.82,0,-1.32],[2.44,0.81,0.53,0,-1.31,steel]);
    for (let i=-5; i<=5; i++) {
      const a = i*0.45;
      const point = (x,y) => [x*Math.cos(a)-y*Math.sin(a),2.06+y*Math.cos(a)+x*Math.sin(a)];
      b.plate(gold, brass,-2.17,0.29,[point(-0.14,0),point(-0.2,3.66),point(0.2,3.66),point(0.14,0)]);
    }
  });
  const halo = ring(root, 3.38, 0.12, 2.06, -1.76);
  for (let i=0; i<11; i++) {
    const u = unit('Pinion ' + (i+1), 0, 0, 0.27);
    u.angle = (i % 2 ? 1 : -1) * Math.ceil(i/2) * 0.45;
    const [shade, paint, bright, foil, beam] = u.pilot ? u.colors : core.colors;
    const h = i === 0 ? 2.22 : i < 5 ? 3.4 : 4.51;
    build(u.frame, b => {
      b.plate(paint, shade, -0.51, 0.7, [[0,-2.4],[0.76,0.25],[0,h],[-0.76,0.25]]);
      for (const s of sides)
        b.plate(bright, foil, 0.12, 0.18, [[0.14,0],[0.62,0.23],[0,h]], s);
      b.plate(beam, gold, 0.23, 0.15, [[0,0.31],[0.24,0.88],[0,h-0.49],[-0.24,0.88]]);
    });
    if (u.pilot) port(u, 0.74);
  }
  return { root, units, mask, eyes, combs, jewel, rings, halo, spine };
}
