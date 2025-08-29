import React, { useEffect, useMemo, useState } from 'react'
import './Admin.css'

const API = 'http://localhost:4000'
const STATUS_OPTIONS = ['NEW', 'IN_PROGRESS', 'CLOSED']

export default function Admin() {
  // ---------- Hooks (top-level, no conditional) ----------
  // Login
  const [keyInput, setKeyInput] = useState('')
  const [authKey, setAuthKey]   = useState(localStorage.getItem('ADMIN_KEY') || '')
  const [show, setShow]         = useState(false)

  // Data
  const [items, setItems]   = useState([])
  const [q, setQ]           = useState('')
  const [status, setStatus] = useState('')   // '' means all
  const [page, setPage]     = useState(1)
  const [limit, setLimit]   = useState(20)
  const [total, setTotal]   = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')

  // ---------- Helpers ----------
  async function pasteFromClipboard() {
    try {
      const text = await navigator.clipboard.readText()
      if (text) setKeyInput(text.trim())
    } catch {
      alert('Clipboard blocked by browser. Paste manually (Ctrl/Cmd + V).')
    }
  }

  function saveKey() {
    const k = keyInput.trim()
    if (!k) return alert('Please enter Admin Key')
    localStorage.setItem('ADMIN_KEY', k)
    setAuthKey(k)
    setKeyInput('')
    fetchData(1, k)
  }

  async function fetchData(pg = page, keyOverride) {
    const key = keyOverride ?? authKey
    if (!key) {
      setError('Admin key required')
      return
    }
    try {
      setLoading(true)
      setError('')
      const params = new URLSearchParams({
        q,
        status,
        page: String(pg),
        limit: String(limit),
      })
      const res = await fetch(`${API}/api/leads?${params}`, {
        headers: { 'x-admin-key': key }
      })
      if (!res.ok) {
        const t = await res.text()
        if (res.status === 401) throw new Error('Unauthorized: wrong Admin Key')
        throw new Error(t || 'Failed to load')
      }
      const data = await res.json()
      setItems(data.items || [])
      setTotal(data.total || 0)
      setPage(data.page || 1)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  async function updateStatus(ticketId, newStatus) {
    const notes = prompt('Notes (optional):', '') ?? ''
    try {
      const res = await fetch(`${API}/api/leads/${ticketId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': authKey
        },
        body: JSON.stringify({ status: newStatus, notes })
      })
      if (!res.ok) {
        const t = await res.text()
        if (res.status === 401) throw new Error('Unauthorized: wrong Admin Key')
        throw new Error(t || 'Failed to update')
      }
      await fetchData()
    } catch (e) {
      alert('Update failed: ' + e.message)
    }
  }

  async function exportCSV() {
    try {
      const res = await fetch(`${API}/api/leads/export/csv`, {
        headers: { 'x-admin-key': authKey }
      })
      if (!res.ok) {
        if (res.status === 401) throw new Error('Unauthorized: wrong Admin Key')
        throw new Error('Export failed')
      }
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'leads.csv'
      a.click()
      URL.revokeObjectURL(url)
    } catch (e) {
      alert(e.message)
    }
  }

  useEffect(() => {
    if (authKey) fetchData(1, authKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authKey])

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(total / limit)),
    [total, limit]
  )

  // ---------- LOGIN VIEW ----------
  if (!authKey) {
    return (
      <section className="section p0">
        <div className="login-wrap">
          <div className="login-glow g1" />
          <div className="login-glow g2" />
          <div className="login-card float-in">
            <div className="login-hero">
              <div className="logo" aria-hidden>⚡</div>
              <div>
                <div className="login-title">Admin Access</div>
                <div className="login-sub">Enter your Admin Key to view and manage leads.</div>
              </div>
            </div>

            <form
              className="login-form"
              onSubmit={(e) => { e.preventDefault(); saveKey() }}
            >
              <label className="login-label">Admin Key</label>
              <div className="key-row">
                <input
                  className="key-input"
                  type={show ? 'text' : 'password'}
                  placeholder="•••••••••••••••"
                  value={keyInput}
                  onChange={e => setKeyInput(e.target.value)}
                  autoFocus
                />
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => setShow(s => !s)}
                  aria-label={show ? 'Hide key' : 'Show key'}
                  title={show ? 'Hide' : 'Show'}
                >
                  {show ? '🙈' : '👁️'}
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={pasteFromClipboard}
                  aria-label="Paste from clipboard"
                  title="Paste from clipboard"
                >
                  📋
                </button>
              </div>

              <button type="submit" className="btn-grad big">Continue</button>
              <div className="login-hint">Tip: You can change the key anytime from the dashboard.</div>
            </form>
          </div>
        </div>
      </section>
    )
  }

  // ---------- AUTHENTICATED VIEW ----------
  return (
    <section className="section">
      <div className="admin-wrap">

        <div className="admin-card float-in">
          {/* Head */}
          <div className="admin-head">
            <div className="admin-title">Leads (Admin)</div>
            <div className="admin-sub">Search, filter by status, update tickets, and export CSV.</div>
          </div>

          {/* Controls */}
          <div className="admin-controls">
            {/* search */}
            <div className="search-wrap">
              <span className="i i-search">🔎</span>
              <input
                className="search-inp"
                placeholder="Search name / phone / service / city"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && fetchData(1)}
              />
            </div>

            {/* status chips */}
            <div className="chip-row" role="tablist" aria-label="Status filter">
              <button
                className={`chip ${status === '' ? 'active' : ''}`}
                onClick={() => { setStatus(''); fetchData(1) }}
                role="tab"
                aria-selected={status === ''}
              >
                All
              </button>
              {STATUS_OPTIONS.map(s => (
                <button
                  key={s}
                  className={`chip ${status === s ? 'active' : ''}`}
                  onClick={() => { setStatus(s); fetchData(1) }}
                  role="tab"
                  aria-selected={status === s}
                >
                  {s.replace('_', ' ')}
                </button>
              ))}
            </div>

            {/* right */}
            <div className="right-controls">
              <select
                className="select"
                value={limit}
                onChange={e => { setLimit(Number(e.target.value)); fetchData(1) }}
                title="Rows per page"
              >
                {[10, 20, 50, 100].map(n => <option key={n} value={n}>{n}/page</option>)}
              </select>

              <button className="btn-outline" onClick={() => fetchData(1)}>Apply</button>
              <button className="btn-grad" onClick={exportCSV}>Export CSV</button>
              <button
                className="btn-ghost"
                onClick={() => {
                  localStorage.removeItem('ADMIN_KEY')
                  setAuthKey('')
                  setItems([])
                  setQ('')
                  setStatus('')
                  setPage(1)
                  setTotal(0)
                }}
              >
                Change Key
              </button>
            </div>
          </div>

          {/* Error banner */}
          {error && (
            <div className="banner pop-in" role="alert">
              <span className="b-icon">⚠️</span>
              <span>{error}</span>
            </div>
          )}

          {/* Table */}
          <div className="table-wrap">
            <table className="t">
              <thead>
                <tr>
                  <th>Time</th>
                  <th>Ticket</th>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Email</th>
                  <th>City</th>
                  <th>Service</th>
                  <th>Message</th>
                  <th>Status</th>
                  <th>Update</th>
                </tr>
              </thead>

             


              <tbody>
  {loading && items.length === 0 && (
    Array.from({ length: 6 }).map((_, i) => (
      <tr key={`sk-${i}`} className="skeleton row-in">
        {Array.from({ length: 10 }).map((__, c) => (
          <td key={c}><div className="sk-bar" /></td>
        ))}
      </tr>
    ))
  )}

  {!loading && items.length === 0 && (
    <tr>
      <td colSpan={10}>
        <div className="empty">
          <div className="e-icon">🗂️</div>
          <div className="e-title">No leads found</div>
          <div className="e-sub">Try changing filters.</div>
        </div>
      </td>
    </tr>
  )}

  {items.map(row => {
    const S = String(row.Status || 'NEW')
    const sLower = S.toLowerCase() // new | in_progress | closed
    return (
      <tr key={row.TicketId} className="row-in">
        <td className="t-time">
          <span className="time">{new Date(row.Timestamp).toLocaleString()}</span>
        </td>

        <td className="t-ticket">
          <span className="mono ticket">{row.TicketId}</span>
          <button
            className="copy-btn"
            title="Copy ticket"
            onClick={() => navigator.clipboard.writeText(row.TicketId)}
          >
            ⧉
          </button>
        </td>

        <td className="t-name">
          <div className="name">{row.Name || '-'}</div>
          {row.City && <div className="sub">{row.City}</div>}
        </td>

        <td className="t-phone">
          {row.Phone
            ? <a href={`tel:${row.Phone}`} className="linkish">{row.Phone}</a>
            : <span className="muted">—</span>}
        </td>

        <td className="t-email">
          {row.Email
            ? <a href={`mailto:${row.Email}`} className="linkish">{row.Email}</a>
            : <span className="muted">—</span>}
        </td>

        <td className="t-city">
          {row.City || <span className="muted">—</span>}
        </td>

        <td className="t-service">
          <span className="svc">{row.Service}</span>
        </td>

        <td className="w-message clamp-3" title={row.Message}>
          {row.Message}
        </td>

        <td className="t-status">
          <span className={`pill v2 ${sLower}`}>
            <span className="dot" />
            <span className="pill-text">
              {S === 'NEW' && 'New'}
              {S === 'IN_PROGRESS' && 'In Progress'}
              {S === 'CLOSED' && 'Closed'}
            </span>
          </span>
        </td>

        <td className="t-actions">
          <div className="chip-actions">
            <button
              className={`chip-mini st-new ${S==='NEW'?'on':''}`}
              onClick={() => updateStatus(row.TicketId, 'NEW')}
              title="Mark New"
            >
              🟢 New
            </button>
            <button
              className={`chip-mini st-progress ${S==='IN_PROGRESS'?'on':''}`}
              onClick={() => updateStatus(row.TicketId, 'IN_PROGRESS')}
              title="Mark In Progress"
            >
              🔧 In Progress
            </button>
            <button
              className={`chip-mini st-closed ${S==='CLOSED'?'on':''}`}
              onClick={() => updateStatus(row.TicketId, 'CLOSED')}
              title="Mark Closed"
            >
              ✅ Closed
            </button>
          </div>
        </td>
      </tr>
    )
  })}
</tbody>

            </table>
          </div>

          {/* Pager */}
          <div className="pager">
            <button
              className="pg-btn"
              disabled={page <= 1}
              onClick={() => fetchData(page - 1)}
            >
              ◀ Prev
            </button>

            <div className="pg-info">
              Page <strong>{page}</strong> of <strong>{totalPages}</strong> · Total <strong>{total}</strong>
            </div>

            <button
              className="pg-btn"
              disabled={page >= totalPages}
              onClick={() => fetchData(page + 1)}
            >
              Next ▶
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
