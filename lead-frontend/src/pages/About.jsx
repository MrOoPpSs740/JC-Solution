import React, { useEffect } from 'react'
 import Img1 from '../assets/1.png'
 import Img2 from '../assets/2.png'
 import Img3 from '../assets/3.png'
 import Img4 from '../assets/4.png'
 

export default function About() {
  // simple reveal-on-scroll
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
    <section className="section about">
      {/* HERO */}
      <div className="about-hero">
        <img
          src={Img4}
          alt="Server racks and network infrastructure"
          className="about-hero-bg"
        />
        <div className="about-hero-overlay"></div>
        <div className="about-hero-content">
          <h1 className="about-title">
            JC Solution
            <span className="about-gradient"> • Secure. Reliable. Documented.</span>
          </h1>
          <p className="about-sub">
            End-to-end deployment & AMC for CCTV, Servers, Networking, Wi-Fi, Access Control and Backup.
          </p>
          <div className="about-badges">
            <span className="chip">Licensed & Verified</span>
            <span className="chip">SLA-backed Support</span>
            <span className="chip">Multi-vendor Expertise</span>
          </div>
        </div>
      </div>

      {/* QUICK FEATURES */}
      <div className="features reveal">
        {[
          { icon: '🛡️', title: 'Security-first', text: 'Hardened configs, RBAC, VLANs, and audit logs.' },
          { icon: '⚙️', title: 'Clean Execution', text: 'Neat racks, labeled cabling, and handover docs.' },
          { icon: '📈', title: 'Scalable Design', text: 'From small sites to campus networks.' },
          { icon: '⏱️', title: 'Fast Response', text: 'SLA-based remote + onsite support.' },
        ].map((f,i)=>(
          <div className="feature-card" key={i}>
            <div className="feature-icon" aria-hidden>{f.icon}</div>
            <div>
              <h3>{f.title}</h3>
              <p className="muted">{f.text}</p>
            </div>
          </div>
        ))}
      </div>

      {/* IMAGE MOSAIC */}
      <div className="gallery reveal">
        <img src={Img1} alt="CCTV install" />
        <img src= {Img2} alt="Patch panel & cabling" />
        <img src= {Img3} alt="Switching & VLANs" />
        <img src= {Img1} alt="Server hardware" />
      </div>

      {/* CHECKLIST + STATS */}
      <div className="grid2 reveal">
        <div>
          <h2>Why customers choose us</h2>
          <ul className="checklist large">
            <li>✅ Site survey & BOQ preparation</li>
            <li>✅ Genuine hardware with warranty</li>
            <li>✅ Clean cabling & labeling standards</li>
            <li>✅ Handover docs & staff training</li>
            <li>✅ Priority SLA for enterprise clients</li>
          </ul>
        </div>
        <div className="stats">
          <div className="stat">
            <div className="stat-num">250+ </div>
            <div className="stat-label">Sites Deployed</div>
          </div>
          <div className="stat">
            <div className="stat-num">99.9%</div>
            <div className="stat-label">Uptime Targets</div>
          </div>
          <div className="stat">
            <div className="stat-num">24×7</div>
            <div className="stat-label">Monitoring</div>
          </div>
          <div className="stat">
            <div className="stat-num">12+ </div>
            <div className="stat-label">Years Experience</div>
          </div>
        </div>
      </div>

      {/* TIMELINE */}
      <div className="timeline reveal">
        <h2>How we work</h2>
        <ol>
          <li>
            <span className="step">1</span>
            <div>
              <h4>Discovery & Survey</h4>
              <p className="muted">Understand scope, visit site, map risks and dependencies.</p>
            </div>
          </li>
          <li>
            <span className="step">2</span>
            <div>
              <h4>Design & BOQ</h4>
              <p className="muted">Network diagrams, camera placement, storage & power sizing.</p>
            </div>
          </li>
          <li>
            <span className="step">3</span>
            <div>
              <h4>Deployment</h4>
              <p className="muted">Neat racks, labeled cabling, secure configs & documentation.</p>
            </div>
          </li>
          <li>
            <span className="step">4</span>
            <div>
              <h4>Handover & AMC</h4>
              <p className="muted">Training, SOPs, health checks, and SLA-based support.</p>
            </div>
          </li>
        </ol>
      </div>

      {/* BRANDS STRIP */}
      <div className="brands reveal" aria-label="Trusted brands">
        {['Hikvision','CP Plus','Ubiquiti','MikroTik','Fortinet','Dell','HP','Synology'].map((b,i)=>(
          <span key={i} className="brand">{b}</span>
        ))}
      </div>

      {/* CTA */}
      <div className="cta-card reveal">
        <div>
          <h2>Let’s plan your infra the right way</h2>
          <p className="muted">Get a clean, secure and documented setup that scales with your business.</p>
        </div>
        <a className="btn" href="/contact">Get a Quote</a>
      </div>
    </section>
  )
}
