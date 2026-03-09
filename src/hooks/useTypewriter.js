import { useState, useEffect } from 'react'

export function useTypewriter(lines, speed = 52, pauseMs = 860) {
  const [display, setDisplay]       = useState([])
  const [lineIdx, setLineIdx]       = useState(0)
  const [charIdx, setCharIdx]       = useState(0)
  const [started, setStarted]       = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setStarted(true), 1200)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!started) return

    // Full cycle done → reset
    if (lineIdx >= lines.length) {
      const t = setTimeout(() => {
        setDisplay([])
        setLineIdx(0)
        setCharIdx(0)
      }, 2000)
      return () => clearTimeout(t)
    }

    const line = lines[lineIdx]
    const isLineEnd = charIdx === line.length

    const t = setTimeout(() => {
      if (!isLineEnd) {
        setDisplay((prev) => {
          const next = [...prev]
          next[lineIdx] = line.slice(0, charIdx + 1)
          return next
        })
        setCharIdx((c) => c + 1)
      } else {
        setLineIdx((l) => l + 1)
        setCharIdx(0)
      }
    }, isLineEnd ? pauseMs : speed)

    return () => clearTimeout(t)
  }, [started, lineIdx, charIdx, lines, speed, pauseMs])

  return display
}
