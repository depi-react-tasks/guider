// Talks to the backend in /server.
//
// We use axios for the requests, so every call goes through one client with
// the same base url and the same error handling.
//
// On the live demo (GitHub Pages) there is no backend running, so every call
// here quietly falls back to the local mock data. That way the site always
// works when someone opens the link, and the same code uses the real API
// when you run `npm run server` locally.
//
// To point the frontend at a deployed backend later, set VITE_API_URL,
// for example: VITE_API_URL=https://guider-api.example.com npm run build

import axios from 'axios'

const BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000'

// One client for the whole app.
const client = axios.create({
  baseURL: BASE,
  timeout: 8000,
  headers: { 'Content-Type': 'application/json' },
})

async function request(path, options = {}) {
  try {
    const response = await client.request({ url: path, ...options })
    return response.data
  } catch (error) {
    // The server answered, but with an error: show its message.
    if (error.response) {
      const data = error.response.data || {}
      return { error: data.error || `API ${error.response.status}` }
    }
    // Nothing answered (the live demo has no server): the caller decides
    // what to show instead.
    return null
  }
}

export const api = {
  health: () => request('/api/health'),

  places: (params = '') => request(`/api/places${params}`),
  place: (id) => request(`/api/places/${id}`),

  signup: (body) => request('/api/auth/signup', { method: 'POST', data: body }),
  login: (body) => request('/api/auth/login', { method: 'POST', data: body }),

  bookings: (userId) => request(`/api/bookings?userId=${userId}`),
  createBooking: (body) => request('/api/bookings', { method: 'POST', data: body }),
  cancelBooking: (id) => request(`/api/bookings/${id}`, { method: 'DELETE' }),

  saved: (userId) => request(`/api/saved?userId=${userId}`),
  savePlace: (body) => request('/api/saved', { method: 'POST', data: body }),
  unsavePlace: (placeId, userId) => request(`/api/saved/${placeId}?userId=${userId}`, { method: 'DELETE' }),

  chat: (message, history) => request('/api/chat', { method: 'POST', data: { message, history } }),
}

// Login state for the demo.
// A brand-new visitor starts at login; once someone logs in or registers we
// remember them so they go straight into the app next time.
// We write to both localStorage and sessionStorage because some in-app
// browsers (WhatsApp, Instagram) clear one of them between pages.
function setItem(key, value) {
  try {
    localStorage.setItem(key, value)
  } catch (e) {
    /* storage can be blocked in private mode */
  }
  try {
    sessionStorage.setItem(key, value)
  } catch (e) {
    /* ignore */
  }
}

function getItem(key) {
  try {
    const value = localStorage.getItem(key)
    if (value) return value
  } catch (e) {
    /* ignore */
  }
  try {
    return sessionStorage.getItem(key)
  } catch (e) {
    return null
  }
}

function removeItem(key) {
  try {
    localStorage.removeItem(key)
  } catch (e) {
    /* ignore */
  }
  try {
    sessionStorage.removeItem(key)
  } catch (e) {
    /* ignore */
  }
}

export function saveSession(data) {
  if (!data) return
  setItem('guider_token', data.token || '')
  setItem('guider_user', JSON.stringify(data.user || {}))
}

// The live demo has no backend, so a click on Login still has to count as
// logged in. This saves a small demo user and the navbar reacts to it.
export function demoSession(name = 'Nour Mansour', email = 'demo@guider.eg') {
  const user = { id: 'usr_demo', name, email, demo: true }
  setItem('guider_token', 'demo-token')
  setItem('guider_user', JSON.stringify(user))
  return user
}

export function isLoggedIn() {
  return Boolean(getItem('guider_token'))
}

export function signOut() {
  removeItem('guider_token')
  removeItem('guider_user')
}

export function currentUser() {
  try {
    return JSON.parse(getItem('guider_user') || 'null')
  } catch {
    return null
  }
}
