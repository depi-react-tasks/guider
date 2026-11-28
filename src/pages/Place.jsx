import { useParams, Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { placeDetails } from '../data/places.js'

export default function Place() {
  const { id } = useParams()
  const place = placeDetails[id] || placeDetails['siwa-oasis']

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      {/* breadcrumb */}
      <div className="container-page flex items-center gap-2 pt-5 text-xs text-ink-muted">
        <Link to="/home" className="hover:text-primary">Home</Link>
        <span className="msym text-[14px]">chevron_right</span>
        <Link to="/explore" className="hover:text-primary">Explore Egypt</Link>
        <span className="msym text-[14px]">chevron_right</span>
        <span className="text-ink-soft">{place.city}</span>
      </div>

      {/* hero */}
      <section className="container-page mt-4">
        <div className="relative overflow-hidden rounded-[28px]">
          <img src={place.image} alt={place.name} className="h-[380px] w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-8 text-white md:flex-row md:items-end md:justify-between">
            <div>
              <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-primary-container">
                {place.weather}
              </span>
              <h1 className="mt-3 text-3xl font-extrabold md:text-4xl">{place.name}</h1>
              <p className="mt-2 flex items-center gap-3 text-sm text-white/80">
                <span className="flex items-center gap-1">
                  <span className="msym msym-fill text-[16px] text-gold">star</span>
                  {place.rating} ({place.reviews} reviews)
                </span>
                <span className="flex items-center gap-1">
                  <span className="msym text-[16px]">location_on</span> {place.city}
                </span>
              </p>
            </div>
            <button className="btn-primary bg-primary-container text-primary-ink hover:bg-white">
              <span className="msym text-[18px]">favorite</span> Save to Wishlist
            </button>
          </div>
        </div>
      </section>

      {/* body */}
      <section className="container-page mt-10 grid gap-8 lg:grid-cols-[1fr_340px]">
        <div>
          <p className="text-base leading-relaxed text-ink-soft">{place.intro}</p>

          <h2 className="mt-8 text-2xl font-extrabold text-primary-ink">What makes it special</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {place.highlights.map((item) => (
              <div key={item.title} className="card p-5">
                <span className="msym text-primary">{item.icon}</span>
                <h3 className="mt-2 text-sm font-bold text-primary-ink">{item.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{item.text}</p>
              </div>
            ))}
          </div>

          <h2 className="mt-8 text-2xl font-extrabold text-primary-ink">Gallery</h2>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {place.gallery.map((photo, i) => (
              <img key={i} src={photo} alt={place.name + ' photo ' + (i + 1)} className="h-32 w-full rounded-card object-cover" />
            ))}
          </div>

          <h2 className="mt-8 text-2xl font-extrabold text-primary-ink">Guides &amp; local hosts</h2>
          <div className="mt-4 space-y-3">
            {place.guides.map((guide) => (
              <div key={guide.name} className="card flex items-center justify-between gap-3 p-4">
                <div className="flex items-center gap-3">
                  <img src={guide.image} alt={guide.name} className="h-11 w-11 rounded-full object-cover" />
                  <div>
                    <p className="text-sm font-bold text-primary-ink">{guide.name}</p>
                    <p className="text-xs text-ink-soft">{guide.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1 text-xs font-bold text-ink">
                    <span className="msym msym-fill text-[14px] text-gold">star</span> {guide.rating}
                  </span>
                  <button className="btn-outline text-xs">Contact</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* booking card */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="card p-5">
            <p className="text-xs text-ink-muted">Starting from</p>
            <p className="text-2xl font-extrabold text-primary-ink">{place.price}</p>
            <p className="mt-1 text-xs text-ink-soft">per person · includes local guide</p>

            <div className="mt-4 space-y-2">
              <label className="block text-xs font-semibold text-ink-soft">Date</label>
              <input type="date" className="input" />
              <label className="block text-xs font-semibold text-ink-soft">Travelers</label>
              <select className="input">
                <option>2 Travelers</option>
                <option>Solo Adventurer</option>
                <option>Family (3-5)</option>
                <option>Group (6+)</option>
              </select>
            </div>

            <Link to="/activity" className="btn-primary mt-4 w-full justify-center">Choose activity & guide</Link>
            <Link to="/checkout" className="btn-outline mt-2 w-full justify-center">Book this experience</Link>
            <p className="mt-3 text-center text-[11px] text-ink-muted">Free cancellation up to 48 hours before</p>
          </div>
        </aside>
      </section>

      <Footer />
    </div>
  )
}
