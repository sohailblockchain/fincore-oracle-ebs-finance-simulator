import React, { useState } from 'react'
import { arInvoices } from '../data'
import { Badge, Card, Table, money } from '../components/Common'

export default function AccountsReceivable({ notify, setPage }) {
  const [rows, setRows] = useState(arInvoices)
  const tone = s => s === 'Closed' ? 'success' : s === 'Partially Paid' ? 'warning' : 'info'
  const receipt = invoice => {
    setRows(rows.map(r => r.invoice === invoice ? { ...r, status: 'Closed' } : r))
    notify('Receipt applied', `${invoice} is closed and transferred to accounting.`)
  }
  const columns = [
    { key: 'invoice', label: 'Invoice' }, { key: 'customer', label: 'Customer' }, { key: 'order', label: 'Sales Order' },
    { key: 'amount', label: 'Amount', render: r => money(r.amount) }, { key: 'due', label: 'Due Date' },
    { key: 'status', label: 'Status', render: r => <Badge tone={tone(r.status)}>{r.status}</Badge> },
    { key: 'action', label: 'Action', render: r => <button className={`table-btn ${r.status !== 'Closed' ? 'primary' : ''}`} onClick={() => r.status !== 'Closed' ? receipt(r.invoice) : notify('Receipt', `${r.invoice} is already closed.`)}>{r.status !== 'Closed' ? 'Apply Receipt' : 'View'}</button> }
  ]
  return <div className="stack">
    <div className="module-banner"><div><span className="eyebrow">ACCOUNTS RECEIVABLE</span><h2>Customer Billing & Receipts</h2><p>Create customer invoices, apply receipts and account for revenue.</p></div><button className="btn btn-primary" onClick={() => setPage('o2c')}>Open O2C Workflow</button></div>
    <div className="stats-grid compact">
      <div className="summary-tile"><span>Outstanding AR</span><strong>PKR 8,330,000</strong><small>37 open invoices</small></div>
      <div className="summary-tile"><span>Current</span><strong>PKR 5,120,000</strong><small>0–30 days</small></div>
      <div className="summary-tile"><span>Overdue</span><strong>PKR 3,210,000</strong><small>31+ days</small></div>
      <div className="summary-tile"><span>Receipts in AUG</span><strong>PKR 6,880,000</strong><small>23 receipts</small></div>
    </div>
    <Card title="Customer Invoices" subtitle="Receivables transaction workbench"><Table columns={columns} rows={rows} keyField="invoice" /></Card>
  </div>
}
