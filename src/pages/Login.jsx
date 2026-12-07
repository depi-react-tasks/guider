import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaGoogle, FaFacebookF } from 'react-icons/fa'
import AuthHero from '../components/AuthHero.jsx'
import { api, demoSession, isLoggedIn, saveSession } from '../lib/api.js'

// Login page: photo panel on one side, form on the other.
// The form pieces come from design-system.css (gd-form, gd-input, gd-toggle).
export default function Login() {
  const [role, setRole] = useState('traveler')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()

  // Already logged in (from an earlier visit)? Go straight into the app.
  useEffect(() => {
    if (isLoggedIn()) navigate('/home', { replace: true })
  }, [navigate])

  // Ask the backend to log in. On the live demo there is no backend, so we
  // simply open the profile page instead (demo mode).
  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setBusy(true)
    const result = await api.login({ email, password })
    setBusy(false)
    if (result === null) {
      // no backend running (the live demo): still treat the visitor as logged in
      demoSession()
      return navigate('/home')
    }
    if (result.error) return setError(result.error)
    saveSession(result)
    navigate('/home')
  }

  return (
    <div className="gd-page grid min-h-screen md:grid-cols-2">
      <AuthHero
        city="Luxor"
        temperature="25°C"
        mood="Twilight Magic"
        tip="Private evening Luxor temple tour + Karnak light show"
        tipPlace="Luxor Temple, Upper Egypt"
        tipPrice="$38/day"
      />

      {/* ---------- FORM ---------- */}
      <div className="flex flex-col justify-center px-6 py-10 md:px-16">
        <div className="mx-auto w-full max-w-md">
          <span className="gd-eyebrow">Welcome back</span>
          <h1 className="gd-h1 mt-2">Welcome Back!</h1>
          <p className="gd-text-soft mt-1">Login to continue your journey</p>

          {/* account type */}
          <div className="mt-6 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setRole('traveler')}
              className={role === 'traveler' ? 'gd-toggle gd-active gd-row justify-center' : 'gd-toggle gd-row justify-center'}
            >
              <span className="gd-icon" style={{ fontSize: 18 }}>public</span> Traveler
            </button>
            <button
              type="button"
              onClick={() => setRole('guide')}
              className={role === 'guide' ? 'gd-toggle gd-active gd-row justify-center' : 'gd-toggle gd-row justify-center'}
            >
              <span className="gd-icon" style={{ fontSize: 18 }}>explore</span> Local Guide
            </button>
          </div>

          <form className="gd-form mt-6" onSubmit={handleSubmit}>
            <label>
              <span className="gd-label">Email Address</span>
              <input
                type="email"
                placeholder="you@example.com"
                className="gd-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>

            <label>
              <span className="gd-label">Password</span>
              <input
                type="password"
                placeholder="••••••••"
                className="gd-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </label>

            <div className="gd-row" style={{ justifyContent: 'space-between', fontSize: 'var(--gd-fs-base)' }}>
              <label className="gd-row" style={{ gap: 8, color: 'var(--gd-ink-soft)' }}>
                <input type="checkbox" style={{ height: 16, width: 16, accentColor: 'var(--gd-primary)' }} /> Remember me
              </label>
              <button type="button" className="gd-btn" style={{ color: 'var(--gd-primary)', fontWeight: 600, padding: 0 }}>
                Forgot Password?
              </button>
            </div>

            {error && <p className="gd-error">{error}</p>}

            <button className="gd-btn gd-btn-primary gd-btn-full" disabled={busy}>
              {busy ? 'Signing in…' : 'Login'} <span className="gd-icon" style={{ fontSize: 18 }}>arrow_forward</span>
            </button>
            <p className="gd-text-muted text-center">
              Demo only: use dummy data and never type a real password. On the live site any email and password opens the app.
            </p>
          </form>

          <div className="my-6 flex items-center gap-3 gd-text-muted">
            <span className="h-px flex-1" style={{ background: 'var(--gd-muted2)' }} /> or continue with{' '}
            <span className="h-px flex-1" style={{ background: 'var(--gd-muted2)' }} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button type="button" className="gd-btn gd-btn-soft gd-btn-full">
              <FaGoogle size={16} /> Continue with Google
            </button>
            <button type="button" className="gd-btn gd-btn-soft gd-btn-full">
              <FaFacebookF size={16} /> Continue with Facebook
            </button>
          </div>

          <p className="gd-text-soft mt-8 text-center">
            New here?{' '}
            <Link to="/signup" style={{ fontWeight: 700, color: 'var(--gd-primary)' }}>
              Create account
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
