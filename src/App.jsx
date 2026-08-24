import React, { useEffect, useMemo, useState } from 'react'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import { Toast } from './components/Common'
import { initialJournals, navItems } from './data'
import Dashboard from './pages/Dashboard'
import GeneralLedger from './pages/GeneralLedger'
import AccountsPayable from './pages/AccountsPayable'
import AccountsReceivable from './pages/AccountsReceivable'
import SLA from './pages/SLA'
import P2P from './pages/P2P'
import O2C from './pages/O2C'
import FinancialReports from './pages/FinancialReports'

export default function App() {
  const [page, setPage] = useState('dashboard')
  const [journals, setJournals] = useState(initialJournals)
  const [toast, setToast] = useState(null)

  const pageTitle = useMemo(() => navItems.find(n => n.id === page)?.label || 'Finance Dashboard', [page])
  const notify = (title, message, tone = 'success') => setToast({ title, message, tone })

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 3200)
    return () => clearTimeout(t)
  }, [toast])

  const reset = () => {
    setJournals(initialJournals)
    setPage('dashboard')
    notify('Demo reset', 'The simulator was restored to the initial AUG-26 data set.')
  }

  const pageProps = { notify, setPage }
  let content
  if (page === 'dashboard') content = <Dashboard {...pageProps} />
  if (page === 'gl') content = <GeneralLedger journals={journals} setJournals={setJournals} notify={notify} />
  if (page === 'ap') content = <AccountsPayable {...pageProps} />
  if (page === 'ar') content = <AccountsReceivable {...pageProps} />
  if (page === 'sla') content = <SLA {...pageProps} />
  if (page === 'p2p') content = <P2P {...pageProps} />
  if (page === 'o2c') content = <O2C {...pageProps} />
  if (page === 'reports') content = <FinancialReports notify={notify} />

  return (
    <div className="app-shell">
      <Sidebar page={page} setPage={setPage} />
      <div className="main-shell">
        <Topbar
          pageTitle={page === 'dashboard' ? 'Finance Dashboard' : pageTitle}
          onRunP2P={() => setPage('p2p')}
          onRunO2C={() => setPage('o2c')}
          onReset={reset}
        />
        <main className="content">{content}</main>
        <footer className="footer">
          <span>FinCore Technologies Pvt Ltd · Demonstration data only · Oracle EBS Finance workflow simulator</span>
          <span>Built by <strong>Sohail Ahmed</strong> · <a href="https://www.linkedin.com/in/sohail-ahmed-b40b66215/" target="_blank" rel="noreferrer">LinkedIn</a></span>
        </footer>
      </div>
      <Toast toast={toast} />
    </div>
  )
}
