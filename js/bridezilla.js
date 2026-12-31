import * as T from 'three';
import {group} from './covenant.js';
import {graceFigure} from './grace-figure.js';

const ease=T.MathUtils.smoothstep;
const tau=2*Math.PI;

// What Grace does, and how she looks, from where the assembly's got to (t)
// and, once it's together, what the fight's doing (enemy: yog-fight.js's
// state). Each is [clip, seconds into it, weight]; a change of clip blends in
// over a quarter of a second (her arms come down from the reveal slower).
const SUMMON=4.69,ANCHOR=6.69,REVEAL=11.0,BACK=13.5;
const FIGHT={
  strike:['Brace','shocked'],hurt:['Brace','angry'],open:['Command','determined'],reel:['Cheer','relieved'],
  miss:['Anchor','angry'],deflect:['Anchor','determined'],won:['Cheer','relieved'],lost:['Brace','panicked'],
  wind:['Anchor','shocked'],
};
function act(t,time,enemy){
  const into=(a,b,at,over=.25)=>{const k=ease(at,0,over);return [[a[0],a[1],1-k],[b[0],b[1],k]];};
  if(t<SUMMON)return [[['Idle',t-3.8,1]],'calm'];
  if(t<ANCHOR)return [into(['Idle',t-3.8],['Summon',t-SUMMON],t-SUMMON),'determined'];
  if(t<REVEAL)return [into(['Summon',t-SUMMON],['Anchor',t-ANCHOR],t-ANCHOR),'determined'];
  if(t<BACK)return [into(['Anchor',t-ANCHOR],['Reveal',t-REVEAL],t-REVEAL),'relieved'];
  const [clip,mood]=enemy&&FIGHT[enemy.phase]||['Anchor','determined'];
  if(!enemy||clip==='Anchor')return [into(['Reveal',t-REVEAL],['Anchor',time],t-BACK,.7),mood];
  // (a one-off plays from the start of its phase, then settles back into holding on)
  const age=enemy.age??0;
  const lost=enemy.phase==='lost';
  const length=clip==='Command'?1.5:.75;
  const done=clip==='Cheer'||lost?0:ease(age,length,length+.3);
  const weight=ease(age,0,.2)*(1-done);
  return [[['Anchor',time,1-weight],[clip,lost?Math.min(age,.25):age,weight]],mood];
}

// Grace occupies the heart socket. All eight control stations stay playable.
export function bridezilla(core,pilots,rig){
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
  // A ruby locket behind her, and Grace herself standing on the gold rim of it,
  // head and shoulders over the top of the glass.
  mesh(heart,new T.CircleGeometry(1.07,64),new T.MeshBasicMaterial({color:0x5c1230}));
  mesh(heart,new T.RingGeometry(.55,1.07,64),new T.MeshBasicMaterial({color:0xff7aa8,transparent:true,opacity:.18,depthWrite:false}),0,0,.01);
  const grace=graceFigure(heart);
  grace.root.position.set(0,-1.2,.12);
  grace.root.scale.setScalar(1.2);
  ring(heart,1.11,.12,gold);
  ring(heart,1.02,.025,shine,.075);
  ring(heart,1.32,.045,shine);
  const sockets=pilots.map(u=>{
    const m=mesh(heart,gem,new T.MeshBasicMaterial({color:u.colors[1]}));
    return m;
  });
  // A jewelled tiara and a pair of pearl sprays.
  const crown=group(heart,0,1.25,.02);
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
  // Form the neckline around the pilot, with an articulated train below it.
  // Only the old helmet is hidden. Grace stays attached to the torso pivot.
  core.seat.visible=false;
  const satin=new T.MeshLambertMaterial({color:0xfaf5ff,emissive:0x322a3d,side:T.DoubleSide});
  const corset=group(core.frame,0,0,.05);
  const shape=new T.Shape();
  shape.moveTo(0,-.78);
  shape.bezierCurveTo(-.5,-.29,-1.08,.21,-.67,.66);
  shape.bezierCurveTo(-.42,.88,-.09,.72,0,.48);
  shape.bezierCurveTo(.09,.72,.42,.88,.67,.66);
  shape.bezierCurveTo(1.08,.21,.5,-.29,0,-.78);
  const heartCut=new T.ExtrudeGeometry(shape,{depth:.2,bevelSize:.1,bevelThickness:.12,bevelSegments:1,curveSegments:7});
  for(const side of [-1,1]){
    const cup=mesh(corset,bead,satin,side*.97,.99,.86);
    cup.scale.set(1.38,1.22,.97);
    cup.rotation.z=side*.38;
    const loop=mesh(corset,bead,ruby,side*.98,-1.34,-1.71);
    loop.scale.set(1.78,.83,.56);
    loop.rotation.z=side*.23;
  }
  mesh(corset,heartCut,gold,0,.47,1.81);
  mesh(corset,heartCut,ruby,0,.47,2.07).scale.setScalar(.79);
  const belt=mesh(corset,new T.CylinderGeometry(1.57,1.77,.63,36),ruby,0,-1.33,0);
  belt.scale.z=.82;
  mesh(corset,gem,gold,0,-1.33,1.48).scale.set(.5,.5,.21);
  // Gathered satin with two tiers of scalloped flounces. The front opens
  // in side view as a high-low hem so the boot contact is still visible.
  const skirt=group(core.frame,0,-1.4,0);
  const rows=[
    [0,.94,satin],[.91,.98,pearl],[.975,1,gold],[.78,.808,lining],
    [0,.58,pearl],[.57,.63,lining],[.62,.643,gold],[.635,.70,satin]
  ];
  const pleats=96;
  const skirts=rows.map(([top,bottom,mat],i)=>{
    const slices=i===0||i===4?10:2;
    const geo=new T.PlaneGeometry(1,1,pleats,slices);
    mesh(skirt,geo,mat).frustumCulled=false;
    return {geo,mat,top,bottom,slices,tier:i>=4,offset:(i%4)*.042};
  });
  const trim=new T.InstancedMesh(bead,pearl,pleats);
  trim.frustumCulled=false;
  skirt.add(trim);
  const trimMatrix=new T.Matrix4();
  let lastCut=-1;
  function tailor(cut){
    if(lastCut===cut)return;
    lastCut=cut;
    for(const {geo,mat,top,bottom,slices,tier,offset} of skirts){
      const attr=geo.attributes.position;
      for(let i=0;i<=pleats;i++){
        const a=i*tau/pleats;
        const front=(1+Math.cos(a))/2;
        const folds=Math.cos(16*a),scallop=.5+.5*Math.cos(8*a);
        const length=8.8-1.25*front-cut*5.05*Math.min(1,front*1.65);
        for(let j=0;j<=slices;j++){
          const v=top+(bottom-top)*j/slices;
          const width=1.51+(4.65-1.26*cut*front)*Math.pow(v,.69);
          const r=width+(.08+.24*v)*folds+offset+(tier ? .18+.64*v:0);
          const y=-length*v+v*v*(tier?1.42:.63)*scallop;
          attr.setXYZ(j*(pleats+1)+i,Math.sin(a)*r,y,.83*Math.cos(a)*r-cut*v*.56);
        }
      }
      if(mat===lining && !tier){
        for(let i=0;i<pleats;i++){
          const k=pleats+1+i;
          const radius=i%4===0 ? .12 : .073;
          trimMatrix.makeScale(radius,radius,radius);
          trimMatrix.setPosition(attr.getX(k)*1.012,attr.getY(k),attr.getZ(k)*1.012);
          trim.setMatrixAt(i,trimMatrix);
        }
        trim.instanceMatrix.needsUpdate=true;
      }
      attr.needsUpdate=true;
      geo.computeVertexNormals();
    }
  }
  // Batch the satin petals and pearl centres of each spray into one draw.
  function garland(parent,flowers){
    const buds=new T.InstancedMesh(bead,new T.MeshLambertMaterial(),flowers.length*11);
    const part=new T.Object3D();
    let n=0;
    for(const [x,y,z,r,color] of flowers){
      for(let i=0;i<11;i++){
        const a=i*2.4,d=i<6 ? .59:i<10 ? .27:0;
        part.position.set(x+r*d*Math.cos(a),y+r*d*Math.sin(a),z+r*(i<6?0:i<10 ? .29:.48));
        part.rotation.set(.24*Math.cos(a),.24*Math.sin(a),a+.8);
        part.scale.set(i<6 ? .65:.34,i<6 ? .43:.25,.28).multiplyScalar(r);
        part.updateMatrix();
        buds.setMatrixAt(n,part.matrix);
        buds.setColorAt(n++,new T.Color(i===10?0xffba46:color));
      }
    }
    parent.add(buds);
  }
  const blossoms=[0xff628b,0xfff9f1,0xcf1648,0xffcedb];
  garland(heart,Array.from({length:11},(_,i)=>{
    const a=i*Math.PI/10;
    return [1.28*Math.cos(a),1.24*Math.sin(a),.19,i%2 ? .23:.32,blossoms[i%4]];
  }));
  const earrings=new T.InstancedMesh(bead,pearl,18);
  for(let i=0;i<18;i++){
    const j=i%9,d=i<9?1:-1;
    const matrix=new T.Matrix4().makeScale(.093,.105,.095);
    earrings.setMatrixAt(i,matrix.setPosition(d*(1.29-j*.042),-.21-j*.107,.22));
  }
  heart.add(earrings);
  for(const side of [-1,1]){
    mesh(heart,gem,shine,side*.95,-1.28,.2).scale.set(.13,.26,.13);
  }
  garland(corset,Array.from({length:9},(_,i)=>{
    const a=(i-4)*.41;
    return [1.68*Math.sin(a),-1.37+.19*Math.abs(Math.sin(a)),1.45*Math.cos(a),i===4 ? .43 : .27,blossoms[(i+2)%4]];
  }));
  const flowers=group(pilots.find(u=>u.tool==='shield').face,0,0,.57);
  garland(flowers,Array.from({length:15},(_,i)=>{
    const a=tau*i/15;
    return [1.92*Math.sin(a),1.74*Math.cos(a)+.43,.12,i%2 ? .48:.6,blossoms[i%4]];
  }));
  // The pleated veil streams behind the helmet, with scallops and gold
  // edging sewn into the same animated surface.
  const veil=group(core.frame,0,4.72,-.26);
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
  function pose(t,time,enemy){
    const stage=ease(t,4.64,6.06);
    core.frame.scale.setScalar(Math.max(.001,stage));
    heart.visible=t>=3.8;
    const turn=ease(t,13.25,15);
    heart.position.y=.55+3.15*stage;
    heart.position.z=1.92-stage*1.16+turn*1.02;
    heart.scale.setScalar(1+.18*stage);
    heart.rotation.y=-core.travel.rotation.y*.84;
    if(heart.visible){
      const [clips,mood]=act(t,time,enemy);
      grace.pose(clips,mood);
    }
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
    const gown=ease(t,9.5,11.22);
    skirt.visible=flowers.visible=gown>0;
    flowers.scale.setScalar(gown);
    skirt.scale.set(gown,gown,gown);
    skirt.rotation.z=.023*Math.sin(time*2.5);
    if(skirt.visible)tailor(turn);
    const spread=ease(t,9.9,11.6);
    veil.position.z=-.26+turn*1.18;
    veil.visible=spread>0;
    if(!veil.visible)return;
    for(let j=0;j<=18;j++)for(let i=0;i<=24;i++){
      const v=j/18,u=i/12-1;
      const x=u*(.97+Math.sqrt(v)*(6.4+4.7*(1-turn)));
      const y=-v*(13.9+.69*Math.cos(u*4*Math.PI))+v*(2.3*u*u+.65*Math.sin(time*2+u*4+v*7));
      const z=-v*(11.6+1.4*Math.sin(v*5+time*2))+(.27+v*.55)*Math.cos(u*7*Math.PI);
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
  return {pose,shot,grace};
}
