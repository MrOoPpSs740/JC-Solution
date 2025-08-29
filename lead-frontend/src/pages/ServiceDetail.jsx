import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

const API = 'http://localhost:4000'

export default function ServiceDetail() {
  const { slug } = useParams()
  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function load() {
      try {
        setLoading(true)
        setError('')
        const res = await fetch(`${API}/api/services/${slug}`)
        if (res.status === 404) { setItem(null); setLoading(false); return }
        if (!res.ok) throw new Error('Failed to load service')
        const data = await res.json()
        setItem(data)
      } catch (e) {
        setError(e.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [slug])

  if (loading) return <section className="section"><p>Loading…</p></section>
  if (error)   return <section className="section"><p style={{color:'#ff9c9c'}}>Error: {error}</p></section>
  if (!item)   return (
    <section className="section">
      <h2>Service not found</h2>
      <p>The service you are looking for doesn’t exist.</p>
      <Link to="/services" className="btn">Back to Services</Link>
    </section>
  )

  return (
    <section className="section detail-wrap">
      <div className="detail">
        <div className="detail-icon">{item.emoji}</div>
        <div>
          <h2>{item.title}</h2>
          <p className="muted">{item.short}</p>
        </div>
      </div>

      <ul className="checklist">
        {item.points?.map((p,i)=>(<li key={i}>✅ {p}</li>))}
      </ul>

      <p>{item.details}</p>
      <div className="gap"></div>

      <Link
        to={`/contact?service=${encodeURIComponent(item.title)}`}
        className="btn"
      >
        Get a Quote
      </Link>
      <Link to="/services" className="btn-outline" style={{marginLeft:12}}>
        More Services
      </Link>
    </section>
  )
}
