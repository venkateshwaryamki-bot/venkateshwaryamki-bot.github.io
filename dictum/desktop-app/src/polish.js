// Optional AI polish with Claude, using the person's own API key (stored on this computer only).
const core = require('./shared/core.js');

let client = null;
let clientKey = null;

function getClient(apiKey) {
  if (!client || clientKey !== apiKey) {
    const mod = require('@anthropic-ai/sdk');
    const Anthropic = mod.Anthropic || mod.default || mod;
    client = new Anthropic({ apiKey, maxRetries: 2, timeout: 60000 });
    clientKey = apiKey;
  }
  return client;
}

async function polish({ text, mode, apiKey, model, custom, dictionary }) {
  const c = getClient(apiKey);
  model = model || 'claude-opus-5-5';
  const params = {
    model,
    max_tokens: 16000,
    output_config: { effort: 'low' }, // editing, not deep reasoning: keep it fast
    system: core.systemPrompt(mode, custom, dictionary),
    messages: [{ role: 'user', content: '<transcript>\n' + text + '\n</transcript>' }],
  };
  const res = model === 'claude-opus-5-5'
    ? await c.beta.messages.create({ ...params, betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' })
    : await c.messages.create(params);
  if (res.stop_reason === 'refusal') throw new Error('Claude declined to rewrite this. Your words were inserted as spoken.');
  const out = res.content.filter((b) => b.type === 'text').map((b) => b.text).join('').trim();
  if (!out) throw new Error('Claude returned an empty result.');
  return out;
}

function describeError(err) {
  const status = err && err.status;
  if (status === 401) return 'Your Claude API key was rejected. Check it in Settings.';
  if (status === 429) return 'Claude API rate limit reached. Try again in a moment.';
  if (status >= 500) return 'The Claude API is busy. Your words were inserted as spoken.';
  if (status === 400) return 'Claude API: ' + (err.message || 'bad request');
  if (err && /fetch|network|ENOTFOUND|ECONN|timed? ?out/i.test(String(err.message))) return 'Could not reach Claude (offline?). Your words were inserted as spoken.';
  return (err && err.message) || 'AI polish failed.';
}

module.exports = { polish, describeError };
