// Photo panel used by the login and sign-up pages.
// On phones it is a short banner at the top; from md up it fills the left half.
export default function AuthHero({ city, temperature, mood, tip, tipPlace, tipPrice }) {
  return (
    <div className="relative h-44 overflow-hidden md:h-full md:min-h-screen" style={{ background: 'var(--gd-deep)' }}>
      <img src="img/auth-pyramids.jpg" alt="Egypt travel" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/50 to-deep/20" />

      <div className="absolute inset-0 flex flex-col justify-between p-4 text-white md:p-6">
        <div className="gd-row" style={{ gap: 8 }}>
          <span className="flex items-center justify-center rounded-full bg-white" style={{ height: 40, width: 40 }}>
            <img src="img/logo-mark.png" alt="Guider logo" style={{ height: 24, width: 'auto' }} />
          </span>
          <span className="text-lg font-extrabold md:text-xl">Guider</span>
        </div>

        <div>
          <span className="gd-chip" style={{ background: 'rgba(255,255,255,.12)', border: 0, color: 'var(--gd-primary-container)' }}>
            {city} · {temperature} · {mood}
          </span>
          <h2 className="mt-2" style={{ color: '#fff', fontSize: 26, fontWeight: 800, lineHeight: 1.15 }}>
            Your Next <br /> Adventure Awaits!
          </h2>
          <p className="mt-2 hidden max-w-xs text-[13px] text-white/70 md:block">Discover Beyond the Known.</p>

          {/* the tip card only fits on the tall desktop panel */}
          <div className="mt-4 hidden max-w-sm p-3 md:block" style={{ background: 'rgba(255,255,255,.1)', borderRadius: 'var(--gd-radius-card)' }}>
            <span className="gd-eyebrow" style={{ color: 'var(--gd-primary-container)' }}>Guider AI Concierge Tip</span>
            <p className="mt-1.5 text-[13px] leading-snug text-white/85">
              {tip} — <span className="font-bold text-white">{tipPrice}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
