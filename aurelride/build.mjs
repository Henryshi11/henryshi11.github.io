/* Run with Node.js, no dependencies. Preserve whitespace in shader literals. */
import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
import {Script} from 'node:vm';
const files = [
  'art','stonefinish','skyline','city-vista','dragon','far-water','cascade-vista',
  'world','trails','path-surface','weather','water','orchard','valley','bank-trees',
  'wildfields','terrain-detail','meadow-tufts','land','whitebridge','atelier','rider',
  'vistas','mill','map','sound','meadow-life','outfitter','chimes','postcard','game'
];
const url = file=>new URL(file,import.meta.url);
const read = file=>readFileSync(url('src/'+file),'utf8').replace(/\r\n/g,'\n').trim();
const scripts = readdirSync(url('src/')).filter(f=>f.endsWith('.js'));
if (files.length!==scripts.length || scripts.some(name=>!files.includes(name.slice(0,-3))))throw Error('Update script order in build.mjs');
const header='/*! AurelRide — Copyright (c) 2026 Henry Shi · MIT License */\n';
const js=header+files.map(f=>read(f+'.js')).join('\n;\n')+'\n';
new Script(js);
writeFileSync(url('aurelride.min.js'),js);
writeFileSync(url('style.min.css'),read('style.css').replace(/^\s+/gm,'')+'\n');

