import { useEffect, useRef } from 'react'
import { FiAlertTriangle, FiTrash2 } from 'react-icons/fi'

export default function DeleteModal({ invoice, onConfirm, onCancel }) {
  const cancelRef = useRef()
  const confirmRef = useRef()

  // Close on ESC
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onCancel() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onCancel])

  // Focus trap
  useEffect(() => {
    cancelRef.current?.focus()
    const handleTab = (e) => {
      if (e.key !== 'Tab') return
      const focusable = [cancelRef.current, confirmRef.current].filter(Boolean)
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last.focus() }
      } else {
        if (document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', handleTab)
    return () => document.removeEventListener('keydown', handleTab)
  }, [])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-title"
      aria-describedby="delete-desc"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        background: 'var(--modal-bg)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
      }}
      onClick={(e) => e.target === e.currentTarget && onCancel()}
    >
      <div
        style={{
          background: 'var(--surface)',
          borderRadius: 16,
          padding: '32px 24px',
          width: '100%',
          maxWidth: 360,
          boxShadow: '0 20px 60px var(--shadow)',
          animation: 'popIn 0.25s ease',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            color: 'var(--danger)',
            display: 'flex',
            justifyContent: 'center',
            marginBottom: 14,
          }}
        >
          <FiAlertTriangle size={36} />
        </div>

        <h3
          id="delete-title"
          style={{
            color: 'var(--text)',
            fontSize: 18,
            margin: '0 0 10px',
            fontFamily: 'var(--font-display)',
          }}
        >
          Delete Invoice?
        </h3>

        <p
          id="delete-desc"
          style={{
            color: 'var(--text-sub)',
            fontSize: 13,
            margin: '0 0 24px',
            lineHeight: 1.6,
            fontFamily: 'var(--font-body)',
          }}
        >
          Are you sure you want to delete{' '}
          <strong style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>
            {invoice.id}
          </strong>
          ? This action cannot be undone.
        </p>

        <div style={{ display: 'flex', gap: 10 }}>
          <button
            ref={cancelRef}
            onClick={onCancel}
            style={{
              flex: 1,
              background: 'var(--border)',
              color: 'var(--text-sub)',
              border: 'none',
              borderRadius: 10,
              padding: 12,
              fontSize: 13,
              fontWeight: 700,
              cursor: 'pointer',
              fontFamily: 'var(--font-body)',
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-alt)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'var(--border)')}
          >
            Cancel
          </button>
          <button
            ref={confirmRef}
            onClick={onConfirm}
            style={{
              flex: 1,
              background: 'var(--danger)',
              color: '#fff',
              border: 'none',
              borderRadius: 10,
              padding: 12,
              fontSize: 13,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 7,
              fontFamily: 'var(--font-body)',
              transition: 'opacity 0.2s, transform 0.15s',
              boxShadow: '0 4px 14px rgba(192,103,74,0.3)',
            }}
            onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-1px)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
          >
            <FiTrash2 size={13} /> Delete
          </button>
        </div>
      </div>
    </div>
  )
}
