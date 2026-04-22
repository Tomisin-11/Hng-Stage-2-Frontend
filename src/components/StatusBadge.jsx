const STATUS_CONFIG = {
  paid: {
    bg: 'rgba(130,144,121,0.18)',
    textLight: '#3a5030',
    textDark: '#b5c2ac',
    dot: '#829079',
    label: 'Paid',
  },
  pending: {
    bg: 'rgba(185,146,94,0.18)',
    textLight: '#7a4a10',
    textDark: '#e8c08a',
    dot: '#b9925e',
    label: 'Pending',
  },
  draft: {
    bg: 'rgba(180,180,140,0.12)',
    textLight: '#6a6a50',
    textDark: '#888870',
    dot: '#9a9a78',
    label: 'Draft',
  },
}

export default function StatusBadge({ status, dark }) {
  const c = STATUS_CONFIG[status] || STATUS_CONFIG.draft
  const textColor = dark ? c.textDark : c.textLight

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        background: c.bg,
        color: textColor,
        padding: '5px 12px',
        borderRadius: 8,
        fontSize: 12,
        fontWeight: 700,
        minWidth: 82,
        justifyContent: 'center',
        fontFamily: 'var(--font-body)',
        letterSpacing: '0.02em',
      }}
    >
      <span
        style={{
          width: 7,
          height: 7,
          borderRadius: '50%',
          background: c.dot,
          flexShrink: 0,
        }}
      />
      {c.label}
    </span>
  )
}
