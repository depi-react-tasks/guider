// Offline chat replies for the live demo.
// The same rules live in server/chat.js for the backend. Keeping a copy here
// means the chat works on GitHub Pages where no Node server is running.
// When the backend is running (npm run server) the page uses the API instead.

const rules = [
  {
    match: /(hi|hello|hey|salam|مرحبا|اهلا)/i,
    reply:
      'Hello! I am Guider, your Egypt trip assistant. Tell me how many days you have and what you like (history, beaches, desert) and I will suggest a route.',
  },
  {
    match: /(siwa)/i,
    reply:
      'Siwa is best from October to April. Two nights covers the salt lakes, Shali fortress and a sunset in the Great Sand Sea, at roughly 4,000 EGP per person per day with a driver and an eco-lodge.',
  },
  {
    match: /(fayoum|fayyum|tunis)/i,
    reply:
      'Fayoum works as a day trip from Cairo: Tunis Village pottery, lunch on Lake Qarun and Magic Lake at sunset. It is about 100 km each way, so leave by 8:00 to skip the midday heat.',
  },
  {
    match: /(luxor|aswan|nile|felucca)/i,
    reply:
      'For Luxor and Aswan, four to five days is right: two nights in Luxor for Karnak and the west bank, then the train or a short flight south for a felucca sunset and a Nubian village dinner.',
  },
  {
    match: /(dahab|sinai|diving|blue hole|snorkel)/i,
    reply:
      'Dahab is the easy diving base: shore diving at the Blue Hole, guesthouses on the beach and a 4x4 into the desert canyons. October and April have the best water and air temperatures.',
  },
  {
    match: /(budget|cost|price|how much|egp|dollar|cheap)/i,
    reply:
      'A comfortable day in Egypt is about 4,500 EGP per person: tickets, a private driver, one good meal and a mid-range stay. On 2,500 EGP a day you can use trains and eat local.',
  },
  {
    match: /(safe|safety|woman|women|solo|alone)/i,
    reply:
      'Egypt is generally safe for travellers. Solo women usually find the main annoyance is attention in busy markets: dress modestly away from the coast, use ride-hailing apps at night, and keep your hotel card on you.',
  },
  {
    match: /(ramadan|eid|holiday|closed|friday|opening)/i,
    reply:
      'In Ramadan many restaurants only open after sunset and some sites close earlier. On Fridays mosques are busy at midday prayer, so put museums in the morning or late afternoon.',
  },
  {
    match: /(visa|entry|airport|cairo airport)/i,
    reply:
      'Most visitors get a visa on arrival at Cairo airport for about 25 USD, or an e-visa before flying. Bring the exact cash and use the kiosk inside arrivals to skip the bank queue.',
  },
  {
    match: /(weather|when to go|best time|month|season|heat)/i,
    reply:
      'October to April is the comfortable window across most of Egypt. In summer, plan sightseeing before 10:00 and after 16:00, and put the Red Sea or the Mediterranean coast in the middle of the day.',
  },
]

// Pick a reply. The 600 ms delay in the page makes it feel like it is thinking.
export function mockChatReply(message) {
  const found = rules.find((r) => r.match.test(message))
  if (found) return found.reply
  return 'I can help with routes, costs, the best months and local customs across Egypt. Try asking "four days in Luxor and Aswan" or "is Siwa good in November?"'
}

export const suggestions = [
  'Plan 5 days for a couple in November',
  'Cheapest way to see Luxor and Aswan',
  'Is Siwa worth the drive?',
  'What should I pack for a Nile cruise?',
]
