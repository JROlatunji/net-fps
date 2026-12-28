const fs = require('fs');
process.chdir(__dirname);
const src = require('esbuild').buildSync({
  entryPoints: ['lab.js'],
  bundle: true,
  minify: true,
  write: false,
  legalComments: 'inline',
}).outputFiles[0].text;
const portraits = fs
  .readdirSync('../stills')
  .filter((x) => x.endsWith('.jpg'))
  .sort()
  .map((x) => 'data:image/jpeg;base64,' + fs.readFileSync('../stills/' + x).toString('base64'));
fs.writeFileSync(
  'Wedding-Arsenal.html',
  fs
    .readFileSync('layout.html', 'utf8')
    .replace('/* code */', () => '/*'+fs.readFileSync('../../../node_modules/three/LICENSE','utf8')+'*/const portraits=' + JSON.stringify(portraits) + ';' + src),
);
