import React, { useEffect, useState } from 'react'
import ServiceCard from '../components/ServiceCard'

const API = 'http://localhost:4000'

export default function Services() {
  const [q, setQ] = useState('')
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function load() {
      try {
        setLoading(true)
        setError('')
        const res = await fetch(`${API}/api/services`)
        if (!res.ok) throw new Error('Failed to load services')
        const data = await res.json()
        setServices(data)
      } catch (e) {
        setError(e.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const filtered = services.filter(s =>
    (s.title + s.short + s.details).toLowerCase().includes(q.toLowerCase())
  )

  return (
    <section className="section services">
      <div className="section-head">
        <h2>All Services</h2>
        <input
          className="search"
          placeholder="Search services (e.g. CCTV, server)"
          value={q}
          onChange={e => setQ(e.target.value)}
        />
      </div>

      {loading && <p>Loading services…</p>}
      {error && <p style={{color:'#ff9c9c'}}>Error: {error}</p>}

      {!loading && !error && (
        <>
          <div className="grid3">
            {filtered.map(s => <ServiceCard key={s.slug} item={s} />)}
          </div>
          {filtered.length === 0 && (
            <p className="empty-note">No services matched your search.</p>
          )}
        </>
      )}
    </section>
  )
}
