import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'

// Pick an activity at a place and choose the guide who runs it.
// Prices are per person in EGP, guides are demo data for now.

const place = {
  name: 'Tunis Village',
  city: 'Fayoum · Lake Qarun',
  image: 'img/gem-fayoum.jpg',
  rating: '4.8',
  reviews: '2.1k reviews',
  about:
    'A potters\' colony on the ridge above Lake Qarun, founded by Swiss ceramicist Evelyne Porret. Mud-brick studios, wood kilns and gardens.',
}

const activities = [
  {
    id: 'wheel',
    icon: 'palette',
    title: 'Pottery wheel masterclass',
    duration: '2 hours',
    price: 1150,
    note: 'Clay, apron and firing included',
    times: ['10:00', '12:30', '16:00'],
  },
  {
    id: 'kiln',
    icon: 'local_fire_department',
    title: 'Kiln & village walk',
    duration: '1 hour 15',
    price: 450,
    note: 'Tea with a potter family at the end',
    times: ['09:00', '11:30', '17:30'],
  },
  {
    id: 'lunch',
    icon: 'restaurant',
    title: 'Farm lunch by the lake',
    duration: '1 hour 30',
    price: 700,
    note: 'Vegetarian menu, garden terrace',
    times: ['13:00', '14:30'],
  },
]

const guides = [
  {
    id: 'salma',
    name: 'Salma Mansour',
    role: 'Master ceramist · 14 years in Tunis',
    rating: '4.98',
    trips: '124 sessions',
    languages: 'Arabic, English, French',
    price: 1150,
    image: 'img/testimonial-sarah.jpg',
    tags: ['Wheel throwing', 'Glazing', 'Family friendly'],
  },
  {
    id: 'hassan',
    name: 'Hassan Abdel-Rahman',
    role: 'Village historian & kiln guide',
    rating: '4.86',
    trips: '88 sessions',
    languages: 'Arabic, English',
    price: 800,
    image: 'img/avatar.jpg',
    tags: ['Kiln tour', 'Architecture', 'Photography'],
  },
  {
    id: 'amira',
    name: 'Amira Fathy',
    role: 'Ceramics teacher · hand-building',
    rating: '4.91',
    trips: '61 sessions',
    price: 950,
    image: 'img/hero-siwa.jpg',
    tags: ['Hand-building', 'Kids workshops', 'Arabic'],
  },
]

export default function Activity() {
  const [activity, setActivity] = useState(activities[0])
  const [time, setTime] = useState(activities[0].times[0])
  const [guide, setGuide] = useState(guides[0])

  const total = activity.price + (guide.price - activity.price > 0 ? guide.price - activity.price : 0)

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      <section className="container-page pt-8">
        <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
          <Link to="/home" className="hover:text-primary">Home</Link>
          <span className="msym text-[14px]">chevron_right</span>
          <Link to="/place/siwa-oasis" className="hover:text-primary">Fayoum</Link>
          <span className="msym text-[14px]">chevron_right</span>
          <span className="text-ink-soft">{place.name}</span>
        </div>

        <div className="card mt-4 flex flex-col gap-5 p-4 sm:flex-row sm:items-center">
          <img src={place.image} alt={place.name} className="h-40 w-full rounded-control object-cover sm:w-64" />
          <div className="flex-1">
            <h1 className="text-2xl font-extrabold text-primary-ink">{place.name}</h1>
            <p className="text-sm text-ink-soft">{place.city}</p>
            <p className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-ink">
              <span className="msym text-[16px] text-gold">star</span> {place.rating} · {place.reviews}
            </p>
            <p className="mt-2 max-w-2xl text-sm text-ink-soft">{place.about}</p>
          </div>
        </div>
      </section>

      <section className="container-page grid gap-6 py-8 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          {/* activity choice */}
          <div>
            <h2 className="text-lg font-extrabold text-primary-ink">1. Pick an activity</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {activities.map((a) => (
                <button
                  key={a.id}
                  onClick={() => {
                    setActivity(a)
                    setTime(a.times[0])
                  }}
                  className={`rounded-card border p-4 text-left transition ${
                    activity.id === a.id ? 'border-primary bg-primary/5 shadow-card' : 'border-surface-muted2 bg-white hover:border-primary/40'
                  }`}
                >
                  <span className={`msym text-[22px] ${activity.id === a.id ? 'text-primary' : 'text-ink-muted'}`}>{a.icon}</span>
                  <p className="mt-2 text-sm font-bold text-primary-ink">{a.title}</p>
                  <p className="text-xs text-ink-soft">{a.duration} · {a.price.toLocaleString()} EGP</p>
                  <p className="mt-1 text-[11px] text-ink-muted">{a.note}</p>
                </button>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-ink-soft">Start time</span>
              {activity.times.map((t) => (
                <button
                  key={t}
                  onClick={() => setTime(t)}
                  className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                    time === t ? 'bg-primary text-white' : 'bg-surface-muted text-ink-soft hover:text-primary'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* guide choice */}
          <div>
            <h2 className="text-lg font-extrabold text-primary-ink">2. Choose your guide</h2>
            <div className="mt-3 space-y-3">
              {guides.map((g) => (
                <button
                  key={g.id}
                  onClick={() => setGuide(g)}
                  className={`flex w-full flex-col gap-3 rounded-card border p-4 text-left transition sm:flex-row sm:items-center ${
                    guide.id === g.id ? 'border-primary bg-primary/5 shadow-card' : 'border-surface-muted2 bg-white hover:border-primary/40'
                  }`}
                >
                  <img src={g.image} alt={g.name} className="h-14 w-14 rounded-full object-cover" />
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-bold text-primary-ink">{g.name}</p>
                      <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">
                        <span className="msym text-[12px]">verified</span> Verified
                      </span>
                    </div>
                    <p className="text-xs text-ink-soft">{g.role}</p>
                    <p className="mt-1 text-[11px] text-ink-muted">{g.languages} · {g.trips}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {g.tags.map((t) => (
                        <span key={t} className="rounded-full bg-surface-muted px-2 py-0.5 text-[10px] font-semibold text-ink-soft">{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="inline-flex items-center gap-1 text-xs font-bold text-ink">
                      <span className="msym text-[14px] text-gold">star</span> {g.rating}
                    </p>
                    <p className="text-sm font-extrabold text-primary-ink">{g.price.toLocaleString()} EGP</p>
                    <p className="text-[11px] text-ink-muted">per person</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* summary */}
        <aside className="space-y-4">
          <div className="card p-5">
            <p className="eyebrow text-ink-muted">Your selection</p>
            <p className="mt-2 text-base font-bold text-primary-ink">{activity.title}</p>
            <p className="text-xs text-ink-soft">{place.name} · {time} · {activity.duration}</p>
            <div className="mt-3 flex items-center gap-2 border-t border-surface-muted2 pt-3">
              <img src={guide.image} alt={guide.name} className="h-9 w-9 rounded-full object-cover" />
              <div>
                <p className="text-sm font-semibold text-ink">{guide.name}</p>
                <p className="text-[11px] text-ink-muted">Your guide</p>
              </div>
            </div>

            <div className="mt-4 flex items-baseline justify-between border-t border-surface-muted2 pt-3">
              <span className="text-xs font-semibold text-ink-soft">Total for 2</span>
              <span className="text-2xl font-extrabold text-primary-ink">{(total * 2).toLocaleString()} EGP</span>
            </div>
            <p className="text-[11px] text-ink-muted">≈ ${Math.round((total * 2) / 49)} · free cancellation 48h</p>

            <Link to="/checkout" className="btn-primary mt-4 w-full justify-center">
              Continue to payment <span className="msym text-[18px]">east</span>
            </Link>
            <Link to="/contact" className="btn-outline mt-2 w-full justify-center">
              <span className="msym text-[16px]">chat</span> Ask the guide first
            </Link>
          </div>

          <div className="card p-5">
            <p className="text-sm font-bold text-primary-ink">Good to know</p>
            <ul className="mt-2 space-y-1.5 text-xs text-ink-soft">
              <li>· Wear clothes that can take clay splashes</li>
              <li>· Pieces are fired and ready in 48 hours</li>
              <li>· Courier to your Cairo hotel is 300 EGP</li>
              <li>· Kids over 6 can use the wheel</li>
            </ul>
          </div>
        </aside>
      </section>

      <Footer />
    </div>
  )
}
