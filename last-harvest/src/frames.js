// Usage: node frames.js preview <outdir>   -> one PNG per shot (mid-shot)
//        node frames.js video             -> JPEG stream of all frames to stdout
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const mode = process.argv[2];
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 540, height: 960 } });
  const errs = [];
  page.on('pageerror', e => errs.push(String(e)));
  page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await page.goto('file://' + path.join(__dirname, 'render.html'));
  await page.waitForFunction(() => window.READY === true, null, { timeout: 60000 }).catch(() => {});
  if (errs.length) { console.error(errs.join('\n')); }
  const TL = await page.evaluate(() => window.TIMELINE);
  const grab = async (t) => {
    const b64 = await page.evaluate((t) => { window.renderFrame(t); return document.getElementById('c').toDataURL('image/jpeg', 0.92).slice(23); }, t);
    return Buffer.from(b64, 'base64');
  };
  const fs = require('fs');
  if (mode === 'preview') {
    const out = process.argv[3]; fs.mkdirSync(out, { recursive: true });
    const only = process.argv[4] ? process.argv[4].split(',').map(Number) : null;
    for (const s of TL.shots) {
      if (only && !only.includes(s.id)) continue;
      const frac = process.argv[5] ? Number(process.argv[5]) : 0.6;
      fs.writeFileSync(path.join(out, `s${String(s.id).padStart(2, '0')}_${s.kind}${s.params.who ? '_' + s.params.who : ''}.jpg`), await grab(s.t0 + s.dur * frac));
    }
  } else {
    const n = Math.round(TL.total * TL.fps);
    for (let i = 0; i < n; i++) {
      const buf = await grab(i / TL.fps);
      if (!process.stdout.write(buf)) await new Promise(r => process.stdout.once('drain', r));
      if (i % 240 === 0) process.stderr.write(`frame ${i}/${n}\n`);
    }
  }
  if (errs.length) console.error('ERRORS:', errs.join('\n'));
  await browser.close();
})();
