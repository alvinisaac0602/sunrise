export default function BrandMark({ subtitle = null, compact = false }) {
  return (
    <span className="brand-mark-wrap">
      <svg
        width={compact ? 26 : 30}
        height={compact ? 26 : 30}
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className="brand-svg"
      >
        <circle cx="20" cy="13" r="6.5" fill="#A67C37" fillOpacity="0.18" stroke="#114B3E" strokeWidth="2.2" />
        <path
          d="M5 24.5c5-3.8 10-3.8 15 0s10 3.8 15 0M5 31.5c5-3.8 10-3.8 15 0s10 3.8 15 0"
          stroke="#114B3E"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
      <span className="brand-text">
        <span className="brand-word">Sun River</span>
        {subtitle && <span className="brand-sub">{subtitle}</span>}
      </span>
    </span>
  )
}
