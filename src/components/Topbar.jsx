import React from 'react'

export default function Topbar({ pageTitle, onRunP2P, onRunO2C, onReset }) {
  return (
    <header className="topbar">
      <div>
        <h1>{pageTitle}</h1>
        <p>FinCore Technologies Pvt Ltd · FinCore Primary Ledger (PKR) · Period AUG-26</p>
      </div>
      <div className="top-actions">
        <button className="btn btn-secondary" onClick={onRunP2P}>Run P2P demo</button>
        <button className="btn btn-primary" onClick={onRunO2C}>Run O2C demo</button>
        <button className="period-pill">◷&nbsp; AUG-26 &nbsp;&nbsp; PKR</button>
        <button className="btn btn-ghost" onClick={onReset}>Reset demo</button>
        <div className="user-block">
          <div className="user-text">
            <strong>Sohail Ahmed</strong>
            <span>Finance System Administrator</span>
          </div>
          <div className="avatar">SA</div>
        </div>
      </div>
    </header>
  )
}
