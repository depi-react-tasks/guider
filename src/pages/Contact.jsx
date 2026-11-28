import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'

// Contacts for a booked trip: your hosts, your coordinator and emergency numbers.
// The buttons are visual for now; the backend will hook them to WhatsApp links.
const hosts = [
  {
    stop: 'Stop 2 · 10:00 – 12:00',
    name: 'Salma Mansour',
    role: 'Pottery master · Tunis Village',
    rating: '4.98 · 124 reviews',
    place: 'Evelyne Porret Pottery School, Tunis Village, Fayoum',
    note:
      'Marhaban! I will have the studio courtyard ready and cold hibiscus tea waiting for you both. If the desert road is slow, send me a message here and I will hold the wheel.',
    languages: 'Arabic, English, French',
    hours: 'Studio open 9:00 – 18:00',
    image: 'img/testimonial-sarah.jpg',
    phone: '+20 100 234 5678',
    tag: 'On-site ready',
  },
  {
    stop: 'Stop 3 · 13:30 – 15:00',
    name: 'Chef Tarek & Um Ahmed',
    role: 'Kitchen · Sobek Eco-Lodge, Lake Qarun',
    rating: '4.94 · 89 reviews',
    place: 'Sobek Eco-Lodge pergola, Lake Qarun shoreline road',
    note:
      'Your table is reserved under Osama, party of two, shaded pergola. The menu is pre-ordered: wood-fired bouri, baladi greens and feteer with honey. Tell us about allergies and we cook around them.',
    languages: 'Arabic, English',
    hours: 'Lunch service 12:00 – 16:00',
    image: 'img/avatar.jpg',
    phone: '+20 102 889 4411',
    tag: 'Table #4 reserved',
  },
  {
    stop: 'Stop 4 · 17:00 – sunset',
    name: 'Captain Sayed El-Badawi',
    role: 'Park ranger · Wadi El Rayan protectorate',
    rating: '4.9 · 61 reviews',
    place: 'Ranger outpost 4, Magic Lake gate',
    note:
      'I will meet you at gate 1 and lead the 4x4 down to the lake ridge. Tyres down to 15 PSI for the sand, boards in the truck. Phone signal drops in the bowl, so we stay on VHF channel 16.',
    languages: 'Arabic, English',
    hours: 'On call 6:00 – 20:00',
    image: 'img/hero-siwa.jpg',
    phone: '+20 114 990 1234',
    tag: 'VHF ch. 16',
  },
]

export default function Contact() {
  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      <section className="border-b border-surface-muted2 bg-white">
        <div className="container-page py-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
            <Link to="/home" className="hover:text-primary">Home</Link>
            <span className="msym text-[14px]">chevron_right</span>
            <Link to="/trip" className="hover:text-primary">My trips</Link>
            <span className="msym text-[14px]">chevron_right</span>
            <span className="text-ink-soft">Contacts</span>
          </div>
          <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold text-primary">
                <span className="msym text-[14px]">verified_user</span> All contacts verified
              </span>
              <h1 className="mt-3 text-3xl font-extrabold text-primary-ink">Your hosts in Fayoum</h1>
              <p className="mt-2 max-w-2xl text-sm text-ink-soft">
                Everyone you are meeting on Wednesday, with their number and a note from them. All of them speak Arabic
                and English and have your itinerary.
              </p>
            </div>
            <Link to="/trip" className="btn-soft"><span className="msym text-[18px]">arrow_back</span> Back to trip</Link>
          </div>
        </div>
      </section>

      <section className="container-page grid gap-6 py-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-4">
          {hosts.map((h) => (
            <article key={h.name} className="card p-5 md:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img src={h.image} alt={h.name} className="h-12 w-12 rounded-full object-cover" />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wide text-ink-muted">{h.stop}</p>
                    <h2 className="text-lg font-extrabold text-primary-ink">{h.name}</h2>
                    <p className="text-xs text-ink-soft">{h.role}</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold text-primary">
                  <span className="msym text-[14px]">check_circle</span> {h.tag}
                </span>
              </div>

              <p className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-ink-soft">
                <span className="msym text-[16px] text-primary">star</span> {h.rating}
              </p>
              <p className="mt-1 flex items-start gap-1 text-xs text-ink-soft">
                <span className="msym text-[16px] text-primary">pin_drop</span> {h.place}
              </p>

              <blockquote className="mt-4 rounded-card bg-surface-muted p-4 text-sm text-ink">
                <span className="msym mr-1 text-[16px] text-primary">format_quote</span>
                {h.note}
              </blockquote>

              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-ink-muted">
                <span>{h.languages}</span>
                <span>{h.hours}</span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <button className="btn-primary"><span className="msym text-[18px]">chat</span> Message on WhatsApp</button>
                <a href={`tel:${h.phone.replace(/\s/g, '')}`} className="btn-outline">
                  <span className="msym text-[16px]">call</span> {h.phone}
                </a>
              </div>
            </article>
          ))}
        </div>

        <aside className="space-y-4">
          <div className="card p-5">
            <p className="eyebrow text-ink-muted">Trip coordinator</p>
            <div className="mt-3 flex items-center gap-3">
              <img src="img/avatar.jpg" alt="Osama Ramadan" className="h-11 w-11 rounded-full object-cover" />
              <div>
                <p className="text-sm font-bold text-primary-ink">Osama Ramadan</p>
                <p className="text-xs text-ink-soft">Guider, Cairo office</p>
              </div>
            </div>
            <p className="mt-3 text-xs text-ink-soft">
              Anything goes wrong on the road, call Osama first. He answers in Arabic and English from 7:00 to 23:00.
            </p>
            <button className="btn-soft mt-3 w-full justify-center"><span className="msym text-[16px]">chat</span> Message Osama</button>
          </div>

          <div className="card border-error/30 p-5">
            <p className="eyebrow text-error">Emergency</p>
            <ul className="mt-3 space-y-2 text-sm text-ink">
              <li className="flex justify-between"><span>Tourist police</span><a href="tel:126" className="font-bold text-primary">126</a></li>
              <li className="flex justify-between"><span>Ambulance</span><a href="tel:123" className="font-bold text-primary">123</a></li>
              <li className="flex justify-between"><span>Guider 24h line</span><a href="tel:+20223456789" className="font-bold text-primary">+20 2 2345 6789</a></li>
            </ul>
          </div>

          <div className="card p-5">
            <p className="text-sm font-bold text-primary-ink">Offline mode</p>
            <p className="mt-1 text-xs text-ink-soft">
              The desert bowl around Magic Lake has weak signal. Save this page before you leave; contacts and the
              return route stay readable without data.
            </p>
            <button className="btn-outline mt-3 w-full justify-center">
              <span className="msym text-[16px]">download_for_offline</span> Save offline
            </button>
          </div>
        </aside>
      </section>

      <Footer />
    </div>
  )
}
