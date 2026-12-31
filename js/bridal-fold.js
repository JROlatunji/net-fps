// Keep the real head and both track assemblies throughout the change.
// Everything is expressed in the pilot's travel space until it seats.
import * as T from 'three';
import {saurian} from './saurian.js';

const fade=T.MathUtils.smoothstep;
const paint=new T.MeshLambertMaterial({vertexColors:true,flatShading:true});
const lamp=new T.MeshBasicMaterial({vertexColors:true});
const v=new T.Vector3();

// The wheels never move relative to the tread. Batch those and the head
// plating separately from the jaw, exhaust, tail, lids and neck.
function batch(group,skip=[]){
  for(const material of [paint,lamp]){
    const pos=[],rgb=[];
    for(const m of [...group.children]){
      if(!m.isMesh || skip.includes(m) || !!m.material.isMeshBasicMaterial!==(material===lamp))continue;
      m.updateMatrix();
      const {index,attributes:{position}}=m.geometry;
      for(let i=0;i<(index?.count??position.count);i++){
        v.fromBufferAttribute(position,index?index.getX(i):i).applyMatrix4(m.matrix);
        pos.push(v.x,v.y,v.z);
        m.material.color.toArray(rgb,rgb.length);
      }
      group.remove(m);
    }
    if(!pos.length)continue;
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
    geo.computeVertexNormals();
    group.add(new T.Mesh(geo,material));
  }
}

export function tankFold(u){
  const move=saurian(u);
  const {root,head,jaw,treads,hull,tail,neck,guns,jets,shadow}=move.parts;
  for(const g of [head,jaw,...treads,hull,tail,neck,...guns])batch(g,jets);
  const shoulder=!!u.forearm, shin=!!u.end;
  // Mount, position in mount space, tilt, yaw and final scale.
  const sockets=[
    [u.frame,-1.07,1.13,1.24,.17,-.72,.79],
    [u.face,0,1.99,.21,.04,0,.64],
    [u.face,0,2.97,.58,.24,0,.56],
    [u.end,0,-.49,1.54,.04,0,.51],
    [u.end,0,-.49,1.54,.04,0,.56],
    [u.frame,1.07,1.13,1.24,.17,.72,.79],
    [u.frame,-.6,-.43,.52,.21,-.96,.42],
    [u.frame,.6,-.43,.52,.21,1.06,.46]
  ];
  const [anchor,x,y,z,pitch,yaw,size]=sockets[u.station];
  const to=new T.Matrix4(),inv=new T.Matrix4(),point=new T.Vector3(),rot=new T.Quaternion(),scale=new T.Vector3();
  const local=new T.Quaternion(),e=new T.Euler();
  function latch(m,base,x,y,z,rx,ry,r,amount,arc){
    base.updateWorldMatrix(true,false);
    to.multiplyMatrices(inv,base.matrixWorld).decompose(point,rot,scale);
    point.set(x,y,z).applyMatrix4(to);
    rot.multiply(local.setFromEuler(e.set(rx,ry,0,'YXZ')));
    m.position.lerp(point,amount);
    m.position.y+=arc*Math.sin(amount*Math.PI);
    m.quaternion.slerp(rot,amount);
    m.scale.lerp(scale.multiplyScalar(r),amount);
  }
  // A ram and its sleeve bridge the gap until the moving part clicks home.
  const axis=new T.Vector3(0,1,0),base=new T.Vector3();
  const joint=new T.CylinderGeometry(1,1,1,8).translate(0,.5,0);
  const ram=new T.MeshLambertMaterial({color:0xffbd44});
  const sleeve=new T.MeshLambertMaterial({color:0x373548});
  const links=[head,...treads].map((part,i)=>{
    const mount=new T.Group();
    root.add(mount);
    const rod=new T.Mesh(joint,ram),barrel=new T.Mesh(joint,sleeve);
    mount.add(rod,barrel);
    const r=i?.16:.21;
    return t=>{
      mount.visible=t<3.47;
      if(!mount.visible)return;
      base.set(i?(i===1?-1:1)*.88:0,i?1.1:2.53,i?0:-.72);
      mount.position.copy(base);
      v.subVectors(part.position,base);
      const d=v.length(),width=r*(1-fade(t,i?3.08:2.66,i?3.47:2.99));
      mount.quaternion.setFromUnitVectors(axis,v.normalize());
      rod.scale.set(width,d,width);
      barrel.scale.set(width*1.55,d*.59,width*1.55);
    };
  });
  return t=>{
    const k=fade(t,1.29,3.23);
    move(.63+t*.61,k,1,fade(t,.38,.84));
    root.scale.setScalar(.62);
    root.position.copy(u.rider.position).add(v.set(0,-2.139,.558));
    shadow.visible=false;
    for(const g of [hull,tail,neck,...guns])g.visible=k<1;
    if(t<=1.12){links.forEach(draw=>draw(t));return;}
    root.updateWorldMatrix(true,false);
    inv.copy(root.matrixWorld).invert();
    const seat=fade(t,1.12,2.94);
    latch(head,anchor,x,y,z,pitch,yaw,size,seat,shoulder?3.3:1.9);
    jaw.rotation.x=.13+.67*Math.sin(Math.PI*seat)+.16*Math.exp(-13*Math.abs(t-u.lockTime));
    for(let i=0;i<2;i++){
      const d=i?1:-1;
      const a=fade(t,1.62+.09*i,3.37+.09*i);
      const mount=shoulder?u.forearm:u.tool?u.fins[i]:u.frame;
      const xx=u.tool?(u.blade?.68:1.76):.86;
      latch(treads[i],mount,d*xx,u.tool?.24:-1.78,u.tool?-.43:-.34,Math.PI/2,
        u.tool?0:d*.12,shin?.72:u.tool?.49:.63,a,-1.1);
      treads[i].position.x+=d*.87*Math.sin(Math.PI*a);
    }
    links.forEach(draw=>draw(t));
  };
}
