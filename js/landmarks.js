import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// A deliberately compressed skyline. Both silhouettes share one draw call.
export function landmarks(island=false){
  const pieces=[];
  const green=0x69bea5, pale=0xa1e0bd, deep=0x327875, shadow=0x184454;
  function part(shape,x,y,z,c,roll=0,turn=0){
    const geo=shape.toNonIndexed();
    geo.rotateY(turn);geo.rotateZ(roll);geo.translate(x,y,z);
    const colors=[],n=geo.attributes.normal;
    for(let i=0;i<n.count;i++){
      const shade=.69+.18*n.getY(i)+.23*n.getZ(i)-.17*n.getX(i);
      colors.push(...new T.Color(c).multiplyScalar(shade).toArray());
    }
    geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    pieces.push(geo);
  }
  const box=(x,y,z,w,h,d,c,roll=0)=>part(new T.BoxGeometry(w,h,d),x,y,z,c,roll);
  function shaft(x,y,z,rt,rb,h,c,roll=0){
    part(new T.CylinderGeometry(rt,rb,h,9),x,y,z,c,roll);
  }
  // Liberty: tapered folds, book, raised right hand, crown and torch.
  box(0,-22,0,19,44,18,0x75665d);
  box(0,-8,0,21,2,20,0xa5856a);
  box(0,-19,0,23,3,22,0x92755a);
  for(let i=-2;i<=2;i++)box(i*3.5,-5,9.1,1.6,3,.6,0x352c38);
  box(0,-1,0,24,3,21,0xedd29a);
  shaft(0,10,0,5.3,9,20,green);
  shaft(.3,24,0,7,5.4,9,green);
  for(let i=-3;i<=3;i++)shaft(i*2.1,10,6.4-i*i*.34,.2,1.18,20,i%2?deep:pale,i*.055);
  for(let j=0;j<4;j++)box(.5,19+j*2.2,5.5,12,1.2,.9,j%2?deep:pale,.48);
  shaft(7.3,20.8,0,2.5,3.3,12,deep,.35);
  box(7.3,21.6,4,6.4,11,2.2,shadow,-.33);
  box(7.4,22,5.1,5.6,10,.4,green,-.33);
  shaft(8.5,18,6,1.2,1.45,5,pale,-.85);
  shaft(-7,29,0,2.3,4,11,green,.66);
  shaft(-10.6,36,0,1.45,1.8,12,pale,.17);
  shaft(-11.5,43,0,1.1,1,8,deep);
  shaft(-11.6,42,0,1.7,1.45,2.6,green);
  shaft(-11.5,46,0,3.5,1.6,3,pale);
  shaft(-11.5,47.6,0,3.7,3.7,.8,shadow);
  shaft(-11.5,49,0,2.2,1.2,2.6,0xff9723);
  shaft(-11,52,0,0,2.25,5,0xffdf52,-.26);
  shaft(-12,51,1,0,1.3,4,0xfff9ac,.32);
  shaft(0,29,0,2.6,2.5,5,green);
  shaft(0,33,0,4.1,2.8,7,pale);
  shaft(0,36,0,3.9,4.6,2.5,green);
  for(let i=-3;i<=3;i++){
    const angle=i*.49;
    shaft(-Math.sin(angle)*6.9,35.3+Math.cos(angle)*6.1,0,0,.98,8,green,angle);
    box(i*1.12,36,4.25-i*i*.16,.56,1.18,.6,shadow);
  }
  for(const i of [-1,1]){
    box(i*1.5,33.9,3.47,1.65,.63,.65,deep);
    shaft(i*3.4,31.7,0,1.25,1.8,8,deep,i*.12);
  }
  box(0,32.9,3.7,.76,2,1,green);
  box(0,31.2,3.1,1.55,.34,.6,deep);
  const statue=mergeGeometries(pieces.splice(0));
  if(island)return new T.Mesh(statue.scale(.48,.48,.48).translate(400,16,290),new T.MeshBasicMaterial({vertexColors:true}));
  statue.scale(1.12,1.12,1.12);statue.translate(-10,41,-147);
  // The Empire State Building's setbacks and illuminated Art Deco crown.
  const x=15;
  for(const [base,h,w,c] of [[0,46,23,0x554e64],[46,21,18,0x806b72],[67,11,14,0xa68375],[78,6,11,0xff514a],[84,5,9,0xfff3cb],[89,5,6,0x579cff]]){
    box(x,base+h/2,0,w,h,w,c);
    for(let j=-1;j<=1;j++)box(x+j*w*.34,base+h/2,w*.5,w*.11,h,.64,0x35344a);
    for(let j=1;j<h;j+=1.75)for(let k=-1;k<=1;k++)box(x+k*w*.34,base+j,w*.5+.39,w*.086,.77,.22,0xffde88);
    box(x,base+h,w*.5,w,.5,1,0xffebbf);
  }
  shaft(x,98,0,1.3,2.6,9,0xb7c6de);
  shaft(x,108,0,.58,1.05,13,0xfff0c2);
  shaft(x,115,0,1,1,1.6,0xff4434);
  const tower=mergeGeometries(pieces);tower.translate(0,0,-151);
  return new T.Mesh(mergeGeometries([statue,tower]),new T.MeshBasicMaterial({vertexColors:true,fog:false}));
}
