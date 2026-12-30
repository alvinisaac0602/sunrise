import { useState } from 'react'
import {
  AlertIcon,
  AreaIcon,
  ArrowLeftIcon,
  BathIcon,
  BedIcon,
  CheckIcon,
  MapPinIcon,
  MinusIcon,
  PlusIcon,
} from '../components/Icons'
import { formatNumber, formatUGX } from '../data/seedData'

export default function PropertyDetailPage({
  property,
  balance,
  onBack,
  onInvest,
  onGoWallet,
}) {
  const [units, setUnits] = useState(1)
  const [inlineError, setInlineError] = useState('')

  const totalCost = property.price * units
  const dailyTotal = property.daily * units
  const totalPayout = dailyTotal * property.cycle
  const enough = balance >= totalCost
  const shortfall = Math.max(0, totalCost - balance)
  const isSoldOut = property.status !== 'Active'

  const handleInvest = () => {
    setInlineError('')
    if (isSoldOut) {
      setInlineError('This listing is no longer open for investment.')
      return
    }
    if (!enough) {
      setInlineError(`Insufficient funds. Add ${formatUGX(shortfall)} to your wallet to proceed.`)
      return
    }
    const res = onInvest(property.id, units)
    if (!res.ok) setInlineError(res.error)
  }

  return (
    <div className="page-section">
      <div className="breadcrumb-row">
        <button type="button" className="back-btn" onClick={onBack}>
          <ArrowLeftIcon size={16} />
          <span>Back to listings</span>
        </button>
        <span className="breadcrumb-sep">/</span>
        <span className="breadcrumb-current">{property.title}</span>
      </div>

      <div className="detail-layout">
        <div className="detail-main">
          <div className="detail-photo-frame">
            <img src={property.image} alt={property.title} className="detail-photo" />
            <div className="detail-photo-badges">
              <span className="badge badge-neutral-solid">{property.type}</span>
              <span className="badge badge-neutral-solid">{property.tenure}</span>
              {isSoldOut && <span className="badge badge-danger-solid">{property.status}</span>}
            </div>
          </div>

          <div className="detail-title-block">
            <h1>{property.title}</h1>
            <p className="detail-location">
              <MapPinIcon size={16} />
              <span>{property.location}</span>
            </p>
          </div>

          <div className="detail-specs-row">
            <div className="spec-item">
              <BedIcon size={18} />
              <div>
                <span>Bedrooms</span>
                <strong>{property.beds > 0 ? property.beds : 'N/A'}</strong>
              </div>
            </div>
            <div className="spec-item">
              <BathIcon size={18} />
              <div>
                <span>Bathrooms</span>
                <strong>{property.baths > 0 ? property.baths : 'N/A'}</strong>
              </div>
            </div>
            <div className="spec-item">
              <AreaIcon size={18} />
              <div>
                <span>Plot / Floor area</span>
                <strong>{property.areaSqm ? `${property.areaSqm} sqm` : 'TBC'}</strong>
              </div>
            </div>
          </div>

          <div className="surface-card">
            <h3>Property overview</h3>
            <p className="detail-description">{property.description}</p>
          </div>

          {property.highlights && property.highlights.length > 0 && (
            <div className="surface-card">
              <h3>Key highlights</h3>
              <ul className="highlight-list">
                {property.highlights.map((item, idx) => (
                  <li key={idx}>
                    <span className="highlight-check">
                      <CheckIcon size={14} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <aside className="detail-sidebar">
          <div className="invest-panel">
            <div className="invest-panel-price">
              <span className="text-muted">Price per unit</span>
              <div className="price-line">
                <strong className="mono">{formatUGX(property.price)}</strong>
                {property.oldPrice > property.price && (
                  <s className="mono">{formatNumber(property.oldPrice)}</s>
                )}
              </div>
            </div>

            <div className="invest-units-row">
              <span>Number of units</span>
              <div className="stepper">
                <button
                  type="button"
                  onClick={() => setUnits((u) => Math.max(1, u - 1))}
                  aria-label="Decrease units"
                  disabled={units <= 1}
                >
                  <MinusIcon size={15} />
                </button>
                <span className="mono">{units}</span>
                <button
                  type="button"
                  onClick={() => setUnits((u) => Math.min(10, u + 1))}
                  aria-label="Increase units"
                  disabled={units >= 10}
                >
                  <PlusIcon size={15} />
                </button>
              </div>
            </div>

            <div className="invest-breakdown">
              <div className="breakdown-row">
                <span>Cycle duration</span>
                <strong className="mono">{property.cycle} days</strong>
              </div>
              <div className="breakdown-row">
                <span>Daily income ({units} {units === 1 ? 'unit' : 'units'})</span>
                <strong className="mono text-positive">{formatUGX(dailyTotal)}</strong>
              </div>
              <div className="breakdown-row">
                <span>Projected total payout</span>
                <strong className="mono text-positive">{formatUGX(totalPayout)}</strong>
              </div>
              <div className="breakdown-divider" />
              <div className="breakdown-row total">
                <span>Total investment</span>
                <strong className="mono">{formatUGX(totalCost)}</strong>
              </div>
            </div>

            <div className={`wallet-check ${enough ? 'ok' : 'short'}`}>
              <div>
                <span>Your wallet balance</span>
                <strong className="mono">{formatUGX(balance)}</strong>
              </div>
              <span className="wallet-check-tag">
                {enough ? 'Sufficient funds' : `Short ${formatUGX(shortfall)}`}
              </span>
            </div>

            {inlineError && (
              <div className="inline-alert">
                <AlertIcon size={15} />
                <span>{inlineError}</span>
              </div>
            )}

            {isSoldOut ? (
              <button type="button" className="btn btn-disabled btn-block btn-lg" disabled>
                Listing unavailable
              </button>
            ) : enough ? (
              <button
                type="button"
                className="btn btn-primary btn-block btn-lg"
                onClick={handleInvest}
              >
                Confirm Investment — {formatUGX(totalCost)}
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-primary btn-block btn-lg"
                onClick={() => onGoWallet(shortfall)}
              >
                Top Up Wallet ({formatUGX(shortfall)})
              </button>
            )}

            <p className="panel-disclaimer">
              Demo figures are illustrative only and not guaranteed returns. No real funds are charged.
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}
