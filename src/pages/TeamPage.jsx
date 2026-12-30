import { useMemo, useState } from 'react'
import { CheckIcon, CopyIcon } from '../components/Icons'
import { formatDate, formatUGX } from '../data/seedData'

export default function TeamPage({
  currentUser,
  users,
  orders,
  transactions,
  referralRate,
}) {
  const [copied, setCopied] = useState(false)

  const inviteLink = `${window.location.origin}/?invite_code=${currentUser.inviteCode}`

  const referrals = useMemo(
    () => users.filter((u) => u.invitedBy === currentUser.inviteCode),
    [users, currentUser.inviteCode],
  )

  const activeInvestorCount = useMemo(() => {
    const ids = new Set(referrals.map((r) => r.id))
    return new Set(orders.filter((o) => ids.has(o.userId) && o.status !== 'Cancelled').map((o) => o.userId)).size
  }, [referrals, orders])

  const commissionTotal = useMemo(
    () =>
      transactions
        .filter((t) => t.userId === currentUser.id && t.kind === 'Referral')
        .reduce((sum, t) => sum + t.amount, 0),
    [transactions, currentUser.id],
  )

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(inviteLink)
    } catch {
      // clipboard unavailable
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="page-section">
      <div className="page-header">
        <div>
          <h1>Team &amp; Referrals</h1>
          <p className="text-muted">
            Invite friends and family. Earn {referralRate}% commission when they invest in a property listing.
          </p>
        </div>
        <span className="badge badge-success">{referralRate}% referral commission</span>
      </div>

      <div className="kpi-grid kpi-3">
        <div className="kpi-card">
          <span className="kpi-label">Direct referrals</span>
          <strong className="mono">{referrals.length}</strong>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Active investors</span>
          <strong className="mono">{activeInvestorCount}</strong>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Commission earned</span>
          <strong className="mono text-positive">{formatUGX(commissionTotal)}</strong>
        </div>
      </div>

      <div className="surface-card invite-card">
        <div className="invite-code-box">
          <span className="kpi-label">Your referral code</span>
          <strong className="mono invite-code">{currentUser.inviteCode}</strong>
        </div>
        <div className="invite-link-group">
          <label className="field-label" htmlFor="invite-url">Shareable invite link</label>
          <div className="invite-link-row">
            <input
              id="invite-url"
              type="text"
              readOnly
              value={inviteLink}
              className="mono"
              onFocus={(e) => e.target.select()}
            />
            <button type="button" className="btn btn-primary" onClick={handleCopy}>
              {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
              <span>{copied ? 'Copied' : 'Copy link'}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="surface-card table-card">
        <div className="card-header-row">
          <h3>Referred members</h3>
          <span className="text-muted">{referrals.length} total</span>
        </div>

        {referrals.length === 0 ? (
          <div className="empty-inline">
            <p className="text-muted">
              No referrals registered yet. Share your link above to start building your network.
            </p>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Member</th>
                  <th>Phone</th>
                  <th>Joined</th>
                  <th>Status</th>
                  <th className="text-right">Investments</th>
                </tr>
              </thead>
              <tbody>
                {referrals.map((r) => {
                  const invTotal = orders
                    .filter((o) => o.userId === r.id && o.status !== 'Cancelled')
                    .reduce((s, o) => s + o.totalCost, 0)
                  return (
                    <tr key={r.id}>
                      <td><strong>{r.name}</strong></td>
                      <td className="mono">{r.phone}</td>
                      <td>{formatDate(r.joinedAt)}</td>
                      <td>
                        <span className={`badge ${r.status === 'active' ? 'badge-success' : 'badge-danger'}`}>
                          {r.status === 'active' ? 'Active' : 'Suspended'}
                        </span>
                      </td>
                      <td className="mono text-right">{formatUGX(invTotal)}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
