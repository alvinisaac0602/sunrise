import { useMemo, useState } from 'react'
import { CheckIcon, RefreshIcon, SendIcon } from '../components/Icons'
import { formatDate, formatTime } from '../data/seedData'

export default function AdminSettings({
  state,
  onReplyChat,
  onMarkChatRead,
  onResolveFeedback,
  onUpdateSettings,
  onResetDemo,
}) {
  const [subTab, setSubTab] = useState('inbox')
  const [activeUserId, setActiveUserId] = useState(() => {
    const firstWithMsg = state.messages.find((m) => m.sender === 'user')?.userId
    return firstWithMsg || state.users.find((u) => u.role === 'member')?.id || ''
  })
  const [replyText, setReplyText] = useState('')
  const [draftSettings, setDraftSettings] = useState(() => ({ ...state.settings }))
  const [confirmReset, setConfirmReset] = useState(false)

  const userMap = useMemo(
    () => Object.fromEntries(state.users.map((u) => [u.id, u])),
    [state.users],
  )

  const threads = useMemo(() => {
    const byUser = new Map()
    for (const m of state.messages) {
      const existing = byUser.get(m.userId)
      const isUnread = m.sender === 'user' && !m.readByAdmin
      if (!existing) {
        byUser.set(m.userId, { userId: m.userId, last: m, unread: isUnread ? 1 : 0 })
      } else {
        if (new Date(m.createdAt) >= new Date(existing.last.createdAt)) existing.last = m
        if (isUnread) existing.unread += 1
      }
    }
    return [...byUser.values()].sort(
      (a, b) => new Date(b.last.createdAt) - new Date(a.last.createdAt),
    )
  }, [state.messages])

  const activeThread = useMemo(
    () => state.messages.filter((m) => m.userId === activeUserId),
    [state.messages, activeUserId],
  )

  const openThread = (userId) => {
    setActiveUserId(userId)
    onMarkChatRead(userId)
  }

  const sendReply = (e) => {
    e.preventDefault()
    if (!replyText.trim() || !activeUserId) return
    onReplyChat(activeUserId, replyText)
    setReplyText('')
  }

  const saveSettings = (e) => {
    e.preventDefault()
    onUpdateSettings({
      ...draftSettings,
      referralRate: Math.max(0, Math.min(50, Number(draftSettings.referralRate) || 0)),
      minDeposit: Math.max(0, Number(draftSettings.minDeposit) || 0),
      minWithdraw: Math.max(0, Number(draftSettings.minWithdraw) || 0),
    })
  }

  return (
    <div className="admin-section">
      <div className="chip-row">
        <button
          type="button"
          className={`chip ${subTab === 'inbox' ? 'active' : ''}`}
          onClick={() => setSubTab('inbox')}
        >
          Support Inbox
        </button>
        <button
          type="button"
          className={`chip ${subTab === 'feedback' ? 'active' : ''}`}
          onClick={() => setSubTab('feedback')}
        >
          User Feedback ({state.feedback.filter((f) => f.status === 'Open').length})
        </button>
        <button
          type="button"
          className={`chip ${subTab === 'site' ? 'active' : ''}`}
          onClick={() => setSubTab('site')}
        >
          Site Settings
        </button>
      </div>

      {subTab === 'inbox' && (
        <div className="inbox-layout">
          <aside className="inbox-list">
            {threads.length === 0 ? (
              <p className="text-muted empty-inline">No support conversations yet.</p>
            ) : (
              threads.map((t) => {
                const u = userMap[t.userId]
                return (
                  <button
                    key={t.userId}
                    type="button"
                    className={`inbox-item ${activeUserId === t.userId ? 'active' : ''}`}
                    onClick={() => openThread(t.userId)}
                  >
                    <div className="inbox-item-top">
                      <strong>{u?.name || 'Member'}</strong>
                      {t.unread > 0 && <span className="nav-badge">{t.unread}</span>}
                    </div>
                    <span className="inbox-preview">{t.last.text}</span>
                    <span className="inbox-time">{formatDate(t.last.createdAt)}</span>
                  </button>
                )
              })
            )}
          </aside>

          <section className="inbox-thread-panel">
            {activeUserId ? (
              <>
                <div className="chat-topbar">
                  <div>
                    <strong>{userMap[activeUserId]?.name || 'Member'}</strong>
                    <span className="desk-status mono">{userMap[activeUserId]?.phone}</span>
                  </div>
                </div>

                <div className="chat-thread">
                  {activeThread.map((m) => {
                    const isAdmin = m.sender === 'admin'
                    return (
                      <div key={m.id} className={`chat-bubble-row ${isAdmin ? 'mine' : 'theirs'}`}>
                        <div className={`chat-bubble ${isAdmin ? 'mine' : 'theirs'}`}>
                          <p>{m.text}</p>
                          <span className="chat-time">
                            {isAdmin ? 'Admin' : userMap[activeUserId]?.name || 'User'} · {formatDate(m.createdAt)} {formatTime(m.createdAt)}
                          </span>
                        </div>
                      </div>
                    )
                  })}
                </div>

                <form className="chat-composer" onSubmit={sendReply}>
                  <input
                    type="text"
                    placeholder="Reply to investor..."
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                  />
                  <button type="submit" className="btn btn-primary" disabled={!replyText.trim()}>
                    <SendIcon size={15} /> Reply
                  </button>
                </form>
              </>
            ) : (
              <div className="empty-inline">
                <p className="text-muted">Select a conversation to view messages.</p>
              </div>
            )}
          </section>
        </div>
      )}

      {subTab === 'feedback' && (
        <section className="surface-card">
          <div className="feedback-list">
            {state.feedback.length === 0 ? (
              <p className="text-muted">No feedback submitted yet.</p>
            ) : (
              state.feedback.map((f) => {
                const u = userMap[f.userId]
                return (
                  <div key={f.id} className="feedback-item">
                    <div className="feedback-top">
                      <div>
                        <span className="badge badge-neutral badge-sm">{f.category}</span>{' '}
                        <strong>{u?.name || 'Member'}</strong>{' '}
                        <span className="text-muted mono">({u?.phone}) · {formatDate(f.createdAt)}</span>
                      </div>
                      <button
                        type="button"
                        className={`btn btn-xs ${f.status === 'Resolved' ? 'btn-outline' : 'btn-primary'}`}
                        onClick={() => onResolveFeedback(f.id)}
                      >
                        <CheckIcon size={13} />
                        {f.status === 'Resolved' ? 'Reopen' : 'Mark Resolved'}
                      </button>
                    </div>
                    <p className="feedback-msg">{f.message}</p>
                  </div>
                )
              })
            )}
          </div>
        </section>
      )}

      {subTab === 'site' && (
        <form onSubmit={saveSettings} className="surface-card form-stack">
          <h3>Branding &amp; Home Hero</h3>
          <div className="form-grid-2">
            <label className="field">
              <span>Site name</span>
              <input
                type="text"
                value={draftSettings.siteName}
                onChange={(e) => setDraftSettings({ ...draftSettings, siteName: e.target.value })}
              />
            </label>
            <label className="field">
              <span>Tagline</span>
              <input
                type="text"
                value={draftSettings.tagline}
                onChange={(e) => setDraftSettings({ ...draftSettings, tagline: e.target.value })}
              />
            </label>
          </div>
          <label className="field">
            <span>Hero headline</span>
            <input
              type="text"
              value={draftSettings.heroTitle}
              onChange={(e) => setDraftSettings({ ...draftSettings, heroTitle: e.target.value })}
            />
          </label>
          <label className="field">
            <span>Hero subtitle</span>
            <textarea
              rows={2}
              value={draftSettings.heroSubtitle}
              onChange={(e) => setDraftSettings({ ...draftSettings, heroSubtitle: e.target.value })}
            />
          </label>
          <label className="field">
            <span>Top announcement bar (leave blank to hide)</span>
            <input
              type="text"
              placeholder="e.g. New Naguru Phase II units open this Friday."
              value={draftSettings.announcement}
              onChange={(e) => setDraftSettings({ ...draftSettings, announcement: e.target.value })}
            />
          </label>

          <div className="form-divider" />
          <h3>Wallet &amp; Referral Rules</h3>
          <div className="form-grid-3">
            <label className="field">
              <span>Referral commission (%)</span>
              <input
                type="number"
                min="0"
                max="50"
                className="mono"
                value={draftSettings.referralRate}
                onChange={(e) => setDraftSettings({ ...draftSettings, referralRate: e.target.value })}
              />
            </label>
            <label className="field">
              <span>Min deposit (UGX)</span>
              <input
                type="number"
                min="0"
                className="mono"
                value={draftSettings.minDeposit}
                onChange={(e) => setDraftSettings({ ...draftSettings, minDeposit: e.target.value })}
              />
            </label>
            <label className="field">
              <span>Min withdrawal (UGX)</span>
              <input
                type="number"
                min="0"
                className="mono"
                value={draftSettings.minWithdraw}
                onChange={(e) => setDraftSettings({ ...draftSettings, minWithdraw: e.target.value })}
              />
            </label>
          </div>
          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={Boolean(draftSettings.autoApproveDeposits)}
              onChange={(e) => setDraftSettings({ ...draftSettings, autoApproveDeposits: e.target.checked })}
            />
            <span>Auto-approve wallet deposits immediately (recommended for demo)</span>
          </label>
          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={Boolean(draftSettings.autoApproveWithdrawals)}
              onChange={(e) => setDraftSettings({ ...draftSettings, autoApproveWithdrawals: e.target.checked })}
            />
            <span>Auto-approve withdrawal requests immediately</span>
          </label>

          <div className="form-divider" />
          <h3>Contact &amp; Company Profile</h3>
          <div className="form-grid-3">
            <label className="field">
              <span>Email</span>
              <input
                type="email"
                value={draftSettings.contactEmail}
                onChange={(e) => setDraftSettings({ ...draftSettings, contactEmail: e.target.value })}
              />
            </label>
            <label className="field">
              <span>Telephone</span>
              <input
                type="text"
                value={draftSettings.contactPhone}
                onChange={(e) => setDraftSettings({ ...draftSettings, contactPhone: e.target.value })}
              />
            </label>
            <label className="field">
              <span>Office address</span>
              <input
                type="text"
                value={draftSettings.officeAddress}
                onChange={(e) => setDraftSettings({ ...draftSettings, officeAddress: e.target.value })}
              />
            </label>
          </div>
          <label className="field">
            <span>About Us copy</span>
            <textarea
              rows={3}
              value={draftSettings.aboutText}
              onChange={(e) => setDraftSettings({ ...draftSettings, aboutText: e.target.value })}
            />
          </label>

          <div className="settings-actions">
            <button type="submit" className="btn btn-primary">
              Save site settings
            </button>

            <div className="reset-group">
              {confirmReset ? (
                <>
                  <span className="text-muted">Reset all demo data?</span>
                  <button
                    type="button"
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => {
                      onResetDemo()
                      setConfirmReset(false)
                    }}
                  >
                    Yes, reset
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setConfirmReset(false)}
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setConfirmReset(true)}
                >
                  <RefreshIcon size={14} /> Reset Demo Data
                </button>
              )}
            </div>
          </div>
        </form>
      )}
    </div>
  )
}
