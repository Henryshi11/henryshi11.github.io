// Bundles src/main.ts into a single classic (non-module) script so the wallpaper
// also works when opened through file:// (Lively / Wallpaper Engine load local HTML that way).
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
let esbuild;
try { esbuild = require('esbuild'); }
catch { esbuild = require('/opt/npm-tools/node_modules/esbuild'); }

const dev = process.argv.includes('--dev');
const out = path.join(here, 'dist');
fs.mkdirSync(out, { recursive: true });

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
console.log('built ->', out);
