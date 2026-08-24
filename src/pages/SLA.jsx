import React, { useState } from 'react'
import { Badge, Card, money } from '../components/Common'

export default function SLA({ notify, setPage }) {
  const [ap, setAp] = useState('Transferred')
  const [ar, setAr] = useState('Unaccounted')
  const create = type => {
    if (type === 'AP') { setAp('Transferred'); notify('AP accounting complete', 'Accounting entries transferred to General Ledger.') }
    else { setAr('Transferred'); notify('AR accounting complete', 'Customer invoice accounting transferred to General Ledger.') }
  }
  return <div className="stack">
    <div className="module-banner"><div><span className="eyebrow">SUBLEDGER ACCOUNTING</span><h2>Create Accounting & Transfer to GL</h2><p>Demonstrates how AP and AR transactions generate accounting before General Ledger posting.</p></div><button className="btn btn-primary" onClick={() => setPage('gl')}>Open General Ledger</button></div>
    <Card title="SLA Processing Flow" subtitle="AP / AR Transaction → Create Accounting → Transfer to GL → Post Journal">
      <div className="sla-flow"><div>AP / AR Transaction</div><span>→</span><div>Create Accounting</div><span>→</span><div>Transfer to GL</div><span>→</span><div>Post Journal</div></div>
    </Card>
    <div className="two-col">
      <Card title="AP Accounting — Supplier Invoice" subtitle="INV-ABC-8241 · ABC Technology Pvt Ltd">
        <div className="accounting-entry"><div><span>Debit</span><strong>Office / Equipment Expense</strong><b>{money(2000000)}</b></div><div><span>Credit</span><strong>Accounts Payable</strong><b>{money(2000000)}</b></div></div>
        <div className="accounting-entry payment"><div><span>Debit</span><strong>Accounts Payable</strong><b>{money(2000000)}</b></div><div><span>Credit</span><strong>Bank</strong><b>{money(2000000)}</b></div></div>
        <div className="form-actions"><Badge tone="success">{ap}</Badge><button className="btn btn-primary" onClick={() => create('AP')}>Create Accounting</button></div>
      </Card>
      <Card title="AR Accounting — Customer Invoice" subtitle="AR-2608-301 · Alpha Enterprises">
        <div className="accounting-entry"><div><span>Debit</span><strong>Accounts Receivable</strong><b>{money(750000)}</b></div><div><span>Credit</span><strong>Service Revenue</strong><b>{money(750000)}</b></div></div>
        <div className="accounting-entry payment"><div><span>Debit</span><strong>Bank</strong><b>{money(750000)}</b></div><div><span>Credit</span><strong>Accounts Receivable</strong><b>{money(750000)}</b></div></div>
        <div className="form-actions"><Badge tone={ar === 'Transferred' ? 'success' : 'warning'}>{ar}</Badge><button className="btn btn-primary" onClick={() => create('AR')}>Create Accounting</button></div>
      </Card>
    </div>
    <Card title="Accounting Event Monitor" subtitle="AUG-26 processing status">
      <div className="event-list"><div><strong>AP Invoice Validation</strong><span>INV-ABC-8241</span><Badge tone="success">Accounted</Badge></div><div><strong>AP Payment</strong><span>PAY-2608-221</span><Badge tone="success">Transferred</Badge></div><div><strong>AR Customer Invoice</strong><span>AR-2608-301</span><Badge tone={ar === 'Transferred' ? 'success' : 'warning'}>{ar}</Badge></div></div>
    </Card>
  </div>
}
