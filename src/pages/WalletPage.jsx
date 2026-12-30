import { useMemo, useState } from 'react'
import { ArrowDownLeftIcon, ArrowUpRightIcon } from '../components/Icons'
import {
  PAYMENT_METHODS,
  formatDate,
  formatUGX,
} from '../data/seedData'

const QUICK_AMOUNTS = [500000, 1000000, 2500000, 5000000]
const TX_FILTERS = ['All', 'Deposit', 'Withdraw', 'Invest', 'Payout', 'Referral', 'Adjustment']

export default function WalletPage({
  currentUser,
  transactions,
  settings,
  prefillAmount = '',
  onDeposit,
  onWithdraw,
}) {
  const [mode, setMode] = useState('deposit')
  const [amount, setAmount] = useState(() => (prefillAmount ? String(prefillAmount) : ''))
  const [method, setMethod] = useState('MTN')
  const [account, setAccount] = useState(currentUser.phone || '')
  const [txFilter, setTxFilter] = useState('All')
  const [error, setError] = useState('')

  const totals = useMemo(() => {
    let deposited = 0
    let withdrawn = 0
    let pending = 0
    for (const t of transactions) {
      if (t.status === 'Pending') pending += 1
      if (t.kind === 'Deposit' && t.status === 'Completed') deposited += t.amount
      if (t.kind === 'Withdraw' && t.status === 'Completed') withdrawn += t.amount
    }
    return { deposited, withdrawn, pending }
  }, [transactions])

  const filteredTx = useMemo(() => {
    if (txFilter === 'All') return transactions
    return transactions.filter((t) => t.kind === txFilter)
  }, [transactions, txFilter])

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    const numeric = Number(String(amount).replace(/,/g, ''))
    if (!numeric || numeric <= 0) {
      setError('Enter a valid amount in UGX.')
      return
    }
    const res =
      mode === 'deposit'
        ? onDeposit({ amount: numeric, method, reference: '' })
        : onWithdraw({ amount: numeric, method, account })
    if (!res.ok) {
      setError(res.error)
      return
    }
    setAmount('')
  }

  return (
    <div className="page-section">
      <div className="page-header">
        <div>
          <h1>Wallet</h1>
          <p className="text-muted">Manage deposits, withdrawals, and your complete transaction ledger.</p>
        </div>
      </div>

      <div className="kpi-grid kpi-4">
        <div className="kpi-card">
          <span className="kpi-label">Available balance</span>
          <strong className="mono">{formatUGX(currentUser.balance)}</strong>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Total deposited</span>
          <strong className="mono text-positive">{formatUGX(totals.deposited)}</strong>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Total withdrawn</span>
          <strong className="mono">{formatUGX(totals.withdrawn)}</strong>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Pending requests</span>
          <strong className="mono">{totals.pending}</strong>
        </div>
      </div>

      <div className="wallet-layout">
        <section className="surface-card wallet-form-card">
          <div className="segmented">
            <button
              type="button"
              className={mode === 'deposit' ? 'active' : ''}
              onClick={() => {
                setMode('deposit')
                setError('')
              }}
            >
              Deposit
            </button>
            <button
              type="button"
              className={mode === 'withdraw' ? 'active' : ''}
              onClick={() => {
                setMode('withdraw')
                setError('')
              }}
            >
              Withdraw
            </button>
          </div>

          <form onSubmit={handleSubmit} className="form-stack">
            <label className="field">
              <span>Amount (UGX)</span>
              <input
                type="number"
                inputMode="numeric"
                min="0"
                step="1000"
                placeholder={
                  mode === 'deposit'
                    ? `Minimum ${settings.minDeposit.toLocaleString('en-UG')}`
                    : `Minimum ${settings.minWithdraw.toLocaleString('en-UG')}`
                }
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="mono"
              />
            </label>

            <div className="quick-amounts">
              {QUICK_AMOUNTS.map((val) => (
                <button
                  key={val}
                  type="button"
                  className="chip"
                  onClick={() => setAmount(String(val))}
                >
                  {(val / 1000).toLocaleString('en-UG')}K
                </button>
              ))}
            </div>

            <div className="field">
              <span>Payment method</span>
              <div className="method-grid">
                {PAYMENT_METHODS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={`method-card ${method === m.id ? 'active' : ''}`}
                    onClick={() => setMethod(m.id)}
                  >
                    <img src={m.logo} alt={m.label} className="method-logo" />
                    <span className="method-name">{m.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {mode === 'withdraw' && (
              <label className="field">
                <span>Recipient phone / account</span>
                <input
                  type="text"
                  placeholder="0701234567"
                  value={account}
                  onChange={(e) => setAccount(e.target.value)}
                  className="mono"
                />
              </label>
            )}

            {error && <p className="inline-error">{error}</p>}

            <button type="submit" className="btn btn-primary btn-block btn-lg">
              {mode === 'deposit' ? 'Submit Deposit' : 'Request Withdrawal'}
            </button>

            <p className="panel-disclaimer">
              {mode === 'deposit'
                ? settings.autoApproveDeposits
                  ? 'Demo mode: deposits credit immediately. No real funds are charged.'
                  : 'Deposits enter Pending review until confirmed in the Admin Console.'
                : settings.autoApproveWithdrawals
                  ? 'Demo mode: withdrawals settle immediately.'
                  : 'Withdrawals are queued for approval in the Admin Console.'}
            </p>
          </form>
        </section>

        <section className="surface-card table-card">
          <div className="card-header-row">
            <h3>Transaction history</h3>
            <span className="text-muted">{filteredTx.length} entries</span>
          </div>

          <div className="chip-row compact-chips">
            {TX_FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                className={`chip ${txFilter === f ? 'active' : ''}`}
                onClick={() => setTxFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>

          {filteredTx.length === 0 ? (
            <div className="empty-inline">
              <p className="text-muted">No transactions match this filter.</p>
            </div>
          ) : (
            <div className="ledger-list">
              {filteredTx.map((t) => {
                const isCredit =
                  t.kind === 'Deposit' ||
                  t.kind === 'Payout' ||
                  t.kind === 'Referral' ||
                  (t.kind === 'Adjustment' && t.amount >= 0)
                const absAmt = Math.abs(t.amount)
                const statusTone =
                  t.status === 'Completed'
                    ? 'badge-success'
                    : t.status === 'Pending'
                      ? 'badge-warning'
                      : 'badge-danger'

                return (
                  <div key={t.id} className="ledger-row">
                    <span className={`ledger-icon ${isCredit ? 'in' : 'out'}`}>
                      {isCredit ? <ArrowDownLeftIcon size={16} /> : <ArrowUpRightIcon size={16} />}
                    </span>
                    <div className="ledger-info">
                      <div className="ledger-title-line">
                        <strong>{t.kind}</strong>
                        <span className={`badge badge-sm ${statusTone}`}>{t.status}</span>
                      </div>
                      <span className="ledger-sub">
                        {t.note} · {formatDate(t.createdAt)}
                      </span>
                    </div>
                    <strong className={`mono ledger-amount ${isCredit ? 'text-positive' : ''}`}>
                      {isCredit ? '+' : '-'}{formatUGX(absAmt)}
                    </strong>
                  </div>
                )
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
