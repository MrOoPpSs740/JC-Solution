import React, { useEffect, useState, useCallback } from 'react'
import './Contact.css';

const API = 'http://localhost:4000'

/* ---------- Tiny Toast System (inline) ---------- */
function Toasts({ toasts, remove }) {
  return (
    <div className="toast-wrap" aria-live="polite" aria-atomic="true">
      {toasts.map(t => (
        <div
          key={t.id}
          className={`toast ${t.type}`}
          role="status"
          onAnimationEnd={(e) => {
            // remove after exit
            if (e.animationName === 'toastOut') remove(t.id)
          }}
        >
          <div className="toast-bar" />
          <div className="toast-content">
            <div className="toast-title">
              {t.type === 'success' ? '✅' : t.type === 'error' ? '⚠️' : 'ℹ️'} {t.title}
            </div>
            {t.desc && <div className="toast-desc">{t.desc}</div>}
          </div>
          <button className="toast-x" aria-label="Close" onClick={() => remove(t.id)}>×</button>
        </div>
      ))}
    </div>
  )
}

export default function Contact() {
  // URL preselect
  const [service, setService] = useState('')
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const s = params.get('service')
    if (s) setService(s)
  }, [])

  // services for dropdown
  const [serviceList, setServiceList] = useState([])
  useEffect(() => {
    async function loadServices() {
      try {
        const res = await fetch(`${API}/api/services`)
        if (!res.ok) throw new Error('Failed to load services')
        const data = await res.json()
        setServiceList(data)
      } catch {
        setServiceList([
          { title: 'CCTV Installation & AMC' },
          { title: 'Server Setup (Windows/Linux)' },
          { title: 'Networking & Wi-Fi' },
          { title: 'Biometric & Access Control' },
          { title: 'IT AMC & Helpdesk' },
          { title: 'Data Backup & Security' }
        ])
      }
    }
    loadServices()
  }, [])

  // form
  const [form, setForm] = useState({
    name: '', phone: '', email: '', city: '', message: '', service: ''
  })
  useEffect(() => setForm(prev => ({ ...prev, service })), [service])

  // toasts
  const [toasts, setToasts] = useState([])
  const pushToast = useCallback((t) => {
    const id = Math.random().toString(36).slice(2)
    const ttl = t.ttl ?? 4200
    setToasts(cur => [...cur, { id, ...t }])
    // auto-remove
    setTimeout(() => {
      setToasts(cur => cur.map(x => x.id === id ? { ...x, closing: true } : x))
      // let exit animation finish before removal
      setTimeout(() => setToasts(cur => cur.filter(x => x.id !== id)), 350)
    }, ttl)
  }, [])
  const removeToast = useCallback((id) => {
    setToasts(cur => cur.filter(t => t.id !== id))
  }, [])

  async function submit(e) {
    e.preventDefault()
    try {
      const res = await fetch(`${API}/api/lead`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error || 'Failed to submit')

      pushToast({
        type: 'success',
        title: 'Request submitted',
        desc: `Ticket: ${data.ticketId}`
      })

      setForm({ name: '', phone: '', email: '', city: '', message: '', service: '' })
      setService('')
    } catch (err) {
      pushToast({
        type: 'error',
        title: 'Submission failed',
        desc: err.message || 'Please try again'
      })
    }
  }

  return (
    <>
      {/* Toasts fixed at top-right */}
      <Toasts toasts={toasts} remove={removeToast} />

      <section className="section">
        <h2>Request a Quote</h2>
        <p className="muted">We typically respond within a few hours on working days.</p>

        <form className="form" onSubmit={submit}>
          <div className="grid2">
            <div className="field">
              <label>Name</label>
              <input required value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}/>
            </div>

            <div className="field">
              <label>Phone</label>
              <input required inputMode="tel" value={form.phone}
                onChange={e => setForm({ ...form, phone: e.target.value })}/>
            </div>

            <div className="field">
              <label>Email</label>
              <input type="email" value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}/>
            </div>

            <div className="field">
              <label>City</label>
              <input value={form.city}
                onChange={e => setForm({ ...form, city: e.target.value })}/>
            </div>

            {/* Service dropdown */}
            <div className="field">
              <label>Service</label>
              <select
                required
                value={form.service}
                onChange={e => setForm({ ...form, service: e.target.value })}
              >
                <option value="">Select a service</option>
                {serviceList.map((s, idx) => (
                  <option key={idx} value={s.title}>{s.title}</option>
                ))}
              </select>
            </div>

            <div className="field" style={{ gridColumn: '1 / -1' }}>
              <label>Message</label>
              <textarea rows="4" value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}></textarea>
            </div>
          </div>
          <button className="btn" type="submit">Submit</button>
        </form>

        <div className="gap"></div>
<h3>Our Office</h3>
<div className="office-box">
  <div className="office-icon">📍</div>
  <div className="office-text">
    <strong>JC Solution HQ</strong>
    <span>Lucknow, Uttar Pradesh</span>
    <span>Mon–Sat · 10am–7pm</span>
  </div>
</div>
      </section>
    </>
  )
}
