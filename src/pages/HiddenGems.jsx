import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import PageHero from '../components/PageHero.jsx'
import { gems } from '../data/places.js'

const tabs = ['Top Gems (34)', 'Untouched Nature (14)', 'Secret Heritage (11)', 'Community Verified (9)']

export default function HiddenGems() {
  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      <PageHero
        eyebrow="Curated by local explorers · Vision 2030"
        title="Hidden Gems"
        subtitle="Discover the lesser-known treasures of Egypt — secret oases, untouched reefs and living heritage curated by locals."
      >
        <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold">
          <span className="rounded-full bg-white/10 px-3 py-1.5 text-white/80">68 Untouched Havens</span>
          <span className="rounded-full bg-white/10 px-3 py-1.5 text-white/80">Zero-Footprint Verified</span>
          <button className="rounded-full bg-gold px-3 py-1.5 text-primary-ink">Surprise me with a secret spot</button>
        </div>
      </PageHero>

      <section className="container-page mt-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab, i) => (
              <button
                key={tab}
                className={
                  'rounded-full px-4 py-2 text-sm font-semibold transition ' +
                  (i === 0 ? 'bg-primary text-white' : 'bg-white text-ink-soft hover:bg-surface-muted')
                }
              >
                {tab}
              </button>
            ))}
          </div>
          <button className="btn-outline">All Egypt <span className="msym text-[16px]">expand_more</span></button>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {gems.map((gem) => (
            <article key={gem.id} className="card overflow-hidden">
              <div className="relative h-48">
                <img src={gem.image} alt={gem.name} className="h-full w-full object-cover" />
                <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-primary-ink">
                  {gem.tag}
                </span>
                <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold text-primary">
                  {gem.quiet}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-primary-ink">{gem.name}</h3>
                    <p className="mt-1 flex items-center gap-1 text-xs text-ink-soft">
                      <span className="msym text-[14px] text-ink-muted">location_on</span> {gem.city}
                    </p>
                  </div>
                  <span className="flex items-center gap-1 text-sm font-bold text-ink">
                    <span className="msym msym-fill text-[16px] text-gold">star</span> {gem.rating}
                    <span className="text-xs font-normal text-ink-muted">({gem.reviews})</span>
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{gem.description}</p>

                <div className="mt-4 flex items-center justify-between border-t border-surface-muted2 pt-3">
                  <span className="text-sm font-bold text-primary">{gem.price}</span>
                  <Link to="/place/siwa-oasis" className="btn-outline text-xs">
                    {gem.action} <span className="msym text-[14px]">arrow_forward</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}
