// From this directory, node render.cjs [01 ... 14] or node render.cjs --check
const { chromium } = require('playwright'),
  fs = require('node:fs'),
  cp = require('node:child_process'),
  path = require('node:path'),
  { once } = require('node:events');
const sets = require('./sets.json'),
  repo = path.resolve(__dirname, '../..');
const args = process.argv.slice(2),
  check = args.includes('--check'),
  ids = args.map(Number).filter(Boolean);
const dest = check ? '/tmp/party-check' : path.join(__dirname, 'clips');
fs.mkdirSync(dest, { recursive: true });
async function main() {
  const b = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] });
  const src = require('esbuild').buildSync({
    entryPoints: [path.join(__dirname, 'src/transform.js')],
    bundle: true,
    minify: true,
    write: false,
  }).outputFiles[0].text;
  try {
    for (const id of ids.length ? ids : sets.map((_, i) => i + 1)) {
      const p = await b.newPage(),
        slug = String(id).padStart(2, '0') + '-' + sets[id - 1][0];
      p.on('console', (m) => {
        if (m.type() === 'error') console.error(m.text().slice(0, 400));
      });
      await p.route('**/*', (route) => {
        let file = new URL(route.request().url()).pathname.slice(1);
        if (!file) return route.fulfill({ contentType: 'text/html', body: '<body></body>' });
        if (!/^(models\/roster|images\/suits)\/[A-Za-z]+\.(png|glb)$/.test(file)) return route.abort();
        return route.fulfill({ path: path.join(repo, file) });
      });
      await p.goto('http://local.test/');
      await p.evaluate((n) => (window.number = n), id);
      await p.addScriptTag({ content: src });
      await p.evaluate(() => window.ready);
      const frame = async (t) => Buffer.from((await p.evaluate((x) => window.draw(x), t)).split(',')[1], 'base64');
      if (check) {
        for (let t of [0, 4.65, 7.86]) fs.writeFileSync(path.join(dest, slug + '-' + t + '.jpg'), await frame(t));
      } else {
        let enc = cp.spawn(
          'ffmpeg',
          [
            '-loglevel',
            'error',
            '-y',
            '-f',
            'image2pipe',
            '-framerate',
            '24',
            '-vcodec',
            'mjpeg',
            '-i',
            '-',
            '-c:v',
            'libx264',
            '-threads',
            '2',
            '-pix_fmt',
            'yuv420p',
            '-preset',
            'veryfast',
            '-crf',
            '20',
            '-movflags',
            '+faststart',
            path.join(dest, slug + '.mp4'),
          ],
          { stdio: ['pipe', 'inherit', 'inherit'] },
        );
        let exit = once(enc, 'exit');
        for (let i = 0; i < 144; i++) {
          if (!enc.stdin.write(await frame((8 * i) / 144))) await once(enc.stdin, 'drain');
        }
        enc.stdin.end();
        if ((await exit)[0]) throw Error(slug);
      }
      await p.close();
      console.log(slug);
    }
  } finally {
    await b.close();
  }
}
main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
