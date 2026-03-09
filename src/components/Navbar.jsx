import React, { useState, useEffect } from 'react'

const NAV_LINKS = [
  { id: 'skills',         label: 'Skills'    },
  { id: 'projects',       label: 'Projects'  },
  { id: 'certifications', label: 'Certs'     },
  { id: 'education',      label: 'Education' },
  { id: 'contact',        label: 'Contact'   },
]

const scrollTo = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active,   setActive]   = useState('hero')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const ids = ['hero', ...NAV_LINKS.map((l) => l.id)]
      for (const id of [...ids].reverse()) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 220) { setActive(id); break }
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '1.1rem 3rem',
      background: scrolled ? 'rgba(2,11,18,0.97)' : 'linear-gradient(180deg,rgba(2,11,18,0.95) 0%,transparent 100%)',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: `1px solid ${scrolled ? 'rgba(0,255,231,0.08)' : 'transparent'}`,
      transition: 'all 0.4s ease',
    }}>
      {/* Logo */}
      <a
        href="#hero"
        onClick={(e) => { e.preventDefault(); scrollTo('hero') }}
        data-hover="true"
        style={{
          fontFamily: "'Orbitron', monospace", fontWeight: 900, fontSize: '1.1rem',
          color: '#00ffe7', letterSpacing: '0.2em', textDecoration: 'none', cursor: 'none',
          textShadow: '0 0 20px rgba(0,255,231,0.4)',
        }}
      >
        AP<span style={{ color: '#0090ff' }}>.SEC</span>
      </a>

      {/* Links */}
      <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none' }}>
        {NAV_LINKS.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              onClick={(e) => { e.preventDefault(); scrollTo(id) }}
              data-hover="true"
              style={{
                fontFamily: "'Share Tech Mono', monospace", fontSize: '0.75rem',
                color: active === id ? '#00ffe7' : '#4a7a96',
                textDecoration: 'none', cursor: 'none',
                letterSpacing: '0.12em', textTransform: 'uppercase',
                transition: 'color 0.3s', position: 'relative',
              }}
            >
              {label}
              {active === id && (
                <span style={{
                  position: 'absolute', bottom: -4, left: 0, right: 0, height: 1,
                  background: '#00ffe7', boxShadow: '0 0 8px rgba(0,255,231,0.8)',
                }} />
              )}
            </a>
          </li>
        ))}
      </ul>

      {/* Status */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '0.5rem',
        fontFamily: "'Share Tech Mono', monospace", fontSize: '0.68rem',
        color: '#4a7a96', letterSpacing: '0.1em',
      }}>
        <div style={{
          width: 7, height: 7, borderRadius: '50%', background: '#00ff88',
          boxShadow: '0 0 8px #00ff88', animation: 'pulse-dot 1.6s infinite',
        }} />
        AVAILABLE
      </div>
    </nav>
  )
}
