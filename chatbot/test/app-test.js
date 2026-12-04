// app-test.js - runs js/app.js in Node with a fake page and a fake server,
// so we can check the AI path, the fallback path and the complaint flow.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

let log = [];
let pass = 0, fail = 0;
function check(name, ok, extra) {
  if (ok) { pass++; log.push('PASS  ' + name); }
  else { fail++; log.push('FAIL  ' + name + (extra ? '  -> ' + extra : '')); }
}

// ---------- fake page ----------
function makeEl(id) {
  return {
    id: id, textContent: '', innerHTML: '', placeholder: '', className: '', dir: '',
    children: [], disabled: false, onclick: null,
    appendChild(c) { this.children.push(c); return c; },
    remove() { this.children = []; },
    setAttribute(k, v) { this[k] = v; },
    addEventListener(ev, fn) { this['on' + ev] = fn; },
    querySelector() { return { disabled: false }; },
    get scrollHeight() { return 100; },
    set scrollTop(v) {},
  };
}
const ids = ['messages', 'chips', 'form', 'input', 'chatBox', 'btnEn', 'btnAr', 'botTitle', 'botSub', 'langLabel'];
const els = {};
ids.forEach((i) => { els[i] = makeEl(i); });

global.document = {
  getElementById: (id) => els[id] || null,
  createElement: () => makeEl('new'),
  documentElement: { lang: 'en' },
};
global.navigator = { language: 'en' };
global.window = global;   // bot.js uses window when it is not a module
// the browser already has window.history (the back/forward list), so app.js must not use that name
Object.defineProperty(global, 'history', { value: { length: 0 }, writable: false, configurable: true });

// ---------- fake server ----------
let calls = [];
let nextChat = { ok: true, body: { text: 'AI ANSWER' } };
let health = { ok: true, body: { ok: true, ai: true, model: 'test' } };
global.fetch = function (url, opts) {
  calls.push({ url: url, body: opts && opts.body ? JSON.parse(opts.body) : null });
  if (url === '/api/health') return Promise.resolve({ ok: health.ok, json: () => Promise.resolve(health.body) });
  if (url === '/api/chat') {
    return Promise.resolve({ ok: nextChat.ok, json: () => Promise.resolve(nextChat.body) });
  }
  return Promise.reject(new Error('no route'));
};

// ---------- load the real page scripts ----------
['js/data.js', 'js/bot.js', 'js/app.js'].forEach((f) => {
  vm.runInThisContext(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), { filename: f });
});

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const lastBubble = () => {
  const c = els.messages.children;
  return c.length ? c[c.length - 1].textContent : '';
};
// the last bot bubble, skipping the small "offline answer" note under it
const lastBotBubble = () => {
  const c = els.messages.children;
  for (let i = c.length - 1; i >= 0; i--) {
    if (c[i].className.indexOf('gd-bubble-bot') > -1) return c[i].textContent;
  }
  return '';
};
const noteShown = () => {
  const c = els.messages.children;
  for (let i = c.length - 1; i >= 0; i--) if (c[i].className === 'gd-note') return true;
  return false;
};
const chatCalls = () => calls.filter((c) => c.url === '/api/chat');

(async function run() {
  await wait(20);

  // 1. the page starts with the welcome message, and the AI is on
  check('welcome message is shown', els.messages.children.length === 1);
  check('health was checked once', calls.filter((c) => c.url === '/api/health').length === 1);
  check('ai flag is true', aiOn === true);

  // 2. an AI answer is used when the server answers
  nextChat = { ok: true, body: { text: 'AI ANSWER: Luxor has Karnak and the Valley of the Kings.' } };
  send('best places in Luxor');
  await wait(30);
  check('AI answer shown in the bubble', lastBubble().indexOf('Karnak') > -1, lastBubble());
  check('the message went to /api/chat once', chatCalls().length === 1);
  check('the chat history has the user message and the AI answer', chatHistory.length === 2 && chatHistory[0].who === 'user' && chatHistory[1].who === 'bot', JSON.stringify(chatHistory));
  check('the chat history sent to the server ends with the user message',
    chatCalls()[0].body.history[chatCalls()[0].body.history.length - 1].who === 'user');
  check('chips are shown after an AI answer', els.chips.children.length > 0);

  // 3. the server fails -> the offline bot answers
  nextChat = { ok: false, body: { fallback: true } };
  const before = chatCalls().length;
  send('how much is the ticket');
  await wait(30);
  const localAnswer = bot.ask('how much is the ticket', 'en').text;
  check('offline bot answered after a server error', lastBotBubble() === localAnswer, lastBotBubble());
  check('a note says the answer came from the offline version', noteShown());
  check('the failed request was still attempted', chatCalls().length === before + 1);

  // 4. a network failure (server down) -> the offline bot answers
  const realFetch = global.fetch;
  global.fetch = function (url, opts) { return Promise.reject(new Error('down')); };
  send('tell me about Aswan');
  await wait(30);
  global.fetch = realFetch;
  check('offline bot answered after the server was down', lastBotBubble() === bot.ask('tell me about Aswan', 'en').text, lastBotBubble());

  // 5. complaint flow stays local, no request is sent
  const beforeComplaint = calls.length;
  send('I want to make a complaint');
  await wait(500);   // the offline answers use a small typing delay
  check('complaint flow answered locally', /name|اسم/i.test(lastBubble()), lastBubble());
  check('no request was sent for the complaint flow', calls.length === beforeComplaint);
  send('Sara Ahmed');
  await wait(500);
  check('complaint flow asked for the email', /email|بريد/i.test(lastBubble()), lastBubble());

  // 6. no AI at all (no key) -> the page never calls /api/chat
  aiOn = false;
  const beforeNoAi = chatCalls().length;
  send('hello');
  await wait(500);
  check('no /api/chat call when the AI is off', chatCalls().length === beforeNoAi);
  check('offline bot answered when the AI is off', lastBubble() === bot.ask('hello', 'en').text, lastBubble());

  // 7. switching language resets the history
  setLang('ar');
  await wait(20);
  check('the chat history is cleared after a language switch', chatHistory.length === 0);
  check('the Arabic welcome message is shown', /[\u0600-\u06FF]/.test(lastBubble()), lastBubble());

  console.log(log.join('\n'));
  console.log('\n' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
