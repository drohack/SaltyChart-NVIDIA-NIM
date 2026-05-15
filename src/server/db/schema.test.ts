import { describe, it, expect, beforeEach } from 'vitest'
import { db } from './index.js'
import { users, settings } from './schema.js'
import { eq, sql } from 'drizzle-orm'
import { hashPassword } from '../auth.js'

describe('Database Schema', () => {
  beforeEach(async () => {
    try {
      await db.run(sql`DELETE FROM settings`)
      await db.run(sql`DELETE FROM users`)
    } catch {
      // Tables might not exist yet
    }
  })

  it('should create and retrieve a user', async () => {
    const passwordHash = await hashPassword('testpassword123')
    const createdAt = new Date().toISOString()

    const result = await db.insert(users).values({
      username: 'testuser',
      passwordHash,
      role: 'user',
      createdAt,
    }).run()

    expect(result.lastInsertRowid).toBeDefined()

    const user = await db.query.users?.findFirst({
      where: eq(users.username, 'testuser'),
    })

    expect(user).toBeDefined()
    expect(user?.username).toBe('testuser')
    expect(user?.role).toBe('user')
  })

  it('should create settings linked to user', async () => {
    const passwordHash = await hashPassword('testpassword123')
    const createdAt = new Date().toISOString()

    const userResult = await db.insert(users).values({
      username: 'settingsuser',
      passwordHash,
      role: 'user',
      createdAt,
    }).run()

    const userId = userResult.lastInsertRowid

    await db.insert(settings).values({
      userId,
      theme: 'light',
      language: 'es',
      autoplay: false,
    }).run()

    const userSettings = await db.query.settings?.findFirst({
      where: eq(settings.userId, userId),
    })

    expect(userSettings).toBeDefined()
    expect(userSettings?.theme).toBe('light')
    expect(userSettings?.language).toBe('es')
    expect(userSettings?.autoplay).toBe(false)
  })

  it('should enforce unique username constraint', async () => {
    const passwordHash = await hashPassword('testpassword123')
    const createdAt = new Date().toISOString()

    await db.insert(users).values({
      username: 'uniqueuser',
      passwordHash,
      role: 'user',
      createdAt,
    }).run()

    await expect(async () => {
      await db.insert(users).values({
        username: 'uniqueuser',
        passwordHash,
        role: 'user',
        createdAt,
      }).run()
    }).rejects.toThrow()
  })
})
