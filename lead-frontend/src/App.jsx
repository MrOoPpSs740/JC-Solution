import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Services from './pages/Services'
import ServiceDetail from './pages/ServiceDetail'
import Contact from './pages/Contact'
import About from './pages/About'
import Admin from './pages/Admin'
import FloatingSupport from './components/FloatingSupport'

export default function App(){
return (
<div className="app">
<Navbar />
<main className="container">
<Routes>
<Route path="/" element={<Home />} />
<Route path="/services" element={<Services />} />
<Route path="/services/:slug" element={<ServiceDetail />} />
<Route path="/contact" element={<Contact />} />
<Route path="/about" element={<About />} />
<Route path="/admin" element={<Admin />} />
</Routes>
<FloatingSupport
        whatsapp="919999999999"  // apna number
        brand="JC Solution"
        greeting="Hi! Need help with CCTV, servers, or networking? 👋"
        autoOpenMs={2500}
        theme="dark"
      />
</main>
<Footer />
<a className="whatsapp" href="https://wa.me/919999999999" target="_blank" rel="noreferrer" aria-label="WhatsApp Chat">💬</a>
</div>
)
}