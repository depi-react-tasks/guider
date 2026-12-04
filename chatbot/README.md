# Guider Chatbot (version 2, with the AI)

A chatbot for the Guider tourism platform. It answers questions about the platform, gives information about Egyptian cities, suggests other places to visit, shows how to contact the team and takes complaints. It works in Arabic and English, with a formal customer service tone.

Version 2 has two parts:

1. **The AI part.** The message goes to a small server (`server/proxy.js`), and the server asks an AI model (Gemini) for the answer. The server sends the model our own data first, so the answers about Guider are true and not made up.
2. **The offline part.** If the server is not running, has no key, or is slow, the page answers by itself with `js/bot.js` (the keyword bot from version 1). The chat never stops working.

The complaint form always runs offline in the page, step by step, so it works even when the AI is down.

## How to run

**Without the AI** (like version 1): open `index.html` in the browser. The chat works with the keyword bot.

**With the AI** (needs Node.js 18 or newer, and an API key):

```
cd server
cp .env.example .env      # then open .env and put your key after GEMINI_API_KEY=
cd ..
node server/proxy.js
```

Then open http://localhost:4000. The server serves the page and answers `/api/chat`.

If you open the page through the server but the key is empty, the page still works and uses the offline bot. `GET /api/health` tells you which mode is running: `{"ok":true,"ai":false}` means no key.

## Where the key lives, and why there is a server

The key must never be inside `index.html` or `js/*.js`. Anyone can open the page source and read it, and then use our free quota.

So the key lives in `server/.env`, which stays on the computer that runs the server. The page calls our server, the server adds the key and calls the AI, and the answer comes back as plain text. The browser never sees the key.

The price for that safety: the page needs the server running. You cannot open `index.html` by itself (file://) and get AI answers, and you cannot host the page alone on a static host and get AI answers either. The server has to be running somewhere: your laptop while you demo it, or a small host later.

`server/.env` is listed in `.gitignore`, so it will not go to GitHub. Do not send the key in chat or put it in a screenshot.

## Files

```
index.html            the page
style.css             a few small styles
design-system.css     Guider design system (colors, buttons, chat bubbles)
js/data.js            the sample data: cities, questions and answers (Arabic + English)
js/bot.js             the offline brain: takes a message, returns an answer
js/app.js             connects the page to the AI server, and to the offline bot
server/proxy.js       the small server: serves the page, and POST /api/chat calls the AI
server/prompt.js      the instructions we give the model, and the Guider facts we send with them
server/.env.example   copy to .env and add the key
test.js               40 test questions and a complaint (offline bot)
test2.js              72 colloquial Arabic/English phrases, checks the topic of each
test/app-test.js      checks the page: AI answer, fallback, complaint flow (fake page, no key)
test/fake-model.js    a stand-in for the AI, so the server can be tested without a key
test/proxy-test.sh    runs the server checks
```

## How the page and the AI talk

1. The page asks `GET /api/health` once. If `ai` is true, the AI is used.
2. When the user sends a message, the page first checks the complaint flow. If a complaint is in progress, it continues offline.
3. Otherwise the page shows "Typing..." and sends `POST /api/chat` with the last messages of the conversation.
4. The server keeps the last 10 messages, adds the instructions and our Guider facts, calls the model, and returns `{ text }`.
5. If anything fails (no key, error, more than 20 messages a minute, more than 15 seconds), the page uses the offline bot instead. The user sees an answer either way.

The conversation is kept in the page (`history` in `js/app.js`) so the model can follow a follow-up question like "and how much is it?".

## What the model is told

`server/prompt.js` holds one system prompt per language. It says: you are the Guider tourism assistant for Egypt, answer in the language of the chat, formal Modern Standard Arabic for Arabic, 2 to 6 sentences, friendly and not robotic, never say "I only answer about tourism" and never refuse a question harshly, use only the facts below for Guider prices and contact details, do not invent them, general Egypt knowledge is fine, emergency numbers 126 / 122 / 123, never ask for a password or a card number.

With every message the server adds a FACTS block built from `js/data.js` by `factsFor()`: the city or the questions that match the message, the contact details, the list of cities we cover, and a note that the prices are demo data. This is what keeps the AI's answers about Guider close to our own data.

## Testing

Offline bot (no key needed):

```
node test.js
node test2.js
```

Page and server (no key needed, uses the fake model):

```
node test/app-test.js
sh test/proxy-test.sh
```

The results of these runs are in `TEST-RESULTS.txt`.

## Language

The chat language is separate from the site language. It starts with the browser language, and the user can switch with the two buttons at the top. Switching starts the chat again in the new language and the page changes to right-to-left for Arabic.

## How to add a question or a city

Open `js/data.js`. Add an object to `GUIDER_DATA.faqs`:

```js
{
  id: 'wifi',
  keys: { en: ['wifi', 'internet'], ar: ['واي فاي', 'انترنت'] },
  answer: { en: 'Free wifi is available in most hotels.', ar: 'الواي فاي المجاني متوفر في أغلب الفنادق.' },
  chips: ['contact'],
}
```

The AI gets the same file as its facts, and the offline bot uses it for its answers, so one edit covers both.

## Using it in React later

`bot.js` only works with text and does not touch the page, so the React chat page can use it directly:

```js
var bot = GuiderBot.createBot()
var reply = bot.ask('How do I book?', 'en')   // { text, chips }
```

For the AI, the React page calls the same `POST /api/chat` with `{ history, lang }`.

## Notes

- All data in this version is made up for the demo: prices, contact details and policies. Replace them with the real ones when the team has them.
- The emergency numbers (Tourist Police 126, Police 122, Ambulance 123) are the official Egyptian numbers.
- The model name is in `server/.env` (`GEMINI_MODEL`, default `gemini-3.5-flash-lite`). Change it there if you want a stronger or cheaper model.
- A key from Google AI Studio is now an "auth key": it is limited to the Gemini API by default. It also belongs to a Google Cloud project, and the free tier may need that project verified before it answers. If the key is refused, the page falls back to the offline bot and the server prints the reason in the terminal.
- The free tier of the model has limits on messages per minute and per day. The server stops one visitor at 20 messages a minute. If the quota runs out, the page falls back to the offline bot, so nothing breaks.
