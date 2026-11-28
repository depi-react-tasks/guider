// AI chat for the trip planner.
//
// Two modes:
//  1. MOCK (default): answers from a small set of rules, no key needed.
//     This is what the live demo uses, so the chat always works.
//  2. REAL: if you put an API key in server/.env as OPENAI_API_KEY,
//     the same route calls the OpenAI chat API instead.
//
// To switch on the real model:
//   cp server/.env.example server/.env
//   put your key in server/.env
//   npm run server
//
// The frontend does not change. It always calls POST /api/chat.

const OPENAI_URL = 'https://api.openai.com/v1/chat/completions'
const model = () => process.env.OPENAI_MODEL || 'gpt-4o-mini'

// What the model is told about Guider. Keep it short and factual.
const SYSTEM_PROMPT = `You are Guider, a friendly travel assistant for tourism in Egypt.
You help travellers plan trips, pick places, estimate costs in EGP and understand local customs.
Answer in 2-4 short sentences. Suggest real Egyptian places. Never invent prices you are unsure of;
say they are estimates. If the user writes in Arabic, answer in Arabic.`

// ---------- mock brain ----------

const mockRules = [
  {
    match: /(hi|hello|hey|salam|مرحبا|اهلا)/i,
    reply:
      'Hello! I am Guider, your Egypt trip assistant. Tell me how many days you have and what you like (history, beaches, desert) and I will suggest a route.',
  },
  {
    match: /(siwa)/i,
    reply:
      'Siwa is best in October to April. Two nights is enough for the salt lakes, Shali fortress and a sunset in the Great Sand Sea. Expect around 4,000 EGP per person per day with a driver and a simple eco-lodge.',
  },
  {
    match: /(fayoum|fayyum|tunis)/i,
    reply:
      'Fayoum makes a great day trip from Cairo: Tunis Village pottery, Lake Qarun for lunch and Magic Lake at sunset. It is about 100 km each way, so leave by 8:00 to avoid the midday heat.',
  },
  {
    match: /(luxor|aswan|nile|felucca)/i,
    reply:
      'For Luxor and Aswan, four to five days works well: two nights in Luxor for Karnak and the west bank, then a train or short flight south for a felucca sunset and a Nubian village dinner in Aswan.',
  },
  {
    match: /(dahab|sinai|diving|blue hole)/i,
    reply:
      'Dahab is the easy choice for a diving trip: shore diving at the Blue Hole, cheap guesthouses on the beach and a 4x4 into the desert canyons. October and April have the best water and air temperatures.',
  },
  {
    match: /(budget|cost|price|how much|egp|dollar)/i,
    reply:
      'A comfortable day in Egypt runs about 4,500 EGP per person: entry tickets, a private driver, one good meal and a mid-range stay. Budget travellers manage on 2,500 EGP if they use trains and local food.',
  },
  {
    match: /(safe|safety|woman|women|solo)/i,
    reply:
      'Egypt is generally safe for travellers, and solo women usually report the biggest issue is unwanted attention in busy markets. Dress modestly away from the coast, use ride-hailing apps at night and keep a hotel card with you.',
  },
  {
    match: /(ramadan|eid|holiday|closed|friday)/i,
    reply:
      'During Ramadan many restaurants open only after sunset and some sites close earlier. On Fridays, mosques are busy at midday prayer, so plan museum visits for the morning or late afternoon.',
  },
  {
    match: /(visa|entry|airport)/i,
    reply:
      'Most visitors can get a visa on arrival at Cairo airport for around 25 USD, or an e-visa before flying. Bring the exact cash and skip the bank queue by using the kiosk inside arrivals.',
  },
]

// Answer without any API key. Matches a keyword, otherwise gives a helpful default.
export function mockReply(message) {
  const found = mockRules.find((r) => r.match.test(message))
  if (found) return found.reply
  return 'I can help with routes, costs, best months and local customs across Egypt. Ask me something like "four days in Luxor and Aswan" or "is Siwa good in November?"'
}

// ---------- real model ----------

export async function chatReply(message, history = []) {
  const key = process.env.OPENAI_API_KEY
  if (!key) {
    // No key configured: use the mock. This is the normal case for the demo.
    return { text: mockReply(message), source: 'mock' }
  }

  const messages = [
    { role: 'system', content: SYSTEM_PROMPT },
    ...history.slice(-8).map((h) => ({
      role: h.role === 'user' ? 'user' : 'assistant',
      content: h.text,
    })),
    { role: 'user', content: message },
  ]

  const response = await fetch(OPENAI_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({ model: model(), messages, max_tokens: 250, temperature: 0.7 }),
  })

  if (!response.ok) {
    const detail = await response.text()
    throw new Error(`OpenAI error ${response.status}: ${detail.slice(0, 200)}`)
  }

  const data = await response.json()
  const text = data.choices?.[0]?.message?.content?.trim() || mockReply(message)
  return { text, source: 'openai' }
}
