import { FiFileText, FiSun, FiMoon } from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'

export default function Navbar() {
  const { dark, setDark } = useTheme()

  return (
    <nav
      style={{
        background: 'var(--sidebar-bg)',
        borderBottom: '1px solid var(--border)',
        padding: '0 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 58,
        position: 'sticky',
        top: 0,
        zIndex: 40,
        boxShadow: '0 2px 12px var(--shadow)',
      }}
    >
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: 9,
            background: 'var(--accent)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
          }}
        >
          <FiFileText size={16} />
        </div>
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontSize: 20,
            color: 'var(--text)',
            letterSpacing: '-0.02em',
          }}
        >
          Invio
        </span>
      </div>

      {/* Theme toggle */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ color: 'var(--text-muted)', display: 'flex' }}>
          {dark ? <FiMoon size={14} /> : <FiSun size={14} />}
        </span>
        <button
          onClick={() => setDark(d => !d)}
          aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          style={{
            width: 46,
            height: 26,
            borderRadius: 13,
            background: dark ? 'var(--accent)' : 'var(--border)',
            border: 'none',
            cursor: 'pointer',
            position: 'relative',
            transition: 'background 0.3s',
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: 20,
              height: 20,
              borderRadius: '50%',
              background: '#fff',
              position: 'absolute',
              top: 3,
              left: dark ? 23 : 3,
              transition: 'left 0.3s',
              boxShadow: '0 1px 4px rgba(0,0,0,.3)',
            }}
          />
        </button>
      </div>
    </nav>
  )
}
