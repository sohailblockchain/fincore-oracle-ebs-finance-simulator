import React from 'react'
import { cashTrend, revenueExpense } from '../data'
import { Badge, Card, LineChart, MiniBars, StatCard } from '../components/Common'

export default function Dashboard({ setPage }) {
  return (
    <div className="page-grid">
      <div className="stats-grid">
        <StatCard label="Revenue (AUG-26)" value="PKR 17,930,000" note="+6.1% vs JUL-26" accent="green" />
        <StatCard label="Expenses (AUG-26)" value="PKR 9,480,000" note="+4.7% vs JUL-26" accent="red" icon="↘" />
        <StatCard label="Cash Balance" value="PKR 25,640,000" note="Meezan Bank – Operating" accent="cyan" icon="▣" />
        <StatCard label="Accounts Payable" value="PKR 7,380,000" note="34 unpaid supplier invoices" accent="gold" icon="▤" />
        <StatCard label="Accounts Receivable" value="PKR 8,330,000" note="37 open customer invoices" accent="blue" icon="▧" />
        <StatCard label="Open Invoices" value="7" note="AP 4 · AR 3 in demo set" accent="cyan" icon="▭" />
      </div>

      <div className="dashboard-columns">
        <div className="stack">
          <Card title="Revenue vs Expenses" subtitle="Last six periods, PKR millions">
            <MiniBars data={revenueExpense} />
          </Card>
          <Card title="Cash Balance Trend" subtitle="Operating bank account">
            <LineChart data={cashTrend} />
          </Card>
        </div>
        <div className="stack">
          <Card title="Journal Status" subtitle="General Ledger — AUG-26">
            <div className="status-list">
              <div><Badge tone="warning">Draft</Badge><strong>1</strong></div>
              <div><Badge tone="info">Approved</Badge><strong>1</strong></div>
              <div><Badge tone="success">Posted</Badge><strong>2</strong></div>
            </div>
            <button className="btn btn-wide" onClick={() => setPage('gl')}>Open General Ledger</button>
          </Card>

          <Card title="Demo Transactions" subtitle="Used across the AP and AR walkthroughs">
            <div className="demo-box">
              <span>PAYABLES / P2P</span>
              <strong>ABC Technology Pvt Ltd</strong>
              <small>20 × Dell Latitude 5540 Laptop</small>
              <b>PKR 2,000,000</b>
              <button className="btn btn-wide" onClick={() => setPage('p2p')}>Open AP workflow</button>
            </div>
            <div className="demo-box">
              <span>RECEIVABLES / O2C</span>
              <strong>Alpha Enterprises</strong>
              <small>Managed IT Services — Q3 2026</small>
              <b>PKR 750,000</b>
              <button className="btn btn-wide" onClick={() => setPage('o2c')}>Open AR workflow</button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
