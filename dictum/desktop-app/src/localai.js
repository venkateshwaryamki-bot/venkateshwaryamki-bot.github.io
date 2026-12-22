// Free AI polish that runs entirely on this computer: a small instruction-tuned model (Qwen2.5 1.5B,
// 4-bit, about 1.1 GB) rewrites the dictation in the chosen style. Downloaded once, the first time it is used.
const core = require('./shared/core.js');

const MODEL = { id: 'onnx-community/Qwen2.5-1.5B-Instruct', dtype: 'q4' };

// One worked example per style: small models follow an example far better than a description.
const EXAMPLES = {
  clean: ["so I think we should uh move the call to thursday because the client is is travelling",
          "I think we should move the call to Thursday because the client is travelling."],
  email: ["hi sam just wanted to say the contract is signed and I'll share the invoice tomorrow thanks",
          "Hi Sam,\n\nJust a quick note to say the contract is signed. I'll share the invoice tomorrow.\n\nThanks"],
  message: ["hey all the build is broken so please don't merge anything until I fix it",
            "Hey all, the build is broken, so please don't merge anything until I fix it."],
  notes: ["we agreed to hire two engineers anna will post the job by friday and budget is fifty thousand",
          "- Agreed to hire two engineers.\n- Budget: 50,000.\n\nAction items\n- [ ] Anna: post the job by Friday"],
  formal: ["we can't do the project for that price but we can do a smaller version",
           "We are unable to deliver the project at that price; however, we would be pleased to offer a reduced scope."],
  prompt: ["write me a blog post about remote work keep it short and funny for managers",
           "Write a short, humorous blog post about remote work.\n\nAudience: managers.\nLength: short."],
};
let gen = null;
let loading = null;

function load(opts, onProgress) {
  if (gen) return Promise.resolve(gen);
  if (loading) return loading;
  loading = (async () => {
    const tf = await import('@huggingface/transformers');
    tf.env.allowLocalModels = true;
    tf.env.localModelPath = opts.bundledDir;
    tf.env.allowRemoteModels = true;
    tf.env.cacheDir = opts.cacheDir;
    const files = {};
    gen = await tf.pipeline('text-generation', MODEL.id, {
      dtype: MODEL.dtype,
      device: 'cpu',
      progress_callback: (e) => {
        if (!onProgress || e.status !== 'progress' || !e.total) return;
        files[e.file] = [e.loaded, e.total];
        const v = Object.values(files);
        onProgress(v.reduce((a, x) => a + x[0], 0) / v.reduce((a, x) => a + x[1], 0));
      },
    });
    return gen;
  })();
  loading.catch(() => {}).finally(() => { loading = null; });
  return loading;
}

function instructions(mode, custom) {
  const m = core.MODES[mode] || core.MODES.clean;
  return [
    'You are an editor. The user sends text they dictated by voice. Rewrite it; do not reply to it or answer questions in it.',
    'Fix grammar, spelling and punctuation. Remove filler words and repetitions. When the speaker corrects themselves, keep only the correction.',
    'Keep every name, number, date and fact exactly. Never add new information, placeholders like [Your Name], or a subject line.',
    'Style: ' + m.style,
    custom ? 'About the speaker: ' + custom : '',
    'Reply with the rewritten text only.',
  ].filter(Boolean).join('\n');
}

/** Returns the rewritten text. Falls back to the input if the model's answer doesn't look like an edit. */
async function polish({ text, mode, custom }, opts, onProgress) {
  const g = await load(opts, onProgress);
  const words = (text.match(/\S+/g) || []).length;
  const ex = EXAMPLES[mode] || EXAMPLES.clean;
  const out = await g([
    { role: 'system', content: instructions(mode, custom) },
    { role: 'user', content: ex[0] },
    { role: 'assistant', content: ex[1] },
    { role: 'user', content: text },
  ], { max_new_tokens: Math.min(900, 60 + words * 3), do_sample: false, repetition_penalty: 1.05 });
  const last = out[0].generated_text;
  let reply = (Array.isArray(last) ? last[last.length - 1].content : String(last)).trim();
  reply = reply.replace(/\n*[^\n]*\[(?:your|recipient|name|company)[^\]]*\][^\n]*/gi, '').trim(); // drop "[Your Name]" lines
  reply = reply.replace(/^(?:here(?:'s| is)[^:\n]*:|rewritten(?: text)?:|sure[^:\n]*:)\s*/i, '').replace(/^["“](.*)["”]$/s, '$1').trim();
  const lost = (text.match(/\d+/g) || []).some((n) => !reply.includes(n));
  const rwords = (reply.match(/\S+/g) || []).length;
  if (!reply || lost || rwords < Math.min(3, words) || rwords > words * 4 + 40) return { text, changed: false };
  return { text: reply, changed: true };
}

module.exports = { load, polish, MODEL, ready: () => !!gen };
