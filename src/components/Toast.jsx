import { FiCheck, FiAlertCircle } from 'react-icons/fi'

export default function Toast({ toast }) {
  if (!toast) return null

  const isError = toast.type === 'error'

  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        position: 'fixed',
        bottom: 28,
        left: '50%',
        transform: 'translateX(-50%)',
        background: isError ? 'var(--danger)' : 'var(--accent)',
        color: '#fff',
        padding: '11px 22px',
        borderRadius: 40,
        fontSize: 13,
        fontWeight: 700,
        boxShadow: '0 8px 24px var(--shadow)',
        zIndex: 999,
        whiteSpace: 'nowrap',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        animation: 'toastIn 0.3s ease',
        fontFamily: 'var(--font-body)',
      }}
    >
      {isError ? <FiAlertCircle size={14} /> : <FiCheck size={14} />}
      {toast.msg}
    </div>
  )
}
