import { Link, useLocation } from 'react-router-dom'
import { navLinks } from '../data/places.js'

// Top navigation bar, shared by every page.
export default function Navbar() {
  const { pathname } = useLocation()

  return (
    <header className="sticky top-0 z-40 border-b border-surface-muted2 bg-white/95 backdrop-blur">
      <div className="container-page flex h-[72px] items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          {/* the team's logo mark, cropped from their brand sheet */}
          <img src="img/logo-mark.png" alt="Guider logo" className="h-10 w-auto" />
          <span className="text-xl font-extrabold tracking-tight text-primary-ink">Guider</span>
        </Link>

        {/* Links */}
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const active = pathname === link.to
            return (
              <Link
                key={link.label}
                to={link.to}
                className={
                  active
                    ? 'rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white'
                    : 'rounded-full px-4 py-2 text-sm font-semibold text-ink-soft hover:bg-surface-muted'
                }
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <button className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-surface-muted" aria-label="Search">
            <span className="msym text-ink-soft">search</span>
          </button>
          <Link to="/saved" className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-surface-muted" aria-label="Saved">
            <span className="msym text-ink-soft">favorite</span>
          </Link>
          <button className="relative flex h-9 w-9 items-center justify-center rounded-full hover:bg-surface-muted" aria-label="Notifications">
            <span className="msym text-ink-soft">notifications</span>
            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-gold" />
          </button>
          <div className="ml-1 hidden items-center gap-1 rounded-full bg-surface-muted px-2 py-1 text-[10px] font-bold text-ink-soft sm:flex">
            <span className="rounded-full bg-white px-2 py-0.5">EN</span>
            <span className="px-1">عربي</span>
          </div>
          <Link to="/login" className="ml-1">
            <img src="img/avatar.jpg" alt="Traveler Profile" className="h-9 w-9 rounded-full object-cover ring-2 ring-primary-container" />
          </Link>
        </div>
      </div>
    </header>
  )
}
