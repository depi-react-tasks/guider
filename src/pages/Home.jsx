import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import SearchBar from '../components/SearchBar.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import PlaceCard from '../components/PlaceCard.jsx'
import { categories, destinations, hiddenGems, heroSlides, planSteps } from '../data/places.js'
import { isLoggedIn } from '../lib/api.js'

// Home page. The look comes from design-system.css: gd-page, gd-hero,
// gd-card, gd-chip, gd-btn and so on. Only the grid/spacing uses tailwind.
export default function Home() {
  // Simple carousel: change the hero photo every 6 seconds.
  const [slide, setSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((current) => (current + 1) % heroSlides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="gd-page">
      <Navbar />

      {/* ---------- HERO ---------- */}
      <section className="gd-container" style={{ paddingTop: 'var(--gd-space-6)' }}>
        <div className="relative overflow-hidden" style={{ borderRadius: 'var(--gd-radius-hero)' }}>
          {heroSlides.map((item, index) => (
            <img
              key={item.place}
              src={item.image}
              alt={item.place}
              className={
                'h-[460px] w-full object-cover transition-opacity duration-1000 ' +
                (index === slide ? 'opacity-100' : 'absolute inset-0 opacity-0')
              }
            />
          ))}

          {/* dark gradient so the text stays readable */}
          <div className="absolute inset-0 bg-gradient-to-r from-deep/85 via-deep/55 to-deep/10" />

          {/* handwritten note, like the original design */}
          <span
            className="gd-script absolute right-8 top-6 hidden md:block"
            style={{ color: 'var(--gd-gold)', fontSize: 20 }}
          >
            More than just tourist spots!
          </span>

          <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-14">
            <span className="gd-eyebrow" style={{ color: 'var(--gd-primary-container)' }}>Welcome to Guider</span>
            <h1 className="gd-h1 mt-3" style={{ color: '#fff' }}>
              Discover Beyond <br />
              <span style={{ color: 'var(--gd-primary-container)' }}>the Known.</span>
            </h1>
            <p className="gd-text mt-4 max-w-xl" style={{ color: 'rgba(255,255,255,.8)' }}>
              Explore the most loved places and hidden gems across Egypt — from iconic landmarks to ancient local
              treasures.
            </p>

            <div className="mt-8">
              <SearchBar />
            </div>

            <div className="mt-6 flex items-center gap-3">
              {heroSlides.map((item, index) => (
                <button
                  key={item.place}
                  onClick={() => setSlide(index)}
                  aria-label={'Show ' + item.place}
                  style={{
                    height: 8,
                    border: 0,
                    cursor: 'pointer',
                    borderRadius: 'var(--gd-radius-pill)',
                    width: index === slide ? 24 : 8,
                    background: index === slide ? 'var(--gd-primary-container)' : 'rgba(255,255,255,.5)',
                  }}
                />
              ))}
              <span className="gd-text-muted ml-2" style={{ color: 'rgba(255,255,255,.7)' }}>
                {heroSlides[slide].place}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- CATEGORY CHIPS ---------- */}
      <section className="gd-container gd-mt-6">
        <div className="gd-chips">
          {categories.map((cat) => (
            <button key={cat.label} className="gd-chip gd-row" style={{ gap: 6 }}>
              <span className="gd-icon" style={{ fontSize: 18, color: 'var(--gd-primary)' }}>{cat.icon}</span>
              {cat.label}
            </button>
          ))}
          <button className="gd-chip gd-row" style={{ gap: 6 }}>
            More <span className="gd-icon" style={{ fontSize: 18 }}>expand_more</span>
          </button>
        </div>
      </section>

      {/* ---------- POPULAR DESTINATIONS ---------- */}
      <section className="gd-container gd-mt-6" style={{ marginTop: 'var(--gd-space-14)' }}>
        <SectionHeader
          icon="explore"
          title="Popular Destinations"
          subtitle="Discover Egypt's most iconic wonders and vibrant sights"
          to="/explore"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((place) => (
            <PlaceCard key={place.id} place={place} />
          ))}
        </div>
      </section>

      {/* ---------- HIDDEN GEMS ---------- */}
      <section className="gd-container" style={{ marginTop: 'var(--gd-space-14)' }}>
        <SectionHeader
          icon="diamond"
          title="Hidden Gems"
          subtitle="Unseen Egypt. Authentic & unforgettable experiences off the beaten path."
          to="/hidden-gems"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {hiddenGems.map((place) => (
            <PlaceCard key={place.id} place={place} />
          ))}
        </div>
      </section>

      {/* ---------- AI CONCIERGE ---------- */}
      <section className="gd-container" style={{ marginTop: 'var(--gd-space-14)' }}>
        <div className="gd-hero grid md:grid-cols-[1.1fr_0.9fr]" style={{ padding: 0 }}>
          <div style={{ padding: 'var(--gd-space-8)' }}>
            <span className="gd-eyebrow" style={{ color: 'var(--gd-primary-container)' }}>AI Concierge</span>
            <h2 className="gd-h2 mt-2" style={{ color: '#fff' }}>Plan Your Trip</h2>
            <p className="gd-text mt-2 max-w-sm" style={{ color: 'rgba(255,255,255,.7)' }}>
              Let our AI trip planner create your custom journey in Egypt!
            </p>

            <div className="gd-form mt-6">
              <label>
                <span className="gd-label" style={{ color: 'rgba(255,255,255,.7)' }}>Your Preferred Vibe / City</span>
                <select className="gd-input">
                  <option>Cairo &amp; Pyramids Highlights</option>
                  <option>Luxor &amp; Aswan Nile Cruise</option>
                  <option>Sinai Coastal &amp; Bedouin Trek</option>
                  <option>Siwa Oasis &amp; Salt Pools</option>
                </select>
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label>
                  <span className="gd-label" style={{ color: 'rgba(255,255,255,.7)' }}>Budget Tier</span>
                  <select className="gd-input">
                    <option>Balanced ($$)</option>
                    <option>Backpacker ($)</option>
                    <option>Luxury / Private ($$$)</option>
                  </select>
                </label>
                <label>
                  <span className="gd-label" style={{ color: 'rgba(255,255,255,.7)' }}>Travelers</span>
                  <select className="gd-input">
                    <option>2 Travelers</option>
                    <option>Solo Adventurer</option>
                    <option>Family (3-5)</option>
                    <option>Group (6+)</option>
                  </select>
                </label>
              </div>

              <Link
                to={isLoggedIn() ? '/planner' : '/login'}
                className="gd-btn gd-btn-primary gd-btn-full"
                style={{ background: 'var(--gd-primary-container)', color: 'var(--gd-primary-ink)' }}
              >
                <span className="gd-icon" style={{ fontSize: 18 }}>auto_awesome</span> Plan My Trip
              </Link>
            </div>
          </div>

          <div style={{ padding: 'var(--gd-space-8)', background: 'rgba(255,255,255,.05)' }}>
            <div className="flex items-center justify-between">
              <span className="gd-eyebrow" style={{ color: 'rgba(255,255,255,.6)' }}>Suggested 3-Day Outline</span>
              <span className="gd-badge" style={{ background: 'rgba(244,180,70,.2)', color: 'var(--gd-gold)' }}>
                Est: $420 / pers
              </span>
            </div>
            <ul className="mt-5 space-y-4" style={{ listStyle: 'none', padding: 0 }}>
              {planSteps.map((step) => (
                <li key={step.day} className="flex gap-3">
                  <span
                    className="flex flex-none items-center justify-center text-xs font-bold"
                    style={{
                      height: 32,
                      width: 32,
                      borderRadius: 'var(--gd-radius-pill)',
                      background: 'var(--gd-primary-container)',
                      color: 'var(--gd-primary-ink)',
                    }}
                  >
                    {step.day}
                  </span>
                  <p className="pt-1.5 text-sm" style={{ color: 'rgba(255,255,255,.8)' }}>{step.title}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- TESTIMONIAL ---------- */}
      <section className="gd-container" style={{ marginTop: 'var(--gd-space-14)' }}>
        <div className="gd-card">
          <div className="gd-card-body" style={{ padding: 'var(--gd-space-8)' }}>
            <span className="gd-icon" style={{ fontSize: 36, color: 'var(--gd-primary)' }}>format_quote</span>
            <h2 className="gd-h2 mt-2">What Our Travelers Say</h2>
            <div className="gd-rating gd-row mt-3" style={{ gap: 2, color: 'var(--gd-gold)' }}>
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star} className="gd-icon" style={{ fontSize: 18, fontVariationSettings: "'FILL' 1" }}>
                  star
                </span>
              ))}
            </div>
            <p className="mt-4 max-w-2xl" style={{ fontSize: 'var(--gd-fs-lg)', lineHeight: 1.6, color: 'var(--gd-ink-soft)' }}>
              "Guider helped me find amazing hidden spots in Egypt that no commercial agency offered. The Siwa salt lake
              camp was completely unforgettable!"
            </p>
            <div className="gd-row mt-6">
              <img src="img/testimonial-sarah.jpg" alt="Sarah Ahmed" style={{ height: 44, width: 44, borderRadius: '50%', objectFit: 'cover' }} />
              <div>
                <p className="gd-h3">Sarah Ahmed</p>
                <p className="gd-text-muted">Traveled to Siwa &amp; Dahab</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
