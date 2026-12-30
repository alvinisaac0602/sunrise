import { AlertIcon, CheckIcon, CloseIcon, InfoIcon } from './Icons'

export default function Toast({ toasts, onDismiss }) {
  if (!toasts.length) return null
  return (
    <div className="toast-stack" role="status" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast toast-${t.tone || 'info'}`}>
          <span className="toast-icon">
            {t.tone === 'success' && <CheckIcon size={16} />}
            {t.tone === 'error' && <AlertIcon size={16} />}
            {(!t.tone || t.tone === 'info') && <InfoIcon size={16} />}
          </span>
          <span className="toast-msg">{t.message}</span>
          <button
            type="button"
            className="toast-close"
            onClick={() => onDismiss(t.id)}
            aria-label="Dismiss notification"
          >
            <CloseIcon size={14} />
          </button>
        </div>
      ))}
    </div>
  )
}
