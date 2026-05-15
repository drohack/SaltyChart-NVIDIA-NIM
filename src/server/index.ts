import express from 'express'
import cors from 'cors'
import rateLimit from 'express-rate-limit'
import authRoutes from './routes/auth.js'
import seasonRoutes from './routes/season.js'
import { db } from './db/index.js'
import './db/schema.js'

const app = express()
const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000

app.use(cors())
app.use(express.json())

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
})

app.use('/api', limiter)
app.use('/api/auth', authRoutes)
app.use('/api/season', seasonRoutes)

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.get('/api/db/health', async (req, res) => {
  try {
    await db.query.users?.findFirst()
    res.json({ status: 'connected' })
  } catch (error) {
    res.status(500).json({ status: 'error', error: String(error) })
  }
})

const LISTENING = process.env.LISTENING_PORT || 'ready'
if (LISTENING !== 'false') {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
  })
}

export default app
