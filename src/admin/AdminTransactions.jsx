import { useMemo, useState } from 'react'
import { CheckIcon, CloseIcon, SlidersIcon } from '../components/Icons'
import { formatDate, formatUGX } from '../data/seedData'

const TX_TABS = ['Pending', 'All', 'Deposit', 'Withdraw', 'Invest', 'Payout', 'Referral', 'Adjustment']

export default function AdminTransactions({
  transactions,
  users,
  onApprove,
  onReject,
  onAdjust,
}) {
  const [tab, setTab] = useState('Pending')
  const [adjOpen, setAdjOpen] = useState(false)
  const [adjUserId, setAdjUserId] = useState(users[0]?.id || '')
  const [adjKind, setAdjKind] = useState('Credit')
  const [adjAmount, setAdjAmount] = useState('')
  const [adjNote, setAdjNote] = useState('')
  const [adjError, setAdjError] = useState('')

  const userMap = useMemo(
    () => Object.fromEntries(users.map((u) => [u.id, u])),
    [users],
  )

  const filtered = useMemo(() => {
    if (tab === 'Pending') return transactions.filter((t) => t.status === 'Pending')
    if (tab === 'All') return transactions
    return transactions.filter((t) => t.kind === tab)
  }, [transactions, tab])

  const pendingCount = useMemo(
    () => transactions.filter((t) => t.status === 'Pending').length,
    [transactions],
  )

  const handleAdjust = (e) => {
    e.preventDefault()
    setAdjError('')
    const res = onAdjust(adjUserId, Number(adjAmount), adjKind, adjNote)
    if (!res.ok) {
      setAdjError(res.error)
      return
    }
    setAdjAmount('')
    setAdjNote('')
    setAdjOpen(false)
  }

  return (
    <div className="admin-section">
      <div className="admin-toolbar">
        <div className="chip-row compact-chips">
          {TX_TABS.map((t) => (
            <button
              key={t}
              type="button"
              className={`chip ${tab === t ? 'active' : ''}`}
              onClick={() => setTab(t)}
            >
              {t}
              {t === 'Pending' && pendingCount > 0 ? ` (${pendingCount})` : ''}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            setAdjUserId(users.find((u) => u.role === 'member')?.id || users[0]?.id || '')
            setAdjError('')
            setAdjOpen(true)
          }}
        >
          <SlidersIcon size={16} /> Manual Adjustment
        </button>
      </div>

      <section className="surface-card table-card">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Member</th>
                <th>Type</th>
                <th>Method / Ref</th>
                <th>Note</th>
                <th>Status</th>
                <th className="text-right">Amount</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((tx) => {
                const u = userMap[tx.userId]
                const tone =
                  tx.status === 'Completed'
                    ? 'badge-success'
                    : tx.status === 'Pending'
                      ? 'badge-warning'
                      : 'badge-danger'
                const isNeg = tx.amount < 0 || tx.kind === 'Withdraw' || tx.kind === 'Invest'
                return (
                  <tr key={tx.id}>
                    <td className="mono">{formatDate(tx.createdAt)}</td>
                    <td>
                      <strong>{u?.name || 'Member'}</strong>
                      <span className="table-sub mono">{u?.phone || tx.userId}</span>
                    </td>
                    <td><strong>{tx.kind}</strong></td>
                    <td>
                      {tx.method}
                      <span className="table-sub mono">{tx.reference}</span>
                    </td>
                    <td className="table-note">{tx.note}</td>
                    <td><span className={`badge badge-sm ${tone}`}>{tx.status}</span></td>
                    <td className={`mono text-right ${!isNeg ? 'text-positive' : ''}`}>
                      {isNeg ? '-' : '+'}{formatUGX(Math.abs(tx.amount))}
                    </td>
                    <td className="text-right">
                      {tx.status === 'Pending' ? (
                        <div className="row-actions">
                          <button
                            type="button"
                            className="btn btn-primary btn-xs"
                            onClick={() => onApprove(tx.id)}
                          >
                            <CheckIcon size={13} /> Approve
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline-danger btn-xs"
                            onClick={() => onReject(tx.id)}
                          >
                            <CloseIcon size={13} /> Reject
                          </button>
                        </div>
                      ) : (
                        <span className="text-muted">Settled</span>
                      )}
                    </td>
                  </tr>
                )
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="empty-cell">No transactions in this view.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {adjOpen && (
        <div className="modal-backdrop" onClick={() => setAdjOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>Manual wallet adjustment</h3>
              <button type="button" className="icon-btn" onClick={() => setAdjOpen(false)}>
                <CloseIcon size={18} />
              </button>
            </div>
            <form onSubmit={handleAdjust} className="form-stack">
              <label className="field">
                <span>Select member</span>
                <select value={adjUserId} onChange={(e) => setAdjUserId(e.target.value)} required>
                  {users.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name} ({u.phone}) — {formatUGX(u.balance)}
                    </option>
                  ))}
                </select>
              </label>

              <div className="segmented">
                <button
                  type="button"
                  className={adjKind === 'Credit' ? 'active' : ''}
                  onClick={() => setAdjKind('Credit')}
                >
                  Credit (+)
                </button>
                <button
                  type="button"
                  className={adjKind === 'Debit' ? 'active' : ''}
                  onClick={() => setAdjKind('Debit')}
                >
                  Debit (-)
                </button>
              </div>

              <label className="field">
                <span>Amount (UGX)</span>
                <input
                  type="number"
                  min="1"
                  className="mono"
                  value={adjAmount}
                  onChange={(e) => setAdjAmount(e.target.value)}
                  required
                />
              </label>

              <label className="field">
                <span>Reason / ledger note</span>
                <input
                  type="text"
                  placeholder="e.g. Offline bank transfer verified"
                  value={adjNote}
                  onChange={(e) => setAdjNote(e.target.value)}
                />
              </label>

              {adjError && <p className="inline-error">{adjError}</p>}

              <div className="modal-actions">
                <button type="button" className="btn btn-outline" onClick={() => setAdjOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Apply {adjKind}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
