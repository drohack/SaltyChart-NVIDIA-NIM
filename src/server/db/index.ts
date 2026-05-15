import { drizzle } from 'drizzle-orm/better-sqlite3'
import Database from 'better-sqlite3'
import * as schema from './schema.js'
import path from 'path'

const dbPath = process.env.TEST
  ? path.join(process.cwd(), 'data', 'sqlite.db')
  : 'data/sqlite.db'
const sqlite = new Database(dbPath)
export const db = drizzle(sqlite, { schema })

export { users, settings, seasonCache } from './schema.js'
