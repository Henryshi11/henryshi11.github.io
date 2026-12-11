// Bundles src/main.ts into a single classic (non-module) script so the wallpaper
// also works when opened through file:// (Lively / Wallpaper Engine load local HTML that way).
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const esbuild = require('esbuild');

const dev = process.argv.includes('--dev');
const out = path.join(here, dev ? 'dist' : 'release/LotusPond');
fs.mkdirSync(out, { recursive: true });
if (dev) fs.copyFileSync(path.join(here, 'release/LotusPond/preview.jpg'), path.join(out, 'preview.jpg'));

await esbuild.build({
  entryPoints: [path.join(here, 'src/main.ts')],
  bundle: true,
  format: 'iife',
  target: ['chrome100'],
  minify: !dev,
  sourcemap: dev,
  legalComments: 'none',
  outfile: path.join(out, 'app.js'),
  define: { 'process.env.NODE_ENV': '"production"' },
  logLevel: 'info',
});
fs.copyFileSync(path.join(here, 'src/index.html'), path.join(out, 'index.html'));
for (const f of ['LivelyInfo.json','LivelyProperties.json','project.json']) {
  fs.copyFileSync(path.join(here, 'pack', f), path.join(out, f));
}
console.log('built ->', out);
