import * as THREE from 'three';
import { LIMIT, ground } from './hills.js';

// Continuous white training surface. The lane is flat across its width,
// so both feet land on the exact profile simulated by the host.
export function practiceGround(scene) {
  scene.background=new THREE.Color(0xe6f2ff);
  scene.fog=new THREE.Fog(0xe9f4ff,34,125);
  const geometry=new THREE.PlaneGeometry(2*LIMIT,116,2*LIMIT,58);
  geometry.rotateX(-Math.PI/2);
  const p=geometry.attributes.position;
  for (let i=0;i<p.count;i++) {
    const x=p.getX(i), z=p.getZ(i);
    const bank=THREE.MathUtils.smoothstep(Math.abs(z),9,38);
    const ridge=6+3*Math.sin(x*0.16+z*0.08)+4*Math.cos(x*0.085-z*0.12);
    p.setY(i,ground(x)+bank*ridge);
  }
  geometry.computeVertexNormals();
  // Analytic grid and lane paint follow the hills without floating above
  // them. Cool shadows and distance fog separate each ridge from the next.
  const shade=Array.from({length:17},()=>new THREE.Vector4());
  const track=new THREE.ShaderMaterial({
    uniforms:{shade:{value:shade}},
    vertexShader:`
      varying vec3 p, n;
      void main() {
        p=position;
        n=normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,
    fragmentShader:`
      varying vec3 p,n;
      uniform vec4 shade[17];
      float line(float d,float w) {
        float aa=max(fwidth(d),.001);
        return 1.-smoothstep(w-aa*.5,w+aa*.5,abs(d));
      }
      void main(){
        vec3 N=normalize(n);
        float dist=distance(cameraPosition,p);
        float lit=dot(N,normalize(vec3(-.65,.8,.37)));
        vec3 c=mix(vec3(.47,.60,.76),vec3(1.),smoothstep(.12,.85,lit));
        vec2 g=p.xz/2.;
        vec2 grid=abs(fract(g+.5)-.5)/max(fwidth(g),vec2(.0001));
        float edge=1.-smoothstep(.0,.93,min(grid.x,grid.y));
        float fade=1.-smoothstep(10.,35.,abs(p.z));
        c*=1.-.14*edge*fade;
        float side=abs(p.z);
        float tick=line(mod(p.x+1.,2.)-1.,.05)*step(abs(side-6.6),.33);
        float dash=line(side-6.,.06)+tick+line(side-7.2,.026);
        c=mix(c,vec3(.13,.45,.59),min(1.,dash)*.79);
        float start=line(p.x,.115)*step(side,6.);
        c=mix(c,vec3(.99,.40,.08),start);
        float ring=line(length(p.xz)-4.85,.052);
        c=mix(c,vec3(.16,.35,.52),ring);
        float shadow=0.;
        if (side<11.) {
          for(int i=0;i<17;i++) {
            vec4 s=shade[i];
            float d=length(s.xy-p.xz)/s.z;
            shadow=max(shadow,s.w*(1.-smoothstep(.45,1.,d)));
          }
        }
        c=mix(c,vec3(.14,.21,.35),shadow);
        gl_FragColor=vec4(mix(c,vec3(.815,.90,1.),smoothstep(32.,94.,dist)),1.);
      }`,
  });
  scene.add(new THREE.Mesh(geometry,track));
  // Short range poles behind the lane and banking at both ends.
  const paint=color=>new THREE.MeshBasicMaterial({color});
  const navy=paint(0x406580), orange=paint(0xff732d), white=paint(0xffffff);
  const cube=new THREE.BoxGeometry();
  function bar(mat,x,y,z,w,h,d) {
    const m=new THREE.Mesh(cube,mat);
    m.position.set(x,ground(x)+y,z);
    m.scale.set(w,h,d);
    scene.add(m);
    return m;
  }
  for(let x=-LIMIT;x<=LIMIT;x+=10) {
    bar(navy,x,.24,-7.7,.64,.48,.64);
    bar(white,x,1.2,-7.7,.29,1.6,.29);
    bar(orange,x,1.85,-7.7,.33,.44,.33);
    bar(navy,x,2.16,-7.7,.36,.18,.36);
  }
  for (const x of [-LIMIT,LIMIT]) {
    bar(white,x,1,0,.6,2,16);
    bar(orange,x,1.97,0,.65,.14,16);
  }
  const dome=new THREE.SphereGeometry(1,32,12);
  for(let i=-5;i<=5;i++) {
    const m=new THREE.Mesh(dome,new THREE.MeshLambertMaterial({color:0xbac8dd}));
    m.scale.set(25,16+6*Math.cos(i*3.2),22);
    m.position.set(i*22,-1,-74+3*Math.sin(i));
    scene.add(m);
  }

  // Project each joint onto the curved floor. Raised limbs cast softer
  // shadows while a grounded boot leaves a dark contact patch.
  return (rig,opacity)=>{
    const project=(i,x,y,z,r)=>{
      const h=Math.max(0,y-ground(x));
      shade[i].set(x+h*.31,z-h*.39,r+.14*h,opacity*(.34+.39*Math.exp(-h)));
    };
    const origin=rig.units[0].travel.position;
    project(0,origin.x,origin.y,0,2.9);
    for(const u of rig.units.slice(1)){
      const {x,y,z}=u.travel.position;
      project(u.body,x,y,z,1.43);
      if (u.tool) {
        const tip=(u.blade ?? u.face).localToWorld(new THREE.Vector3(0,u.blade ? 3 : 0,0));
        project(u.body-1,tip.x,tip.y,tip.z,u.blade ? 1 : 2.3);
      }
      if (u.forearm) {
        const elbow=u.forearm.getWorldPosition(new THREE.Vector3());
        const hand=u.hand.getWorldPosition(new THREE.Vector3());
        project(u.body+1,elbow.x,elbow.y,elbow.z,1.43);
        project(u.body+2,hand.x,hand.y,hand.z,1.2);
      }
      if (u.end) {
        const tip=u.end.localToWorld(new THREE.Vector3(0,-.91,u.arm ? 0 : .46));
        project(u.body+1,tip.x,tip.y,tip.z,u.arm ? 1.2 : 2.05);
      }
    }
  };
}
