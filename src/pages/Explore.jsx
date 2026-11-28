import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import PageHero from '../components/PageHero.jsx'
import PlaceCard from '../components/PlaceCard.jsx'
import { exploreCategories, explorePlaces, governorates, quickVibes } from '../data/places.js'
import { api, isLoggedIn } from '../lib/api.js'

export default function Explore() {
  // Filters are local state. The list comes from the API when the backend is
  // running, otherwise from the built-in data so the demo always works.
  const [category, setCategory] = useState('All Categories')
  const [vibe, setVibe] = useState('All Vibes')
  const [query, setQuery] = useState('')
  const [places, setPlaces] = useState(explorePlaces)

  useEffect(() => {
    let alive = true
    api.places().then((data) => {
      // only use the API list if it returned places with the fields we render
      if (alive && data?.places?.length && data.places[0].city) setPlaces(data.places)
    })
    return () => {
      alive = false
    }
  }, [])

  const results = places.filter((place) => {
    const matchQuery = place.name.toLowerCase().includes(query.toLowerCase())
    const matchCategory = category === 'All Categories' || place.category === category
    return matchQuery && matchCategory
  })

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      <PageHero
        eyebrow="Egyptian Destinations Directory"
        title="Explore Egypt"
        subtitle="Find the best places, from iconic ancient wonders to tranquil oases, coastal coral reefs and authentic local experiences."
      >
        {/* search + governorate */}
        <div className="mt-7 flex flex-col gap-3 md:flex-row md:items-center">
          <div className="flex flex-1 items-center gap-2 rounded-full bg-white px-5 py-3">
            <span className="msym text-ink-muted">search</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search places, ancient temples, beaches, food..."
              className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
            />
          </div>
          <select className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink">
            {governorates.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
          <button className="btn-primary justify-center bg-primary-container text-primary-ink hover:bg-white">Search</button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-white/50">Quick Vibes:</span>
          {quickVibes.map((item) => (
            <button
              key={item}
              onClick={() => setVibe(item)}
              className={
                'rounded-full px-3 py-1.5 text-xs font-semibold transition ' +
                (vibe === item ? 'bg-primary-container text-primary-ink' : 'bg-white/10 text-white/80 hover:bg-white/20')
              }
            >
              {item}
            </button>
          ))}
        </div>
      </PageHero>

      <section className="container-page mt-10">
        <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
          {/* sidebar */}
          <aside className="space-y-6">
            <div className="card p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-primary-ink">Categories</h3>
                <button onClick={() => setCategory('All Categories')} className="text-xs font-semibold text-primary">
                  Reset All
                </button>
              </div>
              <ul className="mt-3 space-y-1">
                {exploreCategories.map((cat) => (
                  <li key={cat.label}>
                    <button
                      onClick={() => setCategory(cat.label)}
                      className={
                        'flex w-full items-center justify-between rounded-control px-3 py-2 text-sm transition ' +
                        (category === cat.label ? 'bg-primary/10 font-bold text-primary' : 'text-ink-soft hover:bg-surface-muted')
                      }
                    >
                      <span className="flex items-center gap-2">
                        <span className="msym text-[18px]">{cat.icon}</span>
                        {cat.label}
                      </span>
                      <span className="text-xs text-ink-muted">{cat.count}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-card bg-deep p-5 text-white">
              <span className="eyebrow text-primary-container">AI Concierge</span>
              <p className="mt-2 text-sm text-white/80">
                Want a custom 5-day itinerary based on your budget and travel dates?
              </p>
              <Link
                to={isLoggedIn() ? '/planner' : '/login'}
                className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-primary-container"
              >
                Generate Plan Free <span className="msym text-[16px]">arrow_forward</span>
              </Link>
            </div>
          </aside>

          {/* results */}
          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-ink-soft">
                Showing <span className="font-bold text-ink">{results.length}</span> of 128 curated destinations
              </p>
              <select className="rounded-full border border-outline bg-white px-4 py-2 text-xs font-semibold text-ink-soft">
                <option>Recommended</option>
                <option>Highest Rated</option>
                <option>Most Reviewed</option>
                <option>Price: Low to High</option>
              </select>
            </div>

            {results.length === 0 ? (
              <div className="card p-10 text-center text-sm text-ink-soft">
                Nothing matches that filter yet. Try another category.
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {results.map((place) => (
                  <Link key={place.id} to="/place/siwa-oasis">
                    <PlaceCard place={place} />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
