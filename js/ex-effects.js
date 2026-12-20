import * as T from 'three';

// Camera-space effects behind the hands. They never cover the whole viewport.
function effect(game,geometry,color,count,duration,draw,root=game.exView.root) {
  const material = new T.MeshBasicMaterial({
    color, transparent:true, depthWrite:false, side:T.DoubleSide, fog:false,
  });
  const mesh = new T.InstancedMesh(geometry,material,count);
  mesh.frustumCulled=false;
  mesh.layers.mask=game.fpCam.layers.mask;
  root.add(mesh);
  const pose = new T.Object3D();
  const update = t => {
    for(let i=0;i<count;i++){
      draw(pose,i,t);
      pose.updateMatrix();
      mesh.setMatrixAt(i,pose.matrix);
    }
    mesh.instanceMatrix.needsUpdate=true;
    material.opacity=.84*(1-t*t);
  };
  update(0);
  game.addEffect(duration,update,()=>{
    mesh.removeFromParent();
    mesh.dispose();
    geometry.dispose();
    material.dispose();
  });
}

export function scratch(game,left,hit) {
  const side = left ? -1 : 1;
  const slash = new T.BufferGeometry();
  slash.setAttribute('position',new T.Float32BufferAttribute([
    -.23,-.12,0, -.025,-.023,0, .24,.12,0, .02,.019,0,
  ],3));
  slash.setIndex([0,1,3,1,2,3]);
  effect(game,slash,hit ? 0xff4761 : 0xffdec5,3,.19,(o,i,t)=>{
    o.position.set(side*(.15-.29*t),.04-i*.047-.1*t,-.84);
    o.scale.set(side*(.55+.55*t),.58+.55*t,1);
  });
  if(hit)effect(game,new T.OctahedronGeometry(1),0xffdb67,14,.24,(o,i,t)=>{
    const a=i*2.4, r=.03+t*(.1+.05*(i%4));
    o.position.set(.06*side+r*Math.cos(a),r*Math.sin(a)-.05*t*t,-.8);
    o.rotation.z=a;
    o.scale.set(.036*(1-t),.007,.004);
  });
}

export function screamWaves(game,strength) {
  effect(game,new T.RingGeometry(.98,1,48),0xffccdd,4,.78,(o,i,t)=>{
    const p=Math.max(0,t*1.6-i*.2);
    o.position.set(0,-.065+.06*p,-.95);
    o.scale.setScalar(p*strength*.69);
  });
}

export function bouquetImpact(game,hit) {
  const root=game.maidView.root;
  effect(game,new T.RingGeometry(.374,.383,20,1,.3,.94),0xffe6db,2,.16,(o,i,t)=>{
    o.position.set(.015,-.31,-.83);
    o.rotation.z=.21*t+i*.11;
    o.scale.setScalar(1+i*.09);
  },root);
  if(!hit)return;
  const petal=new T.CircleGeometry(1,6);
  effect(game,petal,0xff859c,19,.36,(o,i,t)=>{
    const a=i*2.4,r=.03+(1-(1-t)**2)*(.14+.05*(i%4));
    o.position.set(r*Math.cos(a),r*Math.sin(a)-.16*t*t,-.8+.21*t);
    o.rotation.set(t*8+i,t*4,a+6*t);
    o.scale.set(.014,.023,.01);
  },root);
  effect(game,new T.OctahedronGeometry(1),0xffde83,11,.21,(o,i,t)=>{
    const a=i*2.4,r=.02+t*.25;
    o.position.set(r*Math.cos(a),r*Math.sin(a),-.8);
    o.rotation.z=a;
    o.scale.set(.048*(1-t),.006,.004);
  },root);
}

export function beerImpact(game,hit) {
  const root=game.crasherView.root;
  effect(game,new T.RingGeometry(.435,.444,24,1,.44,.93),0xffcb79,2,.14,(o,i,t)=>{
    o.position.set(-.09,-.4,-.85);
    o.rotation.z=.25*t+i*.14;
    o.scale.setScalar(1+i*.045);
  },root);
  if (!hit) return;
  effect(game,new T.IcosahedronGeometry(1),0xffedbf,26,.32,(o,i,t)=>{
    const a=i*2.4, r=.018+(.09+.034*(i%6))*(1-(1-t)**2);
    o.position.set(r*Math.cos(a),r*Math.sin(a)-.17*t*t,-.76+.13*t);
    o.scale.setScalar((.007+.003*(i%4))*(1-t));
  },root);
  effect(game,new T.OctahedronGeometry(1),0xffbc46,13,.2,(o,i,t)=>{
    const a=i*2.4,r=.035+t*(.19+.05*(i%3));
    o.position.set(r*Math.cos(a),r*Math.sin(a),-.78);
    o.rotation.z=a;
    o.scale.set(.068*(1-t),.009,.005);
  },root);
}
