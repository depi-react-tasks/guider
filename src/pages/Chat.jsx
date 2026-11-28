import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import { api } from '../lib/api.js'
import { mockChatReply, suggestions } from '../lib/mockChat.js'

// AI chat page. It tries the backend first (POST /api/chat) and falls back to
// the built-in replies, so the demo works even without the Node server running.

const welcome = {
  role: 'bot',
  text:
    'Marhaban! I am Guider, your Egypt trip assistant. Ask me about routes, budgets, the best months to travel, or what to pack. You can write in English or Arabic.',
}

export default function Chat() {
  const [messages, setMessages] = useState([welcome])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const endRef = useRef(null)

  // keep the newest message in view
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, typing])

  async function send(text) {
    const clean = text.trim()
    if (!clean || typing) return

    const history = messages.map((m) => ({ role: m.role === 'user' ? 'user' : 'assistant', text: m.text }))
    setMessages((prev) => [...prev, { role: 'user', text: clean }])
    setInput('')
    setTyping(true)

    // 1) ask the backend, 2) if it is not there, answer locally
    let answer = null
    const fromApi = await api.chat(clean, history)
    if (fromApi?.reply?.text) answer = fromApi.reply.text

    if (!answer) {
      // small delay so the typing dots are visible
      await new Promise((r) => setTimeout(r, 600))
      answer = mockChatReply(clean)
    }

    setMessages((prev) => [...prev, { role: 'bot', text: answer }])
    setTyping(false)
  }

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      <section className="container-page grid max-w-5xl gap-6 py-8 lg:grid-cols-[1fr_260px]">
        <div className="card flex h-[70vh] min-h-[520px] flex-col overflow-hidden">
          {/* header */}
          <div className="flex items-center gap-3 border-b border-surface-muted2 px-5 py-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white">
              <span className="msym text-[20px]">auto_awesome</span>
            </span>
            <div className="flex-1">
              <p className="text-sm font-extrabold text-primary-ink">Guider AI</p>
              <p className="text-[11px] text-ink-muted">Egypt travel assistant · English & العربية</p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Online
            </span>
          </div>

          {/* messages */}
          <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[80%] rounded-card px-4 py-3 text-sm leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-primary text-white'
                      : 'bg-surface-muted text-ink'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {typing && (
              <div className="flex justify-start">
                <div className="rounded-card bg-surface-muted px-4 py-3 text-sm text-ink-muted">
                  Guider is typing…
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* suggestions */}
          {messages.length <= 2 && (
            <div className="flex flex-wrap gap-2 border-t border-surface-muted2 px-5 py-3">
              {suggestions.map((s) => (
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
              placeholder="Ask about routes, prices, best months…"
              className="input"
              aria-label="Message"
            />
            <button type="submit" className="btn-primary shrink-0" disabled={typing}>
              <span className="msym text-[18px]">send</span>
            </button>
          </form>
        </div>

        <aside className="space-y-4">
          <div className="card p-5">
            <p className="eyebrow text-ink-muted">Try asking</p>
            <ul className="mt-3 space-y-2 text-sm text-ink-soft">
              <li>“5 days for a couple in November”</li>
              <li>“Is Siwa worth the drive?”</li>
              <li>“Budget for a week in Dahab”</li>
              <li>“What do I pack for a Nile cruise?”</li>
            </ul>
          </div>

          <div className="card p-5">
            <p className="text-sm font-bold text-primary-ink">Prefer a person?</p>
            <p className="mt-1 text-xs text-ink-soft">Your hosts and the Cairo team answer in the contacts page.</p>
            <Link to="/contact" className="btn-outline mt-3 w-full justify-center">
              <span className="msym text-[16px]">support_agent</span> Contacts
            </Link>
            <Link to="/planner" className="btn-soft mt-2 w-full justify-center">
              <span className="msym text-[16px]">route</span> Open the planner
            </Link>
          </div>

          <p className="px-1 text-[11px] leading-relaxed text-ink-muted">
            Demo mode: answers come from a small built-in script, not a live AI model. The project includes a backend
            route that uses a real model once an API key is added.
          </p>
        </aside>
      </section>
    </div>
  )
}
