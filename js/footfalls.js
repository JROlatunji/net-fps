import { DefaultLoadingManager } from 'three';

// One short metal impact with a longer low rumble. Generate the sample
// once on the first player gesture, then scale it by the solver impulse.
export function thud(rate) {
  const pcm=new Float32Array(Math.floor(rate*1.25));
  let rumble=0, seed=71;
  for (let i=0;i<pcm.length;i++) {
    const t=i/rate;
    seed=(Math.imul(1664525,seed)+1013904223)>>>0;
    const noise=seed/2147483648-1;
    rumble+=(noise-rumble)*(1-Math.exp(-850/rate));
    const body=Math.sin(2*Math.PI*(39*t+3.4*(1-Math.exp(-18*t))));
    const clang=Math.sin(2*Math.PI*157*t)+.47*Math.sin(2*Math.PI*343*t);
    pcm[i]=Math.min(1,t*480)*(.48*body*Math.exp(-6*t)+.14*clang*Math.exp(-13*t)
      +.16*noise*Math.exp(-37*t)+1.4*rumble*Math.exp(-4*t));
  }
  return pcm;
}

// Filtered air rushes and short mechanical latches, timed to the pose.
export const cues=[
  [.16,1.22,.76,true],[.73,1.35,.57,false],[1.33,.78,.84,true],
  [2.44,1.6,.45,false],[2.93,1.82,.46,false],[3.46,1.18,.79,false],
  [3.76,.52,.82,true],[6.47,1.28,.55,true],[7.36,1.35,.92,false],[8.21,1.1,.95,false],
  [9.06,.94,1,false],[9.91,1.43,.94,false],[10.02,.82,.72,true],[11.04,.61,1,false]
];
export function rush(rate) {
  const samples=new Float32Array(rate*1.4|0);
  let seed=23,low=0,high=0;
  for (let i=0;i<samples.length;i++) {
    const k=i/samples.length;
    seed=(Math.imul(1664525,seed)+1013904223)>>>0;
    const n=seed/2147483648-1;
    low+=(n-low)*(1-Math.exp(-(450+14000*k*k)/rate));
    high+=(n-high)*(1-Math.exp(-380/rate));
    samples[i]=(.47*low+.79*high)*Math.sin(Math.PI*k)**2;
  }
  return samples;
}
export function footfalls() {
  let ctx,buffer,wind,score,playing;
  const music=fetch(DefaultLoadingManager.resolveURL('audio/fanfare.mp3'))
    .then(r=>r.arrayBuffer()).catch(()=>null);
  let effectsLevel=1, musicLevel=1;
  function unlock() {
    if (!window.AudioContext) return;
    ctx??=new AudioContext();
    ctx.resume().catch(()=>{});
    if (buffer) return;
    music.then(async bytes=>{
      if (bytes) score=await ctx.decodeAudioData(bytes);
    }).catch(()=>{}); // Mechanical cues still work without music.
    const samples=thud(ctx.sampleRate);
    buffer=ctx.createBuffer(1,samples.length,ctx.sampleRate);
    buffer.copyToChannel(samples,0);
    const air=rush(ctx.sampleRate);
    wind=ctx.createBuffer(1,air.length,ctx.sampleRate);
    wind.copyToChannel(air,0);
  }
  addEventListener('pointerdown',unlock,{once:true});
  addEventListener('keydown',unlock,{once:true});
  function play(power,speed,air=false) {
    if (ctx?.state!=='running' || !buffer) return;
    const src=ctx.createBufferSource();
    src.buffer=air ? wind : buffer;
    src.playbackRate.value=speed;
    const gain=ctx.createGain();
    gain.gain.value=.67*power*effectsLevel;
    src.connect(gain).connect(ctx.destination);
    src.start();
  }
  return {
    unlock(effects,music){
      effectsLevel=effects;
      musicLevel=music;
      unlock();
    },
    close(){
      removeEventListener("pointerdown",unlock);
      removeEventListener("keydown",unlock);
      ctx?.close();
    },
    air:(power,speed)=>play(power,speed,true),
    step:(power,foot)=>play(power,foot ? .94 : 1),
    link:(from,to)=>{
      if (playing && (to===0 || to<from)) {
        playing.stop();
        playing=null;
      }
      if (!playing && score && ctx.state==='running' && to>0 && to<score.duration) {
        playing=ctx.createBufferSource();
        playing.buffer=score;
        const gain=ctx.createGain();
        gain.gain.value=.57*musicLevel;
        playing.connect(gain).connect(ctx.destination);
        playing.start(0,to);
      }
      for (const [at,speed,power,air] of cues)
        if (from<at && to>=at && to-at<.28) play(power,speed,air);
    }
  };
}
