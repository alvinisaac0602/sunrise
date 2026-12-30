import { useCallback, useEffect, useMemo, useState } from 'react'
import { buildSeedState, todayISO } from '../data/seedData'

const STATE_KEY = 'sunriver_app_v2'
const SESSION_KEY = 'sunriver_session_v2'

const safeParse = (raw, fallback) => {
  if (!raw) return fallback
  try {
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return fallback
    return parsed
  } catch {
    return fallback
  }
}

const loadInitialState = () => {
  const seed = buildSeedState()
  const saved = safeParse(localStorage.getItem(STATE_KEY), null)
  if (!saved) return seed
  return {
    properties: Array.isArray(saved.properties) ? saved.properties : seed.properties,
    users: Array.isArray(saved.users) && saved.users.length ? saved.users : seed.users,
    orders: Array.isArray(saved.orders) ? saved.orders : seed.orders,
    transactions: Array.isArray(saved.transactions) ? saved.transactions : seed.transactions,
    messages: Array.isArray(saved.messages) ? saved.messages : seed.messages,
    feedback: Array.isArray(saved.feedback) ? saved.feedback : seed.feedback,
    faqs: Array.isArray(saved.faqs) ? saved.faqs : seed.faqs,
    settings: { ...seed.settings, ...(saved.settings || {}) },
  }
}

const makeId = (prefix) => `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`

export function useAppStore() {
  const [state, setState] = useState(loadInitialState)
  const [currentUserId, setCurrentUserId] = useState(() => localStorage.getItem(SESSION_KEY) || null)

  useEffect(() => {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(state))
    } catch {
      // ignore storage quota errors
    }
  }, [state])

  useEffect(() => {
    try {
      if (currentUserId) localStorage.setItem(SESSION_KEY, currentUserId)
      else localStorage.removeItem(SESSION_KEY)
    } catch {
      // ignore
    }
  }, [currentUserId])

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === STATE_KEY && e.newValue) {
        const next = safeParse(e.newValue, null)
        if (next) setState((prev) => ({ ...prev, ...next }))
      }
      if (e.key === SESSION_KEY) {
        setCurrentUserId(e.newValue || null)
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const currentUser = useMemo(
    () => state.users.find((u) => u.id === currentUserId) || null,
    [state.users, currentUserId],
  )

  const isAdmin = currentUser?.role === 'admin' && currentUser?.status === 'active'

  // Auth actions
  const login = useCallback(
    (phone, password) => {
      const cleanPhone = String(phone || '').trim()
      const user = state.users.find((u) => u.phone === cleanPhone)
      if (!user) return { ok: false, error: 'No account found for that phone number.' }
      if (user.password !== password) return { ok: false, error: 'Incorrect password. Please try again.' }
      if (user.status === 'suspended') {
        return { ok: false, error: 'This account has been suspended. Contact support.' }
      }
      setCurrentUserId(user.id)
      return { ok: true, user }
    },
    [state.users],
  )

  const loginAsAdmin = useCallback(
    (phone, password) => {
      const res = login(phone, password)
      if (!res.ok) return res
      if (res.user.role !== 'admin') {
        setCurrentUserId(null)
        return { ok: false, error: 'This account does not have administrator access.' }
      }
      return res
    },
    [login],
  )

  const loginAsDemoInvestor = useCallback(() => {
    const demo = state.users.find((u) => u.id === 'u-demo') || state.users.find((u) => u.role === 'member')
    if (!demo) return { ok: false, error: 'Demo account unavailable.' }
    setCurrentUserId(demo.id)
    return { ok: true, user: demo }
  }, [state.users])

  const register = useCallback(
    ({ name, phone, password, inviteCode }) => {
      const cleanPhone = String(phone || '').trim()
      const cleanName = String(name || '').trim()
      if (cleanName.length < 2) return { ok: false, error: 'Enter your full name.' }
      if (!/^0\d{9}$/.test(cleanPhone)) {
        return { ok: false, error: 'Enter a valid 10-digit Ugandan phone number (e.g. 0701234567).' }
      }
      if (!password || password.length < 6) {
        return { ok: false, error: 'Password must be at least 6 characters.' }
      }
      if (state.users.some((u) => u.phone === cleanPhone)) {
        return { ok: false, error: 'An account with this phone number already exists.' }
      }
      const cleanInvite = String(inviteCode || '').trim().toUpperCase()
      const referrer = cleanInvite
        ? state.users.find((u) => u.inviteCode.toUpperCase() === cleanInvite)
        : null
      const newUser = {
        id: makeId('u'),
        name: cleanName,
        phone: cleanPhone,
        password,
        role: 'member',
        status: 'active',
        balance: 0,
        inviteCode: 'SR' + cleanPhone.slice(-5),
        invitedBy: referrer ? referrer.inviteCode : null,
        joinedAt: todayISO(),
      }
      setState((prev) => ({
        ...prev,
        users: [...prev.users, newUser],
        messages: [
          ...prev.messages,
          {
            id: makeId('msg'),
            userId: newUser.id,
            sender: 'admin',
            text: `Welcome to ${prev.settings.siteName}, ${cleanName}. Message us here anytime with questions about listings or wallet transactions.`,
            createdAt: new Date().toISOString(),
            readByAdmin: true,
          },
        ],
      }))
      setCurrentUserId(newUser.id)
      return { ok: true, user: newUser }
    },
    [state.users],
  )

  const logout = useCallback(() => {
    setCurrentUserId(null)
  }, [])

  const updateProfile = useCallback(
    ({ name }) => {
      if (!currentUserId) return { ok: false, error: 'Not signed in.' }
      const clean = String(name || '').trim()
      if (clean.length < 2) return { ok: false, error: 'Name must be at least 2 characters.' }
      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) => (u.id === currentUserId ? { ...u, name: clean } : u)),
      }))
      return { ok: true }
    },
    [currentUserId],
  )

  const changePassword = useCallback(
    (currentPw, newPw) => {
      if (!currentUser) return { ok: false, error: 'Not signed in.' }
      if (currentUser.password !== currentPw) {
        return { ok: false, error: 'Current password is incorrect.' }
      }
      if (!newPw || newPw.length < 6) {
        return { ok: false, error: 'New password must be at least 6 characters.' }
      }
      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) => (u.id === currentUser.id ? { ...u, password: newPw } : u)),
      }))
      return { ok: true }
    },
    [currentUser],
  )

  // Investor actions
  const investInProperty = useCallback(
    (propertyId, units = 1) => {
      if (!currentUser) return { ok: false, error: 'Please sign in first.' }
      const qty = Math.max(1, Math.min(10, Math.floor(Number(units) || 1)))
      const prop = state.properties.find((p) => p.id === propertyId)
      if (!prop) return { ok: false, error: 'Property listing not found.' }
      if (prop.status !== 'Active') return { ok: false, error: 'This listing is not currently open for investment.' }
      const totalCost = prop.price * qty
      if (currentUser.balance < totalCost) {
        return {
          ok: false,
          error: `Insufficient balance. Add UGX ${(totalCost - currentUser.balance).toLocaleString('en-UG')} to continue.`,
        }
      }

      const order = {
        id: makeId('ord'),
        userId: currentUser.id,
        propertyId: prop.id,
        propertyTitle: prop.title,
        propertyLocation: prop.location,
        propertyImage: prop.image,
        units: qty,
        unitPrice: prop.price,
        totalCost,
        cycle: prop.cycle,
        daily: prop.daily,
        daysElapsed: 0,
        claimedAmount: 0,
        status: 'Active',
        createdAt: todayISO(),
      }

      const investTx = {
        id: makeId('tx'),
        userId: currentUser.id,
        kind: 'Invest',
        amount: totalCost,
        method: 'Wallet',
        reference: order.id,
        status: 'Completed',
        createdAt: todayISO(),
        note: `${qty} unit${qty > 1 ? 's' : ''} — ${prop.title}`,
      }

      setState((prev) => {
        const rate = Number(prev.settings.referralRate) || 0
        const referrer = currentUser.invitedBy
          ? prev.users.find((u) => u.inviteCode === currentUser.invitedBy)
          : null
        const bonus = referrer && rate > 0 ? Math.round((totalCost * rate) / 100) : 0

        const users = prev.users.map((u) => {
          if (u.id === currentUser.id) return { ...u, balance: u.balance - totalCost }
          if (referrer && u.id === referrer.id && bonus > 0) return { ...u, balance: u.balance + bonus }
          return u
        })

        const newTxs = [investTx]
        if (referrer && bonus > 0) {
          newTxs.unshift({
            id: makeId('tx'),
            userId: referrer.id,
            kind: 'Referral',
            amount: bonus,
            method: 'System',
            reference: currentUser.inviteCode,
            status: 'Completed',
            createdAt: todayISO(),
            note: `${rate}% referral commission — ${currentUser.name}`,
          })
        }

        return {
          ...prev,
          users,
          orders: [order, ...prev.orders],
          transactions: [...newTxs, ...prev.transactions],
        }
      })

      return { ok: true, order }
    },
    [currentUser, state.properties],
  )

  const claimOrderPayout = useCallback(
    (orderId) => {
      if (!currentUser) return { ok: false, error: 'Please sign in first.' }
      const order = state.orders.find((o) => o.id === orderId && o.userId === currentUser.id)
      if (!order) return { ok: false, error: 'Investment not found.' }
      if (order.status !== 'Active' || order.daysElapsed >= order.cycle) {
        return { ok: false, error: 'This investment cycle is already complete.' }
      }
      const payout = order.daily * order.units
      const nextDay = order.daysElapsed + 1
      const nextStatus = nextDay >= order.cycle ? 'Completed' : 'Active'

      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) =>
          u.id === order.userId ? { ...u, balance: u.balance + payout } : u,
        ),
        orders: prev.orders.map((o) =>
          o.id === order.id
            ? {
                ...o,
                daysElapsed: nextDay,
                claimedAmount: o.claimedAmount + payout,
                status: nextStatus,
              }
            : o,
        ),
        transactions: [
          {
            id: makeId('tx'),
            userId: order.userId,
            kind: 'Payout',
            amount: payout,
            method: 'System',
            reference: order.id,
            status: 'Completed',
            createdAt: todayISO(),
            note: `Day ${nextDay}/${order.cycle} income — ${order.propertyTitle}`,
          },
          ...prev.transactions,
        ],
      }))

      return { ok: true, payout, completed: nextStatus === 'Completed' }
    },
    [currentUser, state.orders],
  )

  const submitDeposit = useCallback(
    ({ amount, method, reference }) => {
      if (!currentUser) return { ok: false, error: 'Please sign in first.' }
      const n = Math.round(Number(amount) || 0)
      if (n < state.settings.minDeposit) {
        return {
          ok: false,
          error: `Minimum deposit is UGX ${Number(state.settings.minDeposit).toLocaleString('en-UG')}.`,
        }
      }
      const auto = Boolean(state.settings.autoApproveDeposits)
      const tx = {
        id: makeId('tx'),
        userId: currentUser.id,
        kind: 'Deposit',
        amount: n,
        method: method || 'MTN',
        reference: String(reference || '').trim() || `${method || 'DEP'}-${Math.floor(100000 + Math.random() * 900000)}`,
        status: auto ? 'Completed' : 'Pending',
        createdAt: todayISO(),
        note: auto ? `Wallet deposit via ${method}` : `Deposit awaiting admin confirmation (${method})`,
      }
      setState((prev) => ({
        ...prev,
        users: auto
          ? prev.users.map((u) => (u.id === currentUser.id ? { ...u, balance: u.balance + n } : u))
          : prev.users,
        transactions: [tx, ...prev.transactions],
      }))
      return { ok: true, status: tx.status, tx }
    },
    [currentUser, state.settings.minDeposit, state.settings.autoApproveDeposits],
  )

  const submitWithdraw = useCallback(
    ({ amount, method, account }) => {
      if (!currentUser) return { ok: false, error: 'Please sign in first.' }
      const n = Math.round(Number(amount) || 0)
      if (n < state.settings.minWithdraw) {
        return {
          ok: false,
          error: `Minimum withdrawal is UGX ${Number(state.settings.minWithdraw).toLocaleString('en-UG')}.`,
        }
      }
      if (n > currentUser.balance) {
        return { ok: false, error: 'Insufficient wallet balance.' }
      }
      const acct = String(account || '').trim() || currentUser.phone
      const auto = Boolean(state.settings.autoApproveWithdrawals)
      const tx = {
        id: makeId('tx'),
        userId: currentUser.id,
        kind: 'Withdraw',
        amount: n,
        method: method || 'MTN',
        reference: acct,
        status: auto ? 'Completed' : 'Pending',
        createdAt: todayISO(),
        note: auto
          ? `Withdrawal sent to ${acct} (${method})`
          : `Withdrawal request to ${acct} awaiting approval`,
      }
      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) => (u.id === currentUser.id ? { ...u, balance: u.balance - n } : u)),
        transactions: [tx, ...prev.transactions],
      }))
      return { ok: true, status: tx.status, tx }
    },
    [currentUser, state.settings.minWithdraw, state.settings.autoApproveWithdrawals],
  )

  const sendChatMessage = useCallback(
    (text) => {
      if (!currentUser) return { ok: false }
      const clean = String(text || '').trim()
      if (!clean) return { ok: false }
      const msg = {
        id: makeId('msg'),
        userId: currentUser.id,
        sender: 'user',
        text: clean,
        createdAt: new Date().toISOString(),
        readByAdmin: false,
      }
      setState((prev) => ({
        ...prev,
        messages: [...prev.messages, msg],
      }))
      return { ok: true }
    },
    [currentUser],
  )

  const submitFeedback = useCallback(
    ({ category, message }) => {
      if (!currentUser) return { ok: false, error: 'Please sign in first.' }
      const clean = String(message || '').trim()
      if (clean.length < 5) return { ok: false, error: 'Please enter a short message (at least 5 characters).' }
      setState((prev) => ({
        ...prev,
        feedback: [
          {
            id: makeId('fb'),
            userId: currentUser.id,
            category: category || 'General',
            message: clean,
            status: 'Open',
            createdAt: todayISO(),
          },
          ...prev.feedback,
        ],
      }))
      return { ok: true }
    },
    [currentUser],
  )

  // Admin actions
  const addProperty = useCallback((prop) => {
    const newProp = {
      ...prop,
      id: makeId('prop'),
      price: Math.max(0, Math.round(Number(prop.price) || 0)),
      oldPrice: Math.max(0, Math.round(Number(prop.oldPrice) || 0)),
      cycle: Math.max(1, Math.round(Number(prop.cycle) || 30)),
      daily: Math.max(0, Math.round(Number(prop.daily) || 0)),
      beds: Math.max(0, Math.round(Number(prop.beds) || 0)),
      baths: Math.max(0, Math.round(Number(prop.baths) || 0)),
      areaSqm: Math.max(0, Math.round(Number(prop.areaSqm) || 0)),
      highlights: Array.isArray(prop.highlights) ? prop.highlights.filter(Boolean) : [],
    }
    setState((prev) => ({
      ...prev,
      properties: [newProp, ...prev.properties],
    }))
    return newProp
  }, [])

  const updateProperty = useCallback((id, updates) => {
    setState((prev) => ({
      ...prev,
      properties: prev.properties.map((p) => (p.id === id ? { ...p, ...updates } : p)),
    }))
  }, [])

  const deleteProperty = useCallback((id) => {
    setState((prev) => ({
      ...prev,
      properties: prev.properties.filter((p) => p.id !== id),
    }))
  }, [])

  const approveTransaction = useCallback((txId) => {
    setState((prev) => {
      const tx = prev.transactions.find((t) => t.id === txId)
      if (!tx || tx.status !== 'Pending') return prev
      const users =
        tx.kind === 'Deposit'
          ? prev.users.map((u) => (u.id === tx.userId ? { ...u, balance: u.balance + tx.amount } : u))
          : prev.users
      return {
        ...prev,
        users,
        transactions: prev.transactions.map((t) =>
          t.id === txId ? { ...t, status: 'Completed', note: t.note.replace('awaiting approval', 'approved').replace('awaiting admin confirmation', 'confirmed') } : t,
        ),
      }
    })
  }, [])

  const rejectTransaction = useCallback((txId) => {
    setState((prev) => {
      const tx = prev.transactions.find((t) => t.id === txId)
      if (!tx || tx.status !== 'Pending') return prev
      const users =
        tx.kind === 'Withdraw'
          ? prev.users.map((u) => (u.id === tx.userId ? { ...u, balance: u.balance + tx.amount } : u))
          : prev.users
      return {
        ...prev,
        users,
        transactions: prev.transactions.map((t) =>
          t.id === txId
            ? {
                ...t,
                status: 'Rejected',
                note: tx.kind === 'Withdraw' ? 'Rejected — amount refunded to wallet' : 'Rejected by administrator',
              }
            : t,
        ),
      }
    })
  }, [])

  const adjustUserBalance = useCallback((userId, amount, kind, note) => {
    const n = Math.round(Number(amount) || 0)
    if (n <= 0) return { ok: false, error: 'Amount must be greater than zero.' }
    let ok = true
    let error = ''
    setState((prev) => {
      const user = prev.users.find((u) => u.id === userId)
      if (!user) {
        ok = false
        error = 'User not found.'
        return prev
      }
      if (kind === 'Debit' && user.balance < n) {
        ok = false
        error = 'Insufficient user balance for debit.'
        return prev
      }
      const nextBal = kind === 'Credit' ? user.balance + n : user.balance - n
      return {
        ...prev,
        users: prev.users.map((u) => (u.id === userId ? { ...u, balance: nextBal } : u)),
        transactions: [
          {
            id: makeId('tx'),
            userId,
            kind: 'Adjustment',
            amount: kind === 'Credit' ? n : -n,
            method: 'Admin',
            reference: 'MANUAL',
            status: 'Completed',
            createdAt: todayISO(),
            note: String(note || '').trim() || `Manual ${kind.toLowerCase()} by admin`,
          },
          ...prev.transactions,
        ],
      }
    })
    return { ok, error }
  }, [])

  const updateUser = useCallback((userId, updates) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === userId ? { ...u, ...updates } : u)),
    }))
  }, [])

  const createUserByAdmin = useCallback(
    ({ name, phone, password, role, balance }) => {
      const cleanPhone = String(phone || '').trim()
      const cleanName = String(name || '').trim()
      if (cleanName.length < 2) return { ok: false, error: 'Enter a valid name.' }
      if (!/^0\d{9}$/.test(cleanPhone)) return { ok: false, error: 'Enter a valid 10-digit phone number.' }
      if (!password || password.length < 6) return { ok: false, error: 'Password must be at least 6 characters.' }
      if (state.users.some((u) => u.phone === cleanPhone)) {
        return { ok: false, error: 'Phone number already exists.' }
      }
      const initialBal = Math.max(0, Math.round(Number(balance) || 0))
      const newUser = {
        id: makeId('u'),
        name: cleanName,
        phone: cleanPhone,
        password,
        role: role === 'admin' ? 'admin' : 'member',
        status: 'active',
        balance: initialBal,
        inviteCode: 'SR' + cleanPhone.slice(-5),
        invitedBy: null,
        joinedAt: todayISO(),
      }
      setState((prev) => ({
        ...prev,
        users: [...prev.users, newUser],
        transactions:
          initialBal > 0
            ? [
                {
                  id: makeId('tx'),
                  userId: newUser.id,
                  kind: 'Adjustment',
                  amount: initialBal,
                  method: 'Admin',
                  reference: 'OPENING',
                  status: 'Completed',
                  createdAt: todayISO(),
                  note: 'Opening balance set by admin',
                },
                ...prev.transactions,
              ]
            : prev.transactions,
      }))
      return { ok: true, user: newUser }
    },
    [state.users],
  )

  const adminAdvanceOrder = useCallback((orderId) => {
    setState((prev) => {
      const order = prev.orders.find((o) => o.id === orderId)
      if (!order || order.status !== 'Active' || order.daysElapsed >= order.cycle) return prev
      const payout = order.daily * order.units
      const nextDay = order.daysElapsed + 1
      const nextStatus = nextDay >= order.cycle ? 'Completed' : 'Active'
      return {
        ...prev,
        users: prev.users.map((u) =>
          u.id === order.userId ? { ...u, balance: u.balance + payout } : u,
        ),
        orders: prev.orders.map((o) =>
          o.id === orderId
            ? { ...o, daysElapsed: nextDay, claimedAmount: o.claimedAmount + payout, status: nextStatus }
            : o,
        ),
        transactions: [
          {
            id: makeId('tx'),
            userId: order.userId,
            kind: 'Payout',
            amount: payout,
            method: 'Admin',
            reference: order.id,
            status: 'Completed',
            createdAt: todayISO(),
            note: `Day ${nextDay}/${order.cycle} payout — ${order.propertyTitle}`,
          },
          ...prev.transactions,
        ],
      }
    })
  }, [])

  const adminCompleteOrder = useCallback((orderId) => {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) =>
        o.id === orderId ? { ...o, daysElapsed: o.cycle, status: 'Completed' } : o,
      ),
    }))
  }, [])

  const adminCancelRefundOrder = useCallback((orderId) => {
    setState((prev) => {
      const order = prev.orders.find((o) => o.id === orderId)
      if (!order || order.status !== 'Active') return prev
      return {
        ...prev,
        users: prev.users.map((u) =>
          u.id === order.userId ? { ...u, balance: u.balance + order.totalCost } : u,
        ),
        orders: prev.orders.map((o) => (o.id === orderId ? { ...o, status: 'Cancelled' } : o)),
        transactions: [
          {
            id: makeId('tx'),
            userId: order.userId,
            kind: 'Adjustment',
            amount: order.totalCost,
            method: 'Admin',
            reference: order.id,
            status: 'Completed',
            createdAt: todayISO(),
            note: `Principal refunded — cancelled ${order.propertyTitle}`,
          },
          ...prev.transactions,
        ],
      }
    })
  }, [])

  const replyToUserChat = useCallback((userId, text) => {
    const clean = String(text || '').trim()
    if (!clean) return
    setState((prev) => ({
      ...prev,
      messages: [
        ...prev.messages.map((m) => (m.userId === userId ? { ...m, readByAdmin: true } : m)),
        {
          id: makeId('msg'),
          userId,
          sender: 'admin',
          text: clean,
          createdAt: new Date().toISOString(),
          readByAdmin: true,
        },
      ],
    }))
  }, [])

  const markChatRead = useCallback((userId) => {
    setState((prev) => ({
      ...prev,
      messages: prev.messages.map((m) => (m.userId === userId ? { ...m, readByAdmin: true } : m)),
    }))
  }, [])

  const resolveFeedback = useCallback((feedbackId) => {
    setState((prev) => ({
      ...prev,
      feedback: prev.feedback.map((f) =>
        f.id === feedbackId ? { ...f, status: f.status === 'Resolved' ? 'Open' : 'Resolved' } : f,
      ),
    }))
  }, [])

  const updateSettings = useCallback((partial) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...partial },
    }))
  }, [])

  const resetDemoData = useCallback(() => {
    const fresh = buildSeedState()
    setState(fresh)
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(fresh))
    } catch {
      // ignore
    }
  }, [])

  return {
    state,
    currentUser,
    isAdmin,
    login,
    loginAsAdmin,
    loginAsDemoInvestor,
    register,
    logout,
    updateProfile,
    changePassword,
    investInProperty,
    claimOrderPayout,
    submitDeposit,
    submitWithdraw,
    sendChatMessage,
    submitFeedback,
    addProperty,
    updateProperty,
    deleteProperty,
    approveTransaction,
    rejectTransaction,
    adjustUserBalance,
    updateUser,
    createUserByAdmin,
    adminAdvanceOrder,
    adminCompleteOrder,
    adminCancelRefundOrder,
    replyToUserChat,
    markChatRead,
    resolveFeedback,
    updateSettings,
    resetDemoData,
  }
}
