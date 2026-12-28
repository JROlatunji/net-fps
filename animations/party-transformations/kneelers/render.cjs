const { chromium } = require('playwright');
const { buildSync } = require('esbuild');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const fs = require('node:fs');
process.chdir(__dirname);
const clips = {
  Feral: ['feral', 0, 210],
  Swarm: ['feral', 1, 270],
  'Double-swipe': ['attacks', 0, 90],
  'Leaping-slam': ['attacks', 1, 90],
  Frenzy: ['attacks', 2, 90],
  Overrun: ['overrun', 0, 240],
  'Pack-attack': ['pack', 1, 135],
  Recoil: ['recoil', 0, 195],
};
async function run() {
  const name = process.argv[2],
    check = name === '--check';
  if (!check && !Object.hasOwn(clips, name))
    throw Error('Choose --check or ' + Object.keys(clips).join(', '));
  fs.mkdirSync('renders', { recursive: true });
  const browser = await chromium.launch({
    args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
  });
  try {
    for (const key of check ? Object.keys(clips) : [name]) {
      const [source, mode, count] = clips[key];
      const page = await browser.newPage();
      const content = buildSync({
        entryPoints: [source + '.js'],
        bundle: true,
        minify: true,
        write: false,
      }).outputFiles[0].text;
      await page.addScriptTag({ content });
      async function frame(i) {
        const url = await page.evaluate(([i, m]) => window.draw(i / 30, m), [i, mode]);
        return Buffer.from(url.split(',')[1], 'base64');
      }
      if (check) fs.writeFileSync('renders/' + key + '.jpg', await frame(Math.floor(count * 0.61)));
      else {
        const enc = spawn(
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
            '-c:v',
            'libx264',
            '-pix_fmt',
            'yuv420p',
            '-preset',
            'veryfast',
            '-crf',
            '16',
            '-movflags',
            '+faststart',
            'renders/' + key + '.mp4',
          ],
          { stdio: ['pipe', 'inherit', 'inherit'] },
        );
        const done = once(enc, 'close');
        try {
          for (let i = 0; i < count; i++)
            if (!enc.stdin.write(await frame(i))) await once(enc.stdin, 'drain');
        } finally {
          enc.stdin.end();
        }
        if ((await done)[0] !== 0) throw Error('FFmpeg failed');
      }
      await page.close();
      console.log(key);
    }
  } finally {
    await browser.close();
  }
}
run().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
