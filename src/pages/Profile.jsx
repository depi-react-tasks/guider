import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { signOut } from '../lib/api.js'

// Traveler profile. Demo user for now; the backend will load the real one after login.
const user = {
  name: 'Nour Mansour',
  handle: '@nour_explores',
  home: 'Cairo',
  memberSince: 'March 2024',
  bio: 'Architecture student, weekend desert person. Collecting the quiet corners of Egypt one trip at a time.',
  stats: [
    { label: 'Trips booked', value: '12', icon: 'luggage' },
    { label: 'Saved gems', value: '38', icon: 'diamond' },
    { label: 'Governorates', value: '9 / 27', icon: 'map' },
    { label: 'Reviews', value: '21', icon: 'star' },
  ],
  next: {
    title: 'Fayoum Oasis & Artisan Sanctuary Day Trip',
    date: 'Wed, Nov 18, 2026',
    reference: 'GDR-FYM-8842',
    image: 'img/gem-fayoum.jpg',
  },
  history: [
    { title: 'Siwa Oasis & the Great Sand Sea', date: 'Oct 2026', place: 'Siwa', rating: '5.0', image: 'img/gem-siwa.jpg' },
    { title: 'Nubian Aswan & felucca nights', date: 'Aug 2026', place: 'Aswan', rating: '4.8', image: 'img/gem-nubian.jpg' },
    { title: 'Dahab Blue Hole weekend', date: 'May 2026', place: 'Dahab', rating: '4.9', image: 'img/gem-dahab.jpg' },
  ],
  badges: [
    { icon: 'account_balance', title: 'Pyramid explorer', place: 'Giza', date: 'Oct 2024' },
    { icon: 'landscape', title: 'Oasis pathfinder', place: 'Siwa', date: 'Nov 2024' },
    { icon: 'nightlight', title: 'Karnak after dark', place: 'Luxor', date: 'Dec 2024' },
    { icon: 'sailing', title: 'Felucca sailor', place: 'Aswan', date: 'Jan 2025' },
  ],
}

export default function Profile() {
  const navigate = useNavigate()

  // Clear the login flag and go back to the login page.
  function handleSignOut() {
    signOut()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      {/* Header card */}
      <section className="container-page pt-8">
        <div className="card overflow-hidden">
          <div className="h-24 bg-primary-ink" />
          <div className="flex flex-col gap-4 p-6 md:flex-row md:items-end md:justify-between">
            <div className="flex items-end gap-4">
              <img
                src="img/avatar.jpg"
                alt={user.name}
                className="-mt-14 h-24 w-24 rounded-full object-cover ring-4 ring-white"
              />
              <div>
                <h1 className="text-2xl font-extrabold text-primary-ink">{user.name}</h1>
                <p className="text-sm text-ink-soft">{user.handle} · {user.home}</p>
                <p className="text-xs text-ink-muted">Member since {user.memberSince}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link to="/saved" className="btn-soft"><span className="msym text-[18px]">favorite</span> Saved places</Link>
              <Link to="/planner" className="btn-primary"><span className="msym text-[18px]">auto_awesome</span> Plan a trip</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page grid gap-6 py-8 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {user.stats.map((s) => (
              <div key={s.label} className="card p-4">
                <span className="msym text-[20px] text-primary">{s.icon}</span>
                <p className="mt-2 text-2xl font-extrabold text-primary-ink">{s.value}</p>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-muted">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Next trip */}
          <div>
            <h2 className="text-lg font-extrabold text-primary-ink">Your next trip</h2>
            <div className="card mt-3 flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
              <img src={user.next.image} alt={user.next.title} className="h-28 w-full rounded-control object-cover sm:w-40" />
              <div className="flex-1">
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold text-primary">
                  <span className="msym text-[12px]">check_circle</span> Confirmed
                </span>
                <h3 className="mt-1.5 text-base font-bold text-primary-ink">{user.next.title}</h3>
                <p className="text-xs text-ink-soft">{user.next.date} · Ref {user.next.reference}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Link to="/trip" className="btn-primary px-4 py-2 text-xs">Open trip</Link>
                  <Link to="/pass" className="btn-outline"><span className="msym text-[16px]">qr_code_2</span> QR pass</Link>
                </div>
              </div>
            </div>
          </div>

          {/* Past trips */}
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-primary-ink">Past expeditions</h2>
              <Link to="/explore" className="text-xs font-bold text-primary hover:underline">Find the next one</Link>
            </div>
            <div className="mt-3 space-y-3">
              {user.history.map((t) => (
                <div key={t.title} className="card flex items-center gap-4 p-3">
                  <img src={t.image} alt={t.title} className="h-16 w-16 rounded-control object-cover" />
                  <div className="flex-1">
                    <p className="text-sm font-bold text-primary-ink">{t.title}</p>
                    <p className="text-xs text-ink-soft">{t.place} · {t.date}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-ink">
                    <span className="msym text-[14px] text-gold">star</span> {t.rating}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="space-y-4">
          <div className="card p-5">
            <p className="eyebrow text-ink-muted">About</p>
            <p className="mt-2 text-sm text-ink-soft">{user.bio}</p>
            <button className="btn-soft mt-3 w-full justify-center"><span className="msym text-[16px]">edit</span> Edit profile</button>
          </div>

          <div className="card p-5">
            <div className="flex items-center justify-between">
              <p className="eyebrow text-ink-muted">Badges</p>
              <span className="text-[11px] font-bold text-primary">4 of 15</span>
            </div>
            <ul className="mt-3 space-y-3">
              {user.badges.map((b) => (
                <li key={b.title} className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <span className="msym text-[18px]">{b.icon}</span>
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">{b.title}</p>
                    <p className="text-[11px] text-ink-muted">{b.place} · {b.date}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-5">
            <p className="eyebrow text-ink-muted">Account</p>
            <ul className="mt-3 space-y-2 text-sm text-ink-soft">
              <li className="flex items-center justify-between"><span>Payment methods</span><span className="msym text-[16px]">chevron_right</span></li>
              <li className="flex items-center justify-between"><span>Language & currency</span><span className="text-xs text-ink-muted">EN · EGP</span></li>
              <li className="flex items-center justify-between"><span>Notifications</span><span className="msym text-[16px]">chevron_right</span></li>
              <li>
                <button onClick={handleSignOut} className="flex w-full items-center justify-between hover:text-primary">
                  <span>Sign out</span><span className="msym text-[16px]">logout</span>
                </button>
              </li>
            </ul>
          </div>
        </aside>
      </section>

      <Footer />
    </div>
  )
}
