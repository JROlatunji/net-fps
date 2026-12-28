const { buildSync } = require('esbuild');
const fs = require('node:fs'),
  cp = require('node:child_process'),
  { once } = require('node:events');
process.chdir(__dirname);
const src = buildSync({ entryPoints: ['stage.js'], bundle: true, minify: true, write: false })
  .outputFiles[0].text;
async function render() {
  if (process.argv.includes('--preview')) {
    fs.writeFileSync(
      'preview.html',
      `<!doctype html><meta charset="utf-8"><title>Royal Vows · Scene preview</title>
 <style>body{background:#0c0a1a;color:white;font:16px system-ui;margin:3vw auto;width:min(94vw,1152px)}canvas{display:block;width:100%}input{width:75%;vertical-align:middle}button{padding:8px;width:80px;margin-right:2%}</style>
 <h3>Royal Vows · Jamal the Groom</h3><main></main><button>Play</button><input type="range" aria-label="Frame" min="0" max="239" value="0"><output></output>
 <script>${src}</script><script>
 const bar=document.querySelector('input'),btn=document.querySelector('button'),out=document.querySelector('output')
 document.querySelector('main').append(draw(0,false))
 let playing=false,start
 function show(i){bar.value=i;draw(i/30,false);out.value=' '+(i/30).toFixed(2)+' s'}
 function tick(){if(playing){show(Math.floor((performance.now()-start)*.03)%240);requestAnimationFrame(tick)}}
 function pause(){playing=false;btn.textContent='Play'}
 btn.onclick=()=>{if(playing)return pause();playing=true;btn.textContent='Pause';start=performance.now()-bar.value*1000/30;tick()}
 bar.oninput=()=>{pause();show(+bar.value)}
 show(0)
 </script>`,
    );
    return;
  }
  const b = await require('playwright').chromium.launch({
    args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
  });
  try {
    const p = await b.newPage();
    await p.addScriptTag({ content: src });
    const emit = async (t) =>
      Buffer.from((await p.evaluate((t) => window.draw(t), t)).split(',')[1], 'base64');
    if (process.argv.includes('--check')) {
      for (const t of [0.7, 2.2, 5.8, 7.6]) fs.writeFileSync('frame-' + t + '.jpg', await emit(t));
      return;
    }
    cp.execFileSync('python3', ['sounds.py']);
    const enc = cp.spawn(
      'ffmpeg',
      [
        '-loglevel',
        'error',
        '-y',
        '-f',
        'image2pipe',
        '-framerate',
        '30',
        '-vcodec',
        'mjpeg',
        '-i',
        '-',
        '-i',
        'shots.wav',
        '-c:v',
        'libx264',
        '-threads',
        '2',
        '-pix_fmt',
        'yuv420p',
        '-preset',
        'veryfast',
        '-crf',
        '16',
        '-af',
        'volume=-3dB',
        '-c:a',
        'aac',
        '-b:a',
        '192k',
        '-movflags',
        '+faststart',
        'Royal-Vows-render.mp4',
      ],
      { stdio: ['pipe', 'inherit', 'inherit'] },
    );
    const done = once(enc, 'close');
    for (let i = 0; i < 240; i++) {
      if (!enc.stdin.write(await emit(i / 30))) await once(enc.stdin, 'drain');
    }
    enc.stdin.end();
    if ((await done)[0] !== 0) throw Error('FFmpeg failed');
  } finally {
    await b.close();
  }
}
render().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
