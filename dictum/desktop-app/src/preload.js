// The only bridge between Dictum's windows and the rest of the app.
const { contextBridge, ipcRenderer } = require('electron');

const INVOKE = new Set(['home:state', 'home:update', 'home:welcomed', 'home:clearHistory', 'home:copy', 'home:open',
  'home:openData', 'home:retryModel', 'home:downloadAi', 'home:askAccessibility', 'home:askMic']);
const SEND = new Set(['rec:data', 'rec:error', 'pill:action']);
const ON = new Set(['home:state', 'home:page', 'pill:show', 'pill:hide', 'rec:start', 'rec:stop', 'rec:cancel']);

contextBridge.exposeInMainWorld('dictum', {
  invoke: (ch, ...a) => (INVOKE.has(ch) ? ipcRenderer.invoke(ch, ...a) : Promise.reject(new Error('blocked ' + ch))),
  send: (ch, ...a) => { if (SEND.has(ch)) ipcRenderer.send(ch, ...a); },
  on: (ch, fn) => { if (ON.has(ch)) ipcRenderer.on(ch, (_e, ...a) => fn(...a)); },
  platform: process.platform,
});
