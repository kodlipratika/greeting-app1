import { useEffect, useRef } from 'react'
import './PartyPopperAnimation.css'

const STREAM_COLORS = ['#ff6b9d', '#ffe66d', '#4ecdc4', '#c44dff', '#f38181']

export function PartyPopperAnimation({ onComplete }) {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const centerX = window.innerWidth / 2
    const centerY = window.innerHeight / 2
    const radius = 350

    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2 + Math.random() * 0.5
      const endX = Math.cos(angle) * radius
      const endY = Math.sin(angle) * radius

      const stream = document.createElement('div')
      stream.className = 'popper-stream'
      stream.style.left = `${centerX}px`
      stream.style.top = `${centerY}px`
      stream.style.setProperty('--end-x', `${endX}px`)
      stream.style.setProperty('--end-y', `${endY}px`)
      stream.style.setProperty('--color', STREAM_COLORS[i % STREAM_COLORS.length])
      stream.style.animationDelay = `${Math.random() * 0.1}s`
      container.appendChild(stream)
    }

    const timeout = setTimeout(() => {
      container.innerHTML = ''
      onComplete?.()
    }, 1800)

    return () => {
      clearTimeout(timeout)
      container.innerHTML = ''
    }
  }, [onComplete])

  return <div ref={containerRef} className="party-popper-container" aria-hidden="true" data-testid="celebration-animation" />
}
