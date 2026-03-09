import { useEffect } from 'react'

export function useScrollReveal(options = {}) {
  const { threshold = 0.12, rootMargin = '0px 0px -60px 0px' } = options

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold, rootMargin }
    )

    const els = document.querySelectorAll('.reveal, .stagger-children')
    els.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [threshold, rootMargin])
}
