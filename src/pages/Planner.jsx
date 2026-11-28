import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'

// AI Trip Planner: a 6-step wizard. Each step asks one question,
// then the answers are turned into an itinerary on the /plan page.
// The "AI" part is mocked for now, see src/data/planner.js

const steps = [
  {
    id: 'destination',
    title: 'Destination & days',
    icon: 'pin_drop',
    question: 'Where in Egypt are you heading, and for how long?',
    hint: 'Pick a base region and the number of days. We size transport and tickets around it.',
    options: [
      { value: 'cairo-fayoum', label: 'Cairo & Fayoum', note: 'Pyramids, Old Cairo, desert lakes', icon: 'account_balance' },
      { value: 'luxor-aswan', label: 'Luxor & Aswan', note: 'Temples, Nile, Nubian villages', icon: 'temple_hindu' },
      { value: 'sinai', label: 'Sinai & Dahab', note: 'Reef, mountains, Bedouin camps', icon: 'scuba_diving' },
      { value: 'siwa', label: 'Siwa Oasis', note: 'Salt lakes, dunes, palm groves', icon: 'landscape' },
    ],
  },
  {
    id: 'party',
    title: 'Travel party',
    icon: 'group',
    question: 'Who is joining this adventure?',
    hint: 'This sets vehicle size, room type and how early we start each day.',
    options: [
      { value: 'solo', label: 'Solo explorer', note: 'Maximum spontaneity', icon: 'backpack' },
      { value: 'couple', label: 'Couple', note: 'Sunset feluccas, quiet stays', icon: 'favorite' },
      { value: 'family', label: 'Family with kids', note: 'Gentle pace, shaded breaks', icon: 'family_restroom' },
      { value: 'friends', label: 'Friends squad', note: 'Shared villa, group prices', icon: 'groups' },
    ],
  },
  {
    id: 'vibe',
    title: 'Trip vibe',
    icon: 'palette',
    question: 'What should the trip feel like?',
    hint: 'You can mix two. We lean the day plan toward your first pick.',
    options: [
      { value: 'heritage', label: 'Heritage & history', note: 'Pharaonic and Islamic sites', icon: 'account_balance' },
      { value: 'gems', label: 'Hidden gems', note: 'Local makers and quiet spots', icon: 'diamond' },
      { value: 'relax', label: 'Relax & nature', note: 'Lakes, beaches, slow mornings', icon: 'spa' },
      { value: 'adventure', label: 'Adventure', note: 'Dunes, hikes, diving', icon: 'hiking' },
    ],
  },
  {
    id: 'budget',
    title: 'Budget tier',
    icon: 'payments',
    question: 'What is your daily budget per person?',
    hint: 'Prices are in EGP with a USD estimate. Tickets are official ministry rates.',
    options: [
      { value: 'budget', label: 'Budget', note: 'Around 2,500 EGP / day', icon: 'savings' },
      { value: 'comfort', label: 'Comfort', note: 'Around 4,500 EGP / day', icon: 'hotel' },
      { value: 'luxury', label: 'Luxury', note: 'Around 9,000 EGP / day', icon: 'workspace_premium' },
    ],
  },
  {
    id: 'pace',
    title: 'Daily rhythm',
    icon: 'schedule',
    question: 'How packed should each day be?',
    hint: 'We shift outdoor stops away from the hottest hours either way.',
    options: [
      { value: 'chill', label: 'Chill', note: '2 stops a day, long lunches', icon: 'wb_twilight' },
      { value: 'balanced', label: 'Balanced', note: '3 stops, one free evening', icon: 'balance' },
      { value: 'full', label: 'Full days', note: '4+ stops, early starts', icon: 'bolt' },
    ],
  },
  {
    id: 'extras',
    title: 'Finishing touches',
    icon: 'checklist',
    question: 'Anything we should plan around?',
    hint: 'Pick any that apply. We note them in the plan so guides can prepare.',
    multi: true,
    options: [
      { value: 'female-guides', label: 'Prefer female guides', note: 'Where available', icon: 'woman' },
      { value: 'access', label: 'Mobility considerations', note: 'Step-free routes', icon: 'accessible' },
      { value: 'food', label: 'Vegetarian meals', note: 'For every stop', icon: 'restaurant' },
      { value: 'photos', label: 'Photo spots', note: 'Golden hour timing', icon: 'photo_camera' },
    ],
  },
]

const daysByDestination = {
  'cairo-fayoum': 3,
  'luxor-aswan': 5,
  sinai: 4,
  siwa: 3,
}

export default function Planner() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({ extras: [] })

  const current = steps[step]
  const progress = Math.round(((step + 1) / steps.length) * 100)

  // Store one answer, then move to the next question automatically.
  function choose(value) {
    setAnswers((prev) => ({ ...prev, [current.id]: value }))
  }

  function toggleExtra(value) {
    setAnswers((prev) => {
      const list = prev.extras.includes(value)
        ? prev.extras.filter((v) => v !== value)
        : [...prev.extras, value]
      return { ...prev, extras: list }
    })
  }

  function next() {
    if (step < steps.length - 1) setStep(step + 1)
    else navigate('/plan', { state: answers })
  }

  const selected = answers[current.id]
  const canContinue = current.multi ? true : Boolean(selected)
  const pickedLabel = (id) => {
    const s = steps.find((x) => x.id === id)
    const v = answers[id]
    if (!v || Array.isArray(v)) return null
    return s.options.find((o) => o.value === v)?.label || null
  }

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      {/* Intro strip */}
      <section className="border-b border-surface-muted2 bg-white">
        <div className="container-page flex flex-col gap-4 py-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow text-primary">Guider AI concierge</p>
            <h1 className="mt-2 text-3xl font-extrabold text-primary-ink">Plan your dream Egypt trip</h1>
            <p className="mt-2 max-w-2xl text-sm text-ink-soft">
              Answer six quick questions, one at a time. Guider turns them into a day-by-day plan with real places,
              official ticket prices and a budget you can book.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-xs font-semibold text-ink-soft">
            <span className="inline-flex items-center gap-1"><span className="msym text-[16px] text-primary">verified_user</span> 100% tailored</span>
            <span className="inline-flex items-center gap-1"><span className="msym text-[16px] text-primary">schedule</span> Under a minute</span>
            <span className="inline-flex items-center gap-1"><span className="msym text-[16px] text-primary">picture_as_pdf</span> Free PDF</span>
          </div>
        </div>
      </section>

      <section className="container-page grid gap-6 py-8 lg:grid-cols-[260px_1fr_300px]">
        {/* Left: step list */}
        <aside className="card h-fit p-5">
          <div className="flex items-center justify-between">
            <p className="eyebrow text-ink-muted">Your plan</p>
            <span className="text-xs font-bold text-primary">{progress}%</span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-muted2">
            <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${progress}%` }} />
          </div>

          <ol className="mt-5 space-y-1">
            {steps.map((s, i) => {
              const done = i < step
              const active = i === step
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => setStep(i)}
                    className={`flex w-full items-center gap-3 rounded-control px-2 py-2 text-left text-sm transition ${
                      active ? 'bg-primary/10 font-bold text-primary-ink' : 'text-ink-soft hover:bg-surface-muted'
                    }`}
                  >
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                        done ? 'bg-primary text-white' : active ? 'bg-primary text-white' : 'bg-surface-muted2 text-ink-muted'
                      }`}
                    >
                      {done ? <span className="msym text-[14px]">check</span> : i + 1}
                    </span>
                    <span className="flex-1">{s.title}</span>
                  </button>
                  {pickedLabel(s.id) && (
                    <p className="ml-11 text-[11px] text-ink-muted">{pickedLabel(s.id)}</p>
                  )}
                </li>
              )
            })}
          </ol>
        </aside>

        {/* Middle: the current question */}
        <div className="card p-6 md:p-8">
          <div className="flex items-center gap-2 text-xs font-bold text-primary">
            <span className="msym text-[18px]">auto_awesome</span>
            Step {step + 1} of {steps.length}
          </div>
          <h2 className="mt-3 text-2xl font-extrabold text-primary-ink">{current.question}</h2>
          <p className="mt-2 text-sm text-ink-soft">{current.hint}</p>

          <div className={`mt-6 grid gap-3 ${current.multi ? 'sm:grid-cols-2' : 'sm:grid-cols-2'}`}>
            {current.options.map((o) => {
              const isOn = current.multi ? answers.extras.includes(o.value) : selected === o.value
              return (
                <button
                  key={o.value}
                  type="button"
                  onClick={() => (current.multi ? toggleExtra(o.value) : choose(o.value))}
                  className={`flex items-start gap-3 rounded-card border p-4 text-left transition ${
                    isOn ? 'border-primary bg-primary/5 shadow-card' : 'border-surface-muted2 bg-white hover:border-primary/40'
                  }`}
                >
                  <span className={`msym mt-0.5 text-[22px] ${isOn ? 'text-primary' : 'text-ink-muted'}`}>{o.icon}</span>
                  <span>
                    <span className="block text-sm font-bold text-primary-ink">{o.label}</span>
                    <span className="mt-0.5 block text-xs text-ink-soft">{o.note}</span>
                  </span>
                </button>
              )
            })}
          </div>

          {/* Days selector only on the first step */}
          {current.id === 'destination' && (
            <div className="mt-6 flex items-center gap-3 rounded-control bg-surface-muted p-4">
              <span className="msym text-[20px] text-primary">calendar_month</span>
              <p className="flex-1 text-sm font-semibold text-ink">
                Suggested length for this region: {daysByDestination[selected] || 3} days
              </p>
              <span className="text-xs text-ink-soft">Editable later</span>
            </div>
          )}

          <div className="mt-8 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setStep(Math.max(0, step - 1))}
              disabled={step === 0}
              className="btn-soft disabled:opacity-40"
            >
              <span className="msym text-[18px]">west</span> Back
            </button>
            <button type="button" onClick={next} disabled={!canContinue} className="btn-primary disabled:opacity-40">
              {step === steps.length - 1 ? 'Build my plan' : 'Next question'}
              <span className="msym text-[18px]">{step === steps.length - 1 ? 'auto_awesome' : 'east'}</span>
            </button>
          </div>
        </div>

        {/* Right: live summary */}
        <aside className="space-y-4">
          <div className="card p-5">
            <p className="eyebrow text-ink-muted">Trip blueprint</p>
            <ul className="mt-3 space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <span className="msym text-[18px] text-primary">pin_drop</span>
                <span>
                  <span className="block font-semibold text-ink">Destination</span>
                  <span className="text-xs text-ink-soft">{pickedLabel('destination') || 'Not chosen yet'}</span>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="msym text-[18px] text-primary">group</span>
                <span>
                  <span className="block font-semibold text-ink">Party</span>
                  <span className="text-xs text-ink-soft">{pickedLabel('party') || 'Not chosen yet'}</span>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="msym text-[18px] text-primary">palette</span>
                <span>
                  <span className="block font-semibold text-ink">Vibe</span>
                  <span className="text-xs text-ink-soft">{pickedLabel('vibe') || 'Not chosen yet'}</span>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="msym text-[18px] text-primary">payments</span>
                <span>
                  <span className="block font-semibold text-ink">Budget</span>
                  <span className="text-xs text-ink-soft">{pickedLabel('budget') || 'Not chosen yet'}</span>
                </span>
              </li>
            </ul>
          </div>

          <div className="card bg-primary-ink p-5 text-white">
            <p className="eyebrow text-primary-container">Unlocks at the end</p>
            <ul className="mt-3 space-y-2 text-xs text-white/80">
              <li className="flex gap-2"><span className="msym text-[16px] text-primary-container">check</span> Day-by-day schedule with travel times</li>
              <li className="flex gap-2"><span className="msym text-[16px] text-primary-container">check</span> Ticket and guide prices in EGP</li>
              <li className="flex gap-2"><span className="msym text-[16px] text-primary-container">check</span> WhatsApp contact for your local guide</li>
              <li className="flex gap-2"><span className="msym text-[16px] text-primary-container">check</span> Offline PDF you can download</li>
            </ul>
          </div>

          <div className="card p-5">
            <p className="text-sm font-bold text-primary-ink">Need a human?</p>
            <p className="mt-1 text-xs text-ink-soft">Our Cairo team answers in English and Arabic.</p>
            <Link to="/chat" className="btn-primary mt-3 w-full justify-center">
              <span className="msym text-[16px]">auto_awesome</span> Ask Guider AI
            </Link>
            <Link to="/contact" className="btn-outline mt-2 w-full justify-center">
              <span className="msym text-[16px]">support_agent</span> Ask an Egyptologist
            </Link>
          </div>
        </aside>
      </section>
    </div>
  )
}
