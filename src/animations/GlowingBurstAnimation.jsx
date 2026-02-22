import { useEffect, useRef } from 'react'
import './GlowingBurstAnimation.css'

export function GlowingBurstAnimation({ onComplete }) {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const centerX = window.innerWidth / 2
    const centerY = window.innerHeight / 2

    const burst = document.createElement('div')
    burst.className = 'glow-burst'
    burst.style.left = `${centerX}px`
    burst.style.top = `${centerY}px`
    container.appendChild(burst)

    for (let i = 0; i < 8; i++) {
      const ring = document.createElement('div')
      ring.className = 'glow-ring'
      ring.style.animationDelay = `${i * 0.05}s`
      burst.appendChild(ring)
    }

    const timeout = setTimeout(() => {
      burst.remove()
      onComplete?.()
    }, 2000)

    return () => {
      clearTimeout(timeout)
      burst.remove()
    }
  }, [onComplete])

  return <div ref={containerRef} className="glowing-burst-container" aria-hidden="true" data-testid="celebration-animation" />
}
