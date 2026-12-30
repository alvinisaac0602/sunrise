import { useMemo, useState } from 'react'
import {
  CloseIcon,
  EditIcon,
  PlusIcon,
  SearchIcon,
  TrashIcon,
} from '../components/Icons'
import {
  CATEGORIES,
  PROPERTY_IMAGE_OPTIONS,
  PROPERTY_STATUSES,
  formatNumber,
  formatUGX,
} from '../data/seedData'

const EMPTY_FORM = {
  title: '',
  location: '',
  type: 'Buy',
  price: 2500000,
  oldPrice: 3000000,
  cycle: 60,
  daily: 25000,
  beds: 2,
  baths: 2,
  areaSqm: 140,
  tenure: 'Freehold',
  status: 'Active',
  featured: false,
  image: PROPERTY_IMAGE_OPTIONS[0].value,
  description: '',
  highlightsText: '',
}

export default function AdminProperties({
  properties,
  onAdd,
  onUpdate,
  onDelete,
}) {
  const [search, setSearch] = useState('')
  const [catFilter, setCatFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [editing, setEditing] = useState(null) // null | 'new' | property object
  const [form, setForm] = useState(EMPTY_FORM)
  const [formError, setFormError] = useState('')
  const [confirmDeleteId, setConfirmDeleteId] = useState(null)

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return properties.filter((p) => {
      if (catFilter !== 'All' && p.type !== catFilter) return false
      if (statusFilter !== 'All' && p.status !== statusFilter) return false
      if (q && !`${p.title} ${p.location} ${p.type}`.toLowerCase().includes(q)) return false
      return true
    })
  }, [properties, search, catFilter, statusFilter])

  const openNew = () => {
    setForm(EMPTY_FORM)
    setFormError('')
    setEditing('new')
  }

  const openEdit = (p) => {
    setForm({
      title: p.title,
      location: p.location,
      type: p.type,
      price: p.price,
      oldPrice: p.oldPrice || 0,
      cycle: p.cycle,
      daily: p.daily,
      beds: p.beds || 0,
      baths: p.baths || 0,
      areaSqm: p.areaSqm || 0,
      tenure: p.tenure || 'Freehold',
      status: p.status || 'Active',
      featured: Boolean(p.featured),
      image: p.image || PROPERTY_IMAGE_OPTIONS[0].value,
      description: p.description || '',
      highlightsText: (p.highlights || []).join('\n'),
    })
    setFormError('')
    setEditing(p)
  }

  const handleSave = (e) => {
    e.preventDefault()
    setFormError('')
    if (form.title.trim().length < 3) {
      setFormError('Enter a clear property title.')
      return
    }
    if (Number(form.price) <= 0) {
      setFormError('Unit price must be greater than zero.')
      return
    }
    if (Number(form.cycle) < 1) {
      setFormError('Cycle duration must be at least 1 day.')
      return
    }
    const payload = {
      title: form.title.trim(),
      location: form.location.trim() || 'Kampala, Uganda',
      type: form.type,
      price: Number(form.price),
      oldPrice: Number(form.oldPrice) || 0,
      cycle: Number(form.cycle),
      daily: Number(form.daily) || 0,
      beds: Number(form.beds) || 0,
      baths: Number(form.baths) || 0,
      areaSqm: Number(form.areaSqm) || 0,
      tenure: form.tenure.trim() || 'Freehold',
      status: form.status,
      featured: Boolean(form.featured),
      image: form.image.trim() || PROPERTY_IMAGE_OPTIONS[0].value,
      description: form.description.trim() || 'Managed real-estate listing in Greater Kampala.',
      highlights: form.highlightsText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
    }
    if (editing === 'new') onAdd(payload)
    else onUpdate(editing.id, payload)
    setEditing(null)
  }

  const previewTotal = (Number(form.daily) || 0) * (Number(form.cycle) || 0)

  return (
    <div className="admin-section">
      <div className="admin-toolbar">
        <div className="search-field">
          <SearchIcon size={17} className="search-icon" />
          <input
            type="search"
            placeholder="Search listings..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="toolbar-group">
          <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className="select-compact">
            {CATEGORIES.map((c) => <option key={c} value={c}>{c === 'All' ? 'All types' : c}</option>)}
          </select>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="select-compact">
            <option value="All">All statuses</option>
            {PROPERTY_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <button type="button" className="btn btn-primary" onClick={openNew}>
            <PlusIcon size={16} /> Add Property
          </button>
        </div>
      </div>

      <section className="surface-card table-card">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Property</th>
                <th>Type</th>
                <th className="text-right">Price (UGX)</th>
                <th className="text-right">Cycle / Daily</th>
                <th className="text-right">Total payout</th>
                <th>Status</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => {
                const statusTone =
                  p.status === 'Active'
                    ? 'badge-success'
                    : p.status === 'Sold Out'
                      ? 'badge-warning'
                      : 'badge-neutral'
                return (
                  <tr key={p.id}>
                    <td>
                      <div className="table-entity">
                        <img src={p.image} alt={p.title} className="table-thumb" />
                        <div>
                          <strong>{p.title}</strong>
                          <span className="table-sub">{p.location}</span>
                        </div>
                      </div>
                    </td>
                    <td>{p.type}</td>
                    <td className="mono text-right">
                      <strong>{formatNumber(p.price)}</strong>
                      {p.oldPrice > p.price && (
                        <span className="table-sub strike">{formatNumber(p.oldPrice)}</span>
                      )}
                    </td>
                    <td className="mono text-right">
                      {p.cycle}d
                      <span className="table-sub">{formatNumber(p.daily)}/day</span>
                    </td>
                    <td className="mono text-right text-positive">
                      {formatNumber(p.daily * p.cycle)}
                    </td>
                    <td>
                      <button
                        type="button"
                        className={`badge badge-btn ${statusTone}`}
                        title="Click to toggle status"
                        onClick={() =>
                          onUpdate(p.id, {
                            status: p.status === 'Active' ? 'Sold Out' : 'Active',
                          })
                        }
                      >
                        {p.status}
                      </button>
                    </td>
                    <td className="text-right">
                      <div className="row-actions">
                        <button
                          type="button"
                          className="icon-btn"
                          title="Edit property"
                          onClick={() => openEdit(p)}
                        >
                          <EditIcon size={16} />
                        </button>
                        {confirmDeleteId === p.id ? (
                          <button
                            type="button"
                            className="btn btn-outline-danger btn-xs"
                            onClick={() => {
                              onDelete(p.id)
                              setConfirmDeleteId(null)
                            }}
                          >
                            Confirm
                          </button>
                        ) : (
                          <button
                            type="button"
                            className="icon-btn danger"
                            title="Delete property"
                            onClick={() => setConfirmDeleteId(p.id)}
                          >
                            <TrashIcon size={16} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="empty-cell">No properties match your filters.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {editing && (
        <div className="modal-backdrop" onClick={() => setEditing(null)}>
          <div className="modal-card modal-lg" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>{editing === 'new' ? 'Add property listing' : `Edit ${editing.title}`}</h3>
              <button type="button" className="icon-btn" onClick={() => setEditing(null)}>
                <CloseIcon size={18} />
              </button>
            </div>

            <form onSubmit={handleSave} className="form-stack">
              <div className="form-grid-2">
                <label className="field">
                  <span>Property title</span>
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    required
                  />
                </label>
                <label className="field">
                  <span>Location</span>
                  <input
                    type="text"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    placeholder="e.g. Kololo, Kampala"
                    required
                  />
                </label>
                <label className="field">
                  <span>Category</span>
                  <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                    {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span>Status</span>
                  <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                    {PROPERTY_STATUSES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span>Unit price (UGX)</span>
                  <input
                    type="number"
                    min="0"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="mono"
                    required
                  />
                </label>
                <label className="field">
                  <span>Previous price / strikethrough (UGX)</span>
                  <input
                    type="number"
                    min="0"
                    value={form.oldPrice}
                    onChange={(e) => setForm({ ...form, oldPrice: e.target.value })}
                    className="mono"
                  />
                </label>
                <label className="field">
                  <span>Cycle duration (days)</span>
                  <input
                    type="number"
                    min="1"
                    value={form.cycle}
                    onChange={(e) => setForm({ ...form, cycle: e.target.value })}
                    className="mono"
                    required
                  />
                </label>
                <label className="field">
                  <span>Daily income (UGX)</span>
                  <input
                    type="number"
                    min="0"
                    value={form.daily}
                    onChange={(e) => setForm({ ...form, daily: e.target.value })}
                    className="mono"
                    required
                  />
                </label>
                <label className="field">
                  <span>Tenure</span>
                  <input
                    type="text"
                    value={form.tenure}
                    onChange={(e) => setForm({ ...form, tenure: e.target.value })}
                    placeholder="Private Mailo / Freehold"
                  />
                </label>
                <label className="field">
                  <span>Area (sqm)</span>
                  <input
                    type="number"
                    min="0"
                    value={form.areaSqm}
                    onChange={(e) => setForm({ ...form, areaSqm: e.target.value })}
                    className="mono"
                  />
                </label>
                <label className="field">
                  <span>Bedrooms</span>
                  <input
                    type="number"
                    min="0"
                    value={form.beds}
                    onChange={(e) => setForm({ ...form, beds: e.target.value })}
                  />
                </label>
                <label className="field">
                  <span>Bathrooms</span>
                  <input
                    type="number"
                    min="0"
                    value={form.baths}
                    onChange={(e) => setForm({ ...form, baths: e.target.value })}
                  />
                </label>
              </div>

              <div className="preview-strip">
                <span>Calculated total payout per unit:</span>
                <strong className="mono text-positive">{formatUGX(previewTotal)}</strong>
              </div>

              <div className="field">
                <span>Select bundled photo</span>
                <div className="image-picker-grid">
                  {PROPERTY_IMAGE_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      className={`image-pick ${form.image === opt.value ? 'active' : ''}`}
                      onClick={() => setForm({ ...form, image: opt.value })}
                    >
                      <img src={opt.value} alt={opt.label} />
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <label className="field">
                <span>Or custom image URL</span>
                <input
                  type="text"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  placeholder="/properties/muyenga-villa.jpg or https://..."
                />
              </label>

              <label className="field">
                <span>Description</span>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </label>

              <label className="field">
                <span>Key highlights (one per line)</span>
                <textarea
                  rows={3}
                  value={form.highlightsText}
                  onChange={(e) => setForm({ ...form, highlightsText: e.target.value })}
                  placeholder="Clean title verified&#10;Gated security compound"
                />
              </label>

              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                />
                <span>Feature listing at top of investor catalog</span>
              </label>

              {formError && <p className="inline-error">{formError}</p>}

              <div className="modal-actions">
                <button type="button" className="btn btn-outline" onClick={() => setEditing(null)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editing === 'new' ? 'Create listing' : 'Save changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
