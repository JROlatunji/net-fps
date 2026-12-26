import * as THREE from 'three';
import { Ps1 } from '../../../js/ps1.js';
import * as C from './creatures.js';
import { scenes } from './scenes.js';
window.shoot=async(name,opt={})=>{
  C.reseed(opt.seed??11);
  const [w,h,k]=scenes[name].size;
  const canvas=document.createElement('canvas');canvas.width=w*k;canvas.height=h*k;
  const r=new THREE.WebGLRenderer({canvas,preserveDrawingBuffer:true,antialias:false});r.setSize(w*k,h*k,false);
  const ps1=new Ps1(r);ps1.target.setSize(w,h);ps1.res.value.set(w,h);
  C.init(ps1);
  const scene=new THREE.Scene();const cam=new THREE.PerspectiveCamera(50,w/h,.05,4000);
  const labels=await scenes[name].build(scene,cam,ps1);
  cam.updateMatrixWorld();scene.updateMatrixWorld(true);
  ps1.begin();r.clear();r.render(scene,cam);ps1.end();
  const out=document.createElement('canvas');out.width=w*k;out.height=h*k;const c=out.getContext('2d');c.drawImage(canvas,0,0);
  if(labels?.length){const t=document.createElement('canvas');t.width=w;t.height=h;const q=t.getContext('2d',{willReadFrequently:true});
    const col=[];for(const L of labels){q.clearRect(0,0,w,h);q.font=`${L.bold===false?'':'bold '}${L.px??9}px "DejaVu Sans Mono"`;q.textAlign=L.align??'center';q.textBaseline='alphabetic';q.fillStyle='#fff';
      let x=L.x,y=L.y;if(L.at){const p=L.at.clone().project(cam);x=(p.x+1)/2*w;y=(1-p.y)/2*h+(L.dy??0)}
      q.fillText(L.text,Math.round(x),Math.round(y));const d=q.getImageData(0,0,w,h).data;
      for(const pass of [0,1])for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(d[(j*w+i)*4+3]>110){if(pass){c.fillStyle=L.color??'#f3eee6';c.fillRect(i*k,j*k,k,k)}else{c.fillStyle='#05060a';c.fillRect((i-1)*k,(j-1)*k,3*k,3*k)}}}}
  return out.toDataURL('image/png');
};
