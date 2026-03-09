import React, { useState, useEffect, useRef } from 'react'

export default function Cursor() {
  const [pos, setPos]       = useState({ x: -100, y: -100 })
  const [dot, setDot]       = useState({ x: -100, y: -100 })
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)
  const target = useRef({ x: -100, y: -100 })
  const current = useRef({ x: -100, y: -100 })
  const rafRef = useRef()

  useEffect(() => {
    const onMove = (e) => {
      target.current = { x: e.clientX, y: e.clientY }
      setDot({ x: e.clientX, y: e.clientY })
    }
    const loop = () => {
      current.current.x += (target.current.x - current.current.x) * 0.13
      current.current.y += (target.current.y - current.current.y) * 0.13
      setPos({ x: current.current.x, y: current.current.y })
      rafRef.current = requestAnimationFrame(loop)
    }
    const onDown  = () => setClicked(true)
    const onUp    = () => setClicked(false)
    const onOver  = (e) => { if (e.target.closest('a,button,.btn,[data-hover]')) setHovered(true) }
    const onOut   = (e) => { if (e.target.closest('a,button,.btn,[data-hover]')) setHovered(false) }

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('mouseup',   onUp)
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout',  onOut)
    rafRef.current = requestAnimationFrame(loop)

    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('mouseup',   onUp)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout',  onOut)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const size = hovered ? 40 : 18

  return (
    <>
      <div style={{
        position: 'fixed',
        left: pos.x - size / 2,
        top:  pos.y - size / 2,
        width: size, height: size,
        border: `2px solid ${hovered ? 'rgba(0,255,231,0.55)' : '#00ffe7'}`,
        borderRadius: '50%',
        pointerEvents: 'none', zIndex: 99999,
        mixBlendMode: 'screen',
        background: hovered ? 'rgba(0,255,231,0.07)' : 'transparent',
        transform: clicked ? 'scale(0.8)' : 'scale(1)',
        transition: 'width .22s ease, height .22s ease, background .22s ease, transform .1s ease, border-color .22s ease',
      }} />
      <div style={{
        position: 'fixed',
        left: dot.x - 2.5,
        top:  dot.y - 2.5,
        width: 5, height: 5,
        background: '#00ffe7',
        borderRadius: '50%',
        pointerEvents: 'none', zIndex: 99999,
        mixBlendMode: 'screen',
        transform: clicked ? 'scale(1.6)' : 'scale(1)',
        transition: 'transform .1s ease',
      }} />
    </>
  )
}
