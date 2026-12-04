// The floating pill: shows that Dictum is listening, and records the microphone at 16 kHz for Whisper.
(() => {
  const pill = document.getElementById('pill');
  const canvas = document.getElementById('wave');
  const g = canvas.getContext('2d');
  const tag = document.getElementById('tag');
  const msgIcon = document.getElementById('msgIcon');
  const msgText = document.getElementById('msgText');
  const ICONS = {
    done: '<svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    error: '<svg viewBox="0 0 24 24"><path d="M12 8v5M12 16.5v.01"/><circle cx="12" cy="12" r="9"/></svg>',
    info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5v.01"/></svg>',
    spin: '<span class="spin"></span>',
  };

  // ---------- microphone capture ----------
  let stream = null, ctx = null, proc = null, chunks = [], starting = null, level = 0;
  const levels = new Array(28).fill(0);

  async function startCapture() {
    chunks = [];
    stream = await navigator.mediaDevices.getUserMedia({
      audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true },
    });
    ctx = new AudioContext({ sampleRate: 16000 });
    const src = ctx.createMediaStreamSource(stream);
    proc = ctx.createScriptProcessor(1024, 1, 1);
    proc.onaudioprocess = (e) => {
      const d = e.inputBuffer.getChannelData(0);
      chunks.push(new Float32Array(d));
      let s = 0;
      for (let i = 0; i < d.length; i++) s += d[i] * d[i];
      level = Math.min(1, Math.sqrt(s / d.length) * 9);
    };
    src.connect(proc);
    proc.connect(ctx.destination); // outputs silence; needed for the processor to run
  }

  async function stopCapture() {
    try { await starting; } catch {}
    if (proc) proc.disconnect();
    if (stream) stream.getTracks().forEach((t) => t.stop());
    if (ctx) await ctx.close().catch(() => {});
    proc = null; stream = null; ctx = null; level = 0;
    const n = chunks.reduce((a, c) => a + c.length, 0);
    const out = new Float32Array(n);
    let o = 0;
    for (const c of chunks) { out.set(c, o); o += c.length; }
    chunks = [];
    return out;
  }

  dictum.on('rec:start', () => {
    starting = startCapture().catch((e) => { dictum.send('rec:error', (e && (e.name + ': ' + e.message)) || 'unknown'); throw e; });
  });
  dictum.on('rec:stop', async () => { dictum.send('rec:data', await stopCapture()); });
  dictum.on('rec:cancel', () => { stopCapture(); });

  // ---------- pill UI ----------
  let visible = false, mode = 'listening';
  function draw() {
    if (!visible) return;
    levels.push(mode === 'listening' ? level : 0); levels.shift();
    const w = canvas.width, h = canvas.height, n = levels.length, bw = w / n;
    g.clearRect(0, 0, w, h);
    const grad = g.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, '#7af3d0'); grad.addColorStop(1, '#5cc4ff');
    g.fillStyle = grad;
    for (let i = 0; i < n; i++) {
      const v = Math.max(0.08, levels[i]);
      const bh = Math.max(4, v * h * 0.95);
      const x = i * bw + bw * 0.22, y = (h - bh) / 2, r = Math.min(bw * 0.28, bh / 2);
      g.globalAlpha = 0.35 + 0.65 * (i / n);
      g.beginPath(); g.roundRect(x, y, bw * 0.56, bh, r); g.fill();
    }
    g.globalAlpha = 1;
    requestAnimationFrame(draw);
  }

  dictum.on('pill:show', (p) => {
    mode = p.state;
    const message = p.state !== 'listening';
    pill.classList.toggle('msgmode', message);
    pill.classList.toggle('polish', !!p.polish);
    pill.dataset.kind = p.state;
    if (message) {
      const spin = p.state === 'transcribing' || p.state === 'polishing' || p.state === 'wait';
      msgIcon.innerHTML = spin ? ICONS.spin : (ICONS[p.state] || ICONS.info);
      msgText.textContent = p.state === 'transcribing' ? 'Transcribing…' : p.state === 'polishing' ? 'Polishing · ' + p.text : p.text || '';
    } else {
      tag.textContent = p.polish ? '✦ ' + p.mode : p.handsfree ? 'Hands-free' : '';
      tag.style.display = tag.textContent ? '' : 'none';
    }
    document.getElementById('cancel').style.display = message ? 'none' : '';
    document.getElementById('finish').style.display = message ? 'none' : '';
    if (!visible) { visible = true; requestAnimationFrame(draw); }
    requestAnimationFrame(() => pill.classList.add('on'));
  });
  dictum.on('pill:hide', () => { pill.classList.remove('on'); setTimeout(() => { visible = false; }, 200); });

  document.getElementById('cancel').addEventListener('click', () => dictum.send('pill:action', 'cancel'));
  document.getElementById('finish').addEventListener('click', () => dictum.send('pill:action', 'finish'));
})();
