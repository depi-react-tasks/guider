import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { planDays, planTags } from '../data/plan.js'

// "Your plan" page: shows the itinerary the AI planner generated.
// The answers come from the planner wizard via react-router state,
// so if someone opens /plan directly we fall back to sensible defaults.
export default function Plan() {
  const { state } = useLocation()
  const answers = state || {}
  const tags = planTags(answers)
  const [day, setDay] = useState(planDays[0])

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      {/* Header */}
      <section className="border-b border-surface-muted2 bg-white">
        <div className="container-page py-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
            <Link to="/home" className="hover:text-primary">Home</Link>
            <span className="msym text-[14px]">chevron_right</span>
            <Link to="/planner" className="hover:text-primary">AI planner</Link>
            <span className="msym text-[14px]">chevron_right</span>
            <span className="text-ink-soft">Your plan</span>
          </div>

          <div className="mt-4 flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold text-primary">
                <span className="msym text-[14px]">auto_awesome</span> AI tailored for {tags.join(' · ')}
              </span>
              <h1 className="mt-3 max-w-2xl text-3xl font-extrabold text-primary-ink md:text-4xl">
                5-day Egypt discovery: icons & hidden treasures
              </h1>
              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-soft">
                <span className="inline-flex items-center gap-1"><span className="msym text-[18px] text-primary">calendar_month</span> Nov 18 – Nov 22, 2026</span>
                <span className="inline-flex items-center gap-1"><span className="msym text-[18px] text-primary">alt_route</span> Cairo → Fayoum → Aswan</span>
                <span className="inline-flex items-center gap-1"><span className="msym text-[18px] text-primary">group</span> 2 travellers</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button className="btn-soft"><span className="msym text-[18px]">download</span> Download PDF</button>
              <button className="btn-soft"><span className="msym text-[18px]">share</span> Share</button>
              <Link to="/checkout" className="btn-primary"><span className="msym text-[18px]">verified</span> Book all & confirm</Link>
            </div>
          </div>
          <p className="mt-3 text-xs text-ink-muted">Free cancellation up to 48 hours before the first stop.</p>
        </div>
      </section>

      <section className="container-page grid gap-6 py-8 lg:grid-cols-[1fr_320px]">
        <div className="min-w-0">
          {/* Day tabs */}
          <div className="flex w-full gap-2 overflow-x-auto pb-2">
            {planDays.map((d) => (
              <button
                key={d.day}
                onClick={() => setDay(d)}
                className={`flex min-w-[132px] flex-col items-start rounded-card border px-4 py-3 text-left transition ${
                  day.day === d.day ? 'border-primary bg-primary text-white shadow-brand' : 'border-surface-muted2 bg-white hover:border-primary/40'
                }`}
              >
                <span className={`text-[11px] font-bold uppercase tracking-wide ${day.day === d.day ? 'text-white/70' : 'text-ink-muted'}`}>
                  Day {d.day}
                </span>
                <span className="mt-0.5 text-sm font-bold">{d.label}</span>
                <span className={`text-[11px] ${day.day === d.day ? 'text-white/70' : 'text-ink-soft'}`}>{d.date}</span>
              </button>
            ))}
          </div>

          {/* Day summary */}
          <div className="card mt-5 flex flex-wrap items-center justify-between gap-3 p-5">
            <div>
              <p className="eyebrow text-ink-muted">Day {day.day} · {day.city}</p>
              <p className="mt-1 text-sm text-ink-soft">{day.summary}</p>
            </div>
            <div className="flex flex-wrap gap-4 text-xs font-semibold text-ink-soft">
              <span className="inline-flex items-center gap-1"><span className="msym text-[16px] text-primary">explore</span> {day.stops.length} stops</span>
              <span className="inline-flex items-center gap-1"><span className="msym text-[16px] text-primary">wb_sunny</span> 24°C mild</span>
            </div>
          </div>

          {/* Timeline */}
          <ol className="mt-5 space-y-3">
            {day.stops.map((s) => (
              <li key={s.time + s.title} className="card p-5">
                <div className="flex flex-col gap-4 sm:flex-row">
                  <div className="flex shrink-0 items-start gap-3 sm:w-28 sm:flex-col">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <span className="msym text-[18px]">{s.icon}</span>
                    </span>
                    <div>
                      <p className="text-sm font-extrabold text-primary-ink">{s.time}</p>
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-muted">{s.type}</p>
                    </div>
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-base font-bold text-primary-ink">{s.title}</h3>
                        <p className="text-xs text-ink-soft">{s.place}</p>
                      </div>
                      <span className="rounded-full bg-surface-muted px-3 py-1 text-xs font-bold text-primary-ink">{s.price}</span>
                    </div>
                    <p className="mt-2 text-sm text-ink-soft">{s.text}</p>

                    <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
                      {s.note && <span className="text-ink-muted">{s.note}</span>}
                      {s.guide && (
                        <span className="inline-flex items-center gap-2 rounded-full border border-surface-muted2 px-2 py-1">
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                            {s.guide.initials}
                          </span>
                          <span className="font-semibold text-ink">{s.guide.name}</span>
                          <span className="text-ink-muted">· {s.guide.role}</span>
                        </span>
                      )}
                      <Link to="/contact" className="ml-auto inline-flex items-center gap-1 font-bold text-primary hover:underline">
                        <span className="msym text-[16px]">chat</span> Message
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Sidebar */}
        <aside className="space-y-4">
          <div className="card p-5">
            <p className="eyebrow text-ink-muted">Plan summary</p>
            <p className="mt-2 text-3xl font-extrabold text-primary-ink">18,450 EGP</p>
            <p className="text-xs text-ink-soft">≈ $375 for 2 travellers, everything below included</p>

            <ul className="mt-4 space-y-2 border-t border-surface-muted2 pt-4 text-sm">
              <li className="flex justify-between"><span className="text-ink-soft">Tickets & entries</span><span className="font-semibold text-ink">5,600 EGP</span></li>
              <li className="flex justify-between"><span className="text-ink-soft">Guides & sessions</span><span className="font-semibold text-ink">3,450 EGP</span></li>
              <li className="flex justify-between"><span className="text-ink-soft">Transport</span><span className="font-semibold text-ink">4,200 EGP</span></li>
              <li className="flex justify-between"><span className="text-ink-soft">Stays</span><span className="font-semibold text-ink">4,500 EGP</span></li>
              <li className="flex justify-between"><span className="text-ink-soft">Service fee</span><span className="font-semibold text-ink">700 EGP</span></li>
            </ul>

            <Link to="/checkout" className="btn-primary mt-4 w-full justify-center">Book all 5 days</Link>
            <button className="btn-outline mt-2 w-full justify-center">
              <span className="msym text-[16px]">edit</span> Adjust plan
            </button>
          </div>

          <div className="card p-5">
            <p className="text-sm font-bold text-primary-ink">What Guider checked</p>
            <ul className="mt-3 space-y-2 text-xs text-ink-soft">
              <li className="flex gap-2"><span className="msym text-[16px] text-primary">check</span> Ticket prices match the official 2026 rates</li>
              <li className="flex gap-2"><span className="msym text-[16px] text-primary">check</span> Opening hours and Friday closures</li>
              <li className="flex gap-2"><span className="msym text-[16px] text-primary">check</span> Drive times at midday traffic</li>
              <li className="flex gap-2"><span className="msym text-[16px] text-primary">check</span> Two outdoor stops moved out of the heat</li>
            </ul>
          </div>

          <div className="card p-5">
            <p className="text-sm font-bold text-primary-ink">Your local team</p>
            <div className="mt-3 space-y-3">
              <div className="flex items-center gap-3">
                <img src="img/avatar.jpg" alt="Osama Ramadan" className="h-9 w-9 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-semibold text-ink">Osama Ramadan</p>
                  <p className="text-xs text-ink-soft">Trip coordinator</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <img src="img/testimonial-sarah.jpg" alt="Salma Mansour" className="h-9 w-9 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-semibold text-ink">Salma Mansour</p>
                  <p className="text-xs text-ink-soft">Pottery master, Fayoum</p>
                </div>
              </div>
            </div>
            <Link to="/contact" className="btn-outline mt-4 w-full justify-center">
              <span className="msym text-[16px]">support_agent</span> Contact your guide
            </Link>
          </div>
        </aside>
      </section>

      <Footer />
    </div>
  )
}
