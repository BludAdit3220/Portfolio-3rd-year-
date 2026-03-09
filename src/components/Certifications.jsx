import React, { useState, useEffect, useRef } from 'react'

const CERTS = [
  {
    name:'Ethical Hacking', issuer:'NPTEL', date:'Aug 2025 – Nov 2025', color:'#ff3e6c', delay:100,
    iconPath:'M16 4 L28 10 L28 20 Q28 28 16 30 Q4 28 4 20 L4 10 Z M12 18 L15 21 L20 14',
  },
  {
    name:'Real World ML & AI — Scratch to Impact', issuer:'Fifth Force', date:'Jun 2025 – Jul 2025', color:'#00ffe7', delay:220,
    iconPath:'M6 10 L26 10 L26 24 Q26 26 24 26 L8 26 Q6 26 6 24 Z M11 18 L14 21 L21 13',
  },
  {
    name:'Mastering in C: Basic to Beyond', issuer:'CSE Pathshala', date:'Feb 2024 – Mar 2024', color:'#0090ff', delay:340,
    iconPath:'M20 12 Q24 16 20 20 M16 9 L8 16 L16 23',
  },
]

function CertCard({ name, issuer, date, color, delay, iconPath }) {
  const [visible,  setVisible]  = useState(false)
  const [hovered,  setHovered]  = useState(false)
  const ref = useRef()

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setTimeout(() => setVisible(true), delay); obs.disconnect() }
    }, { threshold: 0.2 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [delay])

  return (
    <div ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display:'flex', gap:'1.3rem', alignItems:'flex-start',
        background: hovered ? 'rgba(0,255,231,0.05)' : 'rgba(0,255,231,0.02)',
        border:`1px solid ${hovered ? color+'50' : 'rgba(0,255,231,0.1)'}`,
        padding:'1.6rem',
        transform: visible ? 'translateY(0)' : 'translateY(28px)',
        opacity: visible ? 1 : 0,
        transition:'all 0.6s cubic-bezier(0.16,1,0.3,1)',
        boxShadow: hovered ? `0 0 30px ${color}10` : 'none',
      }}
    >
      <div style={{ width:46, height:46, flexShrink:0, background:color+'10', border:`1px solid ${color}30`,
        display:'flex', alignItems:'center', justifyContent:'center', transition:'background 0.3s' }}>
        <svg viewBox="0 0 32 32" width={24} height={24} fill="none">
          {iconPath.split(' M').map((p, i) => (
            <path key={i} d={(i===0?'':' M')+p} stroke={color} strokeWidth={1.5} strokeLinecap="round" fill="none"/>
          ))}
        </svg>
      </div>
      <div>
        <div style={{ fontFamily:"'Rajdhani',sans-serif", fontSize:'1rem', color:'#fff', fontWeight:600, marginBottom:'0.3rem' }}>{name}</div>
        <div style={{ fontFamily:"'Share Tech Mono',monospace", fontSize:'0.68rem', color, letterSpacing:'0.1em' }}>{issuer}</div>
        <div style={{ fontFamily:"'Share Tech Mono',monospace", fontSize:'0.62rem', color:'#4a7a96', marginTop:'0.3rem' }}>{date}</div>
      </div>
    </div>
  )
}

export default function Certifications() {
  return (
    <section id="certifications" style={{ background:'var(--bg2)' }}>
      <div className="section-inner">
        <div className="reveal" style={{ marginBottom:'3.5rem' }}>
          <div className="section-label">Achievements</div>
          <h2 className="section-title">Certifications &amp; Training</h2>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:'1.2rem' }}>
          {CERTS.map((c) => <CertCard key={c.name} {...c}/>)}
        </div>
      </div>
    </section>
  )
}
