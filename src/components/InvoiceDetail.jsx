import { FiArrowLeft, FiEdit2, FiTrash2, FiCheck, FiSend } from 'react-icons/fi'
import { calcTotal, fmt } from '../context/InvoiceContext'
import StatusBadge from './StatusBadge'
import { useTheme } from '../context/ThemeContext'

export default function InvoiceDetail({ invoice, onBack, onEdit, onDelete, onMarkPaid }) {
  const { dark } = useTheme()

  return (
    <div style={{ maxWidth: 680, margin: '0 auto', paddingBottom: 60 }}>
      {/* Back */}
      <button
        onClick={onBack}
        style={{
          background: 'none',
          border: 'none',
          color: 'var(--accent)',
          cursor: 'pointer',
          fontSize: 14,
          fontWeight: 700,
          padding: '0 0 20px',
          display: 'flex',
          alignItems: 'center',
          gap: 7,
          fontFamily: 'var(--font-body)',
          transition: 'gap 0.2s',
        }}
        onMouseEnter={e => (e.currentTarget.style.gap = '10px')}
        onMouseLeave={e => (e.currentTarget.style.gap = '7px')}
      >
        <FiArrowLeft size={16} /> Back to Invoices
      </button>

      {/* Status & Actions bar */}
      <div
        style={{
          background: 'var(--card)',
          border: '1px solid var(--border)',
          borderRadius: 14,
          padding: '16px 20px',
          marginBottom: 16,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span
            style={{
              color: 'var(--text-sub)',
              fontSize: 13,
              fontFamily: 'var(--font-body)',
            }}
          >
            Status
          </span>
          <StatusBadge status={invoice.status} dark={dark} />
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            onClick={onEdit}
            aria-label="Edit invoice"
            style={actionBtn('var(--bg-alt)', 'var(--text-sub)', '1px solid var(--border)')}
            onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--primary)')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
          >
            <FiEdit2 size={13} /> Edit
          </button>

          <button
            onClick={onDelete}
            aria-label="Delete invoice"
            style={actionBtn('rgba(192,103,74,0.1)', 'var(--danger)', 'none')}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(192,103,74,0.2)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'rgba(192,103,74,0.1)')}
          >
            <FiTrash2 size={13} /> Delete
          </button>

          {invoice.status === 'pending' && (
            <button
              onClick={() => onMarkPaid('paid')}
              aria-label="Mark as paid"
              style={actionBtn('var(--primary)', '#fff', 'none', '0 4px 14px rgba(130,144,121,0.3)')}
              onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-1px)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
            >
              <FiCheck size={13} /> Mark as Paid
            </button>
          )}

          {invoice.status === 'draft' && (
            <button
              onClick={() => onMarkPaid('pending')}
              aria-label="Send invoice"
              style={actionBtn('var(--accent)', '#fff', 'none', '0 4px 14px rgba(185,146,94,0.3)')}
              onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-1px)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
            >
              <FiSend size={13} /> Send Invoice
            </button>
          )}
        </div>
      </div>

      {/* Invoice body */}
      <div
        style={{
          background: 'var(--card)',
          border: '1px solid var(--border)',
          borderRadius: 14,
          padding: '24px 20px',
        }}
      >
        {/* ID & description */}
        <div style={{ marginBottom: 24 }}>
          <div
            style={{
              color: 'var(--accent)',
              fontWeight: 900,
              fontSize: 18,
              fontFamily: 'var(--font-mono)',
              marginBottom: 4,
            }}
          >
            {invoice.id}
          </div>
          <div
            style={{
              color: 'var(--text-sub)',
              fontSize: 13,
              fontFamily: 'var(--font-body)',
            }}
          >
            {invoice.description || 'No description'}
          </div>
        </div>

        {/* Meta grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
            gap: 20,
            marginBottom: 28,
          }}
        >
          {[
            { label: 'Invoice Date', value: invoice.issueDate },
            { label: 'Due Date', value: invoice.dueDate },
          ].map(({ label, value }) => (
            <div key={label}>
              <div
                style={{
                  fontSize: 11,
                  color: 'var(--text-muted)',
                  fontWeight: 600,
                  marginBottom: 6,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  fontFamily: 'var(--font-body)',
                }}
              >
                {label}
              </div>
              <div
                style={{
                  color: 'var(--text)',
                  fontWeight: 700,
                  fontSize: 14,
                  fontFamily: 'var(--font-mono)',
                }}
              >
                {value || '—'}
              </div>
            </div>
          ))}

          <div>
            <div
              style={{
                fontSize: 11,
                color: 'var(--text-muted)',
                fontWeight: 600,
                marginBottom: 6,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                fontFamily: 'var(--font-body)',
              }}
            >
              Bill To
            </div>
            <div
              style={{
                color: 'var(--text)',
                fontWeight: 700,
                fontSize: 14,
                fontFamily: 'var(--font-body)',
              }}
            >
              {invoice.clientName}
            </div>
            <div
              style={{
                color: 'var(--text-sub)',
                fontSize: 12,
                marginTop: 3,
                fontFamily: 'var(--font-body)',
              }}
            >
              {invoice.clientEmail}
            </div>
            {invoice.clientAddress && (
              <div
                style={{
                  color: 'var(--text-muted)',
                  fontSize: 12,
                  marginTop: 2,
                  fontFamily: 'var(--font-body)',
                }}
              >
                {invoice.clientAddress}
              </div>
            )}
          </div>
        </div>

        {/* Items table */}
        <div
          style={{
            background: 'var(--bg-alt)',
            borderRadius: 10,
            overflow: 'hidden',
          }}
        >
          {/* Table header */}
          <div
            style={{
              padding: '12px 16px',
              borderBottom: '1px solid var(--border)',
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 50px 110px 110px',
                gap: 8,
              }}
            >
              {['Item', 'Qty', 'Price', 'Total'].map((h, i) => (
                <div
                  key={i}
                  style={{
                    fontSize: 11,
                    color: 'var(--text-muted)',
                    fontWeight: 700,
                    textAlign: i > 0 ? 'right' : 'left',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    fontFamily: 'var(--font-body)',
                  }}
                >
                  {h}
                </div>
              ))}
            </div>
          </div>

          {/* Table rows */}
          {invoice.items.map((item, idx) => (
            <div
              key={idx}
              style={{
                padding: '12px 16px',
                borderBottom:
                  idx < invoice.items.length - 1
                    ? '1px solid var(--border)'
                    : 'none',
              }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 50px 110px 110px',
                  gap: 8,
                  alignItems: 'center',
                }}
              >
                <div
                  style={{
                    color: 'var(--text)',
                    fontWeight: 600,
                    fontSize: 13,
                    fontFamily: 'var(--font-body)',
                  }}
                >
                  {item.name}
                </div>
                <div
                  style={{
                    color: 'var(--text-sub)',
                    fontSize: 13,
                    textAlign: 'right',
                    fontFamily: 'var(--font-mono)',
                  }}
                >
                  {item.qty}
                </div>
                <div
                  style={{
                    color: 'var(--text-sub)',
                    fontSize: 13,
                    textAlign: 'right',
                    fontFamily: 'var(--font-mono)',
                  }}
                >
                  {fmt(item.price)}
                </div>
                <div
                  style={{
                    color: 'var(--text)',
                    fontWeight: 700,
                    fontSize: 13,
                    textAlign: 'right',
                    fontFamily: 'var(--font-mono)',
                  }}
                >
                  {fmt(Number(item.qty) * Number(item.price))}
                </div>
              </div>
            </div>
          ))}

          {/* Amount due */}
          <div
            style={{
              background: 'rgba(130,144,121,0.18)',
              padding: '14px 16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span
              style={{
                color: 'var(--text)',
                fontSize: 13,
                fontWeight: 600,
                fontFamily: 'var(--font-body)',
              }}
            >
              Amount Due
            </span>
            <span
              style={{
                color: 'var(--text)',
                fontSize: 22,
                fontWeight: 900,
                fontFamily: 'var(--font-mono)',
              }}
            >
              {fmt(calcTotal(invoice.items))}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

// Helper for action button styles
function actionBtn(bg, color, border, shadow) {
  return {
    background: bg,
    color,
    border: border || 'none',
    borderRadius: 8,
    padding: '9px 14px',
    fontSize: 13,
    fontWeight: 700,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    fontFamily: 'var(--font-body)',
    boxShadow: shadow || 'none',
    transition: 'background 0.2s, transform 0.15s, border-color 0.2s',
  }
}
