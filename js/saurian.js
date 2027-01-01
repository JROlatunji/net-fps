// The eight dinosaur tanks, one for each pilot, each made on its pilot's
// travel group from their colours, with what moves it (time, how far it's
// changed, whether they're aboard, how far it's in the air). Moved here out
// of dino-film.js, unchanged, so Bridezilla's assembly can bring them in too
// (pilot-cockpits.js).
import * as T from 'three';
import { soft } from './doomkit.js';

const ease=(t,a,b)=>soft((t-a)/(b-a));
const ink=0x121728,steel=0x414c62,gold=0xffbd38,white=0xfff1cb,cyan=0x57faff;
const cube=new T.BoxGeometry(), spike=new T.ConeGeometry(.5,1,6);
const drum=new T.CylinderGeometry(.5,.5,1,10);
const gem=new T.DodecahedronGeometry(.57);
const paints=new Map();
function part(root,geometry,color,x,y,z,w,h,d,rx=0,ry=0,rz=0){
  if(!paints.has(color)) paints.set(color,color===cyan ?
    new T.MeshBasicMaterial({color}) : new T.MeshLambertMaterial({color,flatShading:true}));
  const p=new T.Mesh(geometry,paints.get(color));
  p.position.set(x,y,z);
  p.rotation.set(rx,ry,rz);
  p.scale.set(w,h,d);
  root.add(p);
  return p;
}
function joint(parent,x=0,y=0,z=0){
  const j=new T.Group();
  parent.add(j);
  j.position.set(x,y,z);
  return j;
}

export function saurian(u){
  const [shade,paint,bright,trim]=u.colors;
  const id=u.station;
  const root=joint(u.travel), hull=joint(root), head=joint(root,0,1.84,1.43);
  const tail=joint(root,0,1.16,-1.65);
  const treads=[], guns=[],hatch=[],jets=[];
  part(hull,gem,shade,0,1.03,0,3.7,1.38,5.45);
  part(hull,cube,paint,0,1.35,0,2.91,.55,3.91);
  part(hull,drum,trim,0,1.7,-.45,2.36,.22,2.36);
  part(hull,drum,ink,0,1.83,-.45,2,.19,2);
  part(hull,gem,steel,0,1.58,1.49,1.56,1.32,1.72);
  for(let i=0;i<5;i++){
    const w=1.27-i*.21;
    part(tail,gem,i%2?shade:paint,0,.03*i,-.52*i,w,w*.95,1.32);
    part(tail,spike,trim,0,w*.62,-.52*i,.48,.7,.5,-.4);
  }
  // Keep the cockpit clear. The neck and dorsal armour collapse on separate hinges.
  const neck=joint(root,0,1.6,1.5);
  const herb=[1,2,4,5,7].includes(id);
  const reach=[1.23,.75,.69,1.68,.69,.67,.89,1.15][id];
  const width=[1.18,1,.66,.75,1.17,.71,.82,.81][id];
  const rise=[.53,.1,3.28,.6,-.44,-.24,.63,1.06][id];
  const extension=[.45,.74,1.52,.84,.64,1.17,.72,.92][id];
  const crest=joint(hull,0,0,0);
  if(id===2){ // Brachiosaurus
    for(let i=0;i<8;i++){
      const w=1.52-i*.084;
      part(neck,drum,i%2?paint:shade,0,.44*i,.17*i,w,.52,w,.37);
      part(neck,cube,i%3?trim:cyan,0,.44*i,.17*i+w*.45,.38,.31,.15,.37);
    }
  }else part(neck,gem,paint,0,rise*.43,extension*.55,1.61,1.51,2.13,-rise*.55);
  if(id===3){ // Spinosaurus sail
    for(let i=0;i<9;i++){
      const h=1.4+2.56*Math.sin(Math.PI*i/9);
      const z=-1.15-i*.35;
      part(crest,cube,i%2?paint:shade,0,1.18+h/2,z,.38,h,.42,-.18);
      part(crest,cube,trim,0,1.18+h,z-h*.09,.46,.32,.43,-.18);
    }
  }
  if(id===4){ // Ankylosaurus
    part(tail,gem,steel,0,0,-2.65,2.4,1.5,1.8);
    part(crest,gem,paint,0,1.43,-1.3,4.75,2.05,4);
  }
  if(id===7){ // Parasaurolophus
    part(head,gem,paint,0,1.36,-1.02,.92,1.05,4.96,.36);
    part(head,gem,gold,0,1.59,-1.08,.65,.57,4.94,.36);
  }
  // Independent track frames, outboard cannons and clamshell canopy.
  for(const s of [-1,1]){
    const track=joint(root,s*1.57,.64,0);
    treads.push(track);
    for(const z of [-1.28,1.28]){
      jets.push(part(track,spike,cyan,0,-1,z,.56,1,.56,Math.PI));
      jets.push(part(track,spike,white,0,-1,z,.32,1,.32,Math.PI));
    }
    part(track,cube,ink,0,0,0,1.04,1.18,3.74);
    for(let k=-2;k<=2;k++){
      part(track,drum,steel,0,0,k*.87,1.16,1.1,1.16,0,0,Math.PI/2);
      part(track,drum,k%2?ink:trim,s*.56,0,k*.87,.68,.09,.68,0,0,Math.PI/2);
      part(track,drum,shade,s*.62,0,k*.87,.38,.09,.38,0,0,Math.PI/2);
    }
    for(let k=0;k<10;k++)part(track,cube,steel,0,-.56,k*.44-1.98,1.13,.15,.28);
    part(track,cube,paint,0,.71,0,1.17,.33,4.19);
    part(track,cube,trim,0,.68,2.14,1.17,.23,.26,.55);
    part(track,cube,cyan,0,.3,2.24,.8,.12,.16);
    const gun=joint(root,s*1.62,1.72,-1.29);
    guns.push(gun);
    part(gun,gem,shade,0,0,0,1.1,1.05,1.52);
    for(const [z,len,r,c] of [[1,2,.51,steel],[1.9,.23,.64,trim],[2.35,.75,.39,ink],[2.84,.39,.6,paint],[3.07,.08,.39,cyan]])
      part(gun,drum,c,0,0,z,r,len,r,Math.PI/2);
    const lid=joint(hull,s*.97,1.87,-.45);
    hatch.push(lid);
    part(lid,gem,paint,-s*.19,.19,0,.62,.82,1.72);
    part(lid,cube,trim,-s*.18,.45,0,.17,.1,1.22);
    // Cheek guards, eye sockets and a toothed muzzle.
    part(head,gem,paint,s*.67,.35,.22,.82,1.05,1.15);
    part(head,cube,ink,s*.8,.48,.66,.53,.37,.54,.14,s*.32,-s*.15);
    part(head,cube,cyan,s*.86,.52,.8,.5,.145,.37,.14,s*.32,-s*.18);
    part(head,gem,trim,s*.74,.78,.44,.92,.27,1,0,0,s*.32);
    if(!herb)for(let k=0;k<4;k++)part(head,spike,white,s*.57,-.19,.51+k*.36,.23,.39,.26,Math.PI);
    switch(id){
      case 0: // Tyrannosaurus jaw hinges and claws
        part(head,drum,trim,s*.88,.19,.11,.84,.27,.84,0,0,Math.PI/2);
        for(let i=0;i<3;i++)part(track,spike,white,.31*(i-1),0,2.46,.31,.96,.38,1.8);
        break;
      case 1: // Triceratops
        part(head,gem,paint,s*.81,1.02,-.56,2.87,3.32,.71,-.24,0,-s*.34);
        part(head,gem,trim,s*.86,1.09,-.29,2.12,2.61,.33,-.24,0,-s*.34);
        part(head,spike,white,s*.82,1.52,1.66,.69,3.2,.74,.97,0,-s*.11);
        break;
      case 4:
        for(let i=0;i<5;i++){
          part(track,gem,shade,0,1.18,i*.83-1.64,1.83,1.23,1.31);
          part(track,spike,trim,s*.77,1.53,i*.83-1.64,.64,1.42,.62,0,0,-s*1.08);
        }
        part(head,spike,white,s*.97,.66,0,.61,1.45,.63,-.7,0,-s*1.19);
        break;
      case 5: // Stegosaurus plates and tail spikes
        for(let i=0;i<6;i++){
          const h=1.6+1.49*Math.sin(Math.PI*i/5);
          part(crest,gem,i%2?gold:bright,s*1.02,1.47+h*.36,1.43-i*.88,.48,h,1.42,-.24,0,-s*.32);
        }
        for(let i=0;i<2;i++)part(tail,spike,white,s*.53,.48,-1.78-i*.58,.44,2,.49,-.53,0,-s*.86);
        break;
      case 6: // Twin Dilophosaurus crests and a folding mechanical fan
        part(head,gem,gold,s*.51,1.17,.32,.37,1.67,2.11);
        for(let i=-3;i<=3;i++){
          const a=i*.39;
          part(head,gem,i%2?bright:paint,s*1.68*Math.cos(a),.16+1.68*Math.sin(a),-.52,2.69,1.13,.36,0,0,s*a);
          part(head,gem,trim,s*2.73*Math.cos(a),.16+2.73*Math.sin(a),-.48,.51,.74,.38,0,0,s*a);
        }
        break;
    }
  }
  part(head,gem,paint,0,.42,.18,2.07,1.67,1.87);
  part(head,gem,bright,0,.22,1.12,1.52,.87,1.94);
  part(head,cube,shade,0,.04,1.26,1.37,.26,1.58);
  for(const s of [-1,1])part(head,gem,ink,s*.34,.36,1.91,.22,.16,.26);
  if(id===1)part(head,spike,white,0,.78,1.74,.64,1.76,.67,.59);
  if(herb)part(head,gem,trim,0,-.04,1.94,1.48,.61,.71);
  const jaw=joint(head,0,-.25,.04);
  part(jaw,gem,ink,0,-.09,.99,1.31,.43,2.06);
  part(jaw,cube,paint,0,-.21,1.08,1.29,.21,1.65);
  if(!herb)for(let i=-2;i<=2;i++)part(head,spike,white,i*.24,-.2,1.99,.22,.33,.22,Math.PI);
  const shadow=part(root,drum,0x687792,0,.015,0,4.74,.02,5.43);
  const move=(time,k,boarded,air)=>{
    shadow.visible=air===0;
    jets.forEach((jet,i)=>{
      jet.visible=air>0 && k<.72;
      const plume=(1-ease(k,.3,.72))*(1.7+.4*Math.sin(time*41+i)+1.5*Math.sin(Math.PI*air));
      jet.scale.y=plume*(i%2 ? .74 : 1);
      jet.position.y=-.6-jet.scale.y*.5;
    });
    const open=ease(time,.06,.6)*(1-ease(time,1.28,1.76));
    hatch.forEach((lid,i)=>lid.rotation.z=(i?1:-1)*(.23-1.72*open));
    jaw.rotation.x=.11+.48*Math.sin(Math.PI*ease(time,1.45,2.39))+.37*Math.sin(Math.PI*air);
    head.rotation.x=-.22*Math.sin(Math.PI*ease(time,1.36,2.55))+.19*k;
    tail.rotation.y=.22*Math.sin(time*4)*(1-k);
    tail.rotation.x=k*1.61;
    hull.scale.setScalar(1-.85*k);
    tail.scale.setScalar(1-.94*k);
    for(let i=0;i<2;i++){
      const s=i?1:-1, track=treads[i],gun=guns[i];
      track.position.set(s*(1.57+1.2*Math.sin(k*Math.PI)-.81*k),.64-k*1.66,-k*.6);
      track.rotation.x=k*Math.PI/2;
      track.scale.setScalar(1-.64*k);
      gun.rotation.x=-1.26*k-.33*boarded;
      gun.position.x=s*(1.62-.94*k);
      gun.scale.setScalar(1-.78*k);
    }
    const stow=ease(k,0,.86);
    neck.scale.setScalar(1-stow);
    crest.scale.y=1-stow;
    head.position.set(0,1.84-2.61*k+rise*(1-stow),1.43-.74*k+extension*(1-stow));
    head.scale.set(width,id===0?1.32:1,reach).multiplyScalar(1-.53*k);
    head.rotation.y=(1-stow)*.16*Math.sin(time*2+id);
    guns.forEach(g=>g.scale.multiplyScalar([1,.78,.74,.86,.51,.42,.56,.8][id]));
    root.scale.setScalar(1-k*(u.tool ? .48 : .28));
  };
  move.parts={root,head,jaw,treads,hull,tail,neck,guns,jets,shadow,hatch,crest};
  return move;
}
