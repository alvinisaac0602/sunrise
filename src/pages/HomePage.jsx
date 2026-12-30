import { useMemo, useState } from 'react'
import {
  ArrowRightIcon,
  MapPinIcon,
  SearchIcon,
  WalletIcon,
} from '../components/Icons'
import {
  CATEGORIES,
  formatNumber,
  formatUGX,
} from '../data/seedData'

export default function HomePage({
  properties,
  settings,
  currentUser,
  onSelectProperty,
  onGoWallet,
}) {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [sortBy, setSortBy] = useState('featured')

  const visibleProperties = useMemo(() => {
    const q = query.trim().toLowerCase()
    const filtered = properties.filter((p) => {
      if (p.status === 'Draft') return false
      if (category !== 'All' && p.type !== category) return false
      if (q && !`${p.title} ${p.location} ${p.type}`.toLowerCase().includes(q)) return false
      return true
    })
    return [...filtered].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price
      if (sortBy === 'price-desc') return b.price - a.price
      if (sortBy === 'yield-desc') return b.daily / b.price - a.daily / a.price
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured))
    })
  }, [properties, category, query, sortBy])

  const activeCount = useMemo(
    () => properties.filter((p) => p.status === 'Active').length,
    [properties],
  )

  return (
    <div className="page-section">
      {settings.announcement && settings.announcement.trim() !== '' && (
        <div className="announcement-bar">
          <span>{settings.announcement}</span>
        </div>
      )}

      <section className="home-hero">
        <div className="home-hero-copy">
          <p className="eyebrow">{settings.tagline}</p>
          <h1>{settings.heroTitle}</h1>
          <p className="hero-lead">{settings.heroSubtitle}</p>
        </div>
        <div className="home-hero-summary">
          <div className="hero-wallet-card">
            <div className="hero-wallet-top">
              <span className="text-muted">Available wallet</span>
              <WalletIcon size={17} className="icon-brand" />
            </div>
            <strong className="mono hero-wallet-val">{formatUGX(currentUser?.balance || 0)}</strong>
            <div className="hero-wallet-meta">
              <span>{activeCount} open listings</span>
              <button type="button" className="text-btn" onClick={onGoWallet}>
                Top up wallet
                <ArrowRightIcon size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="catalog-controls" aria-label="Filter listings">
        <div className="search-field">
          <SearchIcon size={18} className="search-icon" />
          <input
            type="search"
            placeholder="Search by neighborhood, title, or property type"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="controls-right">
          <div className="chip-row" role="group" aria-label="Property categories">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                className={`chip ${category === c ? 'active' : ''}`}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <select
            className="select-compact"
            aria-label="Sort properties"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="yield-desc">Highest Daily Rate</option>
          </select>
        </div>
      </section>

      <div className="listing-count-row">
        <span>
          Showing <strong>{visibleProperties.length}</strong>{' '}
          {visibleProperties.length === 1 ? 'listing' : 'listings'}
          {category !== 'All' ? ` in ${category}` : ''}
        </span>
      </div>

      {visibleProperties.length === 0 ? (
        <div className="empty-state">
          <h3>No matching properties</h3>
          <p className="text-muted">Try clearing your search term or selecting another category.</p>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setCategory('All')
              setQuery('')
            }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="property-grid">
          {visibleProperties.map((p) => {
            const totalReturn = p.daily * p.cycle
            const isSoldOut = p.status === 'Sold Out'
            return (
              <article
                key={p.id}
                className={`prop-card ${isSoldOut ? 'sold-out' : ''}`}
                onClick={() => onSelectProperty(p)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onSelectProperty(p)
                  }
                }}
                role="button"
                tabIndex={0}
              >
                <div className="prop-card-media">
                  <div className="prop-card-photo-wrap">
                    <img src={p.image} alt={p.title} className="prop-card-photo" />
                    <span className="prop-type-badge">{p.type}</span>
                    {isSoldOut && <span className="prop-sold-badge">Sold out</span>}
                  </div>
                  <div className="prop-price-block">
                    <span className="prop-price-label">Unit price</span>
                    <strong className="mono">{formatUGX(p.price)}</strong>
                    {p.oldPrice > p.price && (
                      <s className="mono">{formatNumber(p.oldPrice)}</s>
                    )}
                  </div>
                </div>

                <div className="prop-card-body">
                  <div className="prop-card-head">
                    <h3>{p.title}</h3>
                    <p className="prop-card-loc">
                      <MapPinIcon size={13} />
                      <span>{p.location}</span>
                    </p>
                  </div>

                  <div className="prop-metrics-pair">
                    <div className="metric-box">
                      <span>Cycle (days)</span>
                      <strong className="mono">{p.cycle}</strong>
                    </div>
                    <div className="metric-box">
                      <span>Daily income</span>
                      <strong className="mono text-positive">{formatNumber(p.daily)}</strong>
                    </div>
                  </div>

                  <div className="metric-box metric-box-wide">
                    <span>Projected total payout (UGX)</span>
                    <strong className="mono text-positive">{formatNumber(totalReturn)}</strong>
                  </div>

                  <div className="prop-card-cta">
                    <span className={`btn btn-block ${isSoldOut ? 'btn-disabled' : 'btn-primary'}`}>
                      {isSoldOut ? 'Fully subscribed' : 'Invest'}
                    </span>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}

      <p className="demo-footnote">
        Illustrative demo portfolio running locally in your browser. Return figures are examples only and do not represent guaranteed financial outcomes.
      </p>
    </div>
  )
}
