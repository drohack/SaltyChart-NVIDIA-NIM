import { describe, it, expect } from 'vitest'
import { hashPassword, verifyPassword, generateToken, verifyToken } from './auth.js'

describe('Authentication', () => {
  it('should hash and verify password correctly', async () => {
    const password = 'securepassword123'
    const hash = await hashPassword(password)

    expect(hash).toBeDefined()
    expect(hash).not.toBe(password)
    expect(await verifyPassword(password, hash)).toBe(true)
  })

  it('should reject incorrect password', async () => {
    const hash = await hashPassword('correctpassword')
    const isValid = await verifyPassword('wrongpassword', hash)

    expect(isValid).toBe(false)
  })

  it('should generate valid JWT token', () => {
    const token = generateToken(123, 'testuser')

    expect(token).toBeDefined()
    expect(typeof token).toBe('string')

    const decoded = verifyToken(token)
    expect(decoded).toBeDefined()
    expect(decoded?.userId).toBe(123)
    expect(decoded?.username).toBe('testuser')
  })

  it('should reject invalid tokens', () => {
    expect(verifyToken('invalid-token')).toBeNull()
    expect(verifyToken('')).toBeNull()
  })

  it('should generate different tokens for different users', () => {
    const token1 = generateToken(1, 'user1')
    const token2 = generateToken(2, 'user2')

    expect(token1).not.toBe(token2)
  })
})
