// Local speech-to-text with Whisper (ONNX, runs on the CPU). Nothing you say leaves the computer.
const path = require('path');
const { MODELS } = require('./models.js');

let tf = null;          // the transformers module, loaded on first use
let asr = null;         // current pipeline
let current = null;     // key of the loaded model
let loading = null;     // promise while a model loads

async function lib(opts) {
  if (!tf) tf = await import('@huggingface/transformers');
  const { env } = tf;
  env.allowLocalModels = true;
  env.localModelPath = opts.bundledDir;
  env.allowRemoteModels = opts.allowDownload !== false;
  env.cacheDir = opts.cacheDir;
  return tf;
}

/** Load (or switch to) a model. onProgress(fraction 0..1 | null). */
function load(key, opts, onProgress) {
  if (current === key && asr) return Promise.resolve();
  if (loading && loading.key === key) return loading.p;
  const m = MODELS[key] || MODELS.base;
  const p = (async () => {
    const { pipeline } = await lib(opts);
    const files = {};
    const next = await pipeline('automatic-speech-recognition', m.id, {
      dtype: m.dtype,
      device: 'cpu',
      progress_callback: (e) => {
        if (!onProgress || e.status !== 'progress' || !e.total) return;
        files[e.file] = [e.loaded, e.total];
        const v = Object.values(files);
        onProgress(v.reduce((a, x) => a + x[0], 0) / v.reduce((a, x) => a + x[1], 0));
      },
    });
    const old = asr;
    asr = next; current = key;
    if (old && old.dispose) old.dispose().catch(() => {});
    await asr(new Float32Array(16000), { language: 'en', task: 'transcribe' }); // warm-up
  })();
  loading = { key, p };
  p.finally(() => { if (loading && loading.p === p) loading = null; });
  return p;
}

// Whisper sometimes "hears" these in silence or noise.
const NOISE_TAGS = /\[[^\]]*\]|\((?:music|applause|silence|inaudible|blank[ _]audio|noise|laughs?)[^)]*\)|♪+/gi;
const PHANTOMS = /^(?:thank you\.?|thanks for watching[.!]?|you|bye\.?|\.+)$/i;

function rms(samples) {
  let s = 0;
  for (let i = 0; i < samples.length; i++) s += samples[i] * samples[i];
  return Math.sqrt(s / Math.max(1, samples.length));
}

/** samples: Float32Array of mono audio at 16 kHz. Returns '' when nothing was said. */
async function transcribe(samples, language) {
  if (!asr) throw new Error('The speech model is still loading.');
  if (samples.length < 16000 * 0.3 || rms(samples) < 0.003) return '';
  const long = samples.length > 16000 * 29;
  const out = await asr(samples, {
    task: 'transcribe',
    ...(language ? { language } : {}),
    ...(long ? { chunk_length_s: 30, stride_length_s: 5 } : {}),
  });
  const text = (Array.isArray(out) ? out.map((o) => o.text).join(' ') : out.text).replace(NOISE_TAGS, ' ').replace(/\s+/g, ' ').trim();
  if (PHANTOMS.test(text) && samples.length < 16000 * 2.5 && rms(samples) < 0.01) return '';
  return text;
}

module.exports = { load, transcribe, rms, loaded: () => current, MODELS, defaultDirs: (resources, userData, dev) => ({
  bundledDir: dev ? path.join(__dirname, '..', 'models') : path.join(resources, 'models'),
  cacheDir: path.join(userData, 'models'),
}) };
