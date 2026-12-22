// GRAMEEN story campaign: "Matti Bidda" (Son of the Soil).
// Ravi left the village for an IT job in Hyderabad. When his father Narsimha dies, he comes home with his wife
// Sujatha to save the family farm and its ₹3 lakh bank loan. Chapters teach the game one system at a time and end
// with the Uttama Rythu (Best Farmer) award. Daily chores give a gentle routine on top.
import * as G from './sim.js';
import * as SK from './skills.js';

export const CAST = {
  narrator: { name: 'Story', role: '', icon: '📜', color: '#8d6e63' },
  ravi: { name: 'Ravi (you)', role: '', icon: '🧑🏽‍🌾', color: '#f9a825' },
  sujatha: { name: 'Sujatha', role: 'your wife', icon: '👩🏽', color: '#c2185b' },
  ramulu: { name: 'Ramulu', role: 'farmhand · worked 30 years with your father', icon: '👴🏽', color: '#6d4c41' },
  swapna: { name: 'Swapna madam', role: 'Agriculture Extension Officer', icon: '👩🏽‍💼', color: '#2e7d32' },
  mallesh: { name: 'Mallesh', role: 'neighbour farmer', icon: '👨🏽‍🌾', color: '#1565c0' },
  rao: { name: 'Rao garu', role: 'Grameen Bank manager', icon: '👨🏽‍💼', color: '#37474f' },
  yadagiri: { name: 'Yadagiri', role: 'fruit trader (beram contractor)', icon: '🧔🏽', color: '#ef6c00' },
  kiran: { name: 'Kiran', role: 'old team lead, Hitec City (on the phone)', icon: '📱', color: '#5e35b1' },
  sathaiah: { name: 'Sathaiah', role: 'borewell driller', icon: '👷🏽', color: '#00838f' },
};

const L = (who, text) => ({ who, text });
/** Goals: {ev, need} count events; {test} checks state. */
export const CHAPTERS = [
  {
    id: 'home', title: 'Homecoming', te: 'ఇంటికి తిరిగి',
    intro: [
      L('narrator', 'After eight years in an IT office in Hyderabad, Ravi has come home to the village near Mahabubnagar. His father Narsimha passed away last month. He left 10 acres of oil palm, 3 acres of mosambi, a canal field on lease and a ₹3,00,000 Kisan Credit Card loan at the Grameen Bank.'),
      L('narrator', 'The bank wants the loan regularised before March. The palms were planted under the National Mission on Edible Oils and are finally bearing. Everyone in the village is watching to see whether the software engineer will last one summer.'),
      L('sujatha', 'Three generations lived on this land, Ravi. Appa wanted to see the palms bear fruit. Let us light the deepam for him first.'),
      L('ramulu', 'Chinna babu, welcome home. The palms have orange bunches and the mosambi is ripe. Come to the cattle shed. I will show you everything your father showed me.'),
    ],
    goals: [
      { id: 'pooja', ev: 'pooja', need: 1, text: 'Light the deepam in the pooja room' },
      { id: 'ramulu', ev: 'talk_ramulu', need: 1, text: 'Talk to Ramulu near the cattle shed' },
      { id: 'mos', ev: 'pick_mos', need: 3, text: 'Pick fruit from 3 ripe mosambi trees' },
      { id: 'ffb', ev: 'cut_ffb', need: 5, text: 'Cut 5 ripe palm bunches with the pole' },
    ],
    outro: [L('ramulu', 'Your hands remember, babu! Your father would be smiling. From now on you can give me a job every morning. Just find me at the shed.')],
    reward: { msg: 'Ramulu now takes daily jobs from you.' },
  },
  {
    id: 'market', title: 'To the Market', te: 'సంతకు',
    intro: [
      L('mallesh', 'Ravi! Good to see you back. Cut bunches lose oil every hour – the free fatty acid goes up and the mill pays less. Take them to the Oil Palm Collection Centre the same day. They weigh you on the weighbridge, grade the ripeness and pay the price the government notifies each month.'),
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
      L('ramulu', 'Some trees at the edge never get enough. Carry water to them in the can. And babu, give me a job. Old hands are no good idle.'),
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
    intro: [L('swapna', 'Namaskaram Ravi garu. Narsimha garu was a careful farmer. Mosambi needs nitrogen and potash in splits, and oil palm is hungry for potash. Come to the Rythu Vedika, and I will tell you what this season needs.'),
      L('swapna', 'And please – no more blind urea. Your last Soil Health Card says organic carbon is low and zinc is deficient. Fertilizer should follow the card, not the neighbour.')],
    goals: [
      { id: 'advice', ev: 'advice', need: 1, text: 'Ask Swapna madam for advice at the Rythu Vedika' },
      { id: 'buy', ev: 'buy_input', need: 1, text: 'Buy fertilizer or seed at the fertilizer shop' },
      { id: 'fert', ev: 'fert_tree', need: 5, text: 'Fill the fertilizer bag and feed 5 trees' },
      { id: 'milk', ev: 'milk', need: 1, text: 'Milk the buffalo (or ask Sujatha to)' },
    ],
    outro: [L('swapna', 'Very good. Now the leased canal land. Vanakalam or Yasangi, a field sown on time in the right karte gives double. If you have no tractor implement, the Custom Hiring Centre rents them by the day.')],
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
    intro: [L('sujatha', 'When the crop is ready, every day in the field counts. Cut it with the sickle or rent the harvester, then sell at the Market Yard. Paddy goes to the PACS centre at MSP – and fine Sanna rice gets the ₹500 bonus. Bathukamma will be sweeter this year.')],
    goals: [
      { id: 'reap', ev: 'reap', need: 20, text: 'Harvest 20 field patches' },
      { id: 'sell', ev: 'sell_crop', need: 1, text: 'Sell a field crop at the Market Yard' },
      { id: 'rev', test: S => S.stats.revenue >= 300000, text: 'Reach ₹3,00,000 in total sales', prog: S => `₹${G.fmtMoney(S.stats.revenue)}` },
    ],
    outro: [L('rao', 'The numbers look healthy. Clear the loan, Ravi garu, and the Collector\'s office will hear about you. And remember: pay the interest before 31 March each year and the 3% prompt repayment incentive brings your rate down to 4%.')],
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

/* ---------- playing as a child: Ravi and Sujatha's little one. Same farm, short words. */
export const isKid = () => !!(G.S.who && G.S.who !== 'ravi');
const KID = {
  home: { in: [['sujatha', 'Good morning, {n}! This is Thatha\'s farm. Now it is our farm!'], ['ravi', 'Follow the yellow arrows on the ground. They always show you what is next!']], out: 'Shabash, {n}! You picked fruit like a real farmer!',
    goals: { pooja: 'Light the lamp with Amma', ramulu: 'Say hello to Ramulu thatha', mos: 'Pick juicy mosambi', ffb: 'Help Nanna cut palm fruit' } },
  market: { in: [['ravi', 'Let us sell our fruit in the village! I will drive, and you tell me where to go.']], out: 'We sold our fruit! Count the money with me!',
    goals: { load: 'Load the trailer with Nanna', ffb: 'Sell the palm fruit', mos: 'Sell the mosambi', chai: 'Stop at the tea stall' } },
  water: { in: [['ramulu', 'Trees get thirsty, just like you! Shall we give them a drink?']], out: 'Look, the leaves are dancing! The trees say thank you.',
    goals: { pump: 'Nanna starts the motor', valve: 'Turn the water wheel', water: 'Water the thirsty trees', assign: 'Give Ramulu thatha a job' } },
  learn: { in: [['swapna', 'Hello, {n}! Plants eat food from the soil. Come and learn with me!']], out: 'You know so much about plants now!',
    goals: { advice: 'Visit Swapna madam', buy: 'Buy plant food', fert: 'Feed the trees', milk: 'Milk the buffalo' } },
  ground: { in: [['ramulu', 'Seeds sleep in soft soil. Let us make them a bed!']], out: 'So many seeds! Soon they will wake up and grow.',
    goals: { dig: 'Dig soft beds', rent: 'Get a plough', plough: 'Plough with Nanna', sow: 'Throw the seeds' } },
  help: { in: [['mallesh', 'My tractor is sick, {n}! Can you and Nanna help me?']], out: 'Helping friends is the best job of all.',
    goals: { take: 'Say yes to a job', done: 'Finish the job' } },
  harvest: { in: [['sujatha', 'The crop is golden! It is harvest time!']], out: 'That is our food, {n}. We grew it!',
    goals: { reap: 'Harvest with Nanna', sell: 'Sell the crop', rev: 'Fill the big money pot' } },
  free: { in: [['ravi', 'We borrowed money from the bank. Let us give it all back!']], out: 'Every rupee is paid back. This farm is yours too, {n}!',
    goals: { loan: 'Pay back the bank', save: 'Save lots of coins' } },
};
const nm = t => t.replace(/\{n\}/g, G.S.kidName || 'Chinnu');
export function introOf(ch) { const k = isKid() && KID[ch.id]; return k ? k.in.map(([w, t]) => L(w, nm(t))) : ch.intro; }
export function goalText(goal, ch = chapter()) { const k = isKid() && ch && KID[ch.id]; return (k && k.goals[goal.id]) || goal.text; }
export function castOf(who) { const c = CAST[who] || CAST.narrator; if (!isKid()) return c; return { ...c, name: { ravi: 'Nanna', sujatha: 'Amma', ramulu: 'Ramulu thatha', mallesh: 'Mallesh mama' }[who] || c.name, role: { ravi: 'your father', sujatha: 'your mother' }[who] ?? '' }; }

/* ---------- side stories: one-off events with a choice. At most one a day, after the chapter intro. */
const mosStanding = () => G.S.mos.filter(t => G.mosHasFruit(t));
const standingValue = () => Math.round(mosStanding().reduce((a, t) => a + G.mosExpectedKg(t), 0) * G.priceOf('mosambi_b') * 0.72 / 100) * 100;
const lend = (amt, ent, why) => { if (G.S.cash < amt) return false; G.ledger(-amt, ent, why); return true; };
export const SIDE = [
  {
    id: 'beram', title: 'The Standing Crop', te: 'తోట బేరం',
    when: S => S.story.ch >= 2 && mosStanding().length >= 60 && standingValue() > 40000,
    lines: () => [
      L('yadagiri', `Namaste Ravi garu. I buy mosambi gardens standing, like I did with your father. ${mosStanding().length} trees have fruit. I will pay ₹${G.fmtMoney(standingValue())} cash today – my labour picks, my lorry, my risk.`),
      L('ramulu', 'Babu, his rate is low, but the money comes today and no fruit will drop in a storm. If we pick and sell at the Batasingaram fruit market ourselves, we earn more – if the price holds.'),
    ],
    choices: [
      { label: () => `Sell the standing crop (₹${G.fmtMoney(standingValue())})`, fx: () => { const v = standingValue(); for (const t of mosStanding()) { t.fruits = 0; t.fw = 0; t.stage = 5; t.sd = 0; t.rest = 0; t.dsf = 0; } G.ledger(v, 'Mosambi', 'Standing crop sold to trader (thota beram)'); G.S.stats.revenue += v; return { who: 'yadagiri', text: 'A fair deal! My boys come tomorrow at dawn. Your money is safe with you now.' }; } },
      { label: 'Refuse – we will pick and sell ourselves', fx: () => ({ who: 'ramulu', text: 'Good. Then we pick by the grade – big fruit in one crate, small in another. Batasingaram pays for Grade A.' }) },
    ],
  },
  {
    id: 'divya', title: 'Ramulu\'s Granddaughter', te: 'దివ్య చదువు',
    when: S => S.story.ch >= 3 && S.cash > 40000,
    lines: () => [
      L('ramulu', 'Babu… I have never asked your family for anything. My granddaughter Divya got a B.Sc. Agriculture seat at Jayashankar Agricultural University in Rajendranagar. The first fees are ₹15,000. I am short.'),
      L('sujatha', 'She topped the mandal in Intermediate, Ravi. One day she will be an agriculture officer like Swapna madam.'),
    ],
    choices: [
      { label: 'Give it as a gift – she is family', fx: () => { if (!lend(15000, 'Household', 'Gift: Divya\'s college fees')) return { who: 'narrator', text: 'You do not have ₹15,000 in hand right now.' }; G.S.ramLoyal = true; return { who: 'ramulu', text: 'Babu… your father\'s heart, your father\'s hands. I will work like a young man again – watch me.' }; } },
      { label: 'Lend ₹15,000 against his wages', fx: () => { if (!lend(15000, 'Labour', 'Advance to Ramulu (fees)')) return { who: 'narrator', text: 'You do not have ₹15,000 in hand right now.' }; G.S.ramAdvance = 15000; return { who: 'ramulu', text: 'Thank you, babu. Cut it from my daily wage until it is paid. I will not forget this.' }; } },
      { label: 'Sorry, not this month', fx: () => ({ who: 'ramulu', text: 'I understand, babu. The harvest comes first. I will ask the self-help group.' }) },
    ],
  },
  {
    id: 'kiran', title: 'Hyderabad Calling', te: 'హైదరాబాద్ పిలుపు',
    when: S => S.story.ch >= 2 && S.stats.days >= 12,
    lines: () => [
      L('kiran', 'Ravi! The client is screaming and nobody knows the old payment module like you. Do a weekend sprint for us – ₹40,000. Just two days, bro. And honestly, come back. A senior role is open.'),
      L('sujatha', 'It is your decision. But two days away now means the palm bunches wait.'),
    ],
    choices: [
      { label: 'Take the weekend job (₹40,000, 2 days away)', fx: () => { G.ledger(40000, 'General', 'Freelance software work'); G.advanceMinutes(2 * 1440); G.S.player.energy = Math.max(10, G.S.player.energy - 35); return { who: 'narrator', text: 'Two long days in a Hitec City office later, Ravi is back – richer and exhausted. Some palm bunches went over-ripe while he was away.' }; } },
      { label: 'Decline – the farm needs me now', fx: () => { G.S.player.energy = Math.min(100, G.S.player.energy + 10); return { who: 'sujatha', text: 'Appa would be proud. The palms do not wait for weekends.' }; } },
    ],
  },
  {
    id: 'soilcard', title: 'The Soil Health Card', te: 'భూసార కార్డు',
    when: S => S.story.ch >= 4,
    lines: () => [
      L('swapna', 'Ravi garu, your soil test results are back. Red chalka soil under the mosambi, pH 7.6, organic carbon low, potash medium, zinc deficient. A bearing orchard still takes out a lot of potash, so: 2 bags of MOP and zinc sulphate before the next bahar.'),
      L('swapna', 'Under the soil-health scheme the micronutrients come at 50% subsidy. Shall I write the indent?'),
    ],
    choices: [
      { label: 'Follow the card (₹2,450 after subsidy)', fx: () => { if (!lend(2450, 'Mosambi', 'Soil Health Card inputs (subsidised)')) return { who: 'narrator', text: 'Not enough cash right now.' }; G.invAdd('mop', 100); G.invAdd('micro', 10); return { who: 'swapna', text: 'Indent written: 100 kg MOP and 10 kg micronutrient mix will be at your store. Feed by the card, and the fruit size will show it.' }; } },
      { label: 'Not now', fx: () => ({ who: 'swapna', text: 'The card is in your file at the Rythu Vedika whenever you need it.' }) },
    ],
  },
  {
    id: 'borewell', title: 'The Falling Borewell', te: 'బోరు బావి',
    when: S => S.story.ch >= 3 && (G.month() === 3 || G.month() === 4 || S.drought > 0),
    lines: () => [
      L('ramulu', 'Babu, the palm borewell gives half of what it gave in January. The water table drops every summer. Sathaiah the driller is here.'),
      L('sathaiah', 'I can flush it with compressor air and take it from 300 to 450 feet. ₹45,000, and you get about 25% more water every month. Or put drip lines on the mosambi – the government pays 90% under the micro-irrigation scheme; your share is ₹18,000, and each litre goes straight to the roots.'),
    ],
    choices: [
      { label: 'Deepen the oil palm borewell (₹45,000)', fx: () => { if (!lend(45000, 'Oil palm', 'Borewell flushing and deepening')) return { who: 'narrator', text: 'Not enough cash right now.' }; G.S.bwMult = Object.assign({}, G.S.bwMult, { palm: 1.25 }); return { who: 'sathaiah', text: 'Done – clean water at 410 feet. The motor will thank you.' }; } },
      { label: 'Drip on mosambi, 90% subsidy (₹18,000)', fx: () => { if (!lend(18000, 'Mosambi', 'Drip irrigation (farmer share, 90% subsidy)')) return { who: 'narrator', text: 'Not enough cash right now.' }; G.S.bwMult = Object.assign({}, G.S.bwMult, { mos: 1.4 }); return { who: 'swapna', text: 'Drip installed and geo-tagged. The same borewell now waters the orchard as if it gave 40% more.' }; } },
      { label: 'Manage with what we have', fx: () => ({ who: 'ramulu', text: 'Then we run the motor at night and water the weakest trees by hand.' }) },
    ],
  },
  {
    id: 'bathukamma', title: 'Bathukamma', te: 'బతుకమ్మ',
    when: () => G.bathukamma() > 0, kid: true,
    lines: () => [
      L('sujatha', 'Ravi, Bathukamma starts! The women are stacking tangedu and gunugu flowers in the temple square. This is our first one back home. Shall we do it properly this year?'),
    ],
    choices: [
      { label: 'Buy flowers and new clothes (₹3,500)', fx: () => { if (!lend(3500, 'Household', 'Bathukamma festival')) return { who: 'narrator', text: 'Not enough cash right now.' }; G.S.player.energy = 100; G.S.player.food = 100; return { who: 'sujatha', text: 'Look at it – nine layers of flowers! Your mother is singing again. (Energy and food full.)' }; } },
      { label: 'Keep it simple this year', fx: () => ({ who: 'sujatha', text: 'Fine – I will pick tangedu from the field bunds myself. It is the bhakti that counts.' }) },
    ],
  },
  {
    id: 'pri', title: 'Before 31 March', te: 'బ్యాంకు',
    when: S => G.month() === 2 && S.loan > 0 && (S.yrInt || 0) > (S.yrPaid || 0) && S.cash > (S.yrInt || 0),
    lines: () => [
      L('rao', `Ravi garu, a friendly reminder. This year's KCC interest is ₹${G.fmtMoney(G.S.yrInt || 0)}. Pay at least that before 31 March and the Centre refunds 3% – your rate becomes 4%. Miss it, and you pay the full 7%.`),
    ],
    choices: [
      { label: () => `Pay the interest now (₹${G.fmtMoney(Math.max(0, (G.S.yrInt || 0) - (G.S.yrPaid || 0)))})`, fx: () => { G.repayLoan(Math.max(0, (G.S.yrInt || 0) - (G.S.yrPaid || 0))); return { who: 'rao', text: 'Received. Your account stays standard, and the incentive will be credited in April.' }; } },
      { label: 'I will come later', fx: () => ({ who: 'rao', text: 'The bank closes the year on 31 March. Do not be late, Ravi garu.' }) },
    ],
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

let ui = { say: () => {}, toast: () => {}, changed: () => {}, event: () => {} };
export function initStory(callbacks) { Object.assign(ui, callbacks); }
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
export function ev(name, n = 1, byPlayer = true) {
  if (byPlayer) SK.gain(name, n);
  ui.event(name, n, byPlayer);
  const s = storyState(); const ch = chapter();
  if (ch) for (const goal of ch.goals) if (goal.ev === name && !goalDone(goal, s)) {
    s.c[goal.id] = (s.c[goal.id] || 0) + n;
    if (goalDone(goal, s)) { ui.toast(`✔ ${goalText(goal, ch)}`, 1); ui.event('goal', 1, true); }
  }
  const dl = daily();
  for (const t of dl.list) if (t.ev === name && t.n < t.need) { t.n = Math.min(t.need, t.n + n); if (t.n >= t.need) ui.toast(`✔ Chore done: ${t.text}`, 1); }
  if (!dl.claimed && dl.list.every(t => t.n >= t.need)) { dl.claimed = true; G.S.player.energy = Math.min(100, G.S.player.energy + 15); G.ledger(1000, 'General', 'Daily chores bonus'); ui.toast(isKid() ? 'All of today\'s jobs done! Amma is so proud of you!' : 'All of today\'s chores done! Sujatha is proud: +15 energy, ₹1,000 saved from the household budget.', 1); ui.event('chores', 1, true); }
  check(); ui.changed();
}
/** Called often: completes chapters, plays intros. */
export function check() {
  const s = storyState(), ch = chapter(); if (!ch) { sideCheck(s); return; }
  if (s.introSeen < s.ch) { s.introSeen = s.ch; ui.say(introOf(ch), `Chapter ${s.ch + 1} · ${ch.title}`, ch.te); return; }
  if (ch.goals.every(goal => goalDone(goal, s))) {
    const r = ch.reward || {};
    if (r.cash) G.ledger(r.cash, 'General', `Story reward: ${ch.title}`);
    if (r.items) for (const [id, q] of Object.entries(r.items)) G.invAdd(id, q);
    s.ch++; s.c = {};
    if (s.ch >= CHAPTERS.length) s.finished = true;
    ui.say(isKid() ? [L('ravi', nm((KID[ch.id] || {}).out || 'Shabash!'))] : [...ch.outro, L('narrator', `Chapter complete: ${ch.title}. ${r.msg || ''}`)], `Chapter ${s.ch} complete`, ch.te, true);
    return;
  }
  sideCheck(s);
}
function sideCheck(s) {
  s.side = s.side || {};
  if (s.sideDay === G.day() || G.hourF() < 7 || G.hourF() > 20) return;
  const ev = SIDE.find(e => !s.side[e.id] && (!isKid() || e.kid) && e.when(G.S)); if (!ev) return;
  s.side[ev.id] = G.day(); s.sideDay = G.day();
  ui.say(ev.lines(), ev.title, ev.te, false, ev.choices.map(c => ({ label: typeof c.label === 'function' ? c.label() : c.label, fx: c.fx })));
}
export const ramuluUnlocked = () => storyState().ch >= 1 || storyState().finished;
