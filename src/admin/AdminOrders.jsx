import { useMemo, useState } from 'react'
import { formatDate, formatUGX } from '../data/seedData'

const FILTERS = ['All', 'Active', 'Completed', 'Cancelled']

export default function AdminOrders({
  orders,
  users,
  onAdvance,
  onComplete,
  onRefund,
}) {
  const [filter, setFilter] = useState('All')

  const userMap = useMemo(
    () => Object.fromEntries(users.map((u) => [u.id, u])),
    [users],
  )

  const summary = useMemo(() => {
    const active = orders.filter((o) => o.status === 'Active')
    return {
      activeCount: active.length,
      capital: active.reduce((s, o) => s + o.totalCost, 0),
      paidOut: orders.reduce((s, o) => s + o.claimedAmount, 0),
    }
  }, [orders])

  const filtered = useMemo(() => {
    if (filter === 'All') return orders
    return orders.filter((o) => o.status === filter)
  }, [orders, filter])

  return (
    <div className="admin-section">
      <div className="kpi-grid kpi-3">
        <div className="kpi-card">
          <span className="kpi-label">Active investments</span>
          <strong className="mono">{summary.activeCount}</strong>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Active principal</span>
          <strong className="mono">{formatUGX(summary.capital)}</strong>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Total income paid out</span>
          <strong className="mono text-positive">{formatUGX(summary.paidOut)}</strong>
        </div>
      </div>

      <div className="chip-row">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            className={`chip ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <section className="surface-card table-card">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Investor</th>
                <th>Property</th>
                <th className="text-right">Units / Amount</th>
                <th>Progress</th>
                <th className="text-right">Claimed</th>
                <th>Status</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((o) => {
                const u = userMap[o.userId]
                const tone =
                  o.status === 'Active'
                    ? 'badge-success'
                    : o.status === 'Completed'
                      ? 'badge-neutral'
                      : 'badge-danger'
                return (
                  <tr key={o.id}>
                    <td>
                      <strong>{u?.name || 'Member'}</strong>
                      <span className="table-sub mono">{u?.phone || o.userId}</span>
                    </td>
                    <td>
                      <strong>{o.propertyTitle}</strong>
                      <span className="table-sub">{formatDate(o.createdAt)}</span>
                    </td>
                    <td className="mono text-right">
                      {formatUGX(o.totalCost)}
                      <span className="table-sub">{o.units} {o.units === 1 ? 'unit' : 'units'}</span>
                    </td>
                    <td className="mono">
                      Day {o.daysElapsed} / {o.cycle}
                    </td>
                    <td className="mono text-right text-positive">
                      {formatUGX(o.claimedAmount)}
                    </td>
                    <td>
                      <span className={`badge badge-sm ${tone}`}>{o.status}</span>
                    </td>
                    <td className="text-right">
                      {o.status === 'Active' ? (
                        <div className="row-actions">
                          <button
                            type="button"
                            className="btn btn-primary btn-xs"
                            onClick={() => onAdvance(o.id)}
                          >
                            Pay 1 Day
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline btn-xs"
                            onClick={() => onComplete(o.id)}
                          >
                            Complete
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline-danger btn-xs"
                            onClick={() => onRefund(o.id)}
                          >
                            Refund
                          </button>
                        </div>
                      ) : (
                        <span className="text-muted">No actions</span>
                      )}
                    </td>
                  </tr>
                )
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="empty-cell">No investments found for this filter.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
