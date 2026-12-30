// A camera-facing, eight-pointed sun behind the pilot, with physical
// crystal fragments in front of it. All animation uses the shared link clock.
import * as THREE from 'three';
import { soft, some, V } from './doomkit.js';

const fade=(t,a,b)=>soft((t-a)/(b-a));
export function ascension(scene) {
  const root=new THREE.Group();
  scene.add(root);
  const uniforms={time:{value:0},power:{value:0},tint:{value:new THREE.Color()},team:{value:0}};
  const seal=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms,
    vertexShader:`varying vec2 p;
      void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`
      varying vec2 p;
      uniform float time,power,team;
      uniform vec3 tint;
      float beam(float d,float w){return w/(abs(d)+w);}
      float rand(float n){return fract(sin(n*71.81)*4792.79);}
      void main(){
        vec2 v=p*5.;
        float r=length(v),a=atan(v.y,v.x);
        float k=time*.37;
        float lane=floor((a+3.14159)*43.);
        float speed=rand(lane);
        float rays=pow(fract(speed*5.+time*(.7+speed)-r*.56),6.)*speed;
        vec3 light=mix(tint,vec3(1.,.54,.085),team);
        vec3 c=vec3(.009,.005,.048)+light*(.06+.19*rays+.1*pow(abs(cos(a*12.+k)),8.));
        c+=light*(.54*beam(r-.78,.085)+.55*beam(r-.42,.07));
        float arc=step(.24,fract((a+k)*1.91));
        float gold=beam(r-.84,.004)+beam(r-.87,.002)+arc*beam(r-.92,.007);
        gold+=beam(r-.57,.003)+step(.65,cos(a*96.-9.*k))*beam(r-.8,.016);
        // Two counter-rotating crowns of bevelled spear points.
        for(int i=0;i<2;i++){
          float ang=mod(a+.392699+(i==0?k:-k+.392699),.785398)-.392699;
          vec2 q=r*vec2(cos(ang),abs(sin(ang)));
          float blade=abs(q.x-.78)+(i==0?3.1:2.6)*q.y-(i==0?.43:.29);
          gold+=beam(blade,.004);
          c+=step(blade,0.)*light*(.19+.6*step(.048,q.y));
        }
        c+=vec3(1.,.6,.16)*gold+vec3(1.,.92,.64)*max(gold-.48,0.)*2.;
        c+=vec3(.44,.68,1.)*beam(v.y,.008)*beam(r-.9,.32);
        gl_FragColor=vec4(c,power*mix(1.,1.-smoothstep(.75,1.55,r),team));
      }`
  }));
  root.add(seal);
  // Eight tapered ribbons spiral out from the combined chest.
  const ribbons=Array.from({length:8},(_,i)=>{
    const geo=new THREE.PlaneGeometry(1,1,1,32);
    const material=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,
      side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending});
    const strip=new THREE.Mesh(geo,material);
    strip.frustumCulled=false;
    root.add(strip);
    return strip;
  });
  const gem=new THREE.OctahedronGeometry(1);
  const shards=new THREE.InstancedMesh(gem,new THREE.MeshBasicMaterial({toneMapped:false}),80);
  shards.frustumCulled=false;
  root.add(shards);
  const m=new THREE.Object3D(),axis=V(0,1,0),delta=V(),color=new THREE.Color();
  return (t,camera,target,dist,focus,pilots)=>{
    const team=t>5;
    const power=team ? fade(t,6.86,7.49)*(1-fade(t,7.92,8.85)) :
      fade(t,.28,.73)*(1-fade(t,3.68,4.43));
    root.visible=power>0;
    if (!root.visible) return;
    const tint=uniforms.tint.value.setHex(focus.colors[4]);
    uniforms.time.value=t;
    uniforms.power.value=power;
    uniforms.team.value=+team;
    const back=dist*1.63;
    const size=2*back*Math.tan(camera.fov*Math.PI/360);
    seal.quaternion.copy(camera.quaternion);
    seal.position.set(0,0,-back).applyQuaternion(camera.quaternion).add(camera.position);
    seal.scale.setScalar(size*2.5*(team ? 1.18 : .96+.11*Math.cos(t*3.)));
    const span=size/1.63;
    ribbons.forEach((strip,i)=>{
      strip.visible=team;
      if (!team) return;
      strip.position.copy(target);
      strip.quaternion.copy(camera.quaternion);
      strip.material.color.setHex(pilots[i].colors[4]);
      strip.material.opacity=power;
      const pos=strip.geometry.attributes.position;
      for(let j=0;j<pos.count;j++){
        const f=Math.floor(j/2)/32;
        const angle=i*Math.PI/4+f*f*.95-(t-7)*.8;
        const r=span*(.08+f*.77)*fade(t,6.86,7.73);
        const w=(j%2-.5)*span*.064*Math.sin(Math.PI*f);
        pos.setXYZ(j,r*Math.cos(angle)-w*Math.sin(angle),
          r*Math.sin(angle)+w*Math.cos(angle),-span*.34);
      }
      pos.needsUpdate=true;
    });
    for(let i=0;i<shards.count;i++){
      const seed=some(i,3);
      const phase=team ? (t-6.86)*.64 : (seed+t*.62)%1;
      const a=i*2.4+(team ? 0 : t*1.5+phase);
      const r=team ? .12+.69*phase : .16+.65*(1-phase);
      delta.set(Math.cos(a)*r,Math.sin(a)*r,(seed-.5)*.43);
      m.position.copy(delta).multiplyScalar(span).applyQuaternion(camera.quaternion).add(target);
      m.quaternion.setFromUnitVectors(axis,delta.normalize().applyQuaternion(camera.quaternion));
      const w=span*power*(.003+.009*seed)*Math.max(0,Math.sin(Math.PI*phase));
      m.scale.set(w,w*(team?11:5),w);
      m.updateMatrix();
      shards.setMatrixAt(i,m.matrix);
      shards.setColorAt(i,i%3===0?tint:color.setHex(i%2?0xffbb42:0xfffbea));
    }
    shards.instanceMatrix.needsUpdate=shards.instanceColor.needsUpdate=true;
  };
}
