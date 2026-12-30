import { useState } from 'react'
import {
  BuildingIcon,
  ChevronDownIcon,
  CloseIcon,
  DownloadIcon,
  HelpIcon,
  InfoIcon,
  LockIcon,
  LogOutIcon,
  MailIcon,
  OrdersIcon,
  ShieldIcon,
  WalletIcon,
} from '../components/Icons'
import { formatDate } from '../data/seedData'

export default function MePage({
  currentUser,
  settings,
  faqs,
  onNavigateTab,
  onOpenAdmin,
  onSignOut,
  onUpdateProfile,
  onChangePassword,
  onSubmitFeedback,
}) {
  const [panel, setPanel] = useState(null)
  const [editingName, setEditingName] = useState(false)
  const [nameDraft, setNameDraft] = useState(currentUser.name)

  const [curPw, setCurPw] = useState('')
  const [newPw, setNewPw] = useState('')
  const [pwMsg, setPwMsg] = useState('')

  const [fbCategory, setFbCategory] = useState('Platform')
  const [fbText, setFbText] = useState('')
  const [fbMsg, setFbMsg] = useState('')

  const [openFaqIdx, setOpenFaqIdx] = useState(0)

  const initials = (currentUser.name || 'SR')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  const tiles = [
    { id: 'tx', label: 'Transactions', sub: 'Wallet & ledger', icon: WalletIcon, action: () => onNavigateTab('wallet') },
    { id: 'security', label: 'Security', sub: 'Password & access', icon: LockIcon, action: () => setPanel('security') },
    { id: 'portfolio', label: 'My Portfolio', sub: 'Active holdings', icon: BuildingIcon, action: () => onNavigateTab('order') },
    { id: 'app', label: 'APP Download', sub: 'Install web app', icon: DownloadIcon, action: () => setPanel('app') },
    { id: 'about', label: 'About Us', sub: 'Company profile', icon: InfoIcon, action: () => setPanel('about') },
    { id: 'feedback', label: 'Feedback', sub: 'Share a note', icon: MailIcon, action: () => setPanel('feedback') },
    { id: 'faq', label: 'FAQ', sub: 'Common questions', icon: HelpIcon, action: () => setPanel('faq') },
    { id: 'admin', label: 'Admin Console', sub: 'Manage platform', icon: ShieldIcon, action: onOpenAdmin },
    { id: 'signout', label: 'Sign Out', sub: 'End session', icon: LogOutIcon, action: onSignOut, danger: true },
  ]

  const saveName = (e) => {
    e.preventDefault()
    const res = onUpdateProfile({ name: nameDraft })
    if (res.ok) setEditingName(false)
  }

  const handlePwSubmit = (e) => {
    e.preventDefault()
    setPwMsg('')
    const res = onChangePassword(curPw, newPw)
    if (!res.ok) {
      setPwMsg(res.error)
      return
    }
    setCurPw('')
    setNewPw('')
    setPwMsg('Password updated successfully.')
  }

  const handleFbSubmit = (e) => {
    e.preventDefault()
    setFbMsg('')
    const res = onSubmitFeedback({ category: fbCategory, message: fbText })
    if (!res.ok) {
      setFbMsg(res.error)
      return
    }
    setFbText('')
    setFbMsg('Thank you. Your feedback has been sent to the admin team.')
  }

  return (
    <div className="page-section">
      <div className="profile-header surface-card">
        <div className="profile-id">
          <div className="profile-avatar">{initials}</div>
          <div>
            {editingName ? (
              <form className="inline-edit-form" onSubmit={saveName}>
                <input
                  type="text"
                  value={nameDraft}
                  onChange={(e) => setNameDraft(e.target.value)}
                  autoFocus
                />
                <button type="submit" className="btn btn-primary btn-sm">Save</button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => {
                    setEditingName(false)
                    setNameDraft(currentUser.name)
                  }}
                >
                  Cancel
                </button>
              </form>
            ) : (
              <div className="profile-name-row">
                <h2>{currentUser.name}</h2>
                <button
                  type="button"
                  className="text-btn"
                  onClick={() => {
                    setNameDraft(currentUser.name)
                    setEditingName(true)
                  }}
                >
                  Edit
                </button>
              </div>
            )}
            <p className="text-muted">
              <span className="mono">{currentUser.phone}</span> · Member since {formatDate(currentUser.joinedAt)}
            </p>
          </div>
        </div>
        <div className="profile-badges">
          <span className={`badge ${currentUser.role === 'admin' ? 'badge-success' : 'badge-neutral'}`}>
            {currentUser.role === 'admin' ? 'Administrator' : 'Investor'}
          </span>
          <span className="badge badge-neutral mono">Code: {currentUser.inviteCode}</span>
        </div>
      </div>

      <div className="me-tile-grid">
        {tiles.map((t) => {
          const Icon = t.icon
          return (
            <button
              key={t.id}
              type="button"
              className={`me-tile ${t.danger ? 'danger' : ''}`}
              onClick={t.action}
            >
              <span className="me-tile-icon">
                <Icon size={22} />
              </span>
              <strong>{t.label}</strong>
              <span className="me-tile-sub">{t.sub}</span>
            </button>
          )
        })}
      </div>

      {panel && (
        <div className="modal-backdrop" onClick={() => setPanel(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>
                {panel === 'security' && 'Security & Password'}
                {panel === 'app' && 'Install Sun River App'}
                {panel === 'about' && `About ${settings.siteName}`}
                {panel === 'feedback' && 'Send Feedback'}
                {panel === 'faq' && 'Frequently Asked Questions'}
              </h3>
              <button type="button" className="icon-btn" onClick={() => setPanel(null)} aria-label="Close">
                <CloseIcon size={18} />
              </button>
            </div>

            {panel === 'security' && (
              <form onSubmit={handlePwSubmit} className="form-stack">
                <label className="field">
                  <span>Current password</span>
                  <input
                    type="password"
                    value={curPw}
                    onChange={(e) => setCurPw(e.target.value)}
                    required
                  />
                </label>
                <label className="field">
                  <span>New password</span>
                  <input
                    type="password"
                    value={newPw}
                    onChange={(e) => setNewPw(e.target.value)}
                    placeholder="At least 6 characters"
                    required
                  />
                </label>
                {pwMsg && (
                  <p className={pwMsg.includes('updated') ? 'inline-success' : 'inline-error'}>
                    {pwMsg}
                  </p>
                )}
                <button type="submit" className="btn btn-primary btn-block">
                  Update password
                </button>
              </form>
            )}

            {panel === 'app' && (
              <div className="modal-prose">
                <p>
                  You can install {settings.siteName} directly on your phone or desktop browser for quick access without visiting an app store.
                </p>
                <div className="install-steps">
                  <div className="install-step">
                    <strong>Android / Chrome</strong>
                    <span>Open the browser menu and select &ldquo;Add to Home screen&rdquo; or &ldquo;Install app&rdquo;.</span>
                  </div>
                  <div className="install-step">
                    <strong>iPhone / Safari</strong>
                    <span>Tap the Share icon at the bottom of Safari and choose &ldquo;Add to Home Screen&rdquo;.</span>
                  </div>
                </div>
              </div>
            )}

            {panel === 'about' && (
              <div className="modal-prose">
                <p>{settings.aboutText}</p>
                <div className="about-contact-grid">
                  <div>
                    <span>Email</span>
                    <strong>{settings.contactEmail}</strong>
                  </div>
                  <div>
                    <span>Telephone</span>
                    <strong className="mono">{settings.contactPhone}</strong>
                  </div>
                  <div>
                    <span>Office</span>
                    <strong>{settings.officeAddress}</strong>
                  </div>
                </div>
              </div>
            )}

            {panel === 'feedback' && (
              <form onSubmit={handleFbSubmit} className="form-stack">
                <label className="field">
                  <span>Category</span>
                  <select value={fbCategory} onChange={(e) => setFbCategory(e.target.value)}>
                    <option value="Platform">Platform</option>
                    <option value="Listings">Listings</option>
                    <option value="Wallet">Wallet &amp; Payments</option>
                    <option value="Support">Support</option>
                  </select>
                </label>
                <label className="field">
                  <span>Message</span>
                  <textarea
                    rows={4}
                    placeholder="Share a suggestion or report an issue..."
                    value={fbText}
                    onChange={(e) => setFbText(e.target.value)}
                    required
                  />
                </label>
                {fbMsg && (
                  <p className={fbMsg.startsWith('Thank') ? 'inline-success' : 'inline-error'}>
                    {fbMsg}
                  </p>
                )}
                <button type="submit" className="btn btn-primary btn-block">
                  Submit feedback
                </button>
              </form>
            )}

            {panel === 'faq' && (
              <div className="faq-list">
                {faqs.map((item, idx) => {
                  const open = openFaqIdx === idx
                  return (
                    <div key={idx} className={`faq-item ${open ? 'open' : ''}`}>
                      <button
                        type="button"
                        className="faq-q"
                        onClick={() => setOpenFaqIdx(open ? -1 : idx)}
                      >
                        <span>{item.q}</span>
                        <ChevronDownIcon size={16} className={open ? 'rotate-180' : ''} />
                      </button>
                      {open && <p className="faq-a">{item.a}</p>}
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      )}

      <div className="me-footer-bar">
        <span>
          <OrdersIcon size={14} /> Account ID: <code className="mono">{currentUser.id}</code>
        </span>
        <span>Demo workspace — data persists in your browser</span>
      </div>
    </div>
  )
}
