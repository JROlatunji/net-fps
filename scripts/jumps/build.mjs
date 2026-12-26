// The page of level 3's jumps, for the Groom to look round: node scripts/jumps/build.mjs <folder>
import { buildSync } from 'esbuild';
import { copyFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const out = process.argv[2];
buildSync({ entryPoints: [join(here, 'lib.js')], bundle: true, format: 'iife', globalName: 'THREE', minify: true, legalComments: 'inline', outfile: join(out, 'three.js') });
buildSync({ entryPoints: [join(here, 'model-page.js')], bundle: true, format: 'iife', outfile: join(out, 'model.js') });
for (const f of ['index.html', 'log.js', 'page.js']) copyFileSync(join(here, f), join(out, f));
