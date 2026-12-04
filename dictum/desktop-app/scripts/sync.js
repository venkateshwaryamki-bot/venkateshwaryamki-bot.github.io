// Copies the shared Dictum pieces (text cleanup, fonts, icon) from the web app into the desktop app,
// and renders the app and tray icons. Runs before `npm start` and `npm run dist`.
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const root = path.join(__dirname, '..');
const web = path.join(root, '..');
const shared = path.join(root, 'src', 'shared');
fs.mkdirSync(path.join(shared, 'fonts'), { recursive: true });
fs.mkdirSync(path.join(root, 'build'), { recursive: true });

fs.copyFileSync(path.join(web, 'core.js'), path.join(shared, 'core.js'));
for (const f of fs.readdirSync(path.join(web, 'fonts'))) {
  if (f.endsWith('.woff2')) fs.copyFileSync(path.join(web, 'fonts', f), path.join(shared, 'fonts', f));
}

const mic = (color, dot) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect x="11" y="3" width="10" height="17" rx="5" fill="${color}"/>
  <path d="M6.5 15a9.5 9.5 0 0 0 19 0" fill="none" stroke="${color}" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M16 25v4" stroke="${color}" stroke-width="2.6" stroke-linecap="round"/>
  ${dot ? `<circle cx="26" cy="6" r="5.5" fill="${dot}"/>` : ''}</svg>`;

(async () => {
  const svg = fs.readFileSync(path.join(web, 'icon.svg'));
  await sharp(svg, { density: 300 }).resize(1024, 1024).png().toFile(path.join(root, 'build', 'icon.png'));
  await sharp(svg, { density: 200 }).resize(256, 256).png().toFile(path.join(shared, 'icon.png'));
  const out = [
    ['trayTemplate', mic('#000000')], ['trayRecTemplate', mic('#000000', '#000000')],
    ['tray', mic('#e8ecf2')], ['trayRec', mic('#e8ecf2', '#ff4d6d')],
  ];
  for (const [name, s] of out) {
    await sharp(Buffer.from(s), { density: 300 }).resize(16, 16).png().toFile(path.join(shared, name + '.png'));
    await sharp(Buffer.from(s), { density: 300 }).resize(32, 32).png().toFile(path.join(shared, name + '@2x.png'));
  }
  console.log('synced shared files and icons');
})().catch((e) => { console.error(e); process.exit(1); });
