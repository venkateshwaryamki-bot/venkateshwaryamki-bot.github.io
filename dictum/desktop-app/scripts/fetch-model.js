// Downloads the Whisper speech model that ships inside the installers (so Dictum works offline from the first run).
// Usage: node scripts/fetch-model.js [base|small]
const fs = require('fs');
const path = require('path');
const { MODELS } = require('../src/models.js');

const key = process.argv[2] || 'base';
const m = MODELS[key];
if (!m) { console.error('unknown model', key); process.exit(1); }
const dest = path.join(__dirname, '..', 'models', m.id);
const HF = 'https://huggingface.co';

async function get(url) {
  for (let i = 0; i < 4; i++) {
    try {
      const r = await fetch(url);
      if (!r.ok) throw new Error(r.status + ' ' + url);
      return r;
    } catch (e) {
      if (i === 3) throw e;
      await new Promise((res) => setTimeout(res, 2000 * (i + 1)));
    }
  }
}

(async () => {
  const info = await (await get(`${HF}/api/models/${m.id}`)).json();
  const names = info.siblings.map((s) => s.rfilename);
  const wanted = names.filter((n) => !n.includes('/') && n.endsWith('.json'));
  for (const file of Object.values(m.files)) {
    const hits = names.filter((n) => n === 'onnx/' + file || n.startsWith('onnx/' + file + '_data'));
    if (!hits.length) throw new Error('model file missing upstream: ' + file);
    wanted.push(...hits);
  }
  for (const n of wanted) {
    const to = path.join(dest, n);
    if (fs.existsSync(to) && fs.statSync(to).size > 0) continue;
    fs.mkdirSync(path.dirname(to), { recursive: true });
    const r = await get(`${HF}/${m.id}/resolve/main/${n}`);
    fs.writeFileSync(to, Buffer.from(await r.arrayBuffer()));
    console.log('got', n, (fs.statSync(to).size / 1e6).toFixed(1) + ' MB');
  }
})().catch((e) => { console.error(e); process.exit(1); });
