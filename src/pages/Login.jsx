import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthHero from '../components/AuthHero.jsx'

export default function Login() {
  const [role, setRole] = useState('traveler')

  return (
    <div className="grid min-h-screen bg-surface md:grid-cols-2">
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
        <Link to="/" className="mb-8 flex items-center gap-1 text-sm font-semibold text-ink-soft hover:text-primary">
          <span className="msym text-[18px]">arrow_back</span> Back to Home
        </Link>

        <div className="mx-auto w-full max-w-md">
          <span className="eyebrow text-primary">Welcome back</span>
          <h1 className="mt-2 text-3xl font-extrabold text-primary-ink">Welcome Back!</h1>
          <p className="mt-1 text-sm text-ink-soft">Login to continue your journey</p>

          {/* account type */}
          <div className="mt-6 grid grid-cols-2 gap-2">
            <button
              onClick={() => setRole('traveler')}
              className={
                'flex items-center justify-center gap-2 rounded-control border px-4 py-3 text-sm font-semibold transition ' +
                (role === 'traveler'
                  ? 'border-primary bg-primary/5 text-primary'
                  : 'border-surface-muted2 bg-white text-ink-soft')
              }
            >
              <span className="msym text-[18px]">public</span> Traveler
            </button>
            <button
              onClick={() => setRole('guide')}
              className={
                'flex items-center justify-center gap-2 rounded-control border px-4 py-3 text-sm font-semibold transition ' +
                (role === 'guide'
                  ? 'border-primary bg-primary/5 text-primary'
                  : 'border-surface-muted2 bg-white text-ink-soft')
              }
            >
              <span className="msym text-[18px]">explore</span> Local Guide
            </button>
          </div>

          <form className="mt-6 space-y-4" onSubmit={(e) => e.preventDefault()}>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-ink-soft">Email Address</span>
              <input type="email" placeholder="you@example.com" className="input" />
            </label>

            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-ink-soft">Password</span>
              <input type="password" placeholder="••••••••" className="input" />
            </label>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-ink-soft">
                <input type="checkbox" className="h-4 w-4 accent-primary" /> Remember me
              </label>
              <button type="button" className="font-semibold text-primary">
                Forgot Password?
              </button>
            </div>

            <button className="btn-primary w-full justify-center">
              Login <span className="msym text-[18px]">arrow_forward</span>
            </button>
          </form>

          <div className="my-6 flex items-center gap-3 text-xs text-ink-muted">
            <span className="h-px flex-1 bg-surface-muted2" /> or continue with <span className="h-px flex-1 bg-surface-muted2" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button className="btn-soft justify-center">Continue with Google</button>
            <button className="btn-soft justify-center">Continue with Facebook</button>
          </div>

          <p className="mt-8 text-center text-sm text-ink-soft">
            Don't have an account?{' '}
            <Link to="/signup" className="font-bold text-primary">
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
