import { useMemo, useState } from 'react'
import { ArrowRightIcon, CheckIcon, MapPinIcon } from '../components/Icons'
import { formatDate, formatUGX } from '../data/seedData'

const ORDER_FILTERS = ['All', 'Active', 'Completed', 'Cancelled']

export default function OrdersPage({ orders, onClaimPayout, onBrowse }) {
  const [filter, setFilter] = useState('All')

  const stats = useMemo(() => {
    const active = orders.filter((o) => o.status === 'Active')
    return {
      activeCount: active.length,
      totalInvested: orders
        .filter((o) => o.status !== 'Cancelled')
        .reduce((sum, o) => sum + o.totalCost, 0),
      dailyRate: active.reduce((sum, o) => sum + o.daily * o.units, 0),
      totalEarned: orders.reduce((sum, o) => sum + o.claimedAmount, 0),
    }
  }, [orders])

  const filtered = useMemo(() => {
    if (filter === 'All') return orders
    return orders.filter((o) => o.status === filter)
  }, [orders, filter])

  return (
    <div className="page-section">
      <div className="page-header">
        <div>
          <h1>My Investments</h1>
          <p className="text-muted">Track active property positions, payout progress, and completed cycles.</p>
        </div>
        <button type="button" className="btn btn-secondary" onClick={onBrowse}>
          Browse listings
          <ArrowRightIcon size={15} />
        </button>
      </div>

      <div className="kpi-grid kpi-4">
        <div className="kpi-card">
          <span className="kpi-label">Active positions</span>
          <strong className="mono">{stats.activeCount}</strong>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Total invested</span>
          <strong className="mono">{formatUGX(stats.totalInvested)}</strong>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Daily income rate</span>
          <strong className="mono text-positive">{formatUGX(stats.dailyRate)}</strong>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Total claimed</span>
          <strong className="mono text-positive">{formatUGX(stats.totalEarned)}</strong>
        </div>
      </div>

      <div className="chip-row" role="group" aria-label="Filter orders">
        {ORDER_FILTERS.map((f) => (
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

      {filtered.length === 0 ? (
        <div className="empty-state">
          <h3>No {filter === 'All' ? '' : filter.toLowerCase() + ' '}investments yet</h3>
          <p className="text-muted">
            Select an active Kampala property listing from Home to create your first position.
          </p>
          <button type="button" className="btn btn-primary" onClick={onBrowse}>
            Explore properties
          </button>
        </div>
      ) : (
        <div className="order-list">
          {filtered.map((o) => {
            const pct = Math.min(100, Math.round((o.daysElapsed / o.cycle) * 100))
            const dailyAmount = o.daily * o.units
            const targetTotal = dailyAmount * o.cycle
            const statusTone =
              o.status === 'Active'
                ? 'badge-success'
                : o.status === 'Completed'
                  ? 'badge-neutral'
                  : 'badge-danger'

            return (
              <article key={o.id} className="order-card">
                <img src={o.propertyImage} alt={o.propertyTitle} className="order-thumb" />
                <div className="order-body">
                  <div className="order-top">
                    <div>
                      <h3>{o.propertyTitle}</h3>
                      <p className="order-meta">
                        <MapPinIcon size={13} />
                        <span>{o.propertyLocation}</span>
                        <span>·</span>
                        <span>{o.units} {o.units === 1 ? 'unit' : 'units'}</span>
                        <span>·</span>
                        <span>Started {formatDate(o.createdAt)}</span>
                      </p>
                    </div>
                    <span className={`badge ${statusTone}`}>{o.status}</span>
                  </div>

                  <div className="order-metrics">
                    <div>
                      <span>Invested</span>
                      <strong className="mono">{formatUGX(o.totalCost)}</strong>
                    </div>
                    <div>
                      <span>Daily income</span>
                      <strong className="mono text-positive">{formatUGX(dailyAmount)}</strong>
                    </div>
                    <div>
                      <span>Claimed</span>
                      <strong className="mono">{formatUGX(o.claimedAmount)}</strong>
                    </div>
                    <div>
                      <span>Cycle target</span>
                      <strong className="mono">{formatUGX(targetTotal)}</strong>
                    </div>
                  </div>

                  <div className="order-progress-row">
                    <div className="progress-track">
                      <div className="progress-fill" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="mono progress-label">
                      Day {o.daysElapsed} / {o.cycle}
                    </span>
                  </div>

                  <div className="order-actions">
                    <span className="mono order-id">Ref: {o.id}</span>
                    {o.status === 'Active' && o.daysElapsed < o.cycle && (
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => onClaimPayout(o.id)}
                      >
                        Claim Daily Income (+{formatUGX(dailyAmount)})
                      </button>
                    )}
                    {o.status === 'Completed' && (
                      <span className="completed-note">
                        <CheckIcon size={14} /> Cycle completed
                      </span>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
