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

export function beerImpact(game,hit,wine=false) {
  const root=wine ? game.bartenderView.root : game.crasherView.root;
  effect(game,new T.RingGeometry(.435,.444,24,1,.44,.93),0xffcb79,2,.14,(o,i,t)=>{
    o.position.set(-.09,-.4,-.85);
    o.rotation.z=.25*t+i*.14;
    o.scale.setScalar(1+i*.045);
  },root);
  if (!hit) return;
  effect(game,new T.IcosahedronGeometry(1),wine?0xbe163f:0xffedbf,26,.32,(o,i,t)=>{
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

// The two glows are parented to the animated joints. No full-screen overlay.
export function ringMagic(rig) {
  const gradient=document.createElement('canvas');
  gradient.width=gradient.height=64;
  const ctx=gradient.getContext('2d');
  const fade=ctx.createRadialGradient(32,32,0,32,32,32);
  fade.addColorStop(0,'#fff');
  fade.addColorStop(.42,'#ffffff45');
  fade.addColorStop(.78,'#ffffff08');
  fade.addColorStop(1,'#ffffff00');
  ctx.fillStyle=fade;
  ctx.fillRect(0,0,64,64);
  const map=new T.CanvasTexture(gradient);
  const blade=new T.Mesh(new T.PlaneGeometry(.44,.18),
    new T.MeshBasicMaterial({map,color:0x39baff,side:T.DoubleSide,transparent:true,
      fog:false,depthWrite:false,blending:T.AdditiveBlending}));
  blade.position.x=-.218;
  blade.rotation.x=-.92;
  rig.root.getObjectByName('Sword').add(blade);
  const flash=new T.Sprite(new T.SpriteMaterial({map,color:0x60cfff,transparent:true,
    depthWrite:false,depthTest:false,blending:T.AdditiveBlending,fog:false}));
  flash.renderOrder=4;
  const rayMat=new T.MeshBasicMaterial({color:0x8ddfff,depthWrite:false,transparent:true,blending:T.AdditiveBlending});
  const star=new T.BufferGeometry();
  const points=[];
  for(let i=0;i<12;i++) {
    const a=i*Math.PI/6, r=i%3===0?.145:.084;
    for(const [angle,length] of [[a-.067,.026],[a,r],[a+.067,.026]])
      points.push(Math.cos(angle)*length,Math.sin(angle)*length,0);
  }
  star.setAttribute('position',new T.Float32BufferAttribute(points,3));
  const rays=new T.Mesh(star,rayMat);
  rayMat.side=T.DoubleSide;
  rays.rotation.x=-Math.PI/2;
  rays.renderOrder=3;
  rig.root.getObjectByName('GoldRing').add(rays);
  rig.root.getObjectByName('GoldRing').add(flash);
  const mesh=rig.root.getObjectByProperty('isSkinnedMesh',true);
  const material=mesh.material;
  const hidden={value:0};
  const patch=material.onBeforeCompile;
  material.transparent=true;
  material.forceSinglePass=true;
  material.customProgramCacheKey=()=> 'ring-linen-v1';
  material.onBeforeCompile=shader=>{
    patch(shader);
    shader.uniforms.hiddenAmount=hidden;
    shader.fragmentShader='uniform float hiddenAmount;\n'+shader.fragmentShader.replace(
      '#include <opaque_fragment>',`
      // The first strip of the atlas is reserved for luminous blade facets.
      float steel=step(.688,vMapUv.x)*(1.0-step(.171,vMapUv.y));
      outgoingLight+=steel*vec3(.12,.58,1.);
      float gold=step(.688,vMapUv.x)*step(.344,vMapUv.y)*(1.0-step(.516,vMapUv.y));
      float veil=hiddenAmount*(1.0-gold);
      float rim=pow(1.0-abs(dot(normalize(vViewPosition),normal)),2.0);
      outgoingLight=mix(outgoingLight,vec3(.09,.35,.64)+vec3(.35,.8,1.)*rim,veil);
      outgoingLight+=steel*veil*vec3(.22,.62,.98);
      outgoingLight=mix(outgoingLight,vec3(1.,.48,.035)*(.5+diffuseColor.g),gold*.86);
      diffuseColor.a*=1.0-veil*(.78-.48*rim-.26*steel);
      #include <opaque_fragment>`);
  };
  return (remaining,t,clock)=>{
    hidden.value=remaining>0 ? Math.min(1,remaining*4) : 0;
    blade.material.opacity=(.72+.13*Math.sin(clock*5))*(1-.54*hidden.value);
    const pulse=Math.max(0,1-Math.abs(t-.33)*4.6);
    flash.visible=pulse>0;
    flash.scale.setScalar(.09+.21*pulse);
    flash.material.opacity=pulse*.48;
    rays.visible=flash.visible;
    rays.scale.setScalar(.58+.42*pulse);
    rayMat.opacity=pulse*.76;
  };
}

export function swordImpact(game,hit) {
  const root=game.ringView.root;
  const arc=new T.BufferGeometry(), points=[], indices=[];
  for(let i=0;i<=24;i++){
    const a=.9+i*.051, width=.011*Math.sin(i*Math.PI/24);
    for(const r of [.67-width,.67+width]) points.push(r*Math.cos(a),r*Math.sin(a),0);
    const k=i*2;
    if(i) indices.push(k-2,k-1,k,k,k-1,k+1);
  }
  arc.setAttribute('position',new T.Float32BufferAttribute(points,3));
  arc.setIndex(indices);
  effect(game,arc,0x85e5ff,2,.2,(o,i,t)=>{
    o.position.set(.28,-.60,-.82);
    o.rotation.z=.36*t+.17+i*.09;
    o.scale.setScalar(1-i*.024);
  },root);
  if(!hit)return;
  effect(game,new T.OctahedronGeometry(1),0x9cefff,24,.31,(o,i,t)=>{
    const a=i*2.4,r=.025+t*(.13+.05*(i%5));
    o.position.set(r*Math.cos(a),r*Math.sin(a)-.09*t*t,-.77);
    o.rotation.z=a;
    o.scale.set((.028+.012*(i%4))*(1-t),.006,.003);
  },root);
}

export function wineHeal(game) {
  effect(game,new T.BoxGeometry(1,1,1),0x5aff91,18,.86,(o,i,t)=>{
    const j=Math.floor(i/2);
    o.position.set(.31*Math.sin(j*2.4),-.24+.42*t+.11*Math.cos(j*2.4),-.85);
    o.scale.set(i%2?.011:.046,i%2?.046:.011,.003);
  },game.bartenderView.root);
}
