// Talks to the backend in /server.
//
// On the live demo (GitHub Pages) there is no backend running, so every call
// here quietly falls back to the local mock data. That way the site always
// works when someone opens the link, and the same code uses the real API
// when you run `npm run server` locally.
//
// To point the frontend at a deployed backend later, set VITE_API_URL,
// for example: VITE_API_URL=https://guider-api.example.com npm run build

const BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000'

async function request(path, options = {}) {
  try {
    const response = await fetch(`${BASE}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    })
    const data = await response.json().catch(() => ({}))
    if (!response.ok) return { error: data.error || `API ${response.status}` }
    return data
  } catch (error) {
    // No backend reachable: the caller decides what to show instead.
    return null
  }
}

export const api = {
  health: () => request('/api/health'),

  places: (params = '') => request(`/api/places${params}`),
  place: (id) => request(`/api/places/${id}`),

  signup: (body) => request('/api/auth/signup', { method: 'POST', body: JSON.stringify(body) }),
  login: (body) => request('/api/auth/login', { method: 'POST', body: JSON.stringify(body) }),

  bookings: (userId) => request(`/api/bookings?userId=${userId}`),
  createBooking: (body) => request('/api/bookings', { method: 'POST', body: JSON.stringify(body) }),
  cancelBooking: (id) => request(`/api/bookings/${id}`, { method: 'DELETE' }),

  saved: (userId) => request(`/api/saved?userId=${userId}`),
  savePlace: (body) => request('/api/saved', { method: 'POST', body: JSON.stringify(body) }),
  unsavePlace: (placeId, userId) => request(`/api/saved/${placeId}?userId=${userId}`, { method: 'DELETE' }),

  chat: (message, history) =>
    request('/api/chat', { method: 'POST', body: JSON.stringify({ message, history }) }),
}

// Small helper used by the auth pages: keep the token and user in localStorage.
export function saveSession(data) {
  if (!data) return
  localStorage.setItem('guider_token', data.token || '')
  localStorage.setItem('guider_user', JSON.stringify(data.user || {}))
}

export function currentUser() {
  try {
    return JSON.parse(localStorage.getItem('guider_user') || 'null')
  } catch {
    return null
  }
}
