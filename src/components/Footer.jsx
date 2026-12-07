import { Link } from 'react-router-dom'
import { BUILD } from '../lib/version.js'

const columns = [
  {
    title: 'Highlights',
    links: ['Iconic Pyramids', 'Oasis Safaris', 'AI Trip Planner', 'Authentic Experiences'],
  },
  {
    title: 'Experiences',
    links: ['Nile Private Felucca', 'Nubian Culture & Cuisine', 'Bedouin Mountain Dinners', 'Certified Egyptologist Guides'],
  },
  {
    title: 'Support & Vision',
    links: ['Egypt Vision 2030', 'Eco-Tourism Standards', 'Emergency Helplines', 'Privacy & Terms'],
  },
]

// Footer with the newsletter box and the link columns from the design.
export default function Footer() {
  return (
    <footer className="gd-footer">
      <div className="gd-container gd-footer-inner">
        {/* Newsletter */}
        <div className="flex flex-col gap-6 border-b border-white/10 pb-10 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-2xl font-extrabold text-white">Stay Updated</h3>
            <p className="mt-1 max-w-md text-sm text-white/70">
              Get secret itinerary drops, seasonal Nile discounts, and local festival invites directly.
            </p>
          </div>
          <form className="gd-subscribe w-full">
            <input type="email" placeholder="Your email address" />
            <button type="button">Subscribe</button>
          </form>
        </div>

        <div className="gd-footer-grid">
          <div>
            <img src="img/logo-lockup-white.png" alt="Guider" style={{ height: 64, width: 'auto' }} />
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              Discover Beyond the Known. Empowering sustainable exploration and smart itineraries across Egypt's
              iconic treasures and community gems.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((item) => (
                  <li key={item}>
                    <Link to="/home">{item}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="gd-footer-bottom">
          <span style={{ color: 'rgba(255,255,255,.35)' }}>Build {BUILD}</span>
          <p>© 2026 Guider. All rights reserved. Built for modern travelers in Egypt.</p>
          <p>Official Smart Tourism Partner</p>
        </div>
      </div>
    </footer>
  )
}
