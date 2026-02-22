import { useState, useCallback } from 'react'
import { ConfettiAnimation, PartyPopperAnimation, GlowingBurstAnimation } from './animations'
import './App.css'

const ANIMATIONS = [
  { id: 'confetti', Component: ConfettiAnimation },
  { id: 'partyPopper', Component: PartyPopperAnimation },
  { id: 'glowingBurst', Component: GlowingBurstAnimation },
]

function App() {
  const [name, setName] = useState('')
  const [greeting, setGreeting] = useState('')
  const [activeAnimation, setActiveAnimation] = useState(null)
  const [animationKey, setAnimationKey] = useState(0)

  const clearAnimation = useCallback(() => {
    setActiveAnimation(null)
  }, [])

  const triggerRandomAnimation = useCallback(() => {
    // Clear any existing animation first (ensures no overlap)
    setActiveAnimation(null)
    setAnimationKey(k => k + 1)
    const randomIndex = Math.floor(Math.random() * ANIMATIONS.length)
    setActiveAnimation(ANIMATIONS[randomIndex].id)
  }, [])

  const handleGreet = useCallback(() => {
    const displayName = name.trim() || 'there'
    setGreeting(`Hello ${displayName}`)
    triggerRandomAnimation()
  }, [name, triggerRandomAnimation])

  const ActiveAnimationComponent = ANIMATIONS.find(a => a.id === activeAnimation)?.Component

  return (
    <div className="app">
      <main className="greeting-card" role="main">
        <h1 className="app-title">Greeting App</h1>

        <label htmlFor="name-input" className="name-label">
          Enter Your Name
        </label>

        <input
          id="name-input"
          type="text"
          className="name-input"
          placeholder="Type your name here"
          value={name}
          onChange={e => setName(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleGreet()}
          aria-label="Enter your name"
        />

        <button
          type="button"
          className="greet-button"
          onClick={handleGreet}
          aria-label="Greet"
        >
          Greet
        </button>

        {greeting && (
          <p className="greeting-message" data-testid="greeting-message">
            {greeting}
          </p>
        )}
      </main>

      {ActiveAnimationComponent && (
        <ActiveAnimationComponent
          key={animationKey}
          onComplete={clearAnimation}
        />
      )}
    </div>
  )
}

export default App
