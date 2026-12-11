import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const JSZip = createRequire(import.meta.url)('jszip');
const root = fileURLToPath(new URL('../', import.meta.url));
const folder = 'release/LotusPond';
const wallpaper = new JSZip();
const source = new JSZip();
const wallFiles = ['app.js', 'index.html', 'LivelyInfo.json', 'LivelyProperties.json',
  'project.json', 'preview.jpg', 'thumbnail.jpg', 'README.txt'];

function read(rel) { return fs.readFileSync(path.join(root, rel)); }
function copyTree(rel) {
  for (const e of fs.readdirSync(path.join(root, rel), {withFileTypes:true})) {
    const p = rel + '/' + e.name;
    if (e.isDirectory() && e.name !== '__pycache__') copyTree(p);
    else if (e.isFile() && !e.name.endsWith('.map')) source.file('lotus-pond/' + p, read(p));
  }
}

for (const name of ['LivelyInfo.json', 'LivelyProperties.json', 'project.json']) {
  fs.copyFileSync(path.join(root, 'pack', name), path.join(root, folder, name));
}
for (const name of ['index.html','README.md']) {
  const src = name === 'index.html' ? 'src/index.html' : name;
  fs.copyFileSync(path.join(root, src), path.join(root, folder, name));
}
for (const f of wallFiles) wallpaper.file(f, read(folder + '/' + f));
const options = {type:'nodebuffer', compression:'DEFLATE', compressionOptions:{level:7}};
fs.writeFileSync(path.join(root, 'livingpond-wallpaper.zip'), await wallpaper.generateAsync(options));
for (const dir of ['launcher','pack','release','src','tools']) copyTree(dir);
for (const f of ['README.md','.gitignore','index.html','shore.css','shore.js','build.mjs','package.json','tsconfig.json','livingpond-wallpaper.zip']) {
  source.file('lotus-pond/'+f,read(f));
}
fs.writeFileSync(path.join(root, 'lotus-pond-github-repo.zip'), await source.generateAsync(options));
console.log('Packaged LivingPond web, source and wallpaper files.');
