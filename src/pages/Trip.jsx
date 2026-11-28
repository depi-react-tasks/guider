import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'

// One booked trip. Data will come from the backend later.
const trip = {
  title: 'Fayoum Oasis & Artisan Sanctuary Day Trip',
  date: 'Wed, Nov 18, 2026',
  travelers: 2,
  reference: 'GDR-FYM-8842',
  image: 'img/gem-fayoum.jpg',
  summary:
    'A serene transition from urban Cairo to the sunken mud-brick ateliers of Tunis Village, turquoise salt-water shorelines and desert waterfalls.',
  stats: [
    { label: 'Total distance', value: '215 km (RT)' },
    { label: 'Est. driving', value: '3h 15m' },
    { label: 'Curated stops', value: '4 locations' },
    { label: 'Carbon offset', value: '100% zero-net' },
  ],
  stops: [
    { time: '08:42', name: 'Kom Oshim', note: 'Pickup & breakfast stop' },
    { time: '10:00', name: 'Tunis Village', note: 'Pottery masterclass with Salma' },
    { time: '13:30', name: 'Sobek Eco-Lodge', note: 'Lunch by the shoreline' },
    { time: '17:00', name: 'Magic Lake', note: 'Sunset & dune camp' },
  ],
  contacts: [
    { name: 'Salma Mansour', role: 'Pottery master, Tunis Village', image: 'img/testimonial-sarah.jpg' },
    { name: 'Osama Ramadan', role: 'Trip coordinator', image: 'img/avatar.jpg' },
  ],
}

export default function Trip() {
  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      <section className="container-page pt-8">
        <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
          <Link to="/home" className="hover:text-primary">Home</Link>
          <span className="msym text-[14px]">chevron_right</span>
          <span>My Trips</span>
          <span className="msym text-[14px]">chevron_right</span>
          <span className="text-ink-soft">Active Expeditions</span>
        </div>

        <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold text-primary">
              <span className="msym text-[14px]">verified</span> Confirmed · {trip.date}
            </span>
            <h1 className="mt-3 text-3xl font-extrabold text-primary-ink md:text-4xl">{trip.title}</h1>
            <p className="mt-2 max-w-2xl text-sm text-ink-soft">{trip.summary}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="btn-soft"><span className="msym text-[18px]">picture_as_pdf</span> Export PDF</button>
            <button className="btn-soft"><span className="msym text-[18px]">event_available</span> Sync Calendar</button>
            <Link to="/gps" className="btn-primary"><span className="msym text-[18px]">near_me</span> Live GPS</Link>
          </div>
        </div>

        <img src={trip.image} alt={trip.title} className="mt-6 h-64 w-full rounded-[28px] object-cover" />

        {/* stats */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trip.stats.map((s) => (
            <div key={s.label} className="card p-5">
              <p className="eyebrow text-ink-muted">{s.label}</p>
              <p className="mt-1 text-lg font-extrabold text-primary-ink">{s.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
          {/* timeline */}
          <div>
            <h2 className="text-2xl font-extrabold text-primary-ink">Timeline</h2>
            <ol className="mt-4 space-y-3">
              {trip.stops.map((stop, i) => (
                <li key={stop.name} className="card flex items-start gap-4 p-4">
                  <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-primary-container text-xs font-bold text-primary-ink">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-primary-ink">{stop.name}</p>
                    <p className="text-xs text-ink-soft">{stop.note}</p>
                  </div>
                  <span className="ml-auto text-xs font-semibold text-primary">{stop.time}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* tickets + contacts */}
          <aside className="space-y-4">
            <div className="card p-5">
              <h3 className="text-sm font-bold text-primary-ink">Booked passes &amp; tickets</h3>
              <p className="mt-1 text-xs text-ink-soft">2 passes · {trip.reference}</p>
              <Link to="/pass" className="btn-primary mt-3 w-full justify-center">
                <span className="msym text-[18px]">qr_code_2</span> Show QR pass
              </Link>
            </div>

            <div className="card p-5">
              <h3 className="text-sm font-bold text-primary-ink">Local hosts &amp; contacts</h3>
              <ul className="mt-3 space-y-3">
                {trip.contacts.map((c) => (
                  <li key={c.name} className="flex items-center gap-3">
                    <img src={c.image} alt={c.name} className="h-9 w-9 rounded-full object-cover" />
                    <div>
                      <p className="text-sm font-semibold text-primary-ink">{c.name}</p>
                      <p className="text-xs text-ink-muted">{c.role}</p>
                    </div>
                    <button className="ml-auto flex h-8 w-8 items-center justify-center rounded-full bg-surface-muted text-primary">
                      <span className="msym text-[18px]">call</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-5">
              <h3 className="text-sm font-bold text-primary-ink">Packing &amp; checklist</h3>
              <ul className="mt-2 space-y-1 text-xs text-ink-soft">
                <li>· Light layers and a hat</li>
                <li>· Reusable water bottle</li>
                <li>· Cash for the pottery studio</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <Footer />
    </div>
  )
}
