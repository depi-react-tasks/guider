import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaGoogle, FaFacebookF } from 'react-icons/fa'
import AuthHero from '../components/AuthHero.jsx'
import { api, demoSession, saveSession } from '../lib/api.js'

// Sign-up page. Same design system pieces as the login page.
export default function Signup() {
  const [role, setRole] = useState('traveler')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()

  // Create the account on the backend. Without a backend (the live demo)
  // we just open the profile page so the flow can still be clicked through.
  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setBusy(true)
    const result = await api.signup({ name, email, password })
    setBusy(false)
    if (result === null) {
      // no backend running (the live demo): still treat the visitor as logged in
      demoSession(name)
      return navigate('/home')
    }
    if (result.error) return setError(result.error)
    saveSession(result)
    navigate('/home')
  }

  return (
    <div className="gd-page grid min-h-screen md:grid-cols-2">
      <AuthHero
        city="Dahab"
        temperature="27°C"
        mood="Coastal Breeze"
        tip="Guided coral reef snorkeling + Bedouin canyon dinner"
        tipPlace="Blue Hole Coast, Dahab"
        tipPrice="$40/day"
      />

      <div className="flex flex-col justify-center px-6 py-10 md:px-16">
        <div className="mx-auto w-full max-w-md">
          <span className="gd-eyebrow">Join Guider</span>
          <h1 className="gd-h1 mt-2">Create Your Account</h1>
          <p className="gd-text-soft mt-1">Start your unforgettable journey across Egypt</p>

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
              <span className="gd-label">Full Name</span>
              <input
                type="text"
                placeholder="Mariam Soliman"
                className="gd-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>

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
                minLength={8}
                required
              />
              <span className="gd-text-muted mt-1 block">At least 8 characters with a number or symbol</span>
            </label>

            <label className="gd-row" style={{ alignItems: 'flex-start', gap: 8, color: 'var(--gd-ink-soft)' }}>
              <input type="checkbox" style={{ height: 16, width: 16, marginTop: 3, accentColor: 'var(--gd-primary)' }} />
              <span>
                I agree to Guider's{' '}
                <span style={{ fontWeight: 600, color: 'var(--gd-primary)' }}>Terms of Service</span> and{' '}
                <span style={{ fontWeight: 600, color: 'var(--gd-primary)' }}>Privacy Policy</span>
              </span>
            </label>

            {error && <p className="gd-error">{error}</p>}

            <button className="gd-btn gd-btn-primary gd-btn-full" disabled={busy}>
              {busy ? 'Creating account…' : 'Create Account'}{' '}
              <span className="gd-icon" style={{ fontSize: 18 }}>arrow_forward</span>
            </button>
            <p className="gd-text-muted text-center">
              Demo only: use dummy data and never type a real password. On the live site any email and password creates a demo session.
            </p>
          </form>

          <div className="my-6 flex items-center gap-3 gd-text-muted">
            <span className="h-px flex-1" style={{ background: 'var(--gd-muted2)' }} /> or sign up with{' '}
            <span className="h-px flex-1" style={{ background: 'var(--gd-muted2)' }} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button type="button" className="gd-btn gd-btn-soft gd-btn-full">
              <FaGoogle size={16} /> Sign up with Google
            </button>
            <button type="button" className="gd-btn gd-btn-soft gd-btn-full">
              <FaFacebookF size={16} /> Sign up with Facebook
            </button>
          </div>

          <p className="gd-text-soft mt-8 text-center">
            Already have an account?{' '}
            <Link to="/login" style={{ fontWeight: 700, color: 'var(--gd-primary)' }}>
              Log In
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
