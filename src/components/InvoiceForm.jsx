import { useState, useEffect, useCallback } from 'react'
import { FiFileText, FiX, FiPlus, FiSend } from 'react-icons/fi'
import { calcTotal, fmt } from '../context/InvoiceContext'

const genItemId = () => Math.random().toString(36).substr(2, 6)

const BLANK = {
  clientName: '',
  clientEmail: '',
  clientAddress: '',
  issueDate: new Date().toISOString().split('T')[0],
  dueDate: '',
  description: '',
  status: 'pending',
  items: [{ id: genItemId(), name: '', qty: 1, price: 0 }],
}

function Field({ label, required, error, children }) {
  return (
    <div>
      <label
        style={{
          fontSize: 11,
          fontWeight: 700,
          color: 'var(--text-sub)',
          marginBottom: 5,
          display: 'block',
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          fontFamily: 'var(--font-body)',
        }}
      >
        {label} {required && <span style={{ color: 'var(--accent)' }}>*</span>}
      </label>
      {children}
      {error && (
        <span
          role="alert"
          style={{
            color: 'var(--danger)',
            fontSize: 11,
            marginTop: 3,
            display: 'block',
            fontFamily: 'var(--font-body)',
          }}
        >
          {error}
        </span>
      )}
    </div>
  )
}

const inputStyle = (hasError) => ({
  width: '100%',
  background: 'var(--input-bg)',
  border: `1.5px solid ${hasError ? 'var(--danger)' : 'var(--input-border)'}`,
  borderRadius: 8,
  padding: '10px 12px',
  color: 'var(--text)',
  fontSize: 14,
  outline: 'none',
  fontFamily: 'var(--font-body)',
  boxSizing: 'border-box',
  transition: 'border-color 0.2s',
})

export default function InvoiceForm({ invoice, onSave, onCancel }) {
  const isEdit = !!invoice
  const [form, setForm] = useState(invoice ? { ...invoice } : BLANK)
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)

  // Close on ESC
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onCancel() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onCancel])

  // Trap focus
  useEffect(() => {
    const firstInput = document.querySelector('[data-form-first]')
    if (firstInput) firstInput.focus()
  }, [])

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const setItem = (i, k, v) =>
    setForm(f => {
      const items = [...f.items]
      items[i] = { ...items[i], [k]: v }
      return { ...f, items }
    })

  const addItem = () =>
    setForm(f => ({
      ...f,
      items: [...f.items, { id: genItemId(), name: '', qty: 1, price: 0 }],
    }))

  const removeItem = (i) =>
    setForm(f => ({ ...f, items: f.items.filter((_, x) => x !== i) }))

  const validate = useCallback(() => {
    const e = {}
    if (!form.clientName.trim()) e.clientName = 'Client name is required'
    if (!form.clientEmail.trim()) e.clientEmail = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.clientEmail))
      e.clientEmail = 'Please enter a valid email'
    if (!form.dueDate) e.dueDate = 'Due date is required'
    if (!form.items.length) e.items = 'Add at least one item'
    form.items.forEach((it, i) => {
      if (!it.name.trim()) e[`n${i}`] = 'Required'
      if (!it.qty || Number(it.qty) <= 0) e[`q${i}`] = '> 0'
      if (Number(it.price) < 0) e[`p${i}`] = '≥ 0'
    })
    setErrors(e)
    return !Object.keys(e).length
  }, [form])

  const save = (status) => {
    if (status !== 'draft' && !validate()) return
    setSaving(true)
    setTimeout(() => {
      onSave({ ...form, status, id: form.id })
      setSaving(false)
    }, 250)
  }

  const sectionLabel = {
    fontSize: 11,
    fontWeight: 800,
    color: 'var(--accent)',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    marginBottom: 14,
    fontFamily: 'var(--font-body)',
  }

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        background: 'var(--modal-bg)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
      }}
      onClick={(e) => e.target === e.currentTarget && onCancel()}
      role="dialog"
      aria-modal="true"
      aria-label={isEdit ? 'Edit Invoice' : 'New Invoice'}
    >
      <div
        style={{
          background: 'var(--surface)',
          borderRadius: '20px 20px 0 0',
          width: '100%',
          maxWidth: 680,
          maxHeight: '92vh',
          overflowY: 'auto',
          padding: '28px 24px 40px',
          boxShadow: '0 -8px 40px var(--shadow)',
          animation: 'slideUp 0.3s ease',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h2
            style={{
              color: 'var(--text)',
              fontSize: 20,
              margin: 0,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              fontFamily: 'var(--font-display)',
            }}
          >
            <span style={{ color: 'var(--accent)' }}><FiFileText size={20} /></span>
            {isEdit ? 'Edit Invoice' : 'New Invoice'}
          </h2>
          <button
            onClick={onCancel}
            aria-label="Close form"
            style={{
              background: 'var(--border)',
              border: 'none',
              borderRadius: 8,
              width: 34,
              height: 34,
              color: 'var(--text-sub)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--danger)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'var(--border)')}
          >
            <FiX size={14} />
          </button>
        </div>

        {/* Client Details */}
        <section style={{ marginBottom: 20 }}>
          <div style={sectionLabel}>Client Details</div>
          <div style={{ display: 'grid', gap: 14 }}>
            <Field label="Client Name" required error={errors.clientName}>
              <input
                data-form-first
                style={inputStyle(errors.clientName)}
                value={form.clientName}
                onChange={e => set('clientName', e.target.value)}
                placeholder="e.g. Adekoya Designs"
                aria-required="true"
              />
            </Field>
            <Field label="Email" required error={errors.clientEmail}>
              <input
                type="email"
                style={inputStyle(errors.clientEmail)}
                value={form.clientEmail}
                onChange={e => set('clientEmail', e.target.value)}
                placeholder="client@email.com"
                aria-required="true"
              />
            </Field>
            <Field label="Address">
              <input
                style={inputStyle(false)}
                value={form.clientAddress}
                onChange={e => set('clientAddress', e.target.value)}
                placeholder="Client address"
              />
            </Field>
          </div>
        </section>

        {/* Invoice Details */}
        <section style={{ marginBottom: 20 }}>
          <div style={sectionLabel}>Invoice Details</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <Field label="Issue Date">
              <input
                type="date"
                style={inputStyle(false)}
                value={form.issueDate}
                onChange={e => set('issueDate', e.target.value)}
              />
            </Field>
            <Field label="Due Date" required error={errors.dueDate}>
              <input
                type="date"
                style={inputStyle(errors.dueDate)}
                value={form.dueDate}
                onChange={e => set('dueDate', e.target.value)}
                aria-required="true"
              />
            </Field>
          </div>
          <div style={{ marginTop: 14 }}>
            <Field label="Description">
              <input
                style={inputStyle(false)}
                value={form.description}
                onChange={e => set('description', e.target.value)}
                placeholder="What's this invoice for?"
              />
            </Field>
          </div>
        </section>

        {/* Items */}
        <section style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <div style={sectionLabel}>Items</div>
            <button
              onClick={addItem}
              style={{
                background: 'rgba(185,146,94,0.15)',
                color: 'var(--accent)',
                border: 'none',
                borderRadius: 7,
                padding: '6px 12px',
                fontSize: 12,
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                fontFamily: 'var(--font-body)',
                transition: 'background 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = 'rgba(185,146,94,0.25)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'rgba(185,146,94,0.15)')}
            >
              <FiPlus size={12} /> Add Item
            </button>
          </div>

          {errors.items && (
            <div role="alert" style={{ color: 'var(--danger)', fontSize: 12, marginBottom: 10 }}>
              {errors.items}
            </div>
          )}

          {/* Column headers */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 52px 90px 28px',
              gap: '5px 8px',
              marginBottom: 8,
            }}
          >
            {['Item Name', 'Qty', 'Price (₦)', ''].map((h, i) => (
              <div
                key={i}
                style={{
                  fontSize: 10,
                  color: 'var(--text-muted)',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                  fontFamily: 'var(--font-body)',
                }}
              >
                {h}
              </div>
            ))}
          </div>

          {form.items.map((item, i) => (
            <div
              key={item.id}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 52px 90px 28px',
                gap: '5px 8px',
                marginBottom: 8,
                alignItems: 'start',
              }}
            >
              <div>
                <input
                  style={{ ...inputStyle(errors[`n${i}`]), padding: '8px 10px' }}
                  value={item.name}
                  onChange={e => setItem(i, 'name', e.target.value)}
                  placeholder="Item name"
                  aria-label={`Item ${i + 1} name`}
                />
                {errors[`n${i}`] && (
                  <span role="alert" style={{ color: 'var(--danger)', fontSize: 10 }}>
                    {errors[`n${i}`]}
                  </span>
                )}
              </div>
              <input
                type="number"
                min="1"
                style={{ ...inputStyle(errors[`q${i}`]), padding: '8px 6px', textAlign: 'center' }}
                value={item.qty}
                onChange={e => setItem(i, 'qty', e.target.value)}
                aria-label={`Item ${i + 1} quantity`}
              />
              <input
                type="number"
                min="0"
                style={{ ...inputStyle(errors[`p${i}`]), padding: '8px 8px' }}
                value={item.price}
                onChange={e => setItem(i, 'price', e.target.value)}
                placeholder="0"
                aria-label={`Item ${i + 1} price`}
              />
              <button
                onClick={() => removeItem(i)}
                aria-label={`Remove item ${i + 1}`}
                disabled={form.items.length === 1}
                style={{
                  background: 'rgba(192,103,74,0.12)',
                  color: 'var(--danger)',
                  border: 'none',
                  borderRadius: 6,
                  width: 28,
                  height: 36,
                  cursor: form.items.length === 1 ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: form.items.length === 1 ? 0.4 : 1,
                  transition: 'background 0.2s',
                }}
                onMouseEnter={e => { if (form.items.length > 1) e.currentTarget.style.background = 'rgba(192,103,74,0.25)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(192,103,74,0.12)' }}
              >
                <FiX size={12} />
              </button>
            </div>
          ))}

          {/* Total row */}
          <div
            style={{
              background: 'var(--bg-alt)',
              borderRadius: 10,
              padding: '12px 14px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: 10,
            }}
          >
            <span style={{ color: 'var(--text-sub)', fontSize: 13, fontWeight: 600 }}>Total</span>
            <span style={{ color: 'var(--text)', fontSize: 18, fontWeight: 900, fontFamily: 'var(--font-mono)' }}>
              {fmt(calcTotal(form.items))}
            </span>
          </div>
        </section>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button
            onClick={onCancel}
            style={{
              flex: 1,
              background: 'var(--border)',
              color: 'var(--text-sub)',
              border: 'none',
              borderRadius: 10,
              padding: '12px 16px',
              fontSize: 13,
              fontWeight: 700,
              cursor: 'pointer',
              minWidth: 80,
              fontFamily: 'var(--font-body)',
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-alt)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'var(--border)')}
          >
            Discard
          </button>

          {!isEdit && (
            <button
              onClick={() => save('draft')}
              style={{
                flex: 1,
                background: 'var(--bg-alt)',
                color: 'var(--text-sub)',
                border: '1.5px solid var(--border)',
                borderRadius: 10,
                padding: '12px 16px',
                fontSize: 13,
                fontWeight: 700,
                cursor: 'pointer',
                minWidth: 100,
                fontFamily: 'var(--font-body)',
                transition: 'border-color 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--primary)')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
            >
              Save Draft
            </button>
          )}

          <button
            onClick={() => save(isEdit ? form.status : 'pending')}
            style={{
              flex: 2,
              background: 'var(--accent)',
              color: '#fff',
              border: 'none',
              borderRadius: 10,
              padding: '12px 16px',
              fontSize: 13,
              fontWeight: 700,
              cursor: 'pointer',
              minWidth: 120,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 7,
              opacity: saving ? 0.8 : 1,
              fontFamily: 'var(--font-body)',
              transition: 'transform 0.15s, opacity 0.2s',
              boxShadow: '0 4px 14px rgba(185,146,94,0.35)',
            }}
            onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-1px)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
          >
            {saving ? (
              'Saving…'
            ) : (
              <>
                <FiSend size={13} />
                {isEdit ? 'Save Changes' : 'Save & Send'}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
