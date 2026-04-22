import { useState, useRef, useEffect } from 'react'
import { FiFilter, FiChevronDown } from 'react-icons/fi'

const OPTIONS = ['all', 'draft', 'pending', 'paid']

export default function FilterDropdown({ filter, setFilter }) {
  const [open, setOpen] = useState(false)
  const ref = useRef()

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  // Close on ESC
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [])

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button
        onClick={() => setOpen(o => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        style={{
          background: 'var(--card)',
          border: '1.5px solid var(--border)',
          borderRadius: 9,
          padding: '9px 13px',
          color: 'var(--text)',
          fontSize: 13,
          fontWeight: 700,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: 7,
          fontFamily: 'var(--font-body)',
          transition: 'border-color 0.2s',
        }}
        onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--primary)')}
        onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
      >
        <FiFilter size={13} />
        Filter{' '}
        {filter !== 'all' && (
          <span style={{ color: 'var(--accent)', textTransform: 'capitalize' }}>
            · {filter}
          </span>
        )}{' '}
        <FiChevronDown size={12} style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
      </button>

      {open && (
        <div
          role="listbox"
          style={{
            position: 'absolute',
            top: 'calc(100% + 8px)',
            right: 0,
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 12,
            padding: 8,
            minWidth: 175,
            zIndex: 50,
            boxShadow: '0 8px 32px var(--shadow)',
            animation: 'fadeIn 0.15s ease',
          }}
        >
          {OPTIONS.map((opt) => (
            <label
              key={opt}
              role="option"
              aria-selected={filter === opt}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '9px 12px',
                borderRadius: 8,
                cursor: 'pointer',
                background: filter === opt ? 'rgba(130,144,121,0.15)' : 'transparent',
                transition: 'background 0.15s',
              }}
              onMouseEnter={e => { if (filter !== opt) e.currentTarget.style.background = 'rgba(130,144,121,0.08)' }}
              onMouseLeave={e => { e.currentTarget.style.background = filter === opt ? 'rgba(130,144,121,0.15)' : 'transparent' }}
            >
              <input
                type="checkbox"
                checked={filter === opt}
                onChange={() => { setFilter(opt); setOpen(false) }}
                style={{ accentColor: 'var(--primary)', width: 15, height: 15 }}
              />
              <span
                style={{
                  color: 'var(--text)',
                  fontSize: 13,
                  fontWeight: 600,
                  textTransform: 'capitalize',
                  fontFamily: 'var(--font-body)',
                }}
              >
                {opt === 'all' ? 'All Invoices' : opt}
              </span>
            </label>
          ))}
        </div>
      )}
    </div>
  )
}
