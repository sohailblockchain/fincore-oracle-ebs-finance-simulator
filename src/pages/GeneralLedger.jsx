import React, { useState } from 'react'
import { Badge, Card, Table, money } from '../components/Common'

const tone = s => s === 'Posted' ? 'success' : s === 'Approved' ? 'info' : 'warning'

export default function GeneralLedger({ journals, setJournals, notify }) {
  const [showCreate, setShowCreate] = useState(false)
  const [form, setForm] = useState({ category: 'Adjustment', debit: 125000, credit: 125000 })

  const createJournal = () => {
    const next = {
      no: `JE-2608-${String(journals.length + 1).padStart(3, '0')}`,
      source: 'Manual', category: form.category,
      debit: Number(form.debit), credit: Number(form.credit), status: 'Draft'
    }
    setJournals([...journals, next]); setShowCreate(false)
    notify('Journal created', `${next.no} is ready for approval.`)
  }

  const changeStatus = (no, status) => {
    setJournals(journals.map(j => j.no === no ? { ...j, status } : j))
    notify(`Journal ${status.toLowerCase()}`, `${no} is now ${status}.`)
  }

  const columns = [
    { key: 'no', label: 'Journal Number', render: r => <strong className="linkish">{r.no}</strong> },
    { key: 'source', label: 'Source' },
    { key: 'category', label: 'Category' },
    { key: 'debit', label: 'Debit', render: r => money(r.debit) },
    { key: 'credit', label: 'Credit', render: r => money(r.credit) },
    { key: 'status', label: 'Status', render: r => <Badge tone={tone(r.status)}>{r.status}</Badge> },
    { key: 'action', label: 'Actions', render: r => <div className="row-actions">
      {r.status === 'Draft' && <button className="table-btn" onClick={() => changeStatus(r.no, 'Approved')}>Approve</button>}
      {r.status === 'Approved' && <button className="table-btn primary" onClick={() => changeStatus(r.no, 'Posted')}>Post</button>}
      {r.status === 'Posted' && <button className="table-btn" onClick={() => notify('Posted journal', `${r.no} is already posted to AUG-26.`)}>View</button>}
    </div> }
  ]

  return (
    <div className="stack">
      <div className="module-banner">
        <div><span className="eyebrow">ORACLE GENERAL LEDGER</span><h2>Journal Processing & Period Control</h2><p>Create, approve and post journals into the FinCore Primary Ledger.</p></div>
        <button className="btn btn-primary" onClick={() => setShowCreate(!showCreate)}>+ Create Journal</button>
      </div>

      {showCreate && <Card title="Create Manual Journal" subtitle="Balanced debit and credit entries are required.">
        <div className="form-grid">
          <label>Ledger<input value="FinCore Primary Ledger (PKR)" readOnly /></label>
          <label>Accounting Period<input value="AUG-26" readOnly /></label>
          <label>Category<input value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} /></label>
          <label>Debit<input type="number" value={form.debit} onChange={e => setForm({ ...form, debit: e.target.value })} /></label>
          <label>Credit<input type="number" value={form.credit} onChange={e => setForm({ ...form, credit: e.target.value })} /></label>
        </div>
        <div className="form-actions"><button className="btn btn-secondary" onClick={() => setShowCreate(false)}>Cancel</button><button className="btn btn-primary" onClick={createJournal}>Save Journal</button></div>
      </Card>}

      <div className="mini-stats">
        <div><span>Ledger</span><strong>FinCore Primary Ledger</strong></div>
        <div><span>Period Status</span><strong className="success-text">Open</strong></div>
        <div><span>Total Journals</span><strong>{journals.length}</strong></div>
        <div><span>Posted</span><strong>{journals.filter(j => j.status === 'Posted').length}</strong></div>
      </div>

      <Card title="Journal Entries" subtitle="AUG-26 · Functional currency PKR">
        <Table columns={columns} rows={journals} keyField="no" />
      </Card>
    </div>
  )
}
