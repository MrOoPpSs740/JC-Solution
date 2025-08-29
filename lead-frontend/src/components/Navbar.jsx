import React, { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import './Navbar.css'

export default function Navbar(){
  const [open, setOpen] = useState(false)
  const [elevate, setElevate] = useState(false)

  useEffect(() => {
    const onScroll = () => setElevate(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // close drawer when route changes via back/forward
  useEffect(() => {
    const closeOnPop = () => setOpen(false)
    window.addEventListener('popstate', closeOnPop)
    return () => window.removeEventListener('popstate', closeOnPop)
  }, [])

  const linkClass = ({ isActive }) =>
    `nav-link ${isActive ? 'active' : ''}`

  return (
    <header className={`navbar pro ${elevate ? 'elevate' : ''}`}>
      <div className="nav-inner">
        {/* Brand */}
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden>⚡</span>
          <span className="brand-text">
            <span className="brand-grad">JC</span> Solution
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="links desktop">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/services" className={linkClass}>Services</NavLink>
          <NavLink to="/about" className={linkClass}>About</NavLink>
          <NavLink to="/contact" className="btn small">Get Quote</NavLink>
        </nav>

        {/* Mobile toggler */}
        <button
          className="hamburger"
          aria-label="Toggle Menu"
          aria-expanded={open}
          aria-controls="mobile-drawer"
          onClick={() => setOpen(o => !o)}
        >
          <span className={`bar ${open ? 'x' : ''}`}/>
        </button>
      </div>

      {/* Mobile drawer */}
      <div id="mobile-drawer" className={`drawer ${open ? 'show' : ''}`} role="dialog" aria-modal="true">
        <nav className="drawer-links" onClick={() => setOpen(false)}>
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/services" className={linkClass}>Services</NavLink>
          <NavLink to="/about" className={linkClass}>About</NavLink>
          <Link to="/contact" className="btn block">Get Quote</Link>
        </nav>
      </div>
    </header>
  )
}
