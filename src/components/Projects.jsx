import React, { useState, useEffect, useRef } from 'react'

function ProjectCard({ num, period, title, desc, highlights, tech, accentColor, delay }) {
  const [hovered, setHovered] = useState(false)
  const [visible, setVisible] = useState(false)
  const ref = useRef()

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setTimeout(() => setVisible(true), delay); obs.disconnect() }
    }, { threshold: 0.15 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [delay])

  return (
    <div ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? 'rgba(0,255,231,0.05)' : 'rgba(0,255,231,0.02)',
        border: `1px solid ${hovered ? accentColor+'55' : 'rgba(0,255,231,0.1)'}`,
        padding:'2.2rem', position:'relative', overflow:'hidden',
        transform: visible ? (hovered?'translateY(-8px)':'translateY(0)') : 'translateY(36px)',
        opacity: visible ? 1 : 0,
        transition:'all 0.55s cubic-bezier(0.16,1,0.3,1)',
        boxShadow: hovered ? `0 20px 60px ${accentColor}15` : 'none',
      }}
    >
      {/* Shimmer */}
      {hovered && (
        <div style={{
          position:'absolute', inset:0, pointerEvents:'none',
          background:`linear-gradient(105deg,transparent 40%,${accentColor}08 50%,transparent 60%)`,
          animation:'shimmer 1.5s infinite',
        }}/>
      )}
      {/* Top accent */}
      <div style={{
        position:'absolute', top:0, left:0, right:0, height:2,
        background:`linear-gradient(90deg,transparent,${accentColor},transparent)`,
        opacity: hovered ? 0.8 : 0, transition:'opacity 0.35s',
        boxShadow:`0 0 12px ${accentColor}`,
      }}/>
      {/* Number watermark */}
      <div style={{ position:'absolute', top:'0.8rem', right:'1.2rem', fontFamily:"'Orbitron',monospace",
        fontSize:'4rem', color: hovered ? accentColor+'15' : 'rgba(0,255,231,0.05)', fontWeight:900,
        lineHeight:1, transition:'color 0.3s' }}>{num}</div>

      <div style={{ fontFamily:"'Share Tech Mono',monospace", fontSize:'0.67rem', color:'#4a7a96', letterSpacing:'0.14em', marginBottom:'0.8rem' }}>{period}</div>
      <h3 style={{ fontFamily:"'Orbitron',monospace", fontSize:'1.05rem', color:'#fff', fontWeight:700, marginBottom:'1rem', lineHeight:1.35 }}>{title}</h3>
      <p style={{ fontSize:'0.9rem', lineHeight:1.72, color:'#4a7a96', marginBottom:'1.4rem' }}>{desc}</p>

      <div style={{ marginBottom:'1.5rem' }}>
        {highlights.map((h, i) => (
          <div key={i} style={{ display:'flex', gap:'0.65rem', alignItems:'flex-start', fontSize:'0.85rem', color:'#cde8f5', marginBottom:'0.55rem', lineHeight:1.55 }}>
            <span style={{ color:accentColor, flexShrink:0, fontSize:'0.75rem' }}>▸</span>
            <span dangerouslySetInnerHTML={{ __html: h }}/>
          </div>
        ))}
      </div>

      <div style={{ display:'flex', flexWrap:'wrap', gap:'0.4rem' }}>
        {tech.map((t) => (
          <span key={t} style={{ padding:'0.22rem 0.65rem', background:accentColor+'0d',
            border:`1px solid ${accentColor}30`, fontFamily:"'Share Tech Mono',monospace",
            fontSize:'0.65rem', color:accentColor+'cc', letterSpacing:'0.07em' }}>
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

const PROJECTS = [
  {
    num:'01', period:'Sep 2025 – Nov 2025',
    title:'Wi-Fi Scanner Android Application',
    desc:'An Android app detecting nearby Wi-Fi networks, displaying SSID, BSSID, signal strength, frequency and security type in real time with location-aware scanning compliance.',
    highlights:[
      'Supports Android 10–15 covering <strong style="color:#00ffe7">85–90%</strong> of global Android devices',
      'Scan time optimized from 4.5s → <strong style="color:#00ffe7">1.1s</strong> — a 76% performance improvement',
      'Implements modern Android security privacy policy compliance for OS-level permissions',
    ],
    tech:['Android Studio','Java','Broadcast Receiver','Recycler View','Permission API'],
    accentColor:'#00ffe7', delay:100,
  },
  {
    num:'02', period:'Jun 2025 – Jul 2025',
    title:'Credit Card Fraud Detection Model',
    desc:'Full ML pipeline on a real European cardholder dataset with extensive preprocessing, feature engineering, and hyperparameter-tuned model evaluation.',
    highlights:[
      'Random Forest achieved <strong style="color:#ff3e6c">99.96% accuracy</strong> with AUC Score of 0.968',
      'High fraud-class recall of <strong style="color:#ff3e6c">82%</strong> using GridSearchCV hyperparameter tuning',
      'Serialized best model as <code style="color:#0090ff;font-size:0.8rem">best_model.pkl</code> for production deployment',
    ],
    tech:['Python','Pandas & NumPy','Scikit-Learn','Matplotlib','Seaborn','Pickle'],
    accentColor:'#ff3e6c', delay:250,
  },
]

export default function Projects() {
  return (
    <section id="projects" style={{ background:'var(--bg)' }}>
      <div className="section-inner">
        <div className="reveal" style={{ marginBottom:'3.5rem' }}>
          <div className="section-label">Work</div>
          <h2 className="section-title">Featured Projects</h2>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(340px,1fr))', gap:'2rem' }}>
          {PROJECTS.map((p) => <ProjectCard key={p.num} {...p}/>)}
        </div>

        {/* Training block */}
        <div className="reveal" style={{ marginTop:'4rem' }}>
          <div style={{ border:'1px solid rgba(168,85,247,0.2)', background:'rgba(168,85,247,0.03)',
            padding:'2rem 2.5rem', display:'flex', gap:'2rem', alignItems:'flex-start', flexWrap:'wrap' }}>
            <div style={{ width:3, height:60, background:'linear-gradient(180deg,#a855f7,transparent)', flexShrink:0, marginTop:4 }}/>
            <div style={{ flex:1 }}>
              <div style={{ fontFamily:"'Share Tech Mono',monospace", fontSize:'0.67rem', color:'#a855f7', letterSpacing:'0.2em', textTransform:'uppercase', marginBottom:'0.5rem' }}>// Training & Experience</div>
              <h4 style={{ fontFamily:"'Orbitron',monospace", fontSize:'0.95rem', color:'#fff', fontWeight:700, marginBottom:'0.6rem' }}>
                Real World ML &amp; AI — Scratch to Impact · Fifth Force
              </h4>
              <p style={{ fontSize:'0.9rem', color:'#4a7a96', lineHeight:1.7 }}>
                Built a fraud detection ML model using real transaction data, focusing on preprocessing, feature engineering,
                and model evaluation. Learned the importance of business-aligned metrics and real-world impact beyond accuracy.
              </p>
            </div>
            <div style={{ fontFamily:"'Share Tech Mono',monospace", fontSize:'0.68rem', color:'#4a7a96', whiteSpace:'nowrap' }}>
              Jun 2025 – Jul 2025
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
