// GRAMEEN story campaign: "Matti Bidda" (Son of the Soil).
// Ravi left the village for an IT job in Hyderabad. When his father Narsimha dies, he comes home with his wife
// Sujatha to save the family farm and its ₹3 lakh bank loan. Chapters teach the game one system at a time and end
// with the Uttama Rythu (Best Farmer) award. Daily chores give a gentle routine on top.
import * as G from './sim.js';

export const CAST = {
  narrator: { name: 'Story', role: '', icon: '📜', color: '#8d6e63' },
  ravi: { name: 'Ravi (you)', role: '', icon: '🧑🏽‍🌾', color: '#f9a825' },
  sujatha: { name: 'Sujatha', role: 'your wife', icon: '👩🏽', color: '#c2185b' },
  ramulu: { name: 'Ramulu', role: 'farmhand · worked 30 years with your father', icon: '👴🏽', color: '#6d4c41' },
  swapna: { name: 'Swapna madam', role: 'Agriculture Extension Officer', icon: '👩🏽‍💼', color: '#2e7d32' },
  mallesh: { name: 'Mallesh', role: 'neighbour farmer', icon: '👨🏽‍🌾', color: '#1565c0' },
  rao: { name: 'Rao garu', role: 'Grameen Bank manager', icon: '👨🏽‍💼', color: '#37474f' },
};

const L = (who, text) => ({ who, text });
/** Goals: {ev, need} count events; {test} checks state. */
export const CHAPTERS = [
  {
    id: 'home', title: 'Homecoming', te: 'ఇంటికి తిరిగి',
    intro: [
      L('narrator', 'After eight years in an IT office in Hyderabad, Ravi has come home to the village near Mahabubnagar. His father Narsimha passed away last month. He left 13 acres, a leased canal field and a ₹3,00,000 loan at the Grameen Bank.'),
      L('sujatha', 'Three generations lived on this land, Ravi. Appa wanted to see the palms bear fruit. Let us light the deepam for him first.'),
      L('ramulu', 'Chinna dora, welcome home. The palms have orange bunches and the mosambi is ripe. Come to the cattle shed. I will show you everything your father showed me.'),
    ],
    goals: [
      { id: 'pooja', ev: 'pooja', need: 1, text: 'Light the deepam in the pooja room' },
      { id: 'ramulu', ev: 'talk_ramulu', need: 1, text: 'Talk to Ramulu near the cattle shed' },
      { id: 'mos', ev: 'pick_mos', need: 3, text: 'Pick fruit from 3 ripe mosambi trees' },
      { id: 'ffb', ev: 'cut_ffb', need: 5, text: 'Cut 5 ripe palm bunches with the pole' },
    ],
    outro: [L('ramulu', 'Your hands remember, dora! Your father would be smiling. From now on you can give me a job every morning. Just find me at the shed.')],
    reward: { msg: 'Ramulu now takes daily jobs from you.' },
  },
  {
    id: 'market', title: 'To the Market', te: 'సంతకు',
    intro: [
      L('mallesh', 'Ravi! Good to see you back. Cut bunches lose oil every hour. Take them to the Oil Palm Collection Centre today, or the weighbridge pays for "low-grade".'),
      L('ramulu', 'Hitch the trailer at the rack beside the garage, then back it up to the store and load. The village is east along the main road.'),
    ],
    goals: [
      { id: 'load', ev: 'load_trailer', need: 1, text: 'Hitch the trailer and load produce at the store' },
      { id: 'ffb', ev: 'sell_ffb', need: 1, text: 'Sell FFB at the Oil Palm Collection Centre' },
      { id: 'mos', ev: 'sell_mos', need: 1, text: 'Sell mosambi at the Fruit Centre' },
      { id: 'chai', ev: 'chai', need: 1, text: 'Have a chai at the tea stall and hear the village news' },
    ],
    outro: [L('mallesh', 'Ha! First sale, first chai. Now you are a real farmer. Next comes the hard part: water.')],
    reward: { cash: 0, items: { groceries: 6 }, msg: 'Mallesh\'s wife sent 6 bags of groceries home with you.' },
  },
  {
    id: 'water', title: 'Water is Life', te: 'నీరే ప్రాణం',
    intro: [
      L('ramulu', 'In this black soil a palm drinks 200 litres a day in summer. Your father ran the motors at dawn, when the power comes. Start the pump at the pump house and open the valve wheels in the field. Green means open.'),
      L('ramulu', 'Some trees at the edge never get enough. Carry water to them in the can. And dora, give me a job. Old hands are no good idle.'),
    ],
    goals: [
      { id: 'pump', ev: 'pump_on', need: 1, text: 'Start a borewell pump at a pump house' },
      { id: 'valve', ev: 'valve', need: 1, text: 'Turn a valve wheel by hand in the field' },
      { id: 'water', ev: 'water_tree', need: 3, text: 'Water 3 trees with the water can' },
      { id: 'assign', ev: 'assign_ramulu', need: 1, text: 'Give Ramulu a job for the day' },
    ],
    outro: [L('sujatha', 'The palms look happier already. Swapna madam from the Rythu Vedika asked about you. She helps every farmer in the mandal.')],
    reward: { msg: 'The village now talks about the new young farmer.' },
  },
  {
    id: 'learn', title: 'Learning the Land', te: 'భూమిని నేర్చుకోవడం',
    intro: [L('swapna', 'Namaskaram Ravi garu. Narsimha garu was a careful farmer. Mosambi needs nitrogen and potash in splits, and oil palm is hungry for potash. Come to the Rythu Vedika, and I will tell you what this season needs.')],
    goals: [
      { id: 'advice', ev: 'advice', need: 1, text: 'Ask Swapna madam for advice at the Rythu Vedika' },
      { id: 'buy', ev: 'buy_input', need: 1, text: 'Buy fertilizer or seed at the fertilizer shop' },
      { id: 'fert', ev: 'fert_tree', need: 5, text: 'Fill the fertilizer bag and feed 5 trees' },
      { id: 'milk', ev: 'milk', need: 1, text: 'Milk the buffalo (or ask Sujatha to)' },
    ],
    outro: [L('swapna', 'Very good. Now the leased canal land. Kharif or rabi, a field ploughed on time gives double. If you have no tractor implement, the Custom Hiring Centre rents them by the day.')],
    reward: { items: { urea: 50 }, msg: 'Swapna madam arranged a 50 kg urea bag under the soil-health scheme.' },
  },
  {
    id: 'ground', title: 'Breaking Ground', te: 'దుక్కి దున్నడం',
    intro: [L('ramulu', 'In my time we ploughed with bullocks from dawn to dusk. Today you sit on 45 horsepower! Rent a cultivator, lower it on the field and drive in straight lines. Turn at the end of each strip.')],
    goals: [
      { id: 'dig', ev: 'dig', need: 2, text: 'Dig 2 field patches by hand with the hoe' },
      { id: 'rent', ev: 'rent_mach', need: 1, text: 'Rent or buy an implement at the tractor showroom' },
      { id: 'plough', ev: 'plough', need: 40, text: 'Plough 40 field patches with the tractor' },
      { id: 'sow', ev: 'sow', need: 20, text: 'Sow 20 patches (seed bag or seed drill)' },
    ],
    outro: [L('mallesh', 'I saw your furrows from the road, straight as a ruler! Listen, my own tractor has broken down. Can you help me?')],
    reward: { cash: 5000, msg: 'Agri department incentive for timely sowing: ₹5,000.' },
  },
  {
    id: 'help', title: 'A Helping Hand', te: 'చేయూత',
    intro: [L('mallesh', 'The Rythu Vedika has a job board. Neighbours post ploughing and harvest work there and pay well. Take one of mine. Helping each other is how a village survives.')],
    goals: [
      { id: 'take', ev: 'take_job', need: 1, text: 'Accept a job on the Rythu Vedika job board' },
      { id: 'done', ev: 'job_done', need: 1, text: 'Finish the neighbour\'s field job' },
    ],
    outro: [L('rao', 'Ravi garu, people in the bank speak well of you. Your KCC loan is still open, though. Show me a good harvest and we will talk about clearing it.')],
    reward: { msg: 'Your reputation in the village grows.' },
  },
  {
    id: 'harvest', title: 'Harvest Season', te: 'పంట కాలం',
    intro: [L('sujatha', 'When the crop is ready, every day in the field counts. Cut it with the sickle or rent the harvester, then sell at the Market Yard. Bathukamma will be sweeter this year.')],
    goals: [
      { id: 'reap', ev: 'reap', need: 20, text: 'Harvest 20 field patches' },
      { id: 'sell', ev: 'sell_crop', need: 1, text: 'Sell a field crop at the Market Yard' },
      { id: 'rev', test: S => S.stats.revenue >= 300000, text: 'Reach ₹3,00,000 in total sales', prog: S => `₹${G.fmtMoney(S.stats.revenue)}` },
    ],
    outro: [L('rao', 'The numbers look healthy. Clear the loan, Ravi garu, and the Collector\'s office will hear about you.')],
    reward: { cash: 0, msg: 'The bank offers a lower interest rate for good repayment.' },
  },
  {
    id: 'free', title: 'Debt Free', te: 'రుణ విముక్తి',
    intro: [L('sujatha', 'Appa carried that loan for years. Let us close it and stand on our own feet.')],
    goals: [
      { id: 'loan', test: S => S.loan <= 0, text: 'Repay the whole KCC loan at the Grameen Bank', prog: S => `₹${G.fmtMoney(S.loan)} left` },
      { id: 'save', test: S => S.cash >= 500000, text: 'Save ₹5,00,000 cash', prog: S => `₹${G.fmtMoney(S.cash)}` },
    ],
    outro: [
      L('swapna', 'Ravi garu! The District Collector has chosen you for the Uttama Rythu award: Best Farmer of the mandal!'),
      L('sujatha', 'Appa\'s land is free and green again. This is only the beginning.'),
      L('narrator', 'Main story complete. The farm is yours to grow: buy every machine, master the bahar, and keep the palms heavy with fruit.'),
    ],
    reward: { cash: 50000, msg: 'Uttama Rythu award: ₹50,000 and a shawl from the Collector.' },
  },
];

const DAILY = [
  { id: 'pooja', ev: 'pooja', need: 1, text: 'Light the deepam' },
  { id: 'milk', ev: 'milk', need: 1, text: 'Milk the buffalo' },
  { id: 'eat', ev: 'eat', need: 1, text: 'Eat a proper meal' },
  { id: 'ffb', ev: 'cut_ffb', need: 6, text: 'Cut 6 palm bunches' },
  { id: 'water', ev: 'water_tree', need: 2, text: 'Water 2 trees by hand' },
  { id: 'weed', ev: 'weed', need: 2, text: 'Weed 2 tree basins' },
  { id: 'sell', ev: 'sell_any', need: 1, text: 'Sell produce in the village' },
  { id: 'assign', ev: 'assign_ramulu', need: 1, text: 'Give Ramulu a job' },
  { id: 'mos', ev: 'pick_mos', need: 2, text: 'Pick 2 mosambi trees' },
];

let ui = { say: () => {}, toast: () => {}, changed: () => {} };
export function initStory(callbacks) { ui = callbacks; }
export function storyState() {
  const S = G.S;
  if (!S.story) S.story = { ch: 0, c: {}, introSeen: -1, finished: false, daily: null };
  return S.story;
}
export const chapter = () => { const s = storyState(); return s.finished ? null : CHAPTERS[s.ch]; };
function goalDone(goal, s) { return goal.test ? goal.test(G.S) : (s.c[goal.id] || 0) >= goal.need; }
export function goalProgress(goal) {
  const s = storyState();
  if (goal.test) return { done: goal.test(G.S), label: goal.prog ? goal.prog(G.S) : '' };
  const n = Math.min(goal.need, s.c[goal.id] || 0); return { done: n >= goal.need, label: goal.need > 1 ? `${n}/${goal.need}` : '' };
}
/** Today's chores: three picked by the day number; refreshed each morning. */
export function daily() {
  const s = storyState(), d = G.day();
  if (!s.daily || s.daily.day !== d) {
    const pool = DAILY.filter(x => x.id !== 'assign' || s.ch >= 1); const pick = [];
    let k = d * 7919; while (pick.length < 3) { k = (k * 48271) % 2147483647; const c = pool[k % pool.length]; if (!pick.includes(c)) pick.push(c); }
    s.daily = { day: d, list: pick.map(x => ({ id: x.id, ev: x.ev, need: x.need, text: x.text, n: 0 })), claimed: false };
  }
  return s.daily;
}
/** Report something the player did. */
export function ev(name, n = 1) {
  const s = storyState(); const ch = chapter();
  if (ch) for (const goal of ch.goals) if (goal.ev === name && !goalDone(goal, s)) {
    s.c[goal.id] = (s.c[goal.id] || 0) + n;
    if (goalDone(goal, s)) { ui.toast(`✔ ${goal.text}`, 1); }
  }
  const dl = daily();
  for (const t of dl.list) if (t.ev === name && t.n < t.need) { t.n = Math.min(t.need, t.n + n); if (t.n >= t.need) ui.toast(`✔ Chore done: ${t.text}`, 1); }
  if (!dl.claimed && dl.list.every(t => t.n >= t.need)) { dl.claimed = true; G.S.player.energy = Math.min(100, G.S.player.energy + 15); G.ledger(1000, 'General', 'Daily chores bonus'); ui.toast('All of today\'s chores done! Sujatha is proud: +15 energy, ₹1,000 saved from the household budget.', 1); }
  check(); ui.changed();
}
/** Called often: completes chapters, plays intros. */
export function check() {
  const s = storyState(), ch = chapter(); if (!ch) return;
  if (s.introSeen < s.ch) { s.introSeen = s.ch; ui.say(ch.intro, `Chapter ${s.ch + 1} · ${ch.title}`, ch.te); return; }
  if (ch.goals.every(goal => goalDone(goal, s))) {
    const r = ch.reward || {};
    if (r.cash) G.ledger(r.cash, 'General', `Story reward: ${ch.title}`);
    if (r.items) for (const [id, q] of Object.entries(r.items)) G.invAdd(id, q);
    s.ch++; s.c = {};
    if (s.ch >= CHAPTERS.length) s.finished = true;
    ui.say([...ch.outro, L('narrator', `Chapter complete: ${ch.title}. ${r.msg || ''}`)], `Chapter ${s.ch} complete`, ch.te, true);
  }
}
export const ramuluUnlocked = () => storyState().ch >= 1 || storyState().finished;
