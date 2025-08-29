import React, { useEffect, useMemo, useRef, useState, useCallback } from 'react'
import './FloatingSupport.css'

export default function FloatingSupport({
  whatsapp = '917408887183',
  brand = 'JC Solution',
  greeting = 'Hi! Need help with CCTV, servers, or networking? 👋',
  autoOpen = true,
  autoOpenDelay = 1800,
  theme = 'dark'
}) {
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState('chat')
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([
    { id: 'greet', role: 'bot', text: greeting, ts: Date.now() }
  ])

  // ===== Auto open once per session (until user cancels auto-open) =====
  useEffect(() => {
    if (!autoOpen) return
    const DISMISS_KEY = 'fs_auto_disabled' // 🔑 only prevents auto-open
    if (sessionStorage.getItem(DISMISS_KEY) === '1') return
    const t = setTimeout(() => setOpen(true), Math.max(0, autoOpenDelay))
    return () => clearTimeout(t)
  }, [autoOpen, autoOpenDelay])

  const dismiss = useCallback(() => {
    setOpen(false)
    try { sessionStorage.setItem('fs_auto_disabled', '1') } catch {}
  }, [])

  // Close on Escape
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') dismiss() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [dismiss])

  // Optional: click outside (overlay) to close
  const panelRef = useRef(null)
  useEffect(() => {
    function onDocClick(e) {
      if (!open) return
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        if (e.target.classList?.contains('fs-overlay')) dismiss()
      }
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [open, dismiss])

  // simple replies
  const reply = useMemo(() => (t) => {
    const s = t.toLowerCase()
    if (s.includes('price') || s.includes('cost') || s.includes('charges')) {
      return 'Pricing depends on scope (camera count, storage, cabling, etc.). Share your requirement or phone number—our team will call you shortly.'
    }
    if (s.includes('cctv')) return 'For CCTV: site survey, placement, NVR/DVR config, remote access & AMC. How many cameras do you need?'
    if (s.includes('server') || s.includes('backup') || s.includes('ad')) return 'We deploy Windows/Linux servers, AD/DNS, file shares, RAID & backup, virtualization. What’s your current setup?'
    if (s.includes('wifi') || s.includes('network')) return 'We do cabling, VLANs, dual-WAN, controller Wi-Fi & captive portal. Do you need guest Wi-Fi or heat-map?'
    if (s.includes('contact') || s.includes('call') || s.includes('phone')) return 'Please share your phone number and city. We’ll call you within Mon–Sat, 10am–7pm.'
    return 'Thanks! You can share your requirement here, or tap WhatsApp for quick chat. We’ll get back ASAP.'
  }, [])

  function safeId() {
    return (window.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2))
  }

  function sendMessage(e) {
    e?.preventDefault?.()
    const text = input.trim()
    if (!text) return
    setMessages(m => [...m, { id: safeId(), role: 'user', text, ts: Date.now() }])
    setInput('')
    setTimeout(() => {
      setMessages(m => [...m, { id: safeId(), role: 'bot', text: reply(text), ts: Date.now() }])
    }, 450)
  }

  const waHref = useMemo(() => {
    const text = encodeURIComponent(`Hi ${brand}, I need assistance with my requirement.`)
    return `https://wa.me/${whatsapp}?text=${text}`
  }, [whatsapp, brand])

  return (
    <div className={`fs-wrap ${theme} ${open ? 'open' : ''}`} aria-live="polite">
      {/* Overlay */}
      <div className={`fs-overlay ${open ? 'show' : ''}`} onClick={dismiss} />

      {/* Toggle button (💬) — manual open always allowed */}
      <button
        className="fs-mainbtn"
        aria-label={open ? 'Close support' : 'Open support'}
        aria-expanded={open}
        onClick={() => setOpen(o => !o)}
      >
        {open ? '✖' : '💬'}
      </button>

      {/* Panel */}
      <div ref={panelRef} className="fs-panel" role="dialog" aria-modal="false">
        <header className="fs-head">
          <div className="fs-brand">
            <div className="fs-logo" aria-hidden>⚡</div>
            <div className="fs-titles">
              <div className="fs-title">{brand}</div>
              <div className="fs-sub">Support</div>
            </div>
          </div>

          <div className="fs-head-actions">
            <nav className="fs-tabs" role="tablist">
              <button
                role="tab"
                aria-selected={tab==='chat'}
                className={`fs-tab ${tab==='chat'?'active':''}`}
                onClick={() => setTab('chat')}
              >Chat</button>
              <a role="tab" className="fs-tab" href={waHref} target="_blank" rel="noreferrer">WhatsApp</a>
            </nav>
            {/* (optional) extra cancel button:
            <button className="fs-cancel" onClick={dismiss} aria-label="Close">Cancel</button>
            */}
          </div>
        </header>

        <div className="fs-body">
          <ul className="fs-msgs">
            {messages.map(m => (
              <li key={m.id} className={`msg ${m.role}`}>
                <div className="bubble">{m.text}</div>
              </li>
            ))}
          </ul>
        </div>

        <form className="fs-inputrow" onSubmit={sendMessage}>
          <input
            className="fs-input"
            placeholder="Type your message…"
            value={input}
            onChange={e => setInput(e.target.value)}
          />
          <button className="fs-send" type="submit" aria-label="Send">➤</button>
        </form>
      </div>
    </div>
  )
}
