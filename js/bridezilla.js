import * as T from 'three';
import {group} from './covenant.js';

const ease=T.MathUtils.smoothstep;
const tau=2*Math.PI;
const loader=new T.TextureLoader();
function portrait(mood){
  const t=loader.load('images/grace/'+mood+'.jpg');
  t.colorSpace=T.SRGBColorSpace;
  t.repeat.set(.57,.65);
  t.offset.set(.305,.235);
  return t;
}

// Grace occupies the heart socket. All eight control stations stay playable.
export function bridezilla(core,pilots,rig){
  const calm=portrait('calm'),ready=portrait('determined');
  const gold=new T.MeshLambertMaterial({color:0xffb43b,emissive:0x723800});
  const pearl=new T.MeshLambertMaterial({color:0xfff5e4,flatShading:true,side:T.DoubleSide});
  const ruby=new T.MeshLambertMaterial({color:0xe21953,emissive:0x720024});
  const lining=new T.MeshLambertMaterial({color:0xffc6db,side:T.DoubleSide});
  const shine=new T.MeshBasicMaterial({color:0xffeb9b});
  const gem=new T.OctahedronGeometry();
  const bead=new T.IcosahedronGeometry(1,1);
  function mesh(parent,geo,material,x=0,y=0,z=0){
    const m=new T.Mesh(geo,material);
    parent.add(m);
    m.position.set(x,y,z);
    return m;
  }
  function ring(parent,r,t,mat,z=0){
    return mesh(parent,new T.TorusGeometry(r,t,8,56),mat,0,0,z);
  }
  rig.jewel.visible=false;
  rig.rings.forEach(r=>r.visible=false);
  const heart=group(core.travel,0,.55,1.92);
  const glass=mesh(heart,new T.CircleGeometry(1.07,64),new T.MeshBasicMaterial({map:calm}));
  ring(heart,1.11,.12,gold);
  ring(heart,1.02,.025,shine,.075);
  ring(heart,1.32,.045,shine);
  const sockets=pilots.map(u=>{
    const m=mesh(heart,gem,new T.MeshBasicMaterial({color:u.colors[1]}));
    return m;
  });
  // A jewelled tiara and a pair of pearl sprays.
  const crown=group(core.seat,0,1.02,.28);
  for(let i=-3;i<=3;i++){
    const height=1.32-.19*Math.abs(i);
    const spire=mesh(crown,new T.ConeGeometry(.31,height,5),gold,i*.31,height*.42,-Math.abs(i)*.08);
    spire.rotation.z=-i*.22;
    mesh(crown,bead,pearl,i*.31+height*.48*Math.sin(i*.22),height*.42+height*.5*Math.cos(i*.22),-Math.abs(i)*.08).scale.setScalar(.12);
  }
  mesh(crown,gem,ruby,0,.42,.33).scale.set(.38,.54,.29);
  for(const side of [-1,1]){
    for(let i=0;i<6;i++){
      const a=i*tau/6;
      mesh(crown,bead,ruby,side*(1.09+.25*Math.cos(a)),.22*Math.sin(a),.12).scale.setScalar(.2);
    }
    mesh(crown,bead,gold,side*1.09,0,.27).scale.setScalar(.16);
  }
  // Fluted gown panels swing open around the hip pivots. The split hem
  // keeps the knees and feet visible in the side-on fight.
  const skirt=group(core.frame,0,-1.65,0);
  const panels=[];
  for(let i=0;i<14;i++){
    const a=i*tau/14;
    const pivot=group(skirt,1.55*Math.sin(a),0,1.14*Math.cos(a));
    pivot.rotation.y=a;
    const length=3.45-1.8*Math.cos(a);
    const plate=group(pivot);
    const shape=new T.Shape();
    shape.moveTo(-.34,0);shape.lineTo(.34,0);shape.lineTo(.92,-length*.79);
    shape.lineTo(0,-length);shape.lineTo(-.92,-length*.79);shape.closePath();
    const geo=new T.ShapeGeometry(shape);
    mesh(plate,geo,gold);
    mesh(plate,geo,i%2?pearl:lining,0,-.03,.045).scale.set(.89,.93,1);
    mesh(plate,gem,shine,0,-length*.77,.08).scale.set(.14,.23,.13);
    panels.push(plate);
  }
  const belt=ring(skirt,1.34,.18,gold);
  belt.rotation.x=Math.PI/2;
  belt.scale.y=.78;
  // The pleated veil streams behind the helmet, with scallops and gold
  // edging sewn into the same animated surface.
  const veil=group(core.seat,0,1.04,-1.23);
  const cloth=new T.PlaneGeometry(1,1,24,18);
  const lace=new T.MeshBasicMaterial({color:0xfff9ec,transparent:true,opacity:.66,depthWrite:false,side:T.DoubleSide});
  mesh(veil,cloth,lace).frustumCulled=false;
  const edge=new T.BufferGeometry();
  const hem=new T.BufferAttribute(new Float32Array(61*3),3);
  edge.setAttribute('position',hem);
  const piping=new T.Line(edge,new T.LineBasicMaterial({color:0xffbf45}));
  piping.frustumCulled=false;
  veil.add(piping);
  // Each of the eight gems draws its matching assembly toward Grace.
  const beams=pilots.map(u=>{
    const mat=new T.MeshBasicMaterial({color:u.colors[1],transparent:true,depthWrite:false});
    return mesh(rig.root,new T.CylinderGeometry(.085,.024,1,6),mat);
  });
  const up=new T.Vector3(0,1,0),delta=new T.Vector3(),socket=new T.Vector3();
  const petals=new T.InstancedMesh(new T.IcosahedronGeometry(1),new T.MeshBasicMaterial(),106);
  petals.frustumCulled=false;
  rig.root.add(petals);
  const petal=new T.Object3D();
  for(let i=0;i<petals.count;i++)petals.setColorAt(i,new T.Color([0xff2d64,0xffe3e4,0xffbf31][i%3]));
  const caption=document.createElement('div');
  caption.className='bride-title';
  caption.hidden=true;
  document.body.append(caption);
  const pos=cloth.attributes.position;
  function pose(t,time){
    const stage=ease(t,4.64,6.06);
    core.frame.scale.setScalar(Math.max(.001,stage));
    heart.visible=t>=3.8;
    heart.position.z=1.92+.77*ease(t,13.25,15);
    heart.scale.setScalar(1+.18*stage);
    heart.rotation.y=-Math.min(core.travel.rotation.y,1.04);
    glass.material.map=t<4.69?calm:ready;
    sockets.forEach((m,i)=>{
      const u=pilots[i],beam=beams[i];
      const phase=ease(t,5.15,6.25);
      const a=tau*i/8+2.4*(1-stage)+.08*Math.sin(time);
      const r=1.29+(1-stage)*.76;
      m.position.set(r*Math.cos(a),r*Math.sin(a),.07);
      m.rotation.z=a;
      beam.visible=phase>0 && t<u.lockTime;
      if(beam.visible){
        m.getWorldPosition(socket);
        u.seat.getWorldPosition(delta).sub(socket);
        beam.position.copy(socket).addScaledVector(delta,.5);
        beam.scale.y=delta.length();
        beam.quaternion.setFromUnitVectors(up,delta.normalize());
        beam.material.opacity=phase*(.48+.28*Math.sin(10*t+i))*(1-u.dock);
      }
      m.scale.set(.2,.105,.14).multiplyScalar(1+1.4*Math.exp(-9*Math.abs(t-pilots[i].lockTime)));
    });
    petals.visible=t>10.98 && t<14.95;
    if(petals.visible){
      const age=t-10.98;
      for(let i=0;i<petals.count;i++){
        const a=i*2.4,r=(8+i%9)*ease(age,0,.72+i%6*.13);
        petal.position.set(r*Math.cos(a),11+r*Math.sin(a)+age*(4-2.25*age),2+i%7);
        petal.rotation.set(a+age*3,age*2+i,a+age*4);
        petal.scale.set(.14,.062,.23).multiplyScalar(1-ease(age,2.9,3.95));
        petal.updateMatrix();
        petals.setMatrixAt(i,petal.matrix);
      }
      petals.instanceMatrix.needsUpdate=true;
    }
    crown.scale.setScalar(.01+.99*ease(t,9.75,10.92));
    panels.forEach((p,i)=>p.rotation.x=-.29-.68*ease(t,7.4,8.65)-.045*Math.sin(time*3+i));
    const spread=ease(t,9.9,11.6);
    veil.visible=spread>0;
    if(!veil.visible)return;
    for(let j=0;j<=18;j++)for(let i=0;i<=24;i++){
      const v=j/18,u=i/12-1;
      const x=u*(.87+v*(3.2+4.4*(1-ease(t,13.2,15))));
      const y=-v*(8.5+.45*Math.cos(u*4*Math.PI))+.31*v*Math.sin(time*3+u*4+v*7);
      const z=-v*(7.1+.82*Math.sin(v*5+time*2))+.25*Math.cos(u*5*Math.PI);
      pos.setXYZ(j*25+i,x,y*spread,z*spread);
      if(i===0||j===18||i===24)hem.setXYZ(i===0?j:j===18?18+i:60-j,x,y*spread,z*spread);
    }
    pos.needsUpdate=hem.needsUpdate=true;
  }
  const center=new T.Vector3();
  function shot(t,camera,title,target){
    const grace=t>=3.8 && t<5.52;
    const reveal=t>=11.08 && t<13.88;
    caption.hidden=title||!(grace||reveal);
    if(!caption.hidden){
      caption.classList.toggle('reveal',reveal);
      caption.textContent=grace?'Grace':'Bridezilla';
    }
    if(t>=3.8 && t<6.44){
      const pull=ease(t,4.94,6.44);
      heart.getWorldPosition(center);
      camera.position.lerp(center.clone().add(new T.Vector3(.85*Math.sin(4.72-t),-.24,4.65)),1-pull);
      // Blend back into the formation shot by the first docking run.
      const destination=center.clone().lerp(target,pull);
      camera.lookAt(destination);
    }
  }
  return {pose,shot};
}
