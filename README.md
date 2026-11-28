# Guider — Egypt tourism app

A student project built from the team's Stitch designs. React front end, small Node backend, and an AI trip planner / chat.

- **Live demo:** https://depi-react-tasks.github.io/guider/
- **Front end:** React + Vite + Tailwind
- **Back end:** Node + Express, data kept in a JSON file
- **Language:** English UI with an Arabic toggle in the nav, prices in EGP with a USD estimate

## Pages

| Page | Route |
| --- | --- |
| Home | `#/` |
| Log in | `#/login` |
| Sign up | `#/signup` |
| Explore | `#/explore` |
| Hidden gems | `#/hidden-gems` |
| Place details | `#/place/:id` |
| Activity & guide picker | `#/activity` |
| Saved places | `#/saved` |
| AI trip planner | `#/planner` |
| Your plan | `#/plan` |
| Checkout | `#/checkout` |
| Booking confirmation | `#/booking` |
| Trip dossier | `#/trip` |
| Live GPS | `#/gps` |
| QR pass | `#/pass` |
| Contacts | `#/contact` |
| AI chat | `#/chat` |
| Profile | `#/profile` |

## Run it locally

```bash
npm install          # front end
npm run dev          # http://localhost:5173

npm run server       # API on http://localhost:4000 (second terminal)
```

The front end works with or without the backend. If the API is not running, every page falls back to the built-in demo data, which is why the GitHub Pages demo works.

## Backend

`server/` is a small Express API:

| Method | Route | What it does |
| --- | --- | --- |
| GET | `/api/health` | checks the server is up |
| GET | `/api/places` | list places, `?category=` and `?q=` filters |
| GET | `/api/places/:id` | one place |
| POST | `/api/auth/signup` | create a user (password is hashed) |
| POST | `/api/auth/login` | log in, returns a token |
| GET | `/api/bookings?userId=` | list a user's bookings |
| POST | `/api/bookings` | create a booking with a reference like `GDR-KWC6-9194` |
| DELETE | `/api/bookings/:id` | cancel a booking |
| GET | `/api/saved?userId=` | saved places for a user |
| POST | `/api/saved` | save a place |
| DELETE | `/api/saved/:placeId?userId=` | remove a saved place |
| POST | `/api/chat` | AI chat reply |

Data lives in `server/data/db.json`. It is created on first run from `server/seed.js` and is not committed to git.

## The AI part

Two pieces, both working today with no key:

1. **Trip planner** (`#/planner`): six questions, then a generated day-by-day plan with prices.
2. **Chat** (`#/chat`): answers about routes, budgets and local customs.

Both use a small built-in script so the demo always responds. To use a real model:

```bash
cp server/.env.example server/.env
# put your key in server/.env as OPENAI_API_KEY=sk-...
npm run server
```

Then `POST /api/chat` calls OpenAI instead of the script, and the chat page picks it up automatically. Nothing else changes.

**What you need to create:** an account at https://platform.openai.com, then an API key at https://platform.openai.com/api-keys. Add credit to the account (a few dollars is plenty for a demo). Keep the key in `server/.env` and never commit it.

## Build and deploy

```bash
npm run build
rm -rf docs && cp -r dist docs && touch docs/.nojekyll
git add -A && git commit -m "your message"
git push origin main
```

GitHub Pages serves the `docs/` folder on `main`. The app uses a hash router, so every page works without server rewrites.

## Structure

```
src/
  components/   navbar, footer, cards, hero
  data/         demo data (places, itinerary)
  lib/          api.js (backend calls), mockChat.js (offline replies)
  pages/        one file per page
server/
  index.js      express routes
  db.js         read/write the JSON file
  seed.js       starter places
  chat.js       mock + real AI reply
```

## Team notes

- Brand colours: primary `#006B5A`, ink `#002425`, deep `#0B4044`, gold `#F4B446`. Fonts: Plus Jakarta Sans, Caveat for the handwritten accents.
- Logo files in `public/img/`: `logo-mark.png`, `logo-lockup-white.png`, `app-icon-512.png`, `favicon.png`.
- Photos are placeholders from free stock; replace them with the team's own shots before the final submission.
