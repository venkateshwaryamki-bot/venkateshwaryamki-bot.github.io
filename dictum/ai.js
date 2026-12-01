// Dictum AI polish: rewrites a transcript in the chosen style with Claude.
// The browser talks to the Anthropic API directly with the user's own key (stored only on this device).
// In the Android app, the native layer does the request instead (see Polish.java).

const SDK_URL = 'https://cdn.jsdelivr.net/npm/@anthropic-ai/sdk@1.10.0/+esm';
let clientPromise = null;
let clientKey = null;

async function getClient(apiKey) {
  if (!clientPromise || clientKey !== apiKey) {
    clientKey = apiKey;
    clientPromise = import(SDK_URL).then((mod) => {
      const Anthropic = mod.default || mod.Anthropic;
      // The key belongs to the person using this page and never leaves their device except to api.anthropic.com.
      return new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
    });
  }
  return clientPromise;
}

/**
 * @param {{text:string, mode:string, apiKey:string, model:string, custom:string, dictionary:string}} o
 * @returns {Promise<string>}
 */
export async function polish(o) {
  const { DictumCore } = window;
  const client = await getClient(o.apiKey);
  const model = o.model || 'claude-opus-5-5';
  const params = {
    model,
    max_tokens: 16000,
    output_config: { effort: 'low' }, // fast turnaround: editing, not deep reasoning
    system: DictumCore.systemPrompt(o.mode, o.custom, o.dictionary),
    messages: [{ role: 'user', content: '<transcript>\n' + o.text + '\n</transcript>' }],
  };
  let response;
  if (model === 'claude-opus-5-5') {
    // Opt into server-side fallback so a classifier decline is retried on the recommended model.
    response = await client.beta.messages.create({
      ...params,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
    });
  } else {
    response = await client.messages.create(params);
  }
  if (response.stop_reason === 'refusal') {
    throw new Error('Claude declined to rewrite this text. Your original is unchanged.');
  }
  const out = response.content.filter((b) => b.type === 'text').map((b) => b.text).join('').trim();
  if (!out) throw new Error('Claude returned an empty result.');
  return out;
}

export function describeError(err) {
  const status = err && err.status;
  if (status === 401) return 'Your Claude API key was rejected. Check it in Settings.';
  if (status === 429) return 'Rate limited by the Claude API. Wait a moment and try again.';
  if (status === 529 || (status >= 500 && status < 600)) return 'The Claude API is busy right now. Try again shortly.';
  if (status === 400) return 'The Claude API rejected the request: ' + (err.message || 'bad request');
  if (err && /fetch|network|import/i.test(String(err.message))) return 'Could not reach the Claude API. Check your connection.';
  return (err && err.message) || 'AI polish failed.';
}
