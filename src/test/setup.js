import '@testing-library/jest-dom'
import { beforeEach, afterEach } from 'vitest'

// Suppress act() warnings from animation timeouts that fire after test completion
const originalError = console.error
beforeEach(() => {
  console.error = (...args) => {
    if (typeof args[0] === 'string' && args[0].includes('act(...)')) return
    originalError.apply(console, args)
  }
})
afterEach(() => {
  console.error = originalError
})
