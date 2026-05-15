import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core'

export const users = sqliteTable('users', {
  id: integer('id').primaryKey(),
  username: text('username').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  role: text('role').notNull().default('user'),
  createdAt: text('created_at').notNull(),
})

export const settings = sqliteTable('settings', {
  id: integer('id').primaryKey(),
  userId: integer('user_id')
    .notNull()
    .unique()
    .references(() => users.id),
  theme: text('theme').notNull().default('dark'),
  language: text('language').notNull().default('en'),
  autoplay: integer('autoplay', { mode: 'boolean' }).notNull().default(true),
})

export const seasonCache = sqliteTable('season_cache', {
  id: integer('id').primaryKey(),
  season: text('season').notNull(),
  year: integer('year').notNull(),
  data: text('data').notNull(),
  cachedAt: text('cached_at').notNull(),
  expiresAt: text('expires_at').notNull(),
})
