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

export function footfalls() {
  let ctx,buffer;
  function unlock() {
    if (!window.AudioContext) return;
    ctx??=new AudioContext();
    ctx.resume().catch(()=>{});
    if (buffer) return;
    const samples=thud(ctx.sampleRate);
    buffer=ctx.createBuffer(1,samples.length,ctx.sampleRate);
    buffer.copyToChannel(samples,0);
  }
  addEventListener('pointerdown',unlock,{once:true});
  addEventListener('keydown',unlock,{once:true});
  return (power,foot)=>{
    if (ctx?.state!=='running' || !buffer) return;
    const src=ctx.createBufferSource();
    src.buffer=buffer;
    src.playbackRate.value=foot ? .94 : 1;
    const gain=ctx.createGain();
    gain.gain.value=.67*power;
    src.connect(gain).connect(ctx.destination);
    src.start();
  };
}
