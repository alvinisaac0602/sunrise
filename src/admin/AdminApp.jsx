import { useMemo, useState } from 'react'
import BrandMark from '../components/BrandMark'
import {
  ArrowLeftIcon,
  BuildingIcon,
  ExternalIcon,
  LayoutIcon,
  LogOutIcon,
  MenuIcon,
  OrdersIcon,
  SettingsIcon,
  ShieldIcon,
  TeamIcon,
  WalletIcon,
} from '../components/Icons'
import AdminOverview from './AdminOverview'
import AdminProperties from './AdminProperties'
import AdminOrders from './AdminOrders'
import AdminTransactions from './AdminTransactions'
import AdminUsers from './AdminUsers'
import AdminSettings from './AdminSettings'

const ADMIN_NAV = [
  { id: 'overview', label: 'Overview', icon: LayoutIcon },
  { id: 'properties', label: 'Properties', icon: BuildingIcon },
  { id: 'orders', label: 'Investments', icon: OrdersIcon },
  { id: 'transactions', label: 'Transactions', icon: WalletIcon },
  { id: 'users', label: 'Users', icon: TeamIcon },
  { id: 'settings', label: 'Messages & Settings', icon: SettingsIcon },
]

export default function AdminApp({
  store,
  onExitAdmin,
  onToast,
}) {
  const { state, currentUser, isAdmin } = store
  const [section, setSection] = useState('overview')
  const [menuOpen, setMenuOpen] = useState(false)

  // Admin login screen state
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')

  const pendingTxCount = useMemo(
    () => state.transactions.filter((t) => t.status === 'Pending').length,
    [state.transactions],
  )

  const unreadMsgCount = useMemo(
    () => state.messages.filter((m) => m.sender === 'user' && !m.readByAdmin).length,
    [state.messages],
  )

  const handleAdminLogin = (e) => {
    e.preventDefault()
    setLoginError('')
    const res = store.loginAsAdmin(phone, password)
    if (!res.ok) {
      setLoginError(res.error)
      return
    }
    onToast('Signed in to Admin Console', 'success')
  }

  const fillDemoAdmin = () => {
    setPhone('0700000000')
    setPassword('admin123')
    setLoginError('')
  }

  if (!isAdmin) {
    return (
      <div className="admin-auth-shell">
        <div className="admin-auth-card">
          <div className="admin-auth-head">
            <BrandMark subtitle="Admin Console" />
            <span className="badge badge-neutral">
              <ShieldIcon size={13} /> Restricted
            </span>
          </div>

          <h1>Administrator sign in</h1>
          <p className="text-muted">
            Manage property listings, investor wallets, withdrawal approvals, support messages, and site settings.
          </p>

          <form onSubmit={handleAdminLogin} className="form-stack">
            <label className="field">
              <span>Admin phone number</span>
              <input
                type="tel"
                inputMode="numeric"
                placeholder="0700000000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </label>
            <label className="field">
              <span>Password</span>
              <input
                type="password"
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </label>

            {loginError && <p className="inline-error">{loginError}</p>}

            <button type="submit" className="btn btn-primary btn-block btn-lg">
              Sign in to Console
            </button>
          </form>

          <div className="admin-demo-box">
            <div>
              <span className="admin-demo-title">Demo administrator credentials</span>
              <p className="mono admin-demo-creds">0700000000 / admin123</p>
            </div>
            <button type="button" className="btn btn-secondary btn-sm" onClick={fillDemoAdmin}>
              Fill Demo Admin
            </button>
          </div>

          <button type="button" className="back-btn admin-back-link" onClick={onExitAdmin}>
            <ArrowLeftIcon size={16} />
            <span>Back to Investor Site</span>
          </button>
        </div>
      </div>
    )
  }

  const activeNav = ADMIN_NAV.find((n) => n.id === section) || ADMIN_NAV[0]

  const switchSection = (id) => {
    setSection(id)
    setMenuOpen(false)
  }

  return (
    <div className="admin-shell">
      <aside className={`admin-sidebar ${menuOpen ? 'open' : ''}`}>
        <div className="admin-sidebar-brand">
          <BrandMark subtitle="Admin Console" compact />
        </div>

        <nav className="admin-nav" aria-label="Admin sections">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon
            const badgeCount =
              item.id === 'transactions'
                ? pendingTxCount
                : item.id === 'settings'
                  ? unreadMsgCount
                  : 0
            return (
              <button
                key={item.id}
                type="button"
                className={`admin-nav-item ${section === item.id ? 'active' : ''}`}
                onClick={() => switchSection(item.id)}
              >
                <Icon size={18} />
                <span>{item.label}</span>
                {badgeCount > 0 && <span className="nav-badge">{badgeCount}</span>}
              </button>
            )
          })}
        </nav>

        <div className="admin-sidebar-foot">
          <button type="button" className="admin-nav-item" onClick={onExitAdmin}>
            <ExternalIcon size={17} />
            <span>View Investor Site</span>
          </button>
          <button
            type="button"
            className="admin-nav-item danger"
            onClick={() => {
              store.logout()
              onExitAdmin()
              onToast('Signed out', 'info')
            }}
          >
            <LogOutIcon size={17} />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      {menuOpen && (
        <div className="admin-sidebar-backdrop" onClick={() => setMenuOpen(false)} />
      )}

      <div className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button
              type="button"
              className="icon-btn admin-menu-btn"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle navigation menu"
            >
              <MenuIcon size={20} />
            </button>
            <h2>{activeNav.label}</h2>
          </div>

          <div className="admin-topbar-right">
            <span className="admin-user-pill">
              <ShieldIcon size={14} />
              <span>{currentUser.name}</span>
            </span>
            <button type="button" className="btn btn-outline btn-sm" onClick={onExitAdmin}>
              Investor site
            </button>
          </div>
        </header>

        <main className="admin-content">
          {section === 'overview' && (
            <AdminOverview
              state={state}
              onNavigate={switchSection}
              onApproveTx={(id) => {
                store.approveTransaction(id)
                onToast('Transaction approved', 'success')
              }}
              onRejectTx={(id) => {
                store.rejectTransaction(id)
                onToast('Transaction rejected', 'info')
              }}
            />
          )}
          {section === 'properties' && (
            <AdminProperties
              properties={state.properties}
              onAdd={(p) => {
                store.addProperty(p)
                onToast('Property listing added', 'success')
              }}
              onUpdate={(id, u) => {
                store.updateProperty(id, u)
                onToast('Property updated', 'success')
              }}
              onDelete={(id) => {
                store.deleteProperty(id)
                onToast('Property removed', 'info')
              }}
            />
          )}
          {section === 'orders' && (
            <AdminOrders
              orders={state.orders}
              users={state.users}
              onAdvance={(id) => {
                store.adminAdvanceOrder(id)
                onToast('Credited 1 day payout to investor wallet', 'success')
              }}
              onComplete={(id) => {
                store.adminCompleteOrder(id)
                onToast('Investment marked completed', 'success')
              }}
              onRefund={(id) => {
                store.adminCancelRefundOrder(id)
                onToast('Investment cancelled and principal refunded', 'info')
              }}
            />
          )}
          {section === 'transactions' && (
            <AdminTransactions
              transactions={state.transactions}
              users={state.users}
              onApprove={(id) => {
                store.approveTransaction(id)
                onToast('Transaction approved', 'success')
              }}
              onReject={(id) => {
                store.rejectTransaction(id)
                onToast('Transaction rejected', 'info')
              }}
              onAdjust={(userId, amount, kind, note) => {
                const res = store.adjustUserBalance(userId, amount, kind, note)
                if (res.ok) onToast(`Wallet ${kind.toLowerCase()} applied`, 'success')
                else onToast(res.error, 'error')
                return res
              }}
            />
          )}
          {section === 'users' && (
            <AdminUsers
              users={state.users}
              orders={state.orders}
              currentUserId={currentUser.id}
              onUpdateUser={(id, u) => {
                store.updateUser(id, u)
                onToast('User account updated', 'success')
              }}
              onCreateUser={(payload) => {
                const res = store.createUserByAdmin(payload)
                if (res.ok) onToast('New account created', 'success')
                return res
              }}
              onAdjustBalance={(userId, amount, kind, note) => {
                const res = store.adjustUserBalance(userId, amount, kind, note)
                if (res.ok) onToast(`Balance ${kind.toLowerCase()} applied`, 'success')
                return res
              }}
            />
          )}
          {section === 'settings' && (
            <AdminSettings
              state={state}
              onReplyChat={(userId, text) => {
                store.replyToUserChat(userId, text)
                onToast('Reply sent', 'success')
              }}
              onMarkChatRead={store.markChatRead}
              onResolveFeedback={store.resolveFeedback}
              onUpdateSettings={(partial) => {
                store.updateSettings(partial)
                onToast('Site settings saved', 'success')
              }}
              onResetDemo={() => {
                store.resetDemoData()
                onToast('Demo workspace reset to defaults', 'info')
              }}
            />
          )}
        </main>
      </div>
    </div>
  )
}
