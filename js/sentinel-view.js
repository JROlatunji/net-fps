import * as T from 'three';

// All effects are driven by host state so a late frame cannot fire a second shot.
export function sentinelView(scene,sound){
  const root=new T.Group();
  root.visible=false;
  scene.add(root);
  const box=new T.BoxGeometry(),gem=new T.OctahedronGeometry(1),ball=new T.IcosahedronGeometry(1,1);
  const paint=color=>new T.MeshLambertMaterial({color,flatShading:true});
  const glow=color=>new T.MeshBasicMaterial({color});
  const dark=paint(0x141830),rim=paint(0x455575),hot=glow(0xff422a),mint=glow(0x00ffe0),gold=glow(0xffca36);
  function part(parent,g,m,x,y,z,w,h,d){
    const obj=new T.Mesh(g,m);
    obj.position.set(x,y,z);
    obj.scale.set(w,h,d);
    parent.add(obj);
    return obj;
  }
  const drones=[true,false].map(high=>{
    const body=new T.Group();
    const shell=paint(high?0xd02030:0x7423c2);
    root.add(body);
    part(body,ball,dark,0,0,0,1.36,1.25,1.13);
    const eye=part(body,ball,hot,-.48,0,.85,.75,.75,.75);
    part(body,gem,glow(0xffffff),-.76,0,1.51,.24,.49,.15);
    const jaws=[];
    for(const sign of [-1,1]){
      const wing=new T.Group();
      body.add(wing);
      jaws.push(wing);
      part(wing,gem,shell,0,.79*sign,.64,1.88,.82,.94);
      part(wing,box,rim,-.12,.38*sign,1.29,1.86,.15,.19);
      if(high){
        part(wing,gem,dark,1.38,1.2*sign,0,2.36,.55,.66).rotation.z=sign*.63;
        part(wing,gem,shell,1.6,1.32*sign,.32,2.12,.46,.5).rotation.z=sign*.63;
        part(wing,box,hot,1.52,1.35*sign,.72,2.15,.11,.13).rotation.z=sign*.63;
      }else{
        part(wing,box,dark,-1.13,1.09*sign,0,2.1,.55,1.05).rotation.z=sign*.24;
        part(wing,gem,shell,-2.04,.84*sign,.2,1.23,.45,.65).rotation.z=-sign*.13;
        part(wing,gem,hot,-2.65,.92*sign,.23,.66,.2,.38);
        part(wing,box,rim,1.17,.59*sign,0,1.3,.64,1.3);
      }
    }
    return {body,eye,jaws};
  });
  const bolt=part(root,ball,hot,0,0,0,.6,.6,.6);
  const line=part(root,box,hot,0,0,0,1,.06,.06);
  const shards=Array.from({length:15},(_,i)=>part(root,gem,i%2?gold:dark,0,0,0,.18,.48,.18));
  const start=new T.Vector3(),end=new T.Vector3(),unit=new T.Vector3(1,0,0);
  let previous='';
  return s=>{
    root.visible=!!s;
    if(!s)return;
    const {x,y,age,phase,high}=s;
    const open=phase==='open',broken=phase==='break',back=phase==='return';
    const z=open||broken?3.02:-3.02;
    const {body,eye,jaws}=drones[high?0:1];
    for(const drone of drones)drone.body.visible=body===drone.body && !broken;
    body.position.set(x,y,z);
    body.rotation.z=open?(high ? .75 : -.14):Math.sin(age*3)*.08;
    const scale=phase==='miss'||phase==='hit'?Math.max(.001,1-age):1;
    body.scale.setScalar(scale);
    jaws.forEach((j,i)=>j.position.y=(i?1:-1)*(open ? .94 : .08*Math.sin(age*5)));
    eye.material=open?gold:hot;
    eye.scale.setScalar(open?1:.65+.12*Math.sin(age*10));
    line.visible=phase==='aim'||phase==='fire'||back||open;
    bolt.visible=phase==='fire'||back;
    line.material=back || (phase==='aim' && s.aligned)?mint:open?gold:hot;
    bolt.material=back?mint:hot;
    if(line.visible){
      start.set(x,y,z);
      end.set(s.tx,s.ty,z);
      if(open)end.set(x-3.2*Math.cos(body.rotation.z),y-3.2*Math.sin(body.rotation.z),z);
      if(bolt.visible){
        bolt.position.set(s.bx,s.by,z);
        if(back)bolt.position.lerp(start,Math.min(1,age/.55));
        end.copy(bolt.position);
        start.lerp(end,.8);
      }
      line.position.lerpVectors(start,end,.5);
      const width=bolt.visible ? .27 : open ? .095 : .035+.075*Math.min(1,age/3.6);
      line.scale.set(start.distanceTo(end),width,width);
      line.quaternion.setFromUnitVectors(unit,end.sub(start).normalize());
    }
    shards.forEach((m,i)=>{
      const hit=phase==='hit';
      m.visible=(broken||hit) && age<.87;
      if(!m.visible)return;
      m.position.set(x+Math.cos(i*2.4)*age*5,y+age*(5*Math.sin(i*2.4)+1-5*age),z+Math.cos(i)*age*3);
      if(hit)m.position.set(s.bx+Math.cos(i*2.4)*age*6,s.by+age*(6*Math.sin(i*2.4)-3*age),2);
      m.material=hit?hot:i%2?gold:dark;
      m.rotation.z=age*7+i;
      m.scale.setScalar(.42*(1-age/.87));
    });
    if(previous!==phase && (back||broken||phase==='hit'))sound.step(broken?1:.76,back?1:0);
    previous=phase;
  };
}
