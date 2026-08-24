import React from 'react'
import { navItems } from '../data'

export default function Sidebar({ page, setPage }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">▥</div>
        <div>
          <strong>FinCore</strong>
          <span>Oracle EBS Simulator</span>
        </div>
      </div>

      <nav className="nav-list">
        {navItems.map(item => (
          <button
            key={item.id}
            className={`nav-item ${page === item.id ? 'active' : ''}`}
            onClick={() => setPage(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="ledger-meta">
        <strong>FinCore Primary Ledger (PKR)</strong>
        <span>Period AUG-26</span>
        <span>Currency PKR</span>
        <span>Ledger ID: FC-PRIMARY-01</span>
      </div>
    </aside>
  )
}
