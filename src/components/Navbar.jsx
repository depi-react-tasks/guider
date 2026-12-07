import { Link, useLocation } from 'react-router-dom'
import { FiSearch, FiHeart, FiBell } from 'react-icons/fi'
import { navLinks } from '../data/places.js'
import { isLoggedIn } from '../lib/api.js'

// Top navigation bar, shared by every page.
// Everything here comes from design-system.css (gd- classes), and the icons
// come from react-icons.
export default function Navbar() {
  const { pathname } = useLocation()
  // Simple client-side login flag: set on login / sign up, cleared on sign out.
  const loggedIn = isLoggedIn()

  return (
    <header className="gd-navbar">
      <div className="gd-container gd-navbar-inner">
        {/* Logo */}
        <Link to="/home" className="gd-logo">
          <img src="img/logo-mark.png" alt="Guider logo" style={{ height: 40, width: 'auto' }} />
          <span>Guider</span>
        </Link>

        {/* Links */}
        <nav className="gd-nav-links">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className={pathname === link.to ? 'gd-nav-link gd-active' : 'gd-nav-link'}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="gd-nav-right">
          <button className="gd-icon-btn hidden sm:inline-flex" aria-label="Search">
            <FiSearch size={18} />
          </button>
          <Link to="/saved" className="gd-icon-btn hidden sm:inline-flex" aria-label="Saved">
            <FiHeart size={18} />
          </Link>
          <button className="gd-icon-btn hidden sm:inline-flex" aria-label="Notifications">
            <FiBell size={18} />
          </button>

          {loggedIn ? (
            /* logged in: just the profile avatar */
            <Link to="/profile">
              <img src="img/avatar.jpg" alt="Your profile" className="gd-avatar" />
            </Link>
          ) : (
            /* logged out: log in and sign up live here */
            <>
              <Link to="/login" className="gd-btn gd-btn-outline">Log in</Link>
              <Link to="/signup" className="gd-btn gd-btn-primary">Sign up</Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
