import { FiPlus, FiInbox } from 'react-icons/fi'
import { useInvoices, calcTotal, fmt } from '../context/InvoiceContext'
import StatusBadge from './StatusBadge'
import FilterDropdown from './FilterDropdown'
import StatsBar from './StatsBar'
import { useTheme } from '../context/ThemeContext'

export default function InvoiceList({ filter, setFilter, onSelect, onNew }) {
  const { invoices } = useInvoices()
  const { dark } = useTheme()

  const filtered =
    filter === 'all' ? invoices : invoices.filter(i => i.status === filter)

  return (
    <>
      <StatsBar />

      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 18,
        }}
      >
            <div>
          <h1
            style={{
              margin: 0,
              fontSize: 22,
              color: 'var(--text)',
              fontFamily: 'var(--font-display)',
            }}
          >
            Invoices
          </h1>
          <p
    m          style={{
              margin: '3px 0 0',
              fontSize: 12,
              color: 'var(--text-muted)',
              fontFamily: 'var(--font-body)',
            }}
          >
            {filtered.length} invoice{filtered.length !== 1 ? 's' : ''}
       {filter !== 'all' && ` · ${filter}`}
          </p>
        </div>

        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <FilterDropdown filter={filter} setFilter={setFilter} />
          <button
            onClick={onNew}
            aria-label="Create new invoice"
            style={{
              background: 'var(--accent)',
              color: '#fff',
              border: 'none',
              borderRadius: 9,
              padding: '9px 16px',
              fontSize: 13,
       fontWeight: 800,
            cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              boxShadow: '0 4px 14px rgba(185,146,94,0.35)',
              fontFamily: 'var(--font-body)',
              transition: 'transform 0.15s',
            }}
         onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-2px)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
          >
            <FiPlus size={14} /> New
          </button>      </div>
      </div>

      {/* Empty state */}
      {filtered.length === 0 ? (
        <div
          style={{
            textAlign: 'center',
            padding: '60px 20px',
            background: 'var(--card)',
            borderRadius: 16,
            border: '1px solid var(--border)',
          }}
        >
          <div
            style={{
              color: 'var(--text-muted)',
              display: 'flex',
              justifyContent: 'center',
              marginBottom: 14,
            }}
          >
            <FiInbox size={44} />
          </div>
          <div
            style={{
              color: 'var(--text)',
              fontWeight: 800,
              fontSize: 18,
              marginBottom: 8,
              fontFamily: 'var(--font-display)',
            }}
          >
            No invoices found
          </div>
          <div
            style={{
              color: 'var(--text-muted)',
              fontSize: 13,
              fontFamily: 'var(--font-body)',
            }}
          >
            {filter !== 'all'
              ? `No ${filter} invoices yet`
              : 'Create your first invoice to get started'}
          </div>
        </div>
      ) : (
        <div
          role="list"
          style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
        >
          {filtered.map((inv, idx) => (
            <div
              key={inv.id}
              role="listitem"
              tabIndex={0}
              onClick={() => onSelect(inv)}
              onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && onSelect(inv)}
              style={{
                background: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: 12,
                padding: '16px 18px',
                cursor: 'pointer',
                transition: 'all 0.2s',
                animation: `fadeSlide 0.3s ease ${idx * 0.05}s both`,
                outline: 'none',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'var(--card-hover)'
                e.currentTarget.style.borderColor = 'var(--primary)'
                e.currentTarget.style.transform = 'translateX(3px)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'var(--card)'
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.transform = 'translateX(0)'
              }}
              onFocus={e => {
                e.currentTarget.style.borderColor = 'var(--accent)'
                e.currentTarget.style.boxShadow = '0 0 0 2px rgba(185,146,94,0.2)'
              }}
              onBlur={e => {
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: 10,
                }}
              >
                <div>
                  <span
                    style={{
                      color: 'var(--accent)',
                      fontWeight: 800,
                      fontSize: 12,
                      fontFamily: 'var(--font-mono)',
                      display: 'block',
                      marginBottom: 3,
                    }}
                  >
                    {inv.id}
                  </span>
                  <span
                    style={{
                      color: 'var(--text)',
                      fontWeight: 700,
                      fontSize: 15,
                      fontFamily: 'var(--font-body)',
                    }}
                  >
                    {inv.clientName}
                  </span>
                </div>
                <StatusBadge status={inv.status} dark={dark} />
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span
                  style={{
                    color: 'var(--text-muted)',
                    fontSize: 12,
                    fontFamily: 'var(--font-body)',
                  }}
                >
                  {inv.dueDate ? `Due ${inv.dueDate}` : 'No due date'}
                </span>
                <span
                  style={{
                    color: 'var(--text)',
                    fontWeight: 900,
                    fontSize: 16,
                    fontFamily: 'var(--font-mono)',
                  }}
                >
                  {fmt(calcTotal(inv.items))}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  )
}
