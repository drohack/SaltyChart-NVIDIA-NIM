import { execSync } from 'child_process'
import path from 'path'
import { fileURLToPath } from 'url'
import '@testing-library/jest-dom'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dbInitPath = path.join(__dirname, '../src/server/db/init.ts')

// Initialize database before tests
try {
  execSync(`tsx ${dbInitPath}`, { stdio: 'ignore' })
} catch {
  // Database might already exist
}
