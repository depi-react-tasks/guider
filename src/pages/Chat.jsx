import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import { api } from '../lib/api.js'
import { getReply, looksArabic, ui } from '../lib/chatBrain.js'

// AI chat page.
// First the visitor picks a language, then the whole page and every answer
// follow that language (Arabic flips the layout to right-to-left).
// It tries the backend first and falls back to the built-in knowledge base,
// so the demo works even without the Node server running.

export default function Chat() {
  const [lang, setLang] = useState(null)        // null = show the language picker
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const endRef = useRef(null)

  const t = ui[lang || 'en']
  const rtl = lang === 'ar'

  // keep the newest message in view
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, typing])

  // start the conversation in the chosen language
  function pickLanguage(next) {
    setLang(next)
    setMessages([{ role: 'bot', text: ui[next].welcome }])
  }

  // switching language mid-conversation keeps the history and adds a greeting
  function switchLanguage(next) {
    if (next === lang) return
    setLang(next)
    setMessages((prev) => [...prev, { role: 'bot', text: ui[next].welcome }])
  }

  async function send(text) {
    const clean = text.trim()
    if (!clean || typing) return

    // If someone types Arabic while the page is in English, answer in Arabic.
    const effective = looksArabic(clean) ? 'ar' : lang
    if (effective !== lang) setLang(effective)

    const history = messages.map((m) => ({ role: m.role === 'user' ? 'user' : 'assistant', text: m.text }))
    setMessages((prev) => [...prev, { role: 'user', text: clean }])
    setInput('')
    setTyping(true)

    let answer = null
    const fromApi = await api.chat(clean, history)
    if (fromApi?.reply?.text) answer = fromApi.reply.text

    if (!answer) {
      await new Promise((r) => setTimeout(r, 550))
      answer = getReply(clean, effective)
    }

    setMessages((prev) => [...prev, { role: 'bot', text: answer }])
    setTyping(false)
  }

  // ---------- language picker ----------
  if (!lang) {
    return (
      <div className="min-h-screen bg-surface">
        <Navbar />
        <section className="container-page flex max-w-3xl flex-col items-center py-16">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white">
            <span className="msym text-[26px]">auto_awesome</span>
          </span>
          <h1 className="mt-5 text-center text-2xl font-extrabold text-primary-ink md:text-3xl">
            Choose your language · اختار لغتك
          </h1>
          <p className="mt-2 max-w-md text-center text-sm text-ink-soft">
            I answer in the language you pick, and you can switch any time.
            <br />
            سأجيب باللغة التي تختارها، وتقدر تغيرها في أي وقت.
          </p>

          <div className="mt-8 grid w-full max-w-md gap-3 sm:grid-cols-2">
            <button
              onClick={() => pickLanguage('en')}
              className="card flex items-center justify-between p-5 text-left transition hover:border-primary"
            >
              <span>
                <span className="block text-base font-extrabold text-primary-ink">English</span>
                <span className="text-xs text-ink-soft">Continue in English</span>
              </span>
              <span className="msym text-[22px] text-primary">east</span>
            </button>

            <button
              onClick={() => pickLanguage('ar')}
              dir="rtl"
              className="card flex items-center justify-between p-5 text-right transition hover:border-primary"
            >
              <span>
                <span className="block text-base font-extrabold text-primary-ink">العربية</span>
                <span className="text-xs text-ink-soft">تابع بالعربية</span>
              </span>
              <span className="msym text-[22px] text-primary">west</span>
            </button>
          </div>

          <p className="mt-8 max-w-md text-center text-[11px] leading-relaxed text-ink-muted">
            {ui.en.demoNote}
          </p>
        </section>
      </div>
    )
  }

  // ---------- chat ----------
  return (
    <div className="min-h-screen bg-surface" dir={t.dir} lang={lang}>
      <Navbar />

      <section className="container-page grid max-w-5xl gap-6 py-8 lg:grid-cols-[1fr_260px]">
        <div className="card flex h-[70vh] min-h-[520px] flex-col overflow-hidden">
          {/* header */}
          <div className="flex items-center gap-3 border-b border-surface-muted2 px-5 py-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white">
              <span className="msym text-[20px]">auto_awesome</span>
            </span>
            <div className="flex-1">
              <p className="text-sm font-extrabold text-primary-ink">{t.title}</p>
              <p className="text-[11px] text-ink-muted">{t.subtitle}</p>
            </div>

            {/* language switch */}
            <div className="flex items-center gap-1 rounded-full bg-surface-muted p-1 text-[11px] font-bold">
              <button
                onClick={() => switchLanguage('en')}
                className={`rounded-full px-2.5 py-1 ${lang === 'en' ? 'bg-white text-primary-ink' : 'text-ink-soft'}`}
              >
                EN
              </button>
              <button
                onClick={() => switchLanguage('ar')}
                className={`rounded-full px-2.5 py-1 ${lang === 'ar' ? 'bg-white text-primary-ink' : 'text-ink-soft'}`}
              >
                عربي
              </button>
            </div>
          </div>

          {/* messages */}
          <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[80%] rounded-card px-4 py-3 text-sm leading-relaxed ${
                    m.role === 'user' ? 'bg-primary text-white' : 'bg-surface-muted text-ink'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {typing && (
              <div className="flex justify-start">
                <div className="rounded-card bg-surface-muted px-4 py-3 text-sm text-ink-muted">{t.typing}</div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* suggestions */}
          {messages.length <= 2 && (
            <div className="flex flex-wrap gap-2 border-t border-surface-muted2 px-5 py-3">
              {t.suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="rounded-full border border-surface-muted2 px-3 py-1.5 text-xs font-semibold text-ink-soft transition hover:border-primary hover:text-primary"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* input */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              send(input)
            }}
            className="flex items-center gap-2 border-t border-surface-muted2 p-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.placeholder}
              className="input"
              aria-label={t.placeholder}
            />
            <button type="submit" className="btn-primary shrink-0" disabled={typing} aria-label={t.send}>
              <span className="msym text-[18px]">send</span>
            </button>
          </form>
        </div>

        <aside className="space-y-4">
          <div className="card p-5">
            <p className="eyebrow text-ink-muted">{t.tryAsking}</p>
            <ul className="mt-3 space-y-2 text-sm text-ink-soft">
              {t.suggestions.map((s) => (
                <li key={s}>“{s}”</li>
              ))}
            </ul>
          </div>

          <div className="card p-5">
            <p className="text-sm font-bold text-primary-ink">{t.preferPerson}</p>
            <p className="mt-1 text-xs text-ink-soft">{t.preferPersonText}</p>
            <Link to="/contact" className="btn-outline mt-3 w-full justify-center">
              <span className="msym text-[16px]">support_agent</span> {t.contacts}
            </Link>
            <Link to="/planner" className="btn-soft mt-2 w-full justify-center">
              <span className="msym text-[16px]">route</span> {t.planner}
            </Link>
          </div>

          <p className="px-1 text-[11px] leading-relaxed text-ink-muted">{t.demoNote}</p>
        </aside>
      </section>
    </div>
  )
}
