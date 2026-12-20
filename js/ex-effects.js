import * as T from 'three';

// Camera-space effects behind the hands. They never cover the whole viewport.
function effect(game,geometry,color,count,duration,draw) {
  const material = new T.MeshBasicMaterial({
    color, transparent:true, depthWrite:false, side:T.DoubleSide, fog:false,
  });
  const mesh = new T.InstancedMesh(geometry,material,count);
  mesh.frustumCulled=false;
  mesh.layers.mask=game.fpCam.layers.mask;
  game.exView.root.add(mesh);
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
