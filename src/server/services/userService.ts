import { eq } from 'drizzle-orm'
import { db, users, settings } from '../db/index.js'
import { hashPassword, verifyPassword } from '../auth.js'

export interface CreateUserInput {
  username: string
  password: string
}

export interface AuthenticateResult {
  success: boolean
  token?: string
  error?: string
}

export async function createUser({ username, password }: CreateUserInput) {
  const existingUser = await db.query.users?.findFirst({
    where: eq(users.username, username),
  })

  if (existingUser) {
    throw new Error('Username already exists')
  }

  const passwordHash = await hashPassword(password)
  const createdAt = new Date().toISOString()

  const result = await db.insert(users).values({
    username,
    passwordHash: passwordHash,
    role: 'user',
    createdAt,
  }).run()

  await db.insert(settings).values({
    userId: result.lastInsertRowid,
  }).run()

  return { id: result.lastInsertRowid, username }
}

export async function authenticateUser(username: string, password: string): Promise<string | null> {
  const user = await db.query.users?.findFirst({
    where: eq(users.username, username),
  })

  if (!user) {
    return null
  }

  const validPassword = await verifyPassword(password, user.passwordHash)
  if (!validPassword) {
    return null
  }

  return user.id.toString()
}

export async function getUserByUsername(username: string) {
  return db.query.users?.findFirst({
    where: eq(users.username, username),
  })
}

export async function getUserSettings(userId: number) {
  return db.query.settings?.findFirst({
    where: eq(settings.userId, userId),
  })
}
