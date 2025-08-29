import React from 'react'
import { Link } from 'react-router-dom'

export default function ServiceCard({ item }) {
  return (
    <div className="card">
      <div className="card-icon" aria-hidden>{item.emoji}</div>
      <h3>{item.title}</h3>
      <p>{item.short}</p>
      <div className="card-actions">
        <Link to={`/services/${item.slug}`} className="btn-outline">View Details</Link>
        <Link
          to={`/contact?service=${encodeURIComponent(item.title)}`}
          className="btn"
        >
          Get Quote
        </Link>
      </div>
    </div>
  )
}
