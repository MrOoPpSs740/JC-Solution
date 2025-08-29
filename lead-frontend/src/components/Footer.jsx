import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  // simple reveal on scroll
  useEffect(() => {
    const els = document.querySelectorAll('.f-reveal')
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in')
          io.unobserve(e.target)
        }
      })
    }, { threshold: 0.1 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  const year = new Date().getFullYear()

  return (
    <>
      <footer className="footer pro f-reveal">
        {/* gradient frame */}
        <div className="footer-frame">
          <div className="footer-inner">
            {/* Brand + tagline */}
            <div className="f-col brand-col">
              <div className="f-brand">
                <span className="f-mark" aria-hidden>⚡</span>
                <div>
                  <h4 className="f-title"><span className="f-grad">JC</span> Solution</h4>
                  {/* <p className="f-tag">CCTV • Servers • Networking • Access Control • Wi-Fi • Backup</p> */}
                </div>
              </div>

              <div className="f-badges">
                <span className="f-chip">Licensed</span>
                <span className="f-chip">SLA Support</span>
                <span className="f-chip">Multi-Vendor</span>
              </div>

              <div className="f-social">
                <a href="tel:+919999999999" aria-label="Call">
                  📞
                </a>
                <a href="mailto:support@jcsolution.in" aria-label="Email">
                  ✉️
                </a>
                <a href="https://maps.google.com?q=Lucknow" target="_blank" rel="noreferrer" aria-label="Location">
                  📍
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="f-col">
              <h5>Quick Links</h5>
              <ul className="f-links">
                <li><Link to="/services">Services</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                <li><Link to="/admin">Admin</Link></li>
              </ul>
            </div>

            {/* Popular Services */}
            <div className="f-col">
              <h5>Popular Services</h5>
              <ul className="f-links">
                <li><Link to="/services/cctv-installation">CCTV Installation</Link></li>
                <li><Link to="/services/server-setup">Server Setup</Link></li>
                <li><Link to="/services/networking-wifi">Networking & Wi-Fi</Link></li>
                <li><Link to="/services/biometric-access">Access Control</Link></li>
              </ul>
            </div>

            {/* Contact & Hours */}
            <div className="f-col">
              <h5>Contact</h5>
              <p className="f-muted">Lucknow, India</p>
              <p className="f-muted">support@jcsolution.in</p>
              <p className="f-muted">+91-99999-99999</p>

              <div className="f-hours">
                <span className="f-chip soft">Mon–Sat</span>
                <span className="f-chip soft">10:00–19:00</span>
                <span className="f-chip soft alt">24×7 AMC</span>
              </div>
            </div>
          </div>

          {/* bottom strip */}
          <div className="f-bottom">
            <div className="f-bottom-inner">
              <span>© {year} JC Solution. All rights reserved.</span>
              <span className="f-mini-links">
                <Link to="">Terms</Link>
                <span className="dot">•</span>
                <Link to="">Privacy</Link>
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
   
    </>
  )
}
