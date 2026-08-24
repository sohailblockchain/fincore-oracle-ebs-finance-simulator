import React, { useState } from 'react'
import { Badge, Card, Table, money } from '../components/Common'

const reportRows = {
  'Trial Balance': [
    { account: '1100 · Cash & Bank', debit: 25640000, credit: 0 },
    { account: '1200 · Accounts Receivable', debit: 8330000, credit: 0 },
    { account: '2000 · Accounts Payable', debit: 0, credit: 7380000 },
    { account: '4000 · Service Revenue', debit: 0, credit: 17930000 },
    { account: '6000 · Operating Expenses', debit: 9480000, credit: 0 }
  ],
  'Profit & Loss': [
    { account: 'Revenue', debit: 0, credit: 17930000 }, { account: 'Operating Expenses', debit: 9480000, credit: 0 }, { account: 'Net Profit', debit: 0, credit: 8450000 }
  ],
  'Balance Sheet': [
    { account: 'Cash & Bank', debit: 25640000, credit: 0 }, { account: 'Accounts Receivable', debit: 8330000, credit: 0 }, { account: 'Accounts Payable', debit: 0, credit: 7380000 }, { account: 'Retained Earnings / Equity', debit: 0, credit: 26600000 }
  ],
  'AP Aging': [
    { account: 'Current (0–30)', debit: 0, credit: 5180000 }, { account: '31–60 Days', debit: 0, credit: 1460000 }, { account: '61–90 Days', debit: 0, credit: 520000 }, { account: '90+ Days', debit: 0, credit: 220000 }
  ],
  'AR Aging': [
    { account: 'Current (0–30)', debit: 5120000, credit: 0 }, { account: '31–60 Days', debit: 1980000, credit: 0 }, { account: '61–90 Days', debit: 820000, credit: 0 }, { account: '90+ Days', debit: 410000, credit: 0 }
  ]
}

export default function FinancialReports({ notify }) {
  const [report, setReport] = useState('Trial Balance')
  const columns = [
    { key: 'account', label: 'Account / Line Item' },
    { key: 'debit', label: 'Debit', render: r => r.debit ? money(r.debit) : '—' },
    { key: 'credit', label: 'Credit', render: r => r.credit ? money(r.credit) : '—' }
  ]
  const rows = reportRows[report]
  return <div className="stack">
    <div className="module-banner"><div><span className="eyebrow">FINANCIAL REPORTING</span><h2>Period-End Financial Reports</h2><p>Review balances, profitability, financial position and aging schedules for AUG-26.</p></div><button className="btn btn-primary" onClick={() => notify('Report exported', `${report} prepared for AUG-26.`)}>Export Report</button></div>
    <div className="report-tabs">{Object.keys(reportRows).map(r => <button key={r} className={report === r ? 'active' : ''} onClick={() => setReport(r)}>{r}</button>)}</div>
    <Card title={report} subtitle="FinCore Technologies Pvt Ltd · AUG-26 · PKR" actions={<Badge tone="success">Final</Badge>}><Table columns={columns} rows={rows} keyField="account" /></Card>
    <div className="report-summary">
      <div><span>Revenue</span><strong>PKR 17.93M</strong></div><div><span>Expenses</span><strong>PKR 9.48M</strong></div><div><span>Net Profit</span><strong>PKR 8.45M</strong></div><div><span>Cash</span><strong>PKR 25.64M</strong></div>
    </div>
  </div>
}
