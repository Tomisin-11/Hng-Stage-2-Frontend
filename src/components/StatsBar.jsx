import { FiDollarSign, FiLayers, FiClock, FiCheckCircle } from 'react-icons/fi'
import { useInvoices, calcTotal, fmt } from '../context/InvoiceContext'

export default function StatsBar() {
  const { invoices } = useInvoices()

  const revenue = invoices
    .filter(i => i.status === 'paid')
    .reduce((s, i) => s + calcTotal(i.items), 0)

  const stats = [
    {
      label: 'Revenue',
      value: fmt(revenue),
      icon: <FiDollarSign size={17} />,
      color: 'var(--accent)',
    },
    {
      label: 'Total',
      value: invoices.length,
      icon: <FiLayers size={17} />,
      color: 'var(--primary)',
    },
    {
      label: 'Pending',
      value: invoices.filter(i => i.status === 'pending').length,
      icon: <FiClock size={17} />,
      color: '#b9925e',
    },
    {
      label: 'Paid',
      value: invoices.filter(i => i.status === 'paid').length,
      icon: <FiCheckCircle size={17} />,
      color: '#829079',
    },
  ]

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: 12,
        marginBottom: 28,
      }}
    >
      {stats.map((s, i) => (
        <div
          key={i}
          style={{
            background: 'var(--card)',
            border: '1px solid var(--border)',
            borderRadius: 12,
            padding: '14px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            transition: 'border-color 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget.style.borderColor = s.color)}
          onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
        >
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              background: s.color + '20',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: s.color,
              flexShrink: 0,
            }}
          >
            {s.icon}
          </div>
          <div>
            <div
              style={{
                fontSize: 11,
                color: 'var(--text-muted)',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                fontFamily: 'var(--font-body)',
              }}
            >
              {s.label}
            </div>
            <div
              style={{
                fontSize: 17,
                fontWeight: 900,
                color: s.color,
                marginTop: 2,
                fontFamily: 'var(--font-mono)',
              }}
            >
              {s.value}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
