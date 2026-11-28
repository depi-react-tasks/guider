// Loads server/.env without any extra package.
// Node 20 can do this with --env-file, but this keeps `npm run server` simple.
import fs from 'fs'

const path = new URL('./.env', import.meta.url)

if (fs.existsSync(path)) {
  const lines = fs.readFileSync(path, 'utf8').split('\n')
  for (const line of lines) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/)
    if (match && !process.env[match[1]]) {
      process.env[match[1]] = match[2].replace(/^["']|["']$/g, '')
    }
  }
}
