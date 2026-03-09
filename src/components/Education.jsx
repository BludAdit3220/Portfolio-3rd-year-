import React, { useState, useEffect, useRef } from 'react'

const EDUCATION = [
  { degree:'B.Tech — Computer Science & Engineering', school:'Lovely Professional University', location:'Phagwara, Punjab', period:'Since Aug 2023',        grade:'7.2',  gradeLabel:'CGPA',  accent:'#00ffe7', delay:80  },
  { degree:'Intermediate (12th Grade)',               school:'Gujarat Public School',           location:'Vadodara, Gujarat', period:'Apr 2022 – May 2023', grade:'65%',  gradeLabel:'Score', accent:'#0090ff', delay:200 },
  { degree:'Matriculation (10th Grade)',               school:'Gujarat Public School',           location:'Vadodara, Gujarat', period:'Apr 2021 – May 2021', grade:'81%',  gradeLabel:'Score', accent:'#a855f7', delay:320 },
]

function EduItem({ degree, school, location, period, grade, gradeLabel, accent, delay }) {
  const [visible, setVisible] = useState(false)
  const [hovered, setHovered] = useState(false)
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
        display:'grid', gridTemplateColumns:'1fr auto', gap:'1rem', alignItems:'center',
        background: hovered ? 'rgba(0,255,231,0.05)' : 'rgba(0,255,231,0.02)',
        border:`1px solid ${hovered ? 'rgba(0,255,231,0.3)' : 'rgba(0,255,231,0.1)'}`,
        borderLeft:`3px solid ${accent}`,
        padding:'1.8rem 2rem',
        transform: visible ? 'translateX(0)' : 'translateX(-36px)',
        opacity: visible ? 1 : 0,
        transition:'all 0.65s cubic-bezier(0.16,1,0.3,1)',
        boxShadow: hovered ? `0 0 30px rgba(0,255,231,0.08),-4px 0 20px ${accent}20` : 'none',
      }}
    >
      <div>
        <div style={{ fontFamily:"'Orbitron',monospace", fontSize:'1rem', color:'#fff', fontWeight:700, marginBottom:'0.45rem' }}>{degree}</div>
        <div style={{ fontSize:'1rem', color:'#0090ff', fontWeight:600, marginBottom:'0.3rem' }}>{school}</div>
        <div style={{ fontFamily:"'Share Tech Mono',monospace", fontSize:'0.68rem', color:'#4a7a96' }}>{location}  ·  {period}</div>
      </div>
      <div style={{ textAlign:'right' }}>
        <div style={{ fontFamily:"'Orbitron',monospace", fontSize:'1.6rem', color:accent, fontWeight:700, textShadow:`0 0 20px ${accent}50` }}>{grade}</div>
        <div style={{ fontFamily:"'Share Tech Mono',monospace", fontSize:'0.58rem', color:'#4a7a96', letterSpacing:'0.12em', textTransform:'uppercase' }}>{gradeLabel}</div>
      </div>
    </div>
  )
}

export default function Education() {
  return (
    <section id="education" style={{ background:'var(--bg)' }}>
      <div className="section-inner">
        <div className="reveal" style={{ marginBottom:'3.5rem' }}>
          <div className="section-label">Background</div>
          <h2 className="section-title">Education</h2>
        </div>
        <div style={{ display:'flex', flexDirection:'column', gap:'1.3rem' }}>
          {EDUCATION.map((e) => <EduItem key={e.degree} {...e}/>)}
        </div>
      </div>
    </section>
  )
}
