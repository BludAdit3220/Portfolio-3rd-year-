import React from 'react'

export default function Footer() {
  return (
    <footer style={{
      position:'relative', zIndex:2,
      borderTop:'1px solid rgba(0,255,231,0.08)',
      padding:'2rem 3rem',
      display:'flex', justifyContent:'space-between', alignItems:'center',
      flexWrap:'wrap', gap:'1rem',
    }}>
      <div style={{ fontFamily:"'Share Tech Mono',monospace", fontSize:'0.68rem', color:'#2a4a60', letterSpacing:'0.15em' }}>
        <span style={{ color:'#00ffe7' }}>©</span> 2026 Aditya Parasher  ·  Cybersecurity Portfolio
      </div>
      <div style={{ fontFamily:"'Share Tech Mono',monospace", fontSize:'0.65rem', color:'#2a4a60', letterSpacing:'0.1em',
        display:'flex', alignItems:'center', gap:'0.5rem' }}>
        <div style={{ width:6, height:6, borderRadius:'50%', background:'#00ff88',
          boxShadow:'0 0 8px #00ff88', animation:'pulse-dot 1.6s infinite' }}/>
        LPU · Phagwara, Punjab, India
      </div>
    </footer>
  )
}
