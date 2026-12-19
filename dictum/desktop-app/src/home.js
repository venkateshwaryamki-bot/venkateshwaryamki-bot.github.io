// Dictum main window: status, try-it box, history and settings.
(() => {
  const $ = (id) => document.getElementById(id);
  const IS_MAC = dictum.platform === 'darwin';
  let S = null;            // latest snapshot from the main process
  let page = new URLSearchParams(location.search).get('page') || 'home';
  const ICON_COPY = '<svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>';

  function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  function toast(t) { const el = $('toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 1600); }
  function when(ts) {
    const d = new Date(ts), now = new Date();
    const time = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    if (d.toDateString() === now.toDateString()) return 'Today ' + time;
    const y = new Date(now); y.setDate(now.getDate() - 1);
    if (d.toDateString() === y.toDateString()) return 'Yesterday ' + time;
    return d.toLocaleDateString([], { month: 'short', day: 'numeric' }) + ' ' + time;
  }

  // ---------- navigation ----------
  function go(p) {
    page = p;
    document.querySelectorAll('nav button').forEach((b) => b.classList.toggle('on', b.dataset.page === p));
    document.querySelectorAll('.page').forEach((s) => s.classList.toggle('on', s.id === 'page-' + p));
    document.querySelector('main').scrollTop = 0;
  }
  document.querySelectorAll('nav button').forEach((b) => b.addEventListener('click', () => go(b.dataset.page)));
  document.querySelectorAll('[data-goto]').forEach((b) => b.addEventListener('click', () => go(b.dataset.goto)));
  dictum.on('home:page', go);

  // ---------- rendering ----------
  function itemHtml(h, i) {
    const mode = h.mode && S.modes[h.mode] ? `<span class="tag">✦ ${esc(S.modes[h.mode].label)}</span>` : '';
    const words = (h.text.match(/\S+/g) || []).length;
    return `<div class="item"><p>${esc(h.text)}</p><div class="meta"><span>${when(h.at)}</span><span>${words} words</span>${mode}</div>
      <div class="acts"><button class="icon" data-copy="${i}" title="Copy">${ICON_COPY}</button></div></div>`;
  }

  function renderStatus() {
    const st = $('status');
    let s = 'ready', t = 'Ready · hold ' + S.hotkeys[S.settings.hotkey];
    if (S.state === 'recording') { s = 'recording'; t = 'Listening…'; }
    else if (S.state === 'processing') { s = 'loading'; t = 'Transcribing…'; }
    else if (S.model.status === 'loading') { s = 'loading'; t = 'Getting ready' + (S.model.progress ? ' · ' + Math.round(S.model.progress * 100) + '%' : '…'); }
    else if (S.model.status === 'error') { s = 'error'; t = 'Speech model unavailable'; }
    else if (!S.permissions.hook) { s = 'error'; t = 'Key shortcut needs setup'; }
    st.dataset.s = s;
    st.querySelector('span').textContent = t;
  }

  function renderAlerts() {
    const p = S.permissions, out = [];
    if (S.model.status === 'loading' && S.model.progress != null && S.model.progress < 1) {
      out.push(`<div class="alert"><div><b>Downloading the speech model</b>This happens once.
        <div class="progress"><i style="width:${Math.round(S.model.progress * 100)}%"></i></div></div></div>`);
    }
    if (S.model.status === 'error') {
      out.push(`<div class="alert err"><div><b>The speech model didn't load</b>${esc(S.model.error || '')}</div><button class="ghost" data-act="retryModel">Try again</button></div>`);
    }
    if (IS_MAC && !p.accessibility) {
      out.push(`<div class="alert"><div><b>One step left: allow Accessibility</b>So Dictum can notice the ${esc(S.hotkeys[S.settings.hotkey])} key and type for you. Turn on Dictum in System Settings › Privacy &amp; Security › Accessibility.</div><button class="primary" data-act="askAccessibility">Open settings</button></div>`);
    }
    if (IS_MAC && p.mic === 'denied') {
      out.push(`<div class="alert err"><div><b>Microphone is blocked</b>Allow Dictum in System Settings › Privacy &amp; Security › Microphone.</div><button class="ghost" data-act="askMic">Open settings</button></div>`);
    }
    if (!IS_MAC && !p.hook) {
      out.push(`<div class="alert err"><div><b>The dictation key isn't available</b>${p.wayland
        ? 'Your desktop uses Wayland, which blocks global keys for apps. Log in with an “X11” / “Xorg” session, or use the tray menu or ' + esc(S.handsfreeShortcut) + ' to dictate.'
        : esc(p.hookError || 'The keyboard hook could not start.') + ' Use the tray menu or ' + esc(S.handsfreeShortcut) + ' instead.'}</div></div>`);
    } else if (p.wayland) {
      out.push(`<div class="alert"><div><b>Wayland session</b>Some apps may not receive the dictation key or the paste. If that happens, log in with an X11 session.</div></div>`);
    }
    $('alerts').innerHTML = out.join('');
  }

  function renderHome() {
    const key = S.hotkeys[S.settings.hotkey];
    document.querySelectorAll('kbd.hk').forEach((k) => { k.textContent = key; });
    $('modeName').textContent = S.modes[S.settings.mode] ? S.modes[S.settings.mode].label : 'Clean';
    $('modes').innerHTML = Object.entries(S.modes).map(([k, m]) =>
      `<button class="mode${S.settings.mode === k ? ' on' : ''}" data-mode="${k}"><b>${esc(m.label)}</b><span>${esc(m.hint)}</span></button>`).join('');
    $('polishNote').textContent = 'Hold Shift while dictating · free, runs on this computer';
    const words = S.stats.words || 0;
    $('stWords').textContent = words.toLocaleString();
    $('stCount').textContent = (S.stats.count || 0).toLocaleString();
    const saved = Math.max(0, words / 40 - (S.stats.seconds || 0) / 60); // vs typing at 40 wpm
    $('stSaved').textContent = saved >= 60 ? (saved / 60).toFixed(1) + ' h' : Math.round(saved) + ' min';
    const recent = S.history.slice(0, 3);
    $('recent').innerHTML = recent.length ? recent.map(itemHtml).join('') : '<div class="empty">Your dictations will show up here.</div>';
  }

  function renderHistory() {
    const q = $('search').value.trim().toLowerCase();
    const rows = S.history.map((h, i) => [h, i]).filter(([h]) => !q || h.text.toLowerCase().includes(q));
    $('historyList').innerHTML = rows.length ? rows.map(([h, i]) => itemHtml(h, i)).join('')
      : `<div class="empty">${q ? 'No matches.' : 'Nothing yet. Hold ' + esc(S.hotkeys[S.settings.hotkey]) + ' in any app and start talking.'}</div>`;
  }

  function fillSelect(el, pairs, value) {
    const html = pairs.map(([v, l]) => `<option value="${esc(v)}">${esc(l)}</option>`).join('');
    if (el.dataset.html !== html) { el.innerHTML = html; el.dataset.html = html; }
    el.value = value;
  }

  function renderSettings() {
    const s = S.settings;
    fillSelect($('hotkey'), Object.entries(S.hotkeys), s.hotkey);
    fillSelect($('language'), S.languages, s.language);
    fillSelect($('model'), Object.entries(S.models), s.model);
    fillSelect($('aiModel'), S.aiModels, s.aiModel);
    $('polishEngine').value = s.polishEngine;
    const claude = s.polishEngine === 'claude';
    document.querySelectorAll('.claude-only').forEach((el) => { el.style.display = claude ? '' : 'none'; });
    $('aiRow').style.display = claude ? 'none' : '';
    $('engineNote').textContent = claude ? 'Best quality. Text is sent to Anthropic; needs an API key.' : 'Private and free. Text never leaves this computer.';
    const ai = S.localAi || {};
    $('aiStatus').textContent = ai.status === 'ready' ? 'Ready.' : ai.status === 'downloading' ? 'Downloading… ' + Math.round((ai.progress || 0) * 100) + '%'
      : ai.status === 'error' ? 'Download failed. Check your internet and try again.' : 'Downloads once (about 1.1 GB) the first time you polish, or now.';
    $('aiDownload').style.display = ai.status === 'ready' || ai.status === 'downloading' ? 'none' : '';
    $('hfKey').textContent = S.handsfreeShortcut;
    for (const id of ['commands', 'fillers', 'grammar', 'trailingSpace', 'alwaysPolish', 'launchAtLogin']) $(id).checked = !!s[id];
    for (const id of ['dictionary', 'custom', 'apiKey']) if (document.activeElement !== $(id)) $(id).value = s[id] || '';
    $('modelNote').textContent = S.model.status === 'loading' ? 'Loading…' : S.model.status === 'error' ? 'Not loaded. See Home.' : 'Runs on this computer and works offline.';
  }

  function render() {
    if (!S) return;
    $('ver').textContent = 'Dictum ' + S.version;
    renderStatus(); renderAlerts(); renderHome(); renderHistory(); renderSettings();
  }

  // ---------- actions ----------
  const update = (patch) => dictum.invoke('home:update', patch).then((s) => { S = s; render(); });

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-copy],[data-mode],[data-act],[data-goto]');
    if (!t) return;
    if (t.dataset.copy != null) { dictum.invoke('home:copy', S.history[+t.dataset.copy].text); toast('Copied'); }
    else if (t.dataset.mode) update({ mode: t.dataset.mode });
    else if (t.dataset.act) dictum.invoke('home:' + t.dataset.act);
    else if (t.dataset.goto) go(t.dataset.goto);
  });

  $('aiDownload').addEventListener('click', () => dictum.invoke('home:downloadAi'));
  for (const id of ['hotkey', 'language', 'model', 'aiModel', 'polishEngine']) $(id).addEventListener('change', (e) => update({ [id]: e.target.value }));
  for (const id of ['commands', 'fillers', 'grammar', 'trailingSpace', 'alwaysPolish', 'launchAtLogin']) $(id).addEventListener('change', (e) => update({ [id]: e.target.checked }));
  for (const id of ['dictionary', 'custom', 'apiKey']) {
    let t = null;
    $(id).addEventListener('input', (e) => { clearTimeout(t); t = setTimeout(() => update({ [id]: e.target.value.trim() }), 400); });
    $(id).addEventListener('change', (e) => { clearTimeout(t); update({ [id]: e.target.value.trim() }).then(() => toast('Saved')); });
  }
  $('showKey').addEventListener('click', () => {
    const k = $('apiKey'); k.type = k.type === 'password' ? 'text' : 'password';
    $('showKey').textContent = k.type === 'password' ? 'Show' : 'Hide';
  });
  $('search').addEventListener('input', renderHistory);
  $('clearHistory').addEventListener('click', () => {
    if (confirm('Delete all dictation history? Your stats are kept.')) dictum.invoke('home:clearHistory').then((s) => { S = s; render(); });
  });
  $('openData').addEventListener('click', () => dictum.invoke('home:openData'));
  $('welcomeGo').addEventListener('click', () => {
    $('welcome').close();
    dictum.invoke('home:welcomed').then((s) => { S = s; render(); if (IS_MAC && !S.permissions.accessibility) dictum.invoke('home:askAccessibility'); $('tryBox').focus(); });
  });

  dictum.on('home:state', (s) => { S = s; render(); });
  dictum.invoke('home:state').then((s) => {
    S = s; render(); go(page);
    if (IS_MAC) { $('trayName').textContent = 'menu bar'; $('welcomeMac').hidden = false; }
    if (!S.settings.welcomed) $('welcome').showModal();
  });
})();
