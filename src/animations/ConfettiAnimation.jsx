import { useEffect, useRef } from 'react'
import './ConfettiAnimation.css'

const COLORS = ['#ff6b9d', '#c44dff', '#4ecdc4', '#ffe66d', '#95e1d3', '#f38181']

export function ConfettiAnimation({ onComplete }) {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const particleCount = 80
    const particles = []

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div')
      particle.className = 'confetti-particle'
      particle.style.left = `${Math.random() * 100}vw`
      particle.style.animationDelay = `${Math.random() * 0.3}s`
      particle.style.animationDuration = `${2 + Math.random() * 1}s`
      particle.style.backgroundColor = COLORS[Math.floor(Math.random() * COLORS.length)]
      particle.style.transform = `rotate(${Math.random() * 360}deg) scale(${0.5 + Math.random()})`
      container.appendChild(particle)
      particles.push(particle)
    }

    const timeout = setTimeout(() => {
      particles.forEach(p => p.remove())
      onComplete?.()
    }, 3200)

    return () => {
      clearTimeout(timeout)
      particles.forEach(p => p.remove())
    }
  }, [onComplete])

  return <div ref={containerRef} className="confetti-container" aria-hidden="true" data-testid="celebration-animation" />
}
