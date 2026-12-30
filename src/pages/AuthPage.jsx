import { useState } from 'react'
import BrandMark from '../components/BrandMark'
import { ArrowRightIcon, ShieldIcon } from '../components/Icons'

export default function AuthPage({
  settings,
  initialInviteCode = '',
  onLogin,
  onRegister,
  onDemoInvestor,
  onOpenAdmin,
}) {
  const [mode, setMode] = useState(initialInviteCode ? 'register' : 'login')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [inviteCode, setInviteCode] = useState(initialInviteCode)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    const res =
      mode === 'login'
        ? onLogin(phone, password)
        : onRegister({ name, phone, password, inviteCode })
    if (!res.ok) setError(res.error)
  }

  return (
    <div className="auth-shell">
      <section className="auth-visual" aria-label="Sun River Kampala real estate">
        <img
          src="/properties/muyenga-villa.jpg"
          alt="Modern residential villa in Muyenga, Kampala"
          className="auth-visual-img"
        />
        <div className="auth-visual-overlay" />
        <div className="auth-visual-content">
          <div className="auth-visual-brand">
            <svg width="28" height="28" viewBox="0 0 40 40" fill="none" aria-hidden="true">
              <circle cx="20" cy="13" r="6.5" fill="#ffffff" fillOpacity="0.2" stroke="#ffffff" strokeWidth="2.2" />
              <path
                d="M5 24.5c5-3.8 10-3.8 15 0s10 3.8 15 0M5 31.5c5-3.8 10-3.8 15 0s10 3.8 15 0"
                stroke="#ffffff"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
            <span>{settings.siteName}</span>
          </div>
          <div className="auth-visual-copy">
            <h1>Clear real-estate portfolios across Greater Kampala.</h1>
            <p>
              Browse residential, land, and commercial holdings with upfront unit
              pricing, verified tenure details, and transparent payout tracking.
            </p>
            <div className="auth-visual-meta">
              <div>
                <strong>6</strong>
                <span>Curated assets</span>
              </div>
              <div>
                <strong>UGX</strong>
                <span>Local settlement</span>
              </div>
              <div>
                <strong>{settings.referralRate}%</strong>
                <span>Referral rate</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="auth-panel">
        <div className="auth-card">
          <div className="auth-mobile-brand">
            <BrandMark subtitle={settings.tagline} />
          </div>

          <div className="auth-heading">
            <h2>{mode === 'login' ? 'Sign in to your account' : 'Create investor account'}</h2>
            <p className="text-muted">
              {mode === 'login'
                ? 'Access your property holdings, wallet balance, and messages.'
                : 'Register with your Ugandan mobile number to start investing.'}
            </p>
          </div>

          <div className="segmented auth-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              className={mode === 'login' ? 'active' : ''}
              onClick={() => {
                setMode('login')
                setError('')
              }}
            >
              Sign in
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'register'}
              className={mode === 'register' ? 'active' : ''}
              onClick={() => {
                setMode('register')
                setError('')
              }}
            >
              Create account
            </button>
          </div>

          <form onSubmit={handleSubmit} className="form-stack">
            {mode === 'register' && (
              <label className="field">
                <span>Full name</span>
                <input
                  type="text"
                  placeholder="e.g. David Kato"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </label>
            )}

            <label className="field">
              <span>Phone number</span>
              <input
                type="tel"
                inputMode="numeric"
                placeholder="0701234567"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </label>

            <label className="field">
              <span>Password</span>
              <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </label>

            {mode === 'register' && (
              <label className="field">
                <span>Invite code (optional)</span>
                <input
                  type="text"
                  placeholder="e.g. SR12345"
                  value={inviteCode}
                  onChange={(e) => setInviteCode(e.target.value)}
                />
              </label>
            )}

            {error && <p className="inline-error">{error}</p>}

            <button type="submit" className="btn btn-primary btn-block btn-lg">
              {mode === 'login' ? 'Sign in' : 'Create account'}
              <ArrowRightIcon size={17} />
            </button>
          </form>

          <div className="auth-demo-box">
            <span className="auth-demo-label">Explore immediately</span>
            <div className="auth-demo-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onDemoInvestor}
              >
                Try Demo Investor
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={onOpenAdmin}
              >
                <ShieldIcon size={15} />
                Admin Console
              </button>
            </div>
            <p className="auth-demo-hint">
              Demo investor: <code className="mono">0701234567</code> / <code className="mono">demo1234</code>
              {' · '}Admin: <code className="mono">0700000000</code> / <code className="mono">admin123</code>
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
