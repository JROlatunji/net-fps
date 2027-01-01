import * as T from 'three';
import {warnings,radius,jumpWindow,crouch} from './yog-attacks.js';
import {Leviathan,MOVES,REST} from './leviathan.js';
import {eyes,runeRadius} from './yog-fight.js';

export function bossCamera(camera,x){
  const aspect=camera.aspect;
  camera.position.set(x+12,8,Math.min(54,35*Math.max(1,1.34/aspect)));
  camera.lookAt(x+10,11,0);
  camera.fov=Math.max(48,2*Math.atan(20/(camera.position.z*aspect))*180/Math.PI);
  camera.updateProjectionMatrix();
}

export function bossView(scene,sound){
  const root=new T.Group();
  root.visible=false;
  scene.add(root);
  // The level-three finale feeds a global time uniform to the same rig.
  const clock={value:0};
  const boss=new Leviathan({
    game:{lambert:o=>new T.MeshLambertMaterial(o)},keep:o=>o,
    shade:o=>new T.ShaderMaterial({...o,uniforms:{T:clock,...o.uniforms}}),
    put(g,m,parent,order){
      const mesh=new T.Mesh(g,m);
      mesh.frustumCulled=false;
      mesh.renderOrder=order;
      parent.add(mesh);
      return mesh;
    }
  });
  boss.halo.visible=false;
  root.add(boss.root);
  const size=.63;
  boss.root.scale.setScalar(size);
  boss.root.rotation.y=.48;
  const box=new T.BoxGeometry(),orb=new T.IcosahedronGeometry(1,2);
  const red=0xff284f,teal=0x18f6cf,gold=0xffbc19;
  function mesh(geometry,color,lit=false){
    const m=new T.Mesh(geometry,lit?new T.MeshLambertMaterial({color}):new T.MeshBasicMaterial({color}));
    root.add(m);
    return m;
  }
  const axis=new T.Vector3(1,0,0),v=new T.Vector3();
  function line(m,a,b,width){
    v.subVectors(b,a);
    m.scale.set(v.length(),width,width);
    m.position.lerpVectors(a,b,.5);
    m.quaternion.setFromUnitVectors(axis,v.normalize());
  }
  const beam=mesh(box,red),flare=mesh(orb,red),guide=mesh(box,gold);
  const iris=mesh(orb,gold),pupil=mesh(orb,0x190d27),socket=mesh(orb,0x802739,true);
  const ring=mesh(new T.TorusGeometry(1.18,.08,6,36),gold);
  // Overlay the aiming marks on the same arena plane as the attack.
  const wrist=mesh(new T.TorusGeometry(1.45,.075,6,40),red);
  const rune=mesh(new T.TorusGeometry(runeRadius,.14,8,40),gold);
  const core=mesh(orb,gold),bounce=mesh(box,teal),spark=mesh(orb,teal);
  const marks=[wrist,rune,core,bounce,spark];
  for(const m of marks){
    m.material.depthTest=false;
    m.material.depthWrite=false;
    m.material.transparent=true;
    m.renderOrder=50;
  }
  const lane=mesh(box,gold);
  lane.material.transparent=true;
  lane.material.opacity=.46;
  lane.scale.set(5.1,.05,10);
  const stalk=Array.from({length:9},(_,i)=>mesh(orb,i%2?0x92223b:0x69142a,true));
  const bursts=Array.from({length:14},()=>mesh(new T.OctahedronGeometry(.24),gold));
  const zone=mesh(box,red),column=mesh(box,0xff5522);
  for(const m of [zone,column]){
    m.material.transparent=true;
    m.material.depthWrite=false;
  }
  const rails=[mesh(box,red),mesh(box,red)];
  const sweep=mesh(box,red);
  const tail=Array.from({length:30},(_,i)=>mesh(orb,i%3===0?0xff8242:0x952345,true));
  const hand=new T.Vector3();
  const from=new T.Vector3(),to=new T.Vector3(),tip=new T.Vector3();
  const hud=document.createElement('div');
  hud.className='yog-status';
  hud.innerHTML='<strong>Yog-Sausoth</strong><div></div><span></span><small></small>';
  document.body.append(hud);
  const [name,health,label,hull]=hud.children;
  let last='';
  return s=>{
    root.visible=!!s;
    hud.hidden=!s;
    if(!s)return;
    const {phase,age,index,origin,aligned,time}=s;
    const wind=phase==='wind',strike=phase==='strike',open=phase==='open';
    const win=phase==='won',loss=phase==='lost',reel=phase==='reel';
    const kind=s.special;
    const duration=warnings[kind]??1;
    const ink=aligned?teal:red;
    const show=kind==='beam' && (wind || strike);
    const move=win?'die':reel?'reel':show?'stare':'idle';
    const impact=MOVES[move][1];
    const t=show?(wind?age/duration*impact:impact+age):Math.min(age,MOVES[move][0]);
    clock.value=time;
    const base=origin+22;
    boss.root.position.set(base,12,-6).sub(v.copy(REST).applyQuaternion(boss.root.quaternion).multiplyScalar(size));
    boss.root.updateMatrixWorld();
    boss.root.worldToLocal(boss.target.set(aligned?s.gx:s.tx,aligned?s.gy:s.ty,-3));
    // Both the physical ray test and the animated fork hand use this point.
    if(show)boss.root.worldToLocal(hand.set(s.rx,s.ry,3));
    boss.act(time,move,t,show?hand:null);
    boss.root.visible=!win||age<6;
    const pulse=.5+.5*Math.sin(10*time);

    beam.visible=flare.visible=show;
    for(const m of marks)m.visible=show;
    if(show){
      wrist.position.set(s.hx,s.hy,-3);
      wrist.material.color.setHex(s.braced?teal:red);
      rune.position.set(s.rx,s.ry,3);
      rune.material.color.setHex(s.locked?teal:gold);
      core.position.copy(rune.position);
      core.scale.setScalar(s.locked && strike?1.15:.27+.1*pulse);
      core.material.color.copy(rune.material.color);
      bounce.visible=spark.visible=aligned;
      if(aligned){
        from.set(s.gx,s.gy,-3);
        to.set(s.ex,s.ey,3);
        line(bounce,from,to,strike ? .29:.085);
        bounce.material.opacity=strike?1:.65;
        bounce.material.color.setHex(s.locked?teal:gold);
        spark.material.color.copy(bounce.material.color);
        spark.position.lerpVectors(from,to,strike?Math.min(1,age*12):(time*1.6)%1);
        spark.scale.setScalar(strike ? .57:.22);
      }
    }
    if(show){
      const power=wind?age/duration:1;
      const color=strike?0xff3691:ink;
      beam.material.color.setHex(color);
      flare.material.color.setHex(color);
      from.set(s.x,s.y,-3);
      to.set(aligned?s.gx:s.tx,aligned?s.gy:s.ty,-3);
      line(beam,from,to,strike ? .44:.07+.055*pulse);
      flare.position.lerpVectors(from,to,Math.max(0,(power-.76)/.24));
      flare.scale.setScalar(.28+.58*power);
    }
    // The blast stays in the launch lane while the camera tracks the crew.
    const blast=kind==='blast',whip=kind==='whip';
    zone.visible=blast;
    column.visible=blast && strike;
    rails.forEach(m=>m.visible=blast);
    if(blast){
      const charge=1-s.left/duration;
      zone.position.set(s.mark,.08,0);
      zone.scale.set(2*radius,.14,12);
      zone.material.opacity=.23+.45*charge+.18*pulse;
      rails.forEach((m,i)=>{
        m.position.set(s.mark+(i?radius:-radius),.15+charge,0);
        m.scale.set(.13,.3+2*charge,12);
      });
      column.scale.set(2*radius,28,9);
      column.position.set(s.mark,14,0);
      column.material.opacity=.88*(1-age/.85);
    }
    // The tip passes through the boots' plane at zero on the countdown.
    sweep.visible=whip && wind;
    if(whip){
      sweep.position.set(s.mark+3,.44,0);
      sweep.scale.set(23,.1+pulse*.16,.26);
      sweep.material.color.setHex(s.left<=jumpWindow?gold:red);
    }
    tail.forEach((m,i)=>{
      m.visible=whip;
      if(!whip)return;
      const u=i/(tail.length-1);
      const swing=T.MathUtils.clamp((strike?age:-s.left)/.46,-1,1);
      m.position.set(base+3-33*u,.42+6*(1-u)**4,
        -6*(1-u)+u*10*swing+Math.sin(u*Math.PI)*swing*4);
      const r=1.72-1.28*u;
      m.scale.set(1.32,r,r);
      m.material.emissive.setHex(wind && s.left<=jumpWindow?0xff4400:0x301020);
    });
    for(const m of [socket,iris,pupil,ring])m.visible=open||show;
    for(const m of [lane,guide,...stalk])m.visible=open;
    if(show){
      socket.position.set(s.x,s.y,-3.4);socket.scale.setScalar(1.32);
      iris.position.set(s.x,s.y,-2.8);iris.scale.set(1.12,1.12,.85);
      pupil.position.set(s.x,s.y,-2);pupil.scale.set(.23,.77,.2);
      ring.position.set(s.x,s.y,-1.9);ring.material.color.setHex(red);
    }
    if(open){
      boss.root.localToWorld(from.copy(boss.at));
      const k=T.MathUtils.smoothstep(age,0,1);
      tip.lerpVectors(from,to.set(s.cx,s.cy,3.02),k);
      stalk.forEach((m,i)=>{
        const u=i/9;
        m.position.lerpVectors(from,tip,u);
        m.position.y+=Math.sin(Math.PI*u)*(2+Math.sin(time*3));
        m.scale.setScalar(1.25-.55*u);
      });
      socket.position.copy(tip);socket.scale.setScalar(1.08);
      iris.position.copy(tip);iris.position.z+=.55;iris.scale.set(.85,.85,.72);
      pupil.position.copy(tip);pupil.position.z+=1.27;pupil.scale.set(.17,.52,.14);
      ring.position.copy(tip);ring.position.z+=.66;
      ring.material.color.setHex(s.ready?teal:gold);
      lane.position.set(s.lane,.05,0);
      lane.material.color.copy(ring.material.color);
      line(guide,tip,to.set(tip.x-4*Math.cos(s.angle),tip.y-4*Math.sin(s.angle),tip.z),.14);
    }
    bursts.forEach((m,i)=>{
      m.visible=(reel||win||phase==='hurt') && age<.9;
      if(m.visible){
        const hurt=phase==='hurt';
        m.material.color.setHex(hurt?red:gold);
        m.position.set((hurt?s.tx:s.cx)+age*Math.cos(i*2.4)*6,(hurt?s.ty:s.cy)+age*(Math.sin(i*2.4)*8-4*age),3);
        m.scale.setScalar(1-age);
      }
    });
    const beat=wind?kind+Math.ceil(s.left):phase;
    if(wind && beat!==last && s.left<=3)sound.step(.4,1);
    if(last!==beat){
      if(strike||open||reel||win||loss||phase==='hurt')sound.step(win||loss?1:.8,open?1:0);
      last=beat;
    }
    name.textContent=win?'Yog-Sausoth slain':loss?'Mech down':'Yog-Sausoth';
    const bars=eyes.map((_,i)=>'<i class="'+((s.broken>>i)&1?'out':i===index?'current':'')+'"></i>').join('');
    if(health.dataset.value!==String(s.broken*eyes.length+index)){health.innerHTML=bars;health.dataset.value=String(s.broken*eyes.length+index);}
    const count=Math.ceil(s.left||0);
    let cue=win?'Victory':loss?'Defeat':s.recovery?'Bots · '+s.recovery:s.down?'Grounded':
      open?(s.ready?'Eye exposed · Strike':Math.abs(s.distance)<1?'Plant feet':(s.distance>0?'Advance ':'Back ')+Math.round(Math.abs(s.distance))+' m'):
      reel?'Eye shattered':phase==='hurt'?'Hull hit':phase==='miss'?'Eye closed':'Move to start';
    let detail='',color=gold;
    if(wind){
      if(show){
        cue='Eye beam → Fork hand · '+count;
        detail=!s.braced?'Left arm →':!s.guarding?'Shield →':s.locked?'Fork hand locked':s.aligned?'Tilt shield '+(s.trim>0?'↑':'↓'):'Shield →';
        if(s.locked)color=teal;
      }else if(blast){
        cue='Ground blast · '+count;
        detail=s.legCrew?'Legs · Alternate ↑ ↓':'All · Hold ← or →';
        if(Math.abs(s.mark-s.position)>radius){detail='Clear · Stay out';color=teal;}
      }else if(whip){
        cue='Tail whip · '+count;
        detail=s.jumped?'Airborne':!s.legCrew?(s.left<=jumpWindow?'↑ JUMP NOW':'All · Prepare ↑'):
          s.left<=jumpWindow?'Straighten ↓':s.left<=crouch?(s.queued?'Crouched':'Legs · Bend ↑'):'Legs · Ready';
        if(s.queued || s.jumped)color=teal;
      }
    }else if(strike){
      cue=s.success?(show?'Fork hand hit':blast?'Blast dodged':'Whip cleared'):(whip?'Tripped':'Hull hit');
      color=s.success?teal:red;
    }
    hud.toggleAttribute('data-team',(blast||whip) && !s.legCrew);
    label.textContent=cue;
    label.style.color='#'+color.toString(16).padStart(6,'0');
    hull.textContent=(detail?detail+' · ':'')+'Hull '+s.hull+'/6';
  };
}
