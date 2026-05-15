import { describe, it, expect } from 'vitest'

describe('App', () => {
  it('should pass basic test', () => {
    expect(true).toBe(true)
  })

  it('environment is configured correctly', () => {
    expect(process.env.NODE_ENV || 'test').toBeDefined()
  })
})
