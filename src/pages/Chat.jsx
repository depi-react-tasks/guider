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
// The chat box, bubbles and input row come from design-system.css.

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
      <div className="gd-page">
        <Navbar />
        <section className="gd-container flex max-w-3xl flex-col items-center py-16">
          <span
            className="flex items-center justify-center"
            style={{ height: 56, width: 56, borderRadius: 'var(--gd-radius-pill)', background: 'var(--gd-primary)', color: '#fff' }}
          >
            <span className="gd-icon" style={{ fontSize: 26 }}>auto_awesome</span>
          </span>
          <h1 className="gd-h1 mt-4 text-center">Choose your language</h1>
          <p className="gd-h2 mt-1 text-center" dir="rtl">اختار لغتك</p>
          <p className="gd-text-soft mt-2 max-w-md text-center">
            I answer in the language you pick, and you can switch any time.
            <br />
            سأجيب باللغة التي تختارها، وتقدر تغيرها في أي وقت.
          </p>

          <div className="mt-8 grid w-full max-w-md gap-3 sm:grid-cols-2">
            <button
              onClick={() => pickLanguage('en')}
              className="gd-card gd-row"
              style={{ justifyContent: 'space-between', padding: 20, textAlign: 'left' }}
            >
              <span>
                <span className="gd-h3 block">English</span>
                <span className="gd-text-muted">Continue in English</span>
              </span>
              <span className="gd-icon" style={{ fontSize: 22, color: 'var(--gd-primary)' }}>east</span>
            </button>

            <button
              onClick={() => pickLanguage('ar')}
              dir="rtl"
              className="gd-card gd-row"
              style={{ justifyContent: 'space-between', padding: 20, textAlign: 'right' }}
            >
              <span>
                <span className="gd-h3 block">العربية</span>
                <span className="gd-text-muted">تابع بالعربية</span>
              </span>
              <span className="gd-icon" style={{ fontSize: 22, color: 'var(--gd-primary)' }}>west</span>
            </button>
          </div>

          <p className="gd-text-muted mt-8 max-w-md text-center">{ui.en.demoNote}</p>
        </section>
      </div>
    )
  }

  // ---------- chat ----------
  return (
    <div className="gd-page" dir={t.dir} lang={lang}>
      <Navbar />

      <section className="gd-container grid max-w-5xl gap-6 py-8 lg:grid-cols-[1fr_260px]">
        <div className="gd-card gd-chat">
          {/* header */}
          <div className="gd-chat-header">
            <span className="gd-chat-avatar">
              <span className="gd-icon">auto_awesome</span>
            </span>
            <div className="flex-1">
              <p className="gd-h3">{t.title}</p>
              <p className="gd-text-muted">{t.subtitle}</p>
            </div>

            {/* language switch */}
            <div className="gd-row" style={{ gap: 4, background: 'var(--gd-muted)', borderRadius: 'var(--gd-radius-pill)', padding: 4 }}>
              <button
                onClick={() => switchLanguage('en')}
                style={{
                  border: 0,
                  cursor: 'pointer',
                  padding: '4px 10px',
                  borderRadius: 'var(--gd-radius-pill)',
                  fontSize: 11,
                  fontWeight: 700,
                  background: lang === 'en' ? '#fff' : 'transparent',
                  color: lang === 'en' ? 'var(--gd-primary-ink)' : 'var(--gd-ink-soft)',
                }}
              >
                EN
              </button>
              <button
                onClick={() => switchLanguage('ar')}
                style={{
                  border: 0,
                  cursor: 'pointer',
                  padding: '4px 10px',
                  borderRadius: 'var(--gd-radius-pill)',
                  fontSize: 11,
                  fontWeight: 700,
                  background: lang === 'ar' ? '#fff' : 'transparent',
                  color: lang === 'ar' ? 'var(--gd-primary-ink)' : 'var(--gd-ink-soft)',
                }}
              >
                عربي
              </button>
            </div>
          </div>

          {/* messages */}
          <div className="gd-chat-messages">
            {messages.map((m, i) => (
              <div key={i} className={m.role === 'user' ? 'gd-bubble gd-bubble-user' : 'gd-bubble gd-bubble-bot'}>
                {m.text}
              </div>
            ))}

            {typing && <div className="gd-bubble gd-bubble-bot" style={{ color: 'var(--gd-ink-muted)' }}>{t.typing}</div>}
            <div ref={endRef} />
          </div>

          {/* suggestions */}
          {messages.length <= 2 && (
            <div className="gd-chat-suggestions">
              {t.suggestions.map((s) => (
                <button key={s} onClick={() => send(s)} className="gd-chip">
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
            className="gd-chat-input"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.placeholder}
              className="gd-input"
              aria-label={t.placeholder}
            />
            <button type="submit" className="gd-btn gd-btn-primary" disabled={typing} aria-label={t.send}>
              <span className="gd-icon" style={{ fontSize: 18 }}>send</span>
            </button>
          </form>
        </div>

        <aside className="space-y-4">
          <div className="gd-card">
            <div className="gd-card-body">
              <p className="gd-eyebrow">{t.tryAsking}</p>
              <ul className="gd-mt-2 space-y-2" style={{ listStyle: 'none', padding: 0 }}>
                {t.suggestions.map((s) => (
                  <li key={s} className="gd-text-soft">“{s}”</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="gd-card">
            <div className="gd-card-body">
              <p className="gd-h3">{t.preferPerson}</p>
              <p className="gd-text-muted mt-1">{t.preferPersonText}</p>
              <Link to="/contact" className="gd-btn gd-btn-outline gd-btn-full gd-mt-2">
                <span className="gd-icon" style={{ fontSize: 16 }}>support_agent</span> {t.contacts}
              </Link>
              <Link to="/planner" className="gd-btn gd-btn-soft gd-btn-full gd-mt-2">
                <span className="gd-icon" style={{ fontSize: 16 }}>route</span> {t.planner}
              </Link>
            </div>
          </div>

          <p className="gd-text-muted">{t.demoNote}</p>
        </aside>
      </section>
    </div>
  )
}
