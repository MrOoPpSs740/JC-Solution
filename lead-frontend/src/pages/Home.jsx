import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import services from '../data/services'
import ServiceCard from '../components/ServiceCard'
import './Home.css'
import Img1 from "../assets/1.png"
import Img2 from "../assets/2.png"
import Img3 from "../assets/3.png"

export default function Home() {
  // reveal-on-scroll (lightweight)
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in')
          io.unobserve(e.target)
        }
      })
    }, { threshold: 0.15 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      {/* HERO */}
      <section className="hero pro-hero">
        <img
          className="hero-bg"
          src={Img1}
          alt="Server racks and network infrastructure"
        />
        <div className="hero-overlay"></div>

        <div className="hero-inner reveal in">
          <h1 className="hero-title">
            Reliable <span className="grad">CCTV</span> & <span className="grad">IT Services</span>
          </h1>
          <p className="hero-sub">
            End-to-end setup: site survey → hardware → installation → testing → handover → AMC.
          </p>
          <div className="hero-actions">
            <Link to="/services" className="btn">Explore Services</Link>
            <Link to="/contact" className="btn-outline">Request a Quote</Link>
          </div>

          <ul className="badges">
            <li>✅ Certified Technicians</li>
            <li>⚙️ Genuine Hardware</li>
            <li>🕒 24×7 Support Plans</li>
          </ul>

          {/* trust strip */}
          <div className="brand-strip">
            {['Hikvision','CP Plus','Ubiquiti','MikroTik','Fortinet','Dell','HP','Synology'].map((b,i)=>(
              <span key={i} className="brand">{b}</span>
            ))}
          </div>
        </div>
      </section>

      {/* 3 QUICK FEATURE CARDS */}
      <section className="section reveal">
        <div className="quick-grid">
          {[
            {
              icon:'📹',
              title:'CCTV & Access Control',
              text:'Clean placement, secure DVR/NVR, remote viewing, attendance & door control.',
              img: Img1
            },
            {
              icon:'🖥️',
              title:'Servers & Backup',
              text:'AD/DNS, file shares, virtualization, RAID & backup, DR planning.',
              img: Img3
            },
            {
              icon:'📡',
              title:'Networking & Wi-Fi',
              text:'Structured cabling, L2/L3 switching, VLANs, dual-WAN, captive portal Wi-Fi.',
              img: Img2
            },
          ].map((c,i)=>(
            <div className="quick-card" key={i}>
              <img src={c.img} alt={c.title} />
              <div className="quick-card-body">
                <div className="quick-icon" aria-hidden>{c.icon}</div>
                <h3>{c.title}</h3>
                <p className="muted">{c.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* POPULAR SERVICES */}
      <section className="section reveal">
        <div className="section-head">
          <h2>Popular Services</h2>
          <Link to="/services" className="link">See all</Link>
        </div>
        <div className="grid3 pop-grid">
          {services.slice(0, 6).map((s, idx) => (
            <div className="pop-card" style={{ animationDelay: `${idx * 60}ms` }} key={s.slug}>
              <ServiceCard item={s} />
            </div>
          ))}
        </div>
      </section>

      {/* STATS + AUDIT CTA */}
      <section className="section reveal">
        <div className="audit-wrap">
          <div className="stats">
            <div className="stat"><div className="stat-num">250+</div><div className="stat-label">Sites Deployed</div></div>
            <div className="stat"><div className="stat-num">99.9%</div><div className="stat-label">Uptime Targets</div></div>
            <div className="stat"><div className="stat-num">24×7</div><div className="stat-label">Monitoring</div></div>
            <div className="stat"><div className="stat-num">12+</div><div className="stat-label">Years Exp.</div></div>
          </div>

          <div className="cta-card">
            <div>
              <h3>Need a quick audit of your IT room or CCTV health?</h3>
              <p className="muted">We do on-site inspections and give you a prioritized fix plan within 24 hours.</p>
            </div>
            <Link to="/contact" className="btn">Book a Visit</Link>
          </div>
        </div>
      </section>
    </>
  )
}
