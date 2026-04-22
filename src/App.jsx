import { useState, useCallback } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import { InvoiceProvider, useInvoices } from './context/InvoiceContext'
import { useToast } from './hooks/useToast'
import Navbar from './components/Navbar'
import InvoiceList from './components/InvoiceList'
import InvoiceDetail from './components/InvoiceDetail'
import InvoiceForm from './components/InvoiceForm'
import DeleteModal from './components/DeleteModal'
import Toast from './components/Toast'

function InvoiceApp() {
  const { invoices, createInvoice, updateInvoice, deleteInvoice, markStatus } = useInvoices()
  const { toast, notify } = useToast()

  const [view, setView] = useState('list')       // 'list' | 'detail'
  const [selected, setSelected] = useState(null)
  const [filter, setFilter] = useState('all')
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [delTarget, setDelTarget] = useState(null)

  // ── Navigation ──────────────────────────────────────────────
  const handleSelect = useCallback((inv) => {
    setSelected(inv)
    setView('detail')
  }, [])

  const handleBack = useCallback(() => {
    setView('list')
    setSelected(null)
  }, [])

   const handleSave = useCallback((data) => {
    if (editing) {
      updateInvoice(data)
       setSelected(data)
      setEditing(null)
      setShowForm(false)
      notify('Invoice updated ✓')
    } else {
      const created = createInvoice(data)
      setShowForm(false)
      notify(data.status === 'draft' ? 'Draft saved' : 'Invoice created ✓')
    }
  }, [editing, createInvoice, updateInvoice, notify])

  const handleDelete = useCallback(() => {
    deleteInvoice(delTarget.id)
    setDelTarget(null)
    if (view === 'detail') handleBack()
    notify('Invoice deleted')
  }, [delTarget, deleteInvoice, view, handleBack, notify])

  const handleMarkPaid = useCallback((status) => {
    markStatus(selected.id, status)
     setSelected(prev => ({ ...prev, status }))
    notify(status === 'paid' ? 'Marked as paid ✓' : 'Invoice sent ✓')
  }, [selected, markStatus, notify])

  const openEdit = useCallback(() => {
    setEditing(selected)
    setShowForm(true)
  }, [selected])

  const openNew = useCallback(() => {
    setEditing(null)
    setShowForm(true)
  }, [])

   const liveSelected = selected
    ? invoices.find(i => i.id === selected.id) || selected
    : null

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--bg)',
        color: 'var(--text)',
        transition: 'background 0.3s, color 0.3s',
      }}
    >
      <Navbar />

      <main
        style={{
          maxWidth: 720,
          margin: '0 auto',
          padding: '28px 20px',
        }}
      >
        {view === 'list' && (
          <InvoiceList
            filter={filter}
            setFilter={setFilter}
            onSelect={handleSelect}
            onNew={openNew}
          />
        )}

        {view === 'detail' && liveSelected && (
          <InvoiceDetail
            invoice={liveSelected}
            onBack={handleBack}
            onEdit={openEdit}
            onDelete={() => setDelTarget(liveSelected)}
            onMarkPaid={handleMarkPaid}
          />
        )}
      </main>

       {showForm && (
        <InvoiceForm
          invoice={editing}
          onSave={handleSave}
          onCancel={() => { setShowForm(false); setEditing(null) }}
        />
      )}

      {delTarget && (
        <DeleteModal
          invoice={delTarget}
          onConfirm={handleDelete}
          onCancel={() => setDelTarget(null)}
        />
      )}

      <Toast toast={toast} />
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <InvoiceProvider>
        <InvoiceApp />
      </InvoiceProvider>
    </ThemeProvider>
  )
}
