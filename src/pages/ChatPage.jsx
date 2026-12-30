import { useEffect, useRef, useState } from 'react'
import { SendIcon } from '../components/Icons'
import { formatDate, formatTime } from '../data/seedData'

const QUICK_TOPICS = [
  'Deposit help',
  'Property titles',
  'Withdrawal timeline',
]

export default function ChatPage({ messages, settings, onSend }) {
  const [draft, setDraft] = useState('')
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages.length])

  const submit = (text) => {
    const clean = (text ?? draft).trim()
    if (!clean) return
    onSend(clean)
    setDraft('')
  }

  return (
    <div className="page-section">
      <div className="page-header">
        <div>
          <h1>Investor Desk</h1>
          <p className="text-muted">Direct messaging with the {settings.siteName} Kampala operations team.</p>
        </div>
      </div>

      <div className="chat-shell">
        <div className="chat-topbar">
          <div className="chat-desk-id">
            <span className="desk-avatar">SR</span>
            <div>
              <strong>{settings.siteName} Support</strong>
              <span className="desk-status">
                <span className="status-dot" /> Replies sync live with Admin Console
              </span>
            </div>
          </div>
          <span className="chat-office">{settings.contactPhone}</span>
        </div>

        <div className="chat-thread">
          {messages.length === 0 ? (
            <div className="chat-empty">
              <p className="text-muted">
                No messages yet. Ask a question about deposits, listings, or your account.
              </p>
            </div>
          ) : (
            messages.map((m) => {
              const isMe = m.sender === 'user'
              return (
                <div key={m.id} className={`chat-bubble-row ${isMe ? 'mine' : 'theirs'}`}>
                  <div className={`chat-bubble ${isMe ? 'mine' : 'theirs'}`}>
                    <p>{m.text}</p>
                    <span className="chat-time">
                      {isMe ? 'You' : `${settings.siteName} Desk`} · {formatDate(m.createdAt)} {formatTime(m.createdAt)}
                    </span>
                  </div>
                </div>
              )
            })
          )}
          <div ref={endRef} />
        </div>

        <div className="chat-quick-row">
          {QUICK_TOPICS.map((topic) => (
            <button
              key={topic}
              type="button"
              className="chip"
              onClick={() => submit(`Hello, I have a question regarding ${topic.toLowerCase()}.`)}
            >
              {topic}
            </button>
          ))}
        </div>

        <form
          className="chat-composer"
          onSubmit={(e) => {
            e.preventDefault()
            submit()
          }}
        >
          <input
            type="text"
            placeholder="Write a message to the support team..."
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
          />
          <button type="submit" className="btn btn-primary" disabled={!draft.trim()}>
            <SendIcon size={16} />
            <span>Send</span>
          </button>
        </form>
      </div>
    </div>
  )
}
