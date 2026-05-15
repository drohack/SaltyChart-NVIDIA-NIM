import { describe, it, expect, beforeEach } from 'vitest'
import { db } from '../db/index.js'
import { settings } from '../db/schema.js'
import { eq, sql } from 'drizzle-orm'

describe('User Service', () => {
  beforeEach(async () => {
    try {
      await db.run(sql`DELETE FROM settings`)
      await db.run(sql`DELETE FROM users`)
    } catch {
      // Tables might not exist yet
    }
  })

  it('should create a new user', async () => {
    const { createUser, getUserByUsername } = await import('./userService.js')

    const user = await createUser({
      username: 'newuser',
      password: 'securepassword123',
    })

    expect(user).toBeDefined()
    expect(user.username).toBe('newuser')

    const stored = await getUserByUsername('newuser')
    expect(stored).toBeDefined()
    expect(stored?.username).toBe('newuser')
  })

  it('should authenticate valid credentials', async () => {
    const { createUser, authenticateUser } = await import('./userService.js')

    await createUser({
      username: 'authuser',
      password: 'password123',
    })

    const userId = await authenticateUser('authuser', 'password123')
    expect(userId).toBeDefined()
  })

  it('should reject invalid credentials', async () => {
    const { createUser, authenticateUser } = await import('./userService.js')

    await createUser({
      username: 'testuser',
      password: 'correctpassword',
    })

    const userId = await authenticateUser('testuser', 'wrongpassword')
    expect(userId).toBeNull()
  })

  it('should create user settings automatically', async () => {
    const { createUser } = await import('./userService.js')

    const user = await createUser({
      username: 'settingsuser',
      password: 'password123',
    })

    const userSettings = await db.query.settings?.findFirst({
      where: eq(settings.userId, user.id),
    })

    expect(userSettings).toBeDefined()
    expect(userSettings?.theme).toBe('dark')
    expect(userSettings?.language).toBe('en')
  })
})
