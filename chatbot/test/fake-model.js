// fake-model.js - a stand-in for the AI, used only for testing without a real key.
// It answers in the same shape as Gemini, and tells us if the FACTS block arrived.
const http = require('http');

// FAIL_FIRST=1 makes the first request fail, to check the server's retry
let seen = 0;

http.createServer((req, res) => {
  seen++;
  if (process.env.FAIL_FIRST && seen === 1) {
    res.writeHead(500, { 'Content-Type': 'application/json' });
    return res.end('{"error":"busy"}');
  }
  let raw = '';
  req.on('data', (c) => { raw += c; });
  req.on('end', () => {
    let body = {};
    try { body = JSON.parse(raw); } catch (e) {}
    const sys = (body.systemInstruction && body.systemInstruction.parts && body.systemInstruction.parts[0].text) || '';
    const msgs = body.contents || [];
    const last = msgs.length ? msgs[msgs.length - 1].parts[0].text : '';
    const answer = 'AI ANSWER. got "' + last + '". roles=' + msgs.map((m) => m.role).join(',') +
      '. facts_luxor=' + (sys.indexOf('Luxor') > -1) +
      ' facts_luxor_ar=' + (sys.indexOf('الأقصر') > -1) + ' facts_contact=' + (sys.indexOf('CONTACT') > -1);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ candidates: [{ content: { parts: [{ text: answer }] } }] }));
  });
}).listen(process.env.PORT || 4100, () => console.log('fake model on ' + (process.env.PORT || 4100)));
