import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'

const item = {
  title: '2-Hour Pottery Wheel Masterclass + Village Walking Tour',
  host: 'Salma Mansour',
  image: 'img/gem-fayoum.jpg',
  date: 'Wed, Nov 18, 2026',
  time: '10:00 AM – 12:00 PM',
  place: 'Evelyne Porret School, Tunis, Fayoum',
  lines: [
    { label: 'Masterclass ticket ($22.00 × 2 guests)', value: '$44.00' },
    { label: 'Raw Aswan clay & glaze kit', value: 'Included' },
    { label: 'Handmade bowl firing & pack', value: 'Included' },
    { label: 'Bedouin spearmint tea & fresh feteer', value: 'Included' },
    { label: 'Guider platform preservation fee', value: '$4.00' },
    { label: 'Direct studio artisan tip (100% to Salma)', value: '$5.00' },
  ],
  total: '$49.00',
}

export default function Checkout() {
  const [donation, setDonation] = useState('5')

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      <section className="container-page pt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="eyebrow text-primary">Step 2 of 3 · Final reservation</p>
            <h1 className="mt-2 text-3xl font-extrabold text-primary-ink md:text-4xl">Review &amp; Complete Booking</h1>
          </div>
          <ol className="flex items-center gap-2 text-xs font-semibold text-ink-muted">
            <li className="flex items-center gap-1 text-primary"><span className="msym msym-fill text-[16px]">check_circle</span> 1. Details</li>
            <li className="h-px w-8 bg-outline" />
            <li className="flex items-center gap-1 text-primary-ink"><span className="msym msym-fill text-[16px] text-primary">radio_button_checked</span> 2. Review &amp; Pay</li>
            <li className="h-px w-8 bg-outline" />
            <li>3. Confirmation</li>
          </ol>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_380px]">
          {/* form side */}
          <div className="space-y-5">
            <div className="card p-6">
              <h2 className="text-sm font-bold text-primary-ink">Lead traveler &amp; guest information</h2>
              <p className="mt-1 text-xs text-ink-soft">Tickets, GPS coordinates and your arrival pass are delivered here instantly.</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <label className="block"><span className="mb-1 block text-xs font-semibold text-ink-soft">First name</span><input className="input" defaultValue="Osama" /></label>
                <label className="block"><span className="mb-1 block text-xs font-semibold text-ink-soft">Last name</span><input className="input" defaultValue="Ramadan" /></label>
                <label className="block"><span className="mb-1 block text-xs font-semibold text-ink-soft">Email address</span><input className="input" type="email" defaultValue="osama@example.com" /></label>
                <label className="block"><span className="mb-1 block text-xs font-semibold text-ink-soft">WhatsApp / phone</span><input className="input" defaultValue="+20 100 234 5678" /></label>
              </div>
            </div>

            <div className="card p-6">
              <h2 className="text-sm font-bold text-primary-ink">Workshop time slot</h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <button className="rounded-control border-2 border-primary bg-primary/5 p-4 text-left">
                  <p className="text-sm font-bold text-primary-ink">10:00 AM – 12:00 PM</p>
                  <p className="text-xs text-ink-soft">Morning light session · 4 of 6 spots left</p>
                </button>
                <button className="rounded-control border border-surface-muted2 bg-white p-4 text-left">
                  <p className="text-sm font-bold text-primary-ink">03:30 PM – 05:30 PM</p>
                  <p className="text-xs text-ink-soft">Sunset golden hour · 2 spots remaining</p>
                </button>
              </div>
            </div>

            <div className="card p-6">
              <h2 className="text-sm font-bold text-primary-ink">Community impact &amp; eco preservation</h2>
              <p className="mt-1 text-xs text-ink-soft">100% of your tip goes directly to the artisan studio.</p>
              <div className="mt-3 flex gap-2">
                {['0', '3', '5'].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => setDonation(amount)}
                    className={
                      'rounded-control px-4 py-2 text-sm font-bold transition ' +
                      (donation === amount ? 'bg-primary text-white' : 'bg-surface-muted text-ink-soft')
                    }
                  >
                    ${amount}{amount === '5' ? ' Popular' : ''}
                  </button>
                ))}
              </div>
            </div>

            <div className="card p-6">
              <h2 className="text-sm font-bold text-primary-ink">Select payment method</h2>
              <div className="mt-3 space-y-2 text-sm">
                <label className="flex items-center gap-2 rounded-control border border-primary bg-primary/5 px-4 py-3">
                  <input type="radio" name="pay" defaultChecked className="accent-primary" /> Pay with card
                </label>
                <label className="flex items-center gap-2 rounded-control border border-surface-muted2 px-4 py-3">
                  <input type="radio" name="pay" className="accent-primary" /> Pay on arrival (cash to the studio)
                </label>
              </div>
            </div>
          </div>

          {/* summary side */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="card overflow-hidden">
              <img src={item.image} alt={item.title} className="h-36 w-full object-cover" />
              <div className="p-5">
                <h2 className="text-sm font-bold text-primary-ink">{item.title}</h2>
                <p className="mt-2 text-xs text-ink-soft">{item.date} · {item.time}</p>
                <p className="text-xs text-ink-soft">{item.place}</p>

                <ul className="mt-4 space-y-1.5 border-t border-surface-muted2 pt-3 text-xs">
                  {item.lines.map((line) => (
                    <li key={line.label} className="flex justify-between gap-3">
                      <span className="text-ink-soft">{line.label}</span>
                      <span className={line.value === 'Included' ? 'text-primary' : 'font-semibold text-ink'}>{line.value}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex items-end justify-between border-t border-surface-muted2 pt-3">
                  <span className="text-xs font-semibold text-ink-soft">Total due now</span>
                  <span className="text-2xl font-extrabold text-primary">{item.total}</span>
                </div>

                <Link to="/booking" className="btn-primary mt-4 w-full justify-center">
                  <span className="msym text-[18px]">verified</span> Confirm &amp; Pay {item.total}
                </Link>
                <p className="mt-2 text-center text-[11px] text-ink-muted">Guaranteed best price · free cancellation 48h</p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  )
}
