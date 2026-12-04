#!/bin/sh
# checks the small server without any real key, using the fake model
set -u
cd "$(dirname "$0")/.."
pkill -f 'test/fake-model.js' 2>/dev/null
pkill -f 'server/proxy.js' 2>/dev/null
sleep 0.5
node test/fake-model.js > /tmp/fake.log 2>&1 &
GEMINI_API_KEY=fake-key GEMINI_BASE_URL=http://127.0.0.1:4100 PORT=4010 node server/proxy.js > /tmp/proxy1.log 2>&1 &
PORT=4011 node server/proxy.js > /tmp/proxy2.log 2>&1 &
sleep 1

echo "== 1. health with a key"
curl -s http://127.0.0.1:4010/api/health; echo
echo "== 2. health without a key"
curl -s http://127.0.0.1:4011/api/health; echo
echo "== 3. chat with a key (fake model)"
curl -s -X POST http://127.0.0.1:4010/api/chat -H 'Content-Type: application/json' \
  -d '{"history":[{"who":"bot","text":"welcome"},{"who":"user","text":"best places in Luxor"}],"lang":"en"}'; echo
echo "== 4. chat without a key"
curl -s -o /dev/null -w '%{http_code} ' -X POST http://127.0.0.1:4011/api/chat -H 'Content-Type: application/json' \
  -d '{"history":[{"who":"user","text":"hi"}],"lang":"en"}'
curl -s -X POST http://127.0.0.1:4011/api/chat -H 'Content-Type: application/json' \
  -d '{"history":[{"who":"user","text":"hi"}],"lang":"en"}'; echo
echo "== 5. bad request (last message not from the user)"
curl -s -o /dev/null -w '%{http_code}\n' -X POST http://127.0.0.1:4010/api/chat -H 'Content-Type: application/json' \
  -d '{"history":[{"who":"user","text":"hi"},{"who":"bot","text":"hello"}],"lang":"en"}'
echo "== 6. static files allowed / blocked"
for f in / /style.css /js/app.js /server/proxy.js /server/.env /../README.md; do
  printf '%s -> ' "$f"; curl -s -o /dev/null -w '%{http_code}\n' "http://127.0.0.1:4010$f"
done
echo "== 7. arabic message"
curl -s -X POST http://127.0.0.1:4010/api/chat -H 'Content-Type: application/json' \
  -d '{"history":[{"who":"user","text":"ايه احسن اماكن في الاقصر"}],"lang":"ar"}'; echo
echo "== 8. rate limit (22 quick messages, the last ones must be 429)"
codes=''
i=0
while [ $i -lt 22 ]; do
  c=$(curl -s -o /dev/null -w '%{http_code}' -X POST http://127.0.0.1:4010/api/chat -H 'Content-Type: application/json' -d '{"history":[{"who":"user","text":"hi"}],"lang":"en"}')
  codes="$codes$c "
  i=$((i+1))
done
echo "$codes"
echo "== 9. the model fails once, the server retries and still answers"
FAIL_FIRST=1 PORT=4102 node test/fake-model.js > /tmp/fake2.log 2>&1 &
GEMINI_API_KEY=fake-key GEMINI_BASE_URL=http://127.0.0.1:4102 PORT=4012 node server/proxy.js > /tmp/proxy4.log 2>&1 &
sleep 1
curl -s -X POST http://127.0.0.1:4012/api/chat -H 'Content-Type: application/json' \
  -d '{"history":[{"who":"user","text":"hello"}],"lang":"en"}' | head -c 200; echo
grep -c 'model answered 500' /tmp/proxy4.log

pkill -f 'test/fake-model.js'; pkill -f 'server/proxy.js'
