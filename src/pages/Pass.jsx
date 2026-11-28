import { Link } from 'react-router-dom'

// The gate pass a traveler shows at the checkpoint.
export default function Pass() {
  return (
    <div className="min-h-screen bg-deep px-4 py-10 text-white">
      <div className="mx-auto max-w-md">
        <div className="rounded-[28px] bg-white p-6 text-primary-ink shadow-hover">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-primary/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-primary">
              Checkpoint pass
            </span>
            <span className="flex items-center gap-1 text-[10px] font-semibold text-ink-muted">
              <span className="msym text-[14px]">lock</span> 256-bit token
            </span>
          </div>

          <h1 className="mt-4 text-2xl font-extrabold">Welcome to Tunis Village</h1>
          <p className="text-xs text-ink-soft">Geofence triggered · North Village Arch</p>

          {/* simple QR placeholder drawn with a CSS grid */}
          <div className="mx-auto mt-6 grid h-44 w-44 grid-cols-8 gap-1 rounded-xl bg-white p-2 ring-1 ring-outline">
            {Array.from({ length: 64 }).map((_, i) => (
              <span
                key={i}
                className={
                  'rounded-[2px] ' +
                  ((i * 7 + (i % 5) * 3) % 3 === 0 || i < 9 || i % 9 === 0 ? 'bg-primary-ink' : 'bg-surface-muted')
                }
              />
            ))}
          </div>

          <div className="mt-6 space-y-2 border-t border-surface-muted2 pt-4 text-sm">
            <div className="flex justify-between"><span className="text-ink-soft">Pass</span><span className="font-bold">#GDR-FYM-8842</span></div>
            <div className="flex justify-between"><span className="text-ink-soft">Lead traveler</span><span className="font-semibold">Osama Ramadan +1</span></div>
            <div className="flex justify-between"><span className="text-ink-soft">Experience</span><span className="font-semibold">Pottery masterclass</span></div>
            <div className="flex justify-between"><span className="text-ink-soft">Session</span><span className="font-semibold">Today · 10:00 AM</span></div>
          </div>

          <button className="btn-primary mt-5 w-full justify-center">
            <span className="msym text-[18px]">account_balance_wallet</span> Save to Wallet
          </button>
        </div>

        <Link to="/trip" className="mt-6 flex items-center justify-center gap-1 text-sm font-semibold text-white/70 hover:text-white">
          <span className="msym text-[18px]">arrow_back</span> Back to trip
        </Link>
      </div>
    </div>
  )
}
