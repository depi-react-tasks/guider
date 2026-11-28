// Tiny JSON file database.
// We keep everything in one file (server/data/db.json) so the project runs
// with no database server to install. Good enough for a course project.
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dbPath = path.join(__dirname, 'data', 'db.json')

// Read the whole database into memory.
export function readDb() {
  if (!fs.existsSync(dbPath)) return { users: [], places: [], bookings: [], saved: [], chats: [] }
  return JSON.parse(fs.readFileSync(dbPath, 'utf8'))
}

// Write the whole database back. Small file, so this is fine.
export function writeDb(db) {
  fs.mkdirSync(path.dirname(dbPath), { recursive: true })
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2))
}

// Make a short random id like "bk_7f3a91".
export function newId(prefix) {
  return `${prefix}_${Math.random().toString(36).slice(2, 8)}`
}
