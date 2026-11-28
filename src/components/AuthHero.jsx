// Left-hand photo panel used by the login and sign-up pages.
export default function AuthHero({ city, temperature, mood, tip, tipPlace, tipPrice }) {
  return (
    <div className="relative hidden h-full min-h-screen overflow-hidden bg-deep md:block">
      <img src="/img/auth-pyramids.jpg" alt="Egypt travel" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/50 to-deep/20" />

      <div className="absolute inset-0 flex flex-col justify-between p-6 text-white">
        <div className="flex items-center gap-2">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white">
            <img src="/img/logo-mark.png" alt="Guider logo" className="h-7 w-auto" />
          </span>
          <span className="text-xl font-extrabold">Guider</span>
        </div>

        <div>
          <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-primary-container">
            {city} · {temperature} · {mood}
          </span>
          <h2 className="mt-3 text-[26px] font-extrabold leading-tight">
            Your Next <br /> Adventure Awaits!
          </h2>
          <p className="mt-2 max-w-xs text-[13px] text-white/70">Discover Beyond the Known.</p>

          <div className="mt-4 max-w-sm rounded-2xl bg-white/10 p-3 backdrop-blur">
            <span className="eyebrow text-primary-container">Guider AI Concierge Tip</span>
            <p className="mt-1.5 text-[13px] leading-snug text-white/85">
              {tip} — <span className="font-bold text-white">{tipPrice}</span>
            </p>

          </div>
        </div>
      </div>
    </div>
  )
}
