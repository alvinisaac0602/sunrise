import { useMemo } from 'react'
import { ArrowRightIcon, CheckIcon, CloseIcon } from '../components/Icons'
import { CATEGORIES, formatDate, formatUGX } from '../data/seedData'

export default function AdminOverview({
  state,
  onNavigate,
  onApproveTx,
  onRejectTx,
}) {
  const userMap = useMemo(
    () => Object.fromEntries(state.users.map((u) => [u.id, u])),
    [state.users],
  )

  const metrics = useMemo(() => {
    const totalLiquidity = state.users.reduce((sum, u) => sum + u.balance, 0)
    const activeCapital = state.orders
      .filter((o) => o.status === 'Active')
      .reduce((sum, o) => sum + o.totalCost, 0)
    const activeListings = state.properties.filter((p) => p.status === 'Active').length
    const pendingTxs = state.transactions.filter((t) => t.status === 'Pending')
    const unreadThreads = new Set(
      state.messages.filter((m) => m.sender === 'user' && !m.readByAdmin).map((m) => m.userId),
    ).size
    return {
      totalLiquidity,
      activeCapital,
      activeListings,
      totalUsers: state.users.length,
      pendingTxs,
      unreadThreads,
    }
  }, [state])

  const categoryBreakdown = useMemo(() => {
    const cats = CATEGORIES.filter((c) => c !== 'All')
    const propById = Object.fromEntries(state.properties.map((p) => [p.id, p]))
    const totals = cats.map((cat) => {
      const value = state.orders
        .filter((o) => o.status !== 'Cancelled' && propById[o.propertyId]?.type === cat)
        .reduce((s, o) => s + o.totalCost, 0)
      return { cat, value }
    })
    const max = Math.max(1, ...totals.map((t) => t.value))
    return totals.map((t) => ({ ...t, pct: Math.round((t.value / max) * 100) }))
  }, [state.orders, state.properties])

  const recentTxs = state.transactions.slice(0, 6)

  return (
    <div className="admin-section">
      <div className="kpi-grid kpi-3">
        <div className="kpi-card">
          <span className="kpi-label">Total wallet liquidity</span>
          <strong className="mono">{formatUGX(metrics.totalLiquidity)}</strong>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Active invested capital</span>
          <strong className="mono text-positive">{formatUGX(metrics.activeCapital)}</strong>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Active property listings</span>
          <strong className="mono">{metrics.activeListings}</strong>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Registered members</span>
          <strong className="mono">{metrics.totalUsers}</strong>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Pending approvals</span>
          <strong className={`mono ${metrics.pendingTxs.length > 0 ? 'text-warning' : ''}`}>
            {metrics.pendingTxs.length}
          </strong>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Unread support threads</span>
          <strong className="mono">{metrics.unreadThreads}</strong>
        </div>
      </div>

      <div className="admin-two-col">
        <section className="surface-card">
          <div className="card-header-row">
            <h3>Capital by category</h3>
            <button type="button" className="text-btn" onClick={() => onNavigate('properties')}>
              Manage listings <ArrowRightIcon size={14} />
            </button>
          </div>
          <div className="bar-chart">
            {categoryBreakdown.map((item) => (
              <div key={item.cat} className="bar-row">
                <div className="bar-label-line">
                  <span>{item.cat}</span>
                  <strong className="mono">{formatUGX(item.value)}</strong>
                </div>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${item.value > 0 ? Math.max(6, item.pct) : 0}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="surface-card">
          <div className="card-header-row">
            <h3>Pending approvals</h3>
            <button type="button" className="text-btn" onClick={() => onNavigate('transactions')}>
              View all <ArrowRightIcon size={14} />
            </button>
          </div>

          {metrics.pendingTxs.length === 0 ? (
            <div className="empty-inline">
              <p className="text-muted">No pending deposits or withdrawals right now.</p>
            </div>
          ) : (
            <div className="approval-queue">
              {metrics.pendingTxs.slice(0, 5).map((tx) => {
                const user = userMap[tx.userId]
                return (
                  <div key={tx.id} className="approval-row">
                    <div>
                      <strong>{tx.kind} — {formatUGX(tx.amount)}</strong>
                      <span className="approval-sub">
                        {user?.name || 'Unknown'} ({user?.phone || tx.userId}) · {tx.method} · {formatDate(tx.createdAt)}
                      </span>
                    </div>
                    <div className="approval-actions">
                      <button
                        type="button"
                        className="btn btn-primary btn-xs"
                        onClick={() => onApproveTx(tx.id)}
                      >
                        <CheckIcon size={13} /> Approve
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline-danger btn-xs"
                        onClick={() => onRejectTx(tx.id)}
                      >
                        <CloseIcon size={13} /> Reject
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </section>
      </div>

      <section className="surface-card table-card">
        <div className="card-header-row">
          <h3>Recent transactions</h3>
          <button type="button" className="text-btn" onClick={() => onNavigate('transactions')}>
            Open ledger <ArrowRightIcon size={14} />
          </button>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Member</th>
                <th>Type</th>
                <th>Method</th>
                <th>Status</th>
                <th className="text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {recentTxs.map((tx) => {
                const user = userMap[tx.userId]
                const tone =
                  tx.status === 'Completed'
                    ? 'badge-success'
                    : tx.status === 'Pending'
                      ? 'badge-warning'
                      : 'badge-danger'
                return (
                  <tr key={tx.id}>
                    <td className="mono">{formatDate(tx.createdAt)}</td>
                    <td>{user?.name || 'Member'}</td>
                    <td><strong>{tx.kind}</strong></td>
                    <td>{tx.method}</td>
                    <td><span className={`badge badge-sm ${tone}`}>{tx.status}</span></td>
                    <td className="mono text-right">{formatUGX(Math.abs(tx.amount))}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
