// Guider backend: a small Express API for users, places, bookings,
// saved places and the AI chat.
//
// Run it with:  npm install && npm run server
// It listens on http://localhost:4000
//
// Every route returns JSON. Data lives in server/data/db.json.
import './env.js'        // loads server/.env first
import express from 'express'
import cors from 'cors'
import crypto from 'crypto'
import { readDb, writeDb, newId } from './db.js'
import { seedPlaces } from './seed.js'
import { chatReply } from './chat.js'

const app = express()
app.use(cors())          // the React app runs on a different port
app.use(express.json())

// ---------- small helpers ----------

// Hash a password so we never store it in plain text.
// For a course project a salted sha256 is enough; a real app would use bcrypt.
function hashPassword(password, salt = crypto.randomBytes(8).toString('hex')) {
  const hash = crypto.createHash('sha256').update(salt + password).digest('hex')
  return `${salt}:${hash}`
}

function checkPassword(password, stored) {
  const [salt] = stored.split(':')
  return hashPassword(password, salt) === stored
}

// Create a fake token the frontend can keep in localStorage.
function makeToken(userId) {
  return Buffer.from(`${userId}.${Date.now()}`).toString('base64')
}

// Fill the places table the first time the server starts.
function ensureSeeded() {
  const db = readDb()
  if (db.places.length === 0) {
    db.places = seedPlaces
    writeDb(db)
  }
}

ensureSeeded()

// ---------- health ----------

app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'guider-api', time: new Date().toISOString() })
})

// ---------- places ----------

// GET /api/places?category=beaches&q=siwa
app.get('/api/places', (req, res) => {
  const db = readDb()
  const { category, q } = req.query
  let places = db.places

  if (category && category !== 'all') {
    places = places.filter((p) => p.category === category)
  }
  if (q) {
    const needle = String(q).toLowerCase()
    places = places.filter(
      (p) =>
        p.name.toLowerCase().includes(needle) ||
        p.city.toLowerCase().includes(needle) ||
        (p.tags || []).some((t) => t.toLowerCase().includes(needle))
    )
  }
  res.json({ count: places.length, places })
})

// GET /api/places/:id
app.get('/api/places/:id', (req, res) => {
  const db = readDb()
  const place = db.places.find((p) => p.id === req.params.id)
  if (!place) return res.status(404).json({ error: 'Place not found' })
  res.json({ place })
})

// ---------- users ----------

// POST /api/auth/signup  { name, email, password }
app.post('/api/auth/signup', (req, res) => {
  const { name, email, password } = req.body || {}
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email and password are required' })
  }
  const db = readDb()
  const exists = db.users.find((u) => u.email.toLowerCase() === String(email).toLowerCase())
  if (exists) return res.status(409).json({ error: 'That email already has an account' })

  const user = {
    id: newId('usr'),
    name,
    email,
    password: hashPassword(password),
    createdAt: new Date().toISOString(),
  }
  db.users.push(user)
  writeDb(db)

  // never send the password back
  const { password: _drop, ...safeUser } = user
  res.status(201).json({ user: safeUser, token: makeToken(user.id) })
})

// POST /api/auth/login  { email, password }
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body || {}
  const db = readDb()
  const user = db.users.find((u) => u.email.toLowerCase() === String(email || '').toLowerCase())
  if (!user || !checkPassword(password || '', user.password)) {
    return res.status(401).json({ error: 'Wrong email or password' })
  }
  const { password: _drop, ...safeUser } = user
  res.json({ user: safeUser, token: makeToken(user.id) })
})

// ---------- bookings ----------

// GET /api/bookings?userId=usr_123
app.get('/api/bookings', (req, res) => {
  const db = readDb()
  const { userId } = req.query
  const bookings = userId ? db.bookings.filter((b) => b.userId === userId) : db.bookings
  res.json({ count: bookings.length, bookings })
})

// POST /api/bookings  { userId, placeId, date, travelers, total }
app.post('/api/bookings', (req, res) => {
  const { userId, placeId, date, travelers, total } = req.body || {}
  if (!userId || !placeId) {
    return res.status(400).json({ error: 'userId and placeId are required' })
  }
  const db = readDb()
  const place = db.places.find((p) => p.id === placeId)
  if (!place) return res.status(404).json({ error: 'Place not found' })

  const booking = {
    id: newId('bk'),
    reference: 'GDR-' + Math.random().toString(36).slice(2, 6).toUpperCase() + '-' + Math.floor(1000 + Math.random() * 9000),
    userId,
    placeId,
    placeName: place.name,
    date: date || new Date().toISOString().slice(0, 10),
    travelers: travelers || 1,
    total: total || place.priceEGP || 0,
    status: 'confirmed',
    createdAt: new Date().toISOString(),
  }
  db.bookings.push(booking)
  writeDb(db)
  res.status(201).json({ booking })
})

// DELETE /api/bookings/:id  (cancel a booking)
app.delete('/api/bookings/:id', (req, res) => {
  const db = readDb()
  const before = db.bookings.length
  db.bookings = db.bookings.filter((b) => b.id !== req.params.id)
  if (db.bookings.length === before) return res.status(404).json({ error: 'Booking not found' })
  writeDb(db)
  res.json({ ok: true })
})

// ---------- saved places ----------

// GET /api/saved?userId=usr_123
app.get('/api/saved', (req, res) => {
  const db = readDb()
  const { userId } = req.query
  const rows = userId ? db.saved.filter((s) => s.userId === userId) : db.saved
  // join with the places table so the frontend gets full place objects
  const places = rows.map((r) => db.places.find((p) => p.id === r.placeId)).filter(Boolean)
  res.json({ count: places.length, places })
})

// POST /api/saved  { userId, placeId }
app.post('/api/saved', (req, res) => {
  const { userId, placeId } = req.body || {}
  if (!userId || !placeId) return res.status(400).json({ error: 'userId and placeId are required' })
  const db = readDb()
  const already = db.saved.find((s) => s.userId === userId && s.placeId === placeId)
  if (already) return res.json({ saved: already, already: true })
  const row = { id: newId('sv'), userId, placeId, createdAt: new Date().toISOString() }
  db.saved.push(row)
  writeDb(db)
  res.status(201).json({ saved: row })
})

// DELETE /api/saved/:placeId?userId=...
app.delete('/api/saved/:placeId', (req, res) => {
  const db = readDb()
  const { userId } = req.query
  db.saved = db.saved.filter((s) => !(s.placeId === req.params.placeId && s.userId === userId))
  writeDb(db)
  res.json({ ok: true })
})

// ---------- AI chat ----------

// POST /api/chat  { message, history: [{ role, text }] }
// Uses a real model when OPENAI_API_KEY is set, otherwise answers with the
// built-in mock so the demo always works.
app.post('/api/chat', async (req, res) => {
  const { message, history } = req.body || {}
  if (!message) return res.status(400).json({ error: 'message is required' })
  try {
    const reply = await chatReply(message, history || [])
    res.json({ reply })
  } catch (err) {
    res.status(500).json({ error: 'Chat failed', detail: String(err.message || err) })
  }
})

// ---------- start ----------

const port = process.env.PORT || 4000
app.listen(port, () => {
  console.log(`Guider API running on http://localhost:${port}`)
})
