import React from 'react'

export const money = n => `PKR ${Number(n).toLocaleString('en-PK')}`

export function Badge({ children, tone = 'neutral' }) {
  return <span className={`badge badge-${tone}`}>{children}</span>
}

export function Card({ title, subtitle, actions, children, className = '' }) {
  return (
    <section className={`panel ${className}`}>
      {(title || actions) && (
        <div className="panel-head">
          <div>
            {title && <h3>{title}</h3>}
            {subtitle && <p>{subtitle}</p>}
          </div>
          {actions && <div className="panel-actions">{actions}</div>}
        </div>
      )}
      <div className="panel-body">{children}</div>
    </section>
  )
}

export function StatCard({ label, value, note, accent = 'blue', icon = '↗' }) {
  return (
    <div className={`stat-card accent-${accent}`}>
      <div>
        <span className="stat-label">{label}</span>
        <strong className="stat-value">{value}</strong>
        <span className="stat-note">{note}</span>
      </div>
      <span className="stat-icon">{icon}</span>
    </div>
  )
}

export function Table({ columns, rows, keyField = 'id' }) {
  return (
    <div className="table-wrap">
      <table>
        <thead><tr>{columns.map(c => <th key={c.key}>{c.label}</th>)}</tr></thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row[keyField] ?? i}>
              {columns.map(c => <td key={c.key}>{c.render ? c.render(row) : row[c.key]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function Flow({ steps, current, onStep }) {
  return (
    <div className="flow">
      {steps.map((step, i) => (
        <React.Fragment key={step[0]}>
          <button className={`flow-step ${i < current ? 'done' : ''} ${i === current ? 'current' : ''}`} onClick={() => onStep?.(i)}>
            <span className="flow-index">{i < current ? '✓' : i + 1}</span>
            <span><strong>{step[0]}</strong><small>{step[1]}</small></span>
          </button>
          {i !== steps.length - 1 && <span className={`flow-arrow ${i < current ? 'done' : ''}`}>→</span>}
        </React.Fragment>
      ))}
    </div>
  )
}

export function Toast({ toast }) {
  if (!toast) return null
  return <div className={`toast ${toast.tone || 'success'}`}><strong>{toast.title}</strong><span>{toast.message}</span></div>
}

export function MiniBars({ data }) {
  const max = Math.max(...data.flatMap(d => [d.revenue, d.expense]))
  return (
    <div className="bar-chart">
      <div className="chart-grid"><span>16M</span><span>12M</span><span>8M</span><span>4M</span><span>0M</span></div>
      <div className="bars-area">
        {data.map(d => (
          <div className="bar-group" key={d.month}>
            <div className="bars">
              <div className="bar revenue" style={{ height: `${(d.revenue / max) * 100}%` }} title={`Revenue ${d.revenue}M`} />
              <div className="bar expense" style={{ height: `${(d.expense / max) * 100}%` }} title={`Expense ${d.expense}M`} />
            </div>
            <span>{d.month}</span>
          </div>
        ))}
      </div>
      <div className="chart-legend"><span><i className="legend-revenue"/>Revenue</span><span><i className="legend-expense"/>Expenses</span></div>
    </div>
  )
}

export function LineChart({ data }) {
  const w = 800, h = 170, pad = 18
  const min = Math.min(...data) - 1
  const max = Math.max(...data) + 1
  const points = data.map((v, i) => {
    const x = pad + (i * (w - pad * 2)) / (data.length - 1)
    const y = h - pad - ((v - min) * (h - pad * 2)) / (max - min)
    return `${x},${y}`
  }).join(' ')
  return (
    <div className="line-chart">
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" role="img" aria-label="Cash balance trend">
        {[35, 70, 105, 140].map(y => <line key={y} x1="0" x2={w} y1={y} y2={y} className="grid-line" />)}
        <polyline points={points} className="line-path" />
        {points.split(' ').map((p, i) => { const [cx, cy] = p.split(','); return <circle key={i} cx={cx} cy={cy} r="3" className="line-dot" /> })}
      </svg>
      <div className="line-labels">{['Mar','Apr','May','Jun','Jul','Aug'].map(m => <span key={m}>{m}</span>)}</div>
    </div>
  )
}
