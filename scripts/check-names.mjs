// Constants used in a file of js/ that it neither makes nor imports. The build lets them through, and then the page throws
// (it nearly went out like that twice: Dec 25). Capitals only, which is what they've all been. node scripts/check-names.mjs
import { readFileSync, readdirSync } from 'node:fs';

const KNOWN = new Set(['JSON', 'URL', 'THREE']);
let bad = 0;
for (const f of readdirSync(new URL('../js/', import.meta.url)).filter((n) => n.endsWith('.js'))) {
  const src = readFileSync(new URL('../js/' + f, import.meta.url), 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '')
    .replace(/'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"/g, "''")
    .replace(/\s\/\/ .*$/gm, '');
  // (inside a template, only what's in ${ })
  const code = src.replace(/`(?:\\.|[^`\\])*`/g, (t) => (t.match(/\$\{[^}]*\}/g) ?? []).join(' '));
  const made = new Set();
  for (const m of code.matchAll(/\bimport\s*\{([^}]*)\}|\b(?:const|let|var|function|class)\s+([A-Za-z_$][\w$]*)|\b(?:const|let|var)\s*[[{]([^=]*?)[\]}]\s*(?:=|of)/g)) for (const n of (m[1] ?? m[2] ?? m[3]).split(/[,\s:[\]{}]+/)) made.add(n);
  for (const m of code.matchAll(/,\s*([A-Z][A-Z0-9_]+)\s*=(?!=)/g)) made.add(m[1]);
  for (const m of code.matchAll(/\(([^()]*)\)\s*(?:=>|\{)/g)) for (const n of m[1].split(/[^\w$]+/)) made.add(n);
  for (const m of code.matchAll(/(?<![.\w$])([A-Z][A-Z0-9_]{2,})\b(?!\s*:)/g)) {
    if (made.has(m[1]) || KNOWN.has(m[1])) continue;
    made.add(m[1]);
    bad++;
    console.log(`js/${f}: ${m[1]} isn't defined`);
  }
}
if (bad) process.exit(1);
console.log('ok  every name is somebody’s');
