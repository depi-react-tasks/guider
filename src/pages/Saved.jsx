import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { savedPlaces } from '../data/places.js'

export default function Saved() {
  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      <section className="container-page pt-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="eyebrow text-primary">12 Saved</span>
            <h1 className="mt-2 text-3xl font-extrabold text-primary-ink md:text-4xl">My Saved Places</h1>
            <p className="mt-2 max-w-xl text-sm text-ink-soft">
              Curated destinations, ancient wonders and tranquil oases bookmarked for your next bespoke Egyptian
              expedition.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="btn-soft"><span className="msym text-[18px]">add</span> Create New List</button>
            <button className="btn-primary">
              <span className="msym text-[18px]">auto_awesome</span> Build AI Trip from Saved
            </button>
          </div>
        </div>

        {/* quick stats */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            { label: 'Saved Places', value: '12' },
            { label: 'Saved AI Trips', value: '4' },
            { label: 'Custom Lists', value: '3' },
          ].map((stat) => (
            <div key={stat.label} className="card p-5">
              <p className="eyebrow text-ink-muted">{stat.label}</p>
              <p className="mt-1 text-2xl font-extrabold text-primary-ink">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* saved grid */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {savedPlaces.map((place) => (
            <article key={place.id} className="card overflow-hidden">
              <div className="relative h-40">
                <img src={place.image} alt={place.name} className="h-full w-full object-cover" />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-primary">
                  {place.tag}
                </span>
                <button className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-primary">
                  <span className="msym msym-fill text-[18px]">favorite</span>
                </button>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-[15px] font-bold text-primary-ink">{place.name}</h3>
                  <span className="flex items-center gap-1 text-xs font-bold text-ink">
                    <span className="msym msym-fill text-[14px] text-gold">star</span>
                    {place.rating}
                  </span>
                </div>
                <p className="mt-1 flex items-center gap-1 text-xs text-ink-soft">
                  <span className="msym text-[14px] text-ink-muted">pin_drop</span> {place.city}
                </p>
                <p className="mt-3 text-sm font-bold text-primary">
                  {place.price} <span className="font-normal text-ink-muted">• {place.note}</span>
                </p>
                <Link to="/place/siwa-oasis" className="mt-3 flex items-center justify-center gap-1 rounded-full border border-outline py-2 text-xs font-semibold text-primary-ink hover:border-primary hover:text-primary">
                  Add to Itinerary <span className="msym text-[14px]">arrow_forward</span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* AI cluster callout */}
        <div className="mt-8 flex flex-col gap-4 rounded-[28px] bg-deep p-7 text-white md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow text-primary-container">AI Smart Cluster</span>
            <h2 className="mt-2 text-xl font-extrabold">Detected Cairo &amp; Giza proximity</h2>
            <p className="mt-2 text-sm text-white/70">
              You saved 2 spots in Cairo &amp; Giza. Want Guider AI to combine them into one seamless day with a sunset
              felucca ride and a local food guide?
            </p>
          </div>
          <button className="btn-primary whitespace-nowrap bg-primary-container text-primary-ink hover:bg-white">
            Generate 1-Day Cairo Route
          </button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
