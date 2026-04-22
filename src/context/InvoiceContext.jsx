import { createContext, useContext, useState, useCallback } from 'react'

const InvoiceContext = createContext(null)

const genId = () =>
  'INV-' + Math.random().toString(36).substr(2, 5).toUpperCase()

const SAMPLE = [
  {
    id: 'INV-001',
    clientName: 'Adekoya Creative Studio',
    clientEmail: 'adekoya@creativestudio.ng',
    clientAddress: '14 Broad Street, Lagos Island',
    issueDate: '2026-03-15',
    dueDate: '2026-04-15',
    status: 'paid',
    description: 'Brand identity & UI design',
    items: [
      { id: 'a1', name: 'Logo Design', qty: 1, price: 120000 },
      { id: 'a2', name: 'Brand Guidelines', qty: 1, price: 80000 },
    ],
  },
  {
    id: 'INV-002',
    clientName: 'Tunde Freelance Co.',
    clientEmail: 'tunde@freelance.com',
    clientAddress: '22 Victoria Island, Lagos',
    issueDate: '2026-04-01',
    dueDate: '2026-04-30',
    status: 'pending',
    description: 'Website development',
    items: [
      { id: 'b1', name: 'Frontend Development', qty: 1, price: 250000 },
      { id: 'b2', name: 'Backend API', qty: 1, price: 150000 },
    ],
  },
  {
    id: 'INV-003',
    clientName: 'Kemi Digital Agency',
    clientEmail: 'kemi@digitalagency.ng',
    clientAddress: '5 Adeola Odeku Street, VI',
    issueDate: '2026-04-10',
    dueDate: '2026-05-10',
    status: 'draft',
    description: 'Social media content',
    items: [{ id: 'c1', name: 'Content Creation (10 posts)', qty: 1, price: 75000 }],
  },
  {
    id: 'INV-004',
    clientName: 'Biodun Tech Solutions',
    clientEmail: 'biodun@techsolutions.ng',
    clientAddress: '3 Herbert Macaulay Way, Abuja',
    issueDate: '2026-03-20',
    dueDate: '2026-04-20',
    status: 'pending',
    description: 'Mobile app consultation',
    items: [
      { id: 'd1', name: 'App Architecture Review', qty: 3, price: 40000 },
      { id: 'd2', name: 'Technical Documentation', qty: 1, price: 60000 },
    ],
  },
]

const loadInvoices = () => {
  try {
    const s = localStorage.getItem('invoices')
    return s ? JSON.parse(s) : SAMPLE
  } catch {
    return SAMPLE
  }
}

const saveInvoices = (invoices) => {
  try { localStorage.setItem('invoices', JSON.stringify(invoices)) } catch {}
}

export function InvoiceProvider({ children }) {
  const [invoices, setInvoices] = useState(loadInvoices)

  const persist = useCallback((updated) => {
    setInvoices(updated)
    saveInvoices(updated)
  }, [])

  const createInvoice = useCallback((data) => {
    const inv = { ...data, id: genId() }
    persist([inv, ...invoices])
    return inv
  }, [invoices, persist])

  const updateInvoice = useCallback((data) => {
    const updated = invoices.map(i => i.id === data.id ? data : i)
    persist(updated)
  }, [invoices, persist])

  const deleteInvoice = useCallback((id) => {
    persist(invoices.filter(i => i.id !== id))
  }, [invoices, persist])

  const markStatus = useCallback((id, status) => {
    const updated = invoices.map(i => i.id === id ? { ...i, status } : i)
    persist(updated)
  }, [invoices, persist])

  return (
    <InvoiceContext.Provider value={{
      invoices,
      createInvoice,
      updateInvoice,
      deleteInvoice,
      markStatus,
      genId,
    }}>
      {children}
    </InvoiceContext.Provider>
  )
}

export const useInvoices = () => useContext(InvoiceContext)

 export const calcTotal = (items) =>
  items.reduce((s, i) => s + (parseFloat(i.qty) || 0) * (parseFloat(i.price) || 0), 0)

export const fmt = (n) =>
  '₦' + Number(n).toLocaleString('en-NG', { minimumFractionDigits: 0 })
