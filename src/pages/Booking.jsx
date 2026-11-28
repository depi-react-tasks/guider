import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'

const booking = {
  reference: 'GDR-FYM-8842',
  email: 'osama@example.com',
  phone: '+20 100 234 5678',
  host: 'Salma Mansour',
  date: 'Wed, Nov 18, 2026',
  time: '10:00 AM – 12:00 PM',
}

export default function Booking() {
  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      <section className="container-page max-w-3xl pt-10">
        <ol className="flex items-center justify-center gap-2 text-xs font-semibold text-ink-muted">
          <li className="flex items-center gap-1 text-primary"><span className="msym msym-fill text-[16px]">check_circle</span> 1. Details</li>
          <li className="h-px w-8 bg-outline" />
          <li className="flex items-center gap-1 text-primary"><span className="msym msym-fill text-[16px]">check_circle</span> 2. Payment</li>
          <li className="h-px w-8 bg-outline" />
          <li className="flex items-center gap-1 text-primary-ink"><span className="msym text-[16px] text-primary">celebration</span> 3. Confirmed</li>
        </ol>

        <div className="mt-8 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary-container text-primary-ink">
            <span className="msym text-[30px]">verified</span>
          </span>
          <h1 className="mt-4 text-3xl font-extrabold text-primary-ink">You're going to Tunis Village, Fayoum!</h1>
          <p className="mt-2 text-sm text-ink-soft">
            Booking confirmed and verified. {booking.host} has locked in your wheel time. Your digital pass, GPS trail
            pins and arrival notes went to {booking.email} and WhatsApp {booking.phone}.
          </p>
        </div>

        <div className="card mt-8 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="eyebrow text-ink-muted">Master reference</p>
              <p className="text-xl font-extrabold text-primary-ink">{booking.reference}</p>
            </div>
            <button className="btn-soft"><span className="msym text-[18px]">content_copy</span> Copy</button>
          </div>

          <div className="mt-5 grid gap-4 border-t border-surface-muted2 pt-5 sm:grid-cols-2">
            <div>
              <p className="eyebrow text-ink-muted">Expedition schedule</p>
              <p className="mt-1 text-sm font-semibold text-ink">{booking.date}</p>
              <p className="text-xs text-ink-soft">{booking.time}</p>
            </div>
            <div>
              <p className="eyebrow text-ink-muted">Your host</p>
              <p className="mt-1 text-sm font-semibold text-ink">{booking.host}</p>
              <p className="text-xs text-ink-soft">Pottery master, Tunis Village</p>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2 sm:flex-row">
            <Link to="/pass" className="btn-primary flex-1 justify-center">
              <span className="msym text-[18px]">qr_code_2</span> Open QR pass
            </Link>
            <Link to="/trip" className="btn-soft flex-1 justify-center">View trip dossier</Link>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-ink-muted">
          A copy of this confirmation is in your email. Free cancellation up to 48 hours before the session.
        </p>
      </section>
    </div>
  )
}
