import { useMemo, useState } from 'react'
import { CloseIcon, PlusIcon, SearchIcon } from '../components/Icons'
import { formatDate, formatUGX } from '../data/seedData'

export default function AdminUsers({
  users,
  orders,
  currentUserId,
  onUpdateUser,
  onCreateUser,
  onAdjustBalance,
}) {
  const [search, setSearch] = useState('')
  const [addOpen, setAddOpen] = useState(false)
  const [adjustUser, setAdjustUser] = useState(null)

  const [newUser, setNewUser] = useState({
    name: '',
    phone: '',
    password: '',
    role: 'member',
    balance: '0',
  })
  const [newErr, setNewErr] = useState('')

  const [adjKind, setAdjKind] = useState('Credit')
  const [adjAmount, setAdjAmount] = useState('')
  const [adjNote, setAdjNote] = useState('')
  const [adjErr, setAdjErr] = useState('')

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return users.filter(
      (u) => !q || `${u.name} ${u.phone} ${u.inviteCode} ${u.role}`.toLowerCase().includes(q),
    )
  }, [users, search])

  const handleCreate = (e) => {
    e.preventDefault()
    setNewErr('')
    const res = onCreateUser(newUser)
    if (!res.ok) {
      setNewErr(res.error)
      return
    }
    setNewUser({ name: '', phone: '', password: '', role: 'member', balance: '0' })
    setAddOpen(false)
  }

  const handleAdjust = (e) => {
    e.preventDefault()
    setAdjErr('')
    const res = onAdjustBalance(adjustUser.id, Number(adjAmount), adjKind, adjNote)
    if (!res.ok) {
      setAdjErr(res.error)
      return
    }
    setAdjAmount('')
    setAdjNote('')
    setAdjustUser(null)
  }

  return (
    <div className="admin-section">
      <div className="admin-toolbar">
        <div className="search-field">
          <SearchIcon size={17} className="search-icon" />
          <input
            type="search"
            placeholder="Search by name, phone, or invite code..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            setNewErr('')
            setAddOpen(true)
          }}
        >
          <PlusIcon size={16} /> Add User
        </button>
      </div>

      <section className="surface-card table-card">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Member</th>
                <th>Role</th>
                <th className="text-right">Wallet balance</th>
                <th className="text-right">Orders</th>
                <th className="text-right">Referrals</th>
                <th>Status</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => {
                const orderCount = orders.filter((o) => o.userId === u.id).length
                const refCount = users.filter((m) => m.invitedBy === u.inviteCode).length
                const isSelf = u.id === currentUserId
                return (
                  <tr key={u.id}>
                    <td>
                      <strong>{u.name}</strong>
                      <span className="table-sub mono">
                        {u.phone} · Joined {formatDate(u.joinedAt)}
                      </span>
                    </td>
                    <td>
                      <span className={`badge badge-sm ${u.role === 'admin' ? 'badge-success' : 'badge-neutral'}`}>
                        {u.role === 'admin' ? 'Admin' : 'Member'}
                      </span>
                    </td>
                    <td className="mono text-right">{formatUGX(u.balance)}</td>
                    <td className="mono text-right">{orderCount}</td>
                    <td className="mono text-right">{refCount}</td>
                    <td>
                      <span className={`badge badge-sm ${u.status === 'active' ? 'badge-success' : 'badge-danger'}`}>
                        {u.status === 'active' ? 'Active' : 'Suspended'}
                      </span>
                    </td>
                    <td className="text-right">
                      <div className="row-actions">
                        <button
                          type="button"
                          className="btn btn-secondary btn-xs"
                          onClick={() => {
                            setAdjustUser(u)
                            setAdjKind('Credit')
                            setAdjAmount('')
                            setAdjNote('')
                            setAdjErr('')
                          }}
                        >
                          Balance
                        </button>
                        {!isSelf && (
                          <>
                            <button
                              type="button"
                              className="btn btn-outline btn-xs"
                              onClick={() =>
                                onUpdateUser(u.id, {
                                  role: u.role === 'admin' ? 'member' : 'admin',
                                })
                              }
                            >
                              {u.role === 'admin' ? 'Make Member' : 'Make Admin'}
                            </button>
                            <button
                              type="button"
                              className={`btn btn-xs ${u.status === 'active' ? 'btn-outline-danger' : 'btn-primary'}`}
                              onClick={() =>
                                onUpdateUser(u.id, {
                                  status: u.status === 'active' ? 'suspended' : 'active',
                                })
                              }
                            >
                              {u.status === 'active' ? 'Suspend' : 'Activate'}
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>

      {addOpen && (
        <div className="modal-backdrop" onClick={() => setAddOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>Add new account</h3>
              <button type="button" className="icon-btn" onClick={() => setAddOpen(false)}>
                <CloseIcon size={18} />
              </button>
            </div>
            <form onSubmit={handleCreate} className="form-stack">
              <label className="field">
                <span>Full name</span>
                <input
                  type="text"
                  value={newUser.name}
                  onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                  required
                />
              </label>
              <label className="field">
                <span>Phone number</span>
                <input
                  type="tel"
                  inputMode="numeric"
                  placeholder="0701234567"
                  value={newUser.phone}
                  onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })}
                  required
                />
              </label>
              <label className="field">
                <span>Temporary password</span>
                <input
                  type="password"
                  placeholder="At least 6 characters"
                  value={newUser.password}
                  onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                  required
                />
              </label>
              <div className="form-grid-2">
                <label className="field">
                  <span>Role</span>
                  <select
                    value={newUser.role}
                    onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                  >
                    <option value="member">Member</option>
                    <option value="admin">Admin</option>
                  </select>
                </label>
                <label className="field">
                  <span>Opening balance (UGX)</span>
                  <input
                    type="number"
                    min="0"
                    className="mono"
                    value={newUser.balance}
                    onChange={(e) => setNewUser({ ...newUser, balance: e.target.value })}
                  />
                </label>
              </div>
              {newErr && <p className="inline-error">{newErr}</p>}
              <div className="modal-actions">
                <button type="button" className="btn btn-outline" onClick={() => setAddOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">Create account</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {adjustUser && (
        <div className="modal-backdrop" onClick={() => setAdjustUser(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>Adjust balance — {adjustUser.name}</h3>
              <button type="button" className="icon-btn" onClick={() => setAdjustUser(null)}>
                <CloseIcon size={18} />
              </button>
            </div>
            <p className="text-muted">
              Current balance: <strong className="mono">{formatUGX(adjustUser.balance)}</strong>
            </p>
            <form onSubmit={handleAdjust} className="form-stack">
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
                <span>Note</span>
                <input
                  type="text"
                  placeholder="Optional ledger note"
                  value={adjNote}
                  onChange={(e) => setAdjNote(e.target.value)}
                />
              </label>
              {adjErr && <p className="inline-error">{adjErr}</p>}
              <div className="modal-actions">
                <button type="button" className="btn btn-outline" onClick={() => setAdjustUser(null)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">Apply {adjKind}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
