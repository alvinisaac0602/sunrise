import { useCallback, useEffect, useMemo, useState } from 'react'
import './App.css'
import { useAppStore } from './store/useAppStore'
import BrandMark from './components/BrandMark'
import Toast from './components/Toast'
import {
  ChatIcon,
  HomeIcon,
  OrdersIcon,
  ShieldIcon,
  TeamIcon,
  UserIcon,
  WalletIcon,
} from './components/Icons'
import AuthPage from './pages/AuthPage'
import HomePage from './pages/HomePage'
import PropertyDetailPage from './pages/PropertyDetailPage'
import OrdersPage from './pages/OrdersPage'
import ChatPage from './pages/ChatPage'
import TeamPage from './pages/TeamPage'
import WalletPage from './pages/WalletPage'
import MePage from './pages/MePage'
import AdminApp from './admin/AdminApp'
import { formatUGX } from './data/seedData'

const NAV_TABS = [
  { id: 'home', label: 'Home', icon: HomeIcon },
  { id: 'order', label: 'Orders', icon: OrdersIcon },
  { id: 'chat', label: 'Chat', icon: ChatIcon },
  { id: 'team', label: 'Team', icon: TeamIcon },
  { id: 'wallet', label: 'Wallet', icon: WalletIcon },
  { id: 'me', label: 'Me', icon: UserIcon },
]

const getRoute = () =>
  window.location.pathname.startsWith('/admin') ? 'admin' : 'app'

const getInitialInvite = () => {
  try {
    return new URLSearchParams(window.location.search).get('invite_code') || ''
  } catch {
    return ''
  }
}

export default function App() {
  const store = useAppStore()
  const { state, currentUser } = store

  const [route, setRoute] = useState(getRoute)
  const [tab, setTab] = useState('home')
  const [selectedPropertyId, setSelectedPropertyId] = useState(null)
  const [prefillDeposit, setPrefillDeposit] = useState('')
  const [inviteCode] = useState(getInitialInvite)
  const [toasts, setToasts] = useState([])

  useEffect(() => {
    const onPop = () => setRoute(getRoute())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigateRoute = useCallback((nextRoute) => {
    const path = nextRoute === 'admin' ? '/admin' : '/'
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path)
    }
    setRoute(nextRoute)
    setSelectedPropertyId(null)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const pushToast = useCallback(
    (message, tone = 'info') => {
      const id = `${Date.now()}-${Math.random()}`
      setToasts((prev) => [...prev.slice(-3), { id, message, tone }])
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id))
      }, 3600)
    },
    [],
  )

  const selectedProperty = useMemo(
    () => state.properties.find((p) => p.id === selectedPropertyId) || null,
    [state.properties, selectedPropertyId],
  )

  const userOrders = useMemo(
    () => (currentUser ? state.orders.filter((o) => o.userId === currentUser.id) : []),
    [state.orders, currentUser],
  )

  const userTransactions = useMemo(
    () => (currentUser ? state.transactions.filter((t) => t.userId === currentUser.id) : []),
    [state.transactions, currentUser],
  )

  const userMessages = useMemo(
    () => (currentUser ? state.messages.filter((m) => m.userId === currentUser.id) : []),
    [state.messages, currentUser],
  )

  const switchTab = (nextTab) => {
    setSelectedPropertyId(null)
    if (nextTab !== 'wallet') setPrefillDeposit('')
    setTab(nextTab)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const goWalletWithAmount = (amount) => {
    setSelectedPropertyId(null)
    setPrefillDeposit(amount ? String(Math.ceil(amount)) : '')
    setTab('wallet')
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  if (route === 'admin') {
    return (
      <>
        <AdminApp
          store={store}
          onExitAdmin={() => navigateRoute('app')}
          onToast={pushToast}
        />
        <Toast toasts={toasts} onDismiss={dismissToast} />
      </>
    )
  }

  if (!currentUser) {
    return (
      <>
        <AuthPage
          settings={state.settings}
          initialInviteCode={inviteCode}
          onLogin={(phone, pw) => {
            const res = store.login(phone, pw)
            if (res.ok) pushToast(`Welcome back, ${res.user.name}`, 'success')
            return res
          }}
          onRegister={(payload) => {
            const res = store.register(payload)
            if (res.ok) pushToast(`Account created. Welcome, ${res.user.name}`, 'success')
            return res
          }}
          onDemoInvestor={() => {
            const res = store.loginAsDemoInvestor()
            if (res.ok) pushToast(`Signed in as ${res.user.name}`, 'success')
          }}
          onOpenAdmin={() => navigateRoute('admin')}
        />
        <Toast toasts={toasts} onDismiss={dismissToast} />
      </>
    )
  }

  return (
    <div className="app-shell">
      <header className="site-topbar">
        <div className="site-topbar-inner">
          <button
            type="button"
            className="brand-btn"
            onClick={() => switchTab('home')}
            aria-label={`${state.settings.siteName} Home`}
          >
            <BrandMark />
          </button>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {NAV_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`desktop-nav-link ${tab === t.id && !selectedProperty ? 'active' : ''}`}
                onClick={() => switchTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </nav>

          <div className="topbar-actions">
            <button
              type="button"
              className="wallet-pill"
              onClick={() => switchTab('wallet')}
              title="Open wallet"
            >
              <WalletIcon size={15} />
              <span className="mono">{formatUGX(currentUser.balance)}</span>
            </button>
            <button
              type="button"
              className="btn btn-outline btn-sm topbar-admin-btn"
              onClick={() => navigateRoute('admin')}
            >
              <ShieldIcon size={14} />
              <span>Admin</span>
            </button>
          </div>
        </div>
      </header>

      <main className="app-main">
        {selectedProperty ? (
          <PropertyDetailPage
            property={selectedProperty}
            balance={currentUser.balance}
            onBack={() => setSelectedPropertyId(null)}
            onInvest={(propId, units) => {
              const res = store.investInProperty(propId, units)
              if (res.ok) {
                pushToast(
                  `Invested in ${res.order.propertyTitle} (${formatUGX(res.order.totalCost)})`,
                  'success',
                )
                setSelectedPropertyId(null)
                setTab('order')
                window.scrollTo({ top: 0, behavior: 'auto' })
              }
              return res
            }}
            onGoWallet={goWalletWithAmount}
          />
        ) : (
          <>
            {tab === 'home' && (
              <HomePage
                properties={state.properties}
                settings={state.settings}
                currentUser={currentUser}
                onSelectProperty={(p) => {
                  setSelectedPropertyId(p.id)
                  window.scrollTo({ top: 0, behavior: 'auto' })
                }}
                onGoWallet={() => switchTab('wallet')}
              />
            )}

            {tab === 'order' && (
              <OrdersPage
                orders={userOrders}
                onClaimPayout={(orderId) => {
                  const res = store.claimOrderPayout(orderId)
                  if (res.ok) {
                    pushToast(
                      res.completed
                        ? `Claimed ${formatUGX(res.payout)} — cycle completed`
                        : `Claimed ${formatUGX(res.payout)} daily income`,
                      'success',
                    )
                  } else {
                    pushToast(res.error, 'error')
                  }
                }}
                onBrowse={() => switchTab('home')}
              />
            )}

            {tab === 'chat' && (
              <ChatPage
                messages={userMessages}
                settings={state.settings}
                onSend={(text) => {
                  store.sendChatMessage(text)
                  pushToast('Message sent to support desk', 'info')
                }}
              />
            )}

            {tab === 'team' && (
              <TeamPage
                currentUser={currentUser}
                users={state.users}
                orders={state.orders}
                transactions={state.transactions}
                referralRate={state.settings.referralRate}
              />
            )}

            {tab === 'wallet' && (
              <WalletPage
                key={prefillDeposit || 'wallet'}
                currentUser={currentUser}
                transactions={userTransactions}
                settings={state.settings}
                prefillAmount={prefillDeposit}
                onDeposit={(payload) => {
                  const res = store.submitDeposit(payload)
                  if (res.ok) {
                    setPrefillDeposit('')
                    pushToast(
                      res.status === 'Completed'
                        ? `Deposited ${formatUGX(payload.amount)}`
                        : `Deposit of ${formatUGX(payload.amount)} submitted for approval`,
                      'success',
                    )
                  }
                  return res
                }}
                onWithdraw={(payload) => {
                  const res = store.submitWithdraw(payload)
                  if (res.ok) {
                    pushToast(
                      res.status === 'Completed'
                        ? `Withdrew ${formatUGX(payload.amount)}`
                        : `Withdrawal of ${formatUGX(payload.amount)} queued for approval`,
                      'info',
                    )
                  }
                  return res
                }}
              />
            )}

            {tab === 'me' && (
              <MePage
                currentUser={currentUser}
                settings={state.settings}
                faqs={state.faqs}
                onNavigateTab={switchTab}
                onOpenAdmin={() => navigateRoute('admin')}
                onSignOut={() => {
                  store.logout()
                  setTab('home')
                  pushToast('Signed out', 'info')
                }}
                onUpdateProfile={(payload) => {
                  const res = store.updateProfile(payload)
                  if (res.ok) pushToast('Profile updated', 'success')
                  return res
                }}
                onChangePassword={store.changePassword}
                onSubmitFeedback={(payload) => {
                  const res = store.submitFeedback(payload)
                  if (res.ok) pushToast('Feedback sent to admin', 'success')
                  return res
                }}
              />
            )}
          </>
        )}
      </main>

      <footer className="site-footer">
        <div className="site-footer-inner">
          <span>
            &copy; {new Date().getFullYear()} {state.settings.siteName}. {state.settings.officeAddress}.
          </span>
          <span>
            Demo environment — illustrative figures only, no real transactions occur.
          </span>
        </div>
      </footer>

      <nav className="mobile-tabbar" aria-label="Mobile navigation">
        {NAV_TABS.map((t) => {
          const Icon = t.icon
          const active = tab === t.id && !selectedProperty
          return (
            <button
              key={t.id}
              type="button"
              className={`mobile-tab ${active ? 'active' : ''}`}
              onClick={() => switchTab(t.id)}
            >
              <span className="mobile-tab-icon">
                <Icon size={19} />
              </span>
              <span className="mobile-tab-label">{t.label}</span>
            </button>
          )
        })}
      </nav>

      <Toast toasts={toasts} onDismiss={dismissToast} />
    </div>
  )
}
