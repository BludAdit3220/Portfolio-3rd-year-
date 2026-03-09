import React, { useState, useEffect, useRef } from 'react'

function SkillBar({ name, pct, color, delay }) {
  const [animated, setAnimated] = useState(false)
  const ref = useRef()

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setTimeout(() => setAnimated(true), delay); obs.disconnect() }
    }, { threshold: 0.3 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [delay])

  return (
    <div ref={ref} style={{ marginBottom: '1.2rem' }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'0.45rem' }}>
        <span style={{ fontFamily:"'Share Tech Mono',monospace", fontSize:'0.75rem', color:'#cde8f5', letterSpacing:'0.08em' }}>{name}</span>
        <span style={{ fontFamily:"'Orbitron',monospace", fontSize:'0.72rem', color }}>{animated ? `${pct}%` : '0%'}</span>
      </div>
      <div style={{ height:3, background:'rgba(255,255,255,0.06)', borderRadius:2, overflow:'hidden' }}>
        <div style={{
          height:'100%', borderRadius:2,
          background:`linear-gradient(90deg,${color},${color}aa)`,
          boxShadow:`0 0 10px ${color}55`,
          width: animated ? `${pct}%` : '0%',
          transition:'width 1.2s cubic-bezier(0.16,1,0.3,1)',
          transitionDelay:`${delay}ms`,
        }}/>
      </div>
    </div>
  )
}

const BARS = [
  { name:'Python',       pct:85, color:'#00ffe7', delay:100 },
  { name:'C++',          pct:78, color:'#a855f7', delay:200 },
  { name:'Java',         pct:72, color:'#0090ff', delay:300 },
  { name:'Metasploit',   pct:82, color:'#ff3e6c', delay:400 },
  { name:'BurpSuite',    pct:80, color:'#ff3e6c', delay:500 },
  { name:'Wireshark',    pct:84, color:'#0090ff', delay:600 },
  { name:'Scikit-Learn', pct:88, color:'#a855f7', delay:700 },
  { name:'Nmap / OWASP', pct:76, color:'#00ffe7', delay:800 },
]

const CATS = [
  { cat:'// Languages',           tags:['C++','JavaScript','Java','Python','Bash','Shell Script'], type:'default' },
  { cat:'// Security Frameworks', tags:['Metasploit','BurpSuite','OWASP ZAP','Cobalt Strike','Snort'], type:'red' },
  { cat:'// Tools & Platforms',   tags:['Wireshark','Nmap','Linux','OS Forensic','ArtiFast Lite','Git'], type:'blue' },
  { cat:'// Soft Skills',         tags:['Attention to Detail','Analytical Thinking','Risk Assessment','Ethical Responsibility'], type:'default' },
]

export default function Skills() {
  return (
    <section id="skills" style={{ background:'linear-gradient(180deg,var(--bg) 0%,var(--bg2) 100%)' }}>
      <div className="section-inner">
        <div className="reveal" style={{ marginBottom:'3.5rem' }}>
          <div className="section-label">Capabilities</div>
          <h2 className="section-title">Technical Arsenal</h2>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'4rem', alignItems:'start' }}>
          {/* Bars */}
          <div className="reveal reveal--left">
            <div style={{ fontFamily:"'Share Tech Mono',monospace", fontSize:'0.7rem', color:'#4a7a96', letterSpacing:'0.2em', marginBottom:'1.8rem', textTransform:'uppercase' }}>
              // Proficiency
            </div>
            {BARS.map((b) => <SkillBar key={b.name} {...b} />)}
          </div>

          {/* Tag cards */}
          <div className="stagger-children">
            {CATS.map(({ cat, tags, type }) => (
              <div key={cat} className="card" style={{ padding:'1.7rem', marginBottom:'1.2rem' }}>
                <div style={{ fontFamily:"'Share Tech Mono',monospace", fontSize:'0.67rem',
                  color: type==='red'?'#ff3e6c': type==='blue'?'#0090ff':'#00ffe7',
                  letterSpacing:'0.18em', marginBottom:'1rem', textTransform:'uppercase' }}>
                  {cat}
                </div>
                <div style={{ display:'flex', flexWrap:'wrap', gap:'0.45rem' }}>
                  {tags.map((t) => (
                    <span key={t} className={`tag ${type==='red'?'red':type==='blue'?'blue':''}`}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
