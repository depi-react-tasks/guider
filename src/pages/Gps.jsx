import { Link } from 'react-router-dom'

// Live GPS cockpit. In the real product this reads the driver's location;
// here it shows a fixed demo state so the page can be clicked through.
const checkpoints = [
  { name: 'CP 01 · Kom Oshim', detail: '08:42 AM · 84 km/h · GPS OK', done: true },
  { name: 'STOP 02 · Tunis Village', detail: 'Salma Mansour atelier · 18.4 km', done: true },
  { name: 'CP 03 · Sobek Eco-Lodge', detail: 'Shoreline lunch · 6.1 km', done: false },
  { name: 'END · Magic Lake dune camp', detail: 'Sunset · 24 km', done: false },
]

export default function Gps() {
  return (
    <div className="min-h-screen bg-deep text-white">
      <div className="container-page py-8">
        <div className="flex items-center justify-between">
          <Link to="/trip" className="flex items-center gap-1 text-sm font-semibold text-white/70 hover:text-white">
            <span className="msym text-[18px]">arrow_back</span> Exit HUD &amp; return
          </Link>
          <span className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-primary-container">
            <span className="h-2 w-2 rounded-full bg-primary-container" /> Offline mode active
          </span>
        </div>

        <p className="mt-8 eyebrow text-primary-container">Expeditions / Fayoum Oasis Immersion</p>
        <h1 className="mt-2 text-3xl font-extrabold">Live GPS Cockpit</h1>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'GNSS signal', value: '12 sats', note: '±1.4 m lock' },
            { label: 'Speed', value: '84 km/h', note: 'Cruise' },
            { label: 'Corridor', value: 'Rte 55', note: 'Desert highway' },
            { label: 'Bearing & alt', value: 'SSW 204°', note: '+42 m ASL' },
          ].map((s) => (
            <div key={s.label} className="rounded-card bg-white/5 p-5">
              <p className="eyebrow text-white/50">{s.label}</p>
              <p className="mt-1 text-xl font-extrabold">{s.value}</p>
              <p className="text-xs text-white/50">{s.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_340px]">
          <div className="rounded-[28px] bg-white/5 p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold">Route checkpoints</h2>
              <span className="rounded-full bg-primary-container px-3 py-1 text-xs font-bold text-primary-ink">2 / 4 done</span>
            </div>
            <ol className="mt-4 space-y-3">
              {checkpoints.map((cp) => (
                <li key={cp.name} className="flex items-center gap-3 rounded-control bg-white/5 p-3">
                  <span className={'flex h-8 w-8 items-center justify-center rounded-full ' + (cp.done ? 'bg-primary-container text-primary-ink' : 'bg-white/10 text-white/60')}>
                    <span className="msym text-[16px]">{cp.done ? 'check' : 'radio_button_unchecked'}</span>
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{cp.name}</p>
                    <p className="text-xs text-white/50">{cp.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-[28px] bg-primary-container p-6 text-primary-ink">
            <p className="eyebrow">Next action</p>
            <p className="mt-2 text-2xl font-extrabold">Turn slight right in 2.4 km</p>
            <p className="mt-2 text-sm">Then continue on Rte 55 toward Tunis Village north gate.</p>
            <Link to="/pass" className="btn-primary mt-5 w-full justify-center bg-primary-ink text-white hover:bg-primary">
              <span className="msym text-[18px]">qr_code_2</span> Show gate pass
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
