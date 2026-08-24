import React, { useState } from 'react'
import { apInvoices } from '../data'
import { Badge, Card, Table, money } from '../components/Common'

export default function AccountsPayable({ notify, setPage }) {
  const [rows, setRows] = useState(apInvoices)
  const tone = s => s === 'Paid' ? 'success' : s === 'Validated' ? 'info' : 'warning'
  const validate = invoice => {
    setRows(rows.map(r => r.invoice === invoice ? { ...r, status: 'Validated' } : r))
    notify('Invoice validated', `${invoice} passed validation and is ready for payment.`)
  }
  const pay = invoice => {
    setRows(rows.map(r => r.invoice === invoice ? { ...r, status: 'Paid' } : r))
    notify('Payment created', `${invoice} was paid and accounting was generated.`)
  }
  const columns = [
    { key: 'invoice', label: 'Invoice' }, { key: 'supplier', label: 'Supplier' }, { key: 'po', label: 'PO' },
    { key: 'amount', label: 'Amount', render: r => money(r.amount) }, { key: 'due', label: 'Due Date' },
    { key: 'status', label: 'Status', render: r => <Badge tone={tone(r.status)}>{r.status}</Badge> },
    { key: 'action', label: 'Action', render: r => <div className="row-actions">
      {r.status === 'Pending' && <button className="table-btn" onClick={() => validate(r.invoice)}>Validate</button>}
      {r.status === 'Validated' && <button className="table-btn primary" onClick={() => pay(r.invoice)}>Pay</button>}
      {r.status === 'Paid' && <button className="table-btn" onClick={() => notify('Payment details', `${r.invoice} is fully paid.`)}>View</button>}
    </div> }
  ]
  return <div className="stack">
    <div className="module-banner"><div><span className="eyebrow">ACCOUNTS PAYABLE</span><h2>Supplier Invoice Workbench</h2><p>Manage supplier invoices, matching, validation, payments and accounting.</p></div><button className="btn btn-primary" onClick={() => setPage('p2p')}>Open P2P Workflow</button></div>
    <div className="stats-grid compact">
      <div className="summary-tile"><span>Outstanding AP</span><strong>PKR 7,380,000</strong><small>34 supplier invoices</small></div>
      <div className="summary-tile"><span>Due This Week</span><strong>PKR 2,925,000</strong><small>6 invoices</small></div>
      <div className="summary-tile"><span>On Hold</span><strong>PKR 315,000</strong><small>1 invoice</small></div>
      <div className="summary-tile"><span>Paid in AUG</span><strong>PKR 5,420,000</strong><small>18 payments</small></div>
    </div>
    <Card title="AP Invoices" subtitle="Invoice validation and payment control"><Table columns={columns} rows={rows} keyField="invoice" /></Card>
    <Card title="3-Way Match Example" subtitle="ABC Technology Pvt Ltd · 20 Laptops · PKR 2,000,000">
      <div className="match-grid">
        <div><span>Purchase Order</span><strong>PO-2608-1024</strong><small>20 units · PKR 2,000,000</small><Badge tone="success">Approved</Badge></div>
        <div><span>Goods Receipt</span><strong>RCV-2608-610</strong><small>20 units received</small><Badge tone="success">Received</Badge></div>
        <div><span>Supplier Invoice</span><strong>INV-ABC-8241</strong><small>20 units · PKR 2,000,000</small><Badge tone="success">Validated</Badge></div>
      </div>
      <div className="match-success">✓ Matched Successfully — Quantity, price and receipt tolerance passed.</div>
    </Card>
  </div>
}
