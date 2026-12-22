// Checks the shared grammar rules: real mistakes are fixed, and correct sentences are left exactly as they are.
const core = require('../../core.js');
const FIX = [
  ['um can you send me the the report by friday no wait monday', 'Can you send me the report by Monday?'],
  ['We will meet on Tuesday, no wait, Wednesday at 5.', 'We will meet on Wednesday at 5.'],
  ['Send it to John, no wait, to Priya.', 'Send it to Priya.'],
  ['It takes two hours, no sorry, three hours.', 'It takes three hours.'],
  ['The deadline is the 10th, no wait, the 12th.', 'The deadline is the 12th.'],
  ['Call him, no wait, email him.', 'Email him.'],
  ['i dont know if it is a apple', "I don't know if it is an apple."],
  ['He is a honest man at an university', 'He is an honest man at a university.'],
  ['what time is the meeting tomorrow', 'What time is the meeting tomorrow?'],
  ['is the report ready', 'Is the report ready?'],
  ['do it before lunch', 'Do it before lunch.'],
  ['Hi team, comma, the report is ready. New paragraph. Thanks.', 'Hi team, the report is ready.\n\nThanks.'],
];
const KEEP = [
  'We need to make that change today.', 'Do it now.', 'When you arrive, call me.', 'Have a good day.', 'Will is coming to the meeting.',
  'Plan A is ready.', 'She works at a US company.', 'He needs an MRI scan.', 'It was an unidentified caller.', 'It was an unimportant detail.',
  'See section a and b.', 'I like it more than that, or rather than nothing.', 'There is no wait time at the clinic.', 'There is no wait, so come early.',
  'Please wait, no waiting is fine.', 'Oops, I forgot the file.', 'Call him, no wait, I will do it myself.', 'My number is 555 555 1212.',
  'I had had enough.', 'What a lovely day.', 'Which is why I left.', 'How to bake bread.', 'I got an A in maths.', 'It takes an hour.', 'The price is 3.5 million.',
  'Email me at a.b@x.com.', 'It is a one-off, a unique use of a European tool.', 'Are you coming? I am.', 'Thank you.', 'Send the IM to Sam.', 'No, no problem at all.',
];
let bad = 0;
for (const [i, want] of [...FIX, ...KEEP.map((k) => [k, k])]) {
  const got = core.clean(i, { whisper: true, grammar: true });
  if (got !== want) { bad++; console.error(`FAIL ${JSON.stringify(i)}\n  want ${JSON.stringify(want)}\n  got  ${JSON.stringify(got)}`); }
}
// Browsers deliver half sentences, so no full stop is added there.
if (core.clean('I think we should', { grammar: true }) !== 'I think we should') { bad++; console.error('FAIL half sentence'); }
console.log(bad ? bad + ' failed' : `${FIX.length + KEEP.length + 1} passed`);
process.exit(bad ? 1 : 0);
