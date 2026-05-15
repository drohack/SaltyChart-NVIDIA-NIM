import { Router } from 'express'
import { createUser, authenticateUser } from '../services/userService.js'
import { generateToken } from '../auth.js'

const router = Router()

router.post('/signup', async (req, res) => {
  const { username, password } = req.body

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' })
  }

  if (typeof username !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ error: 'Invalid input types' })
  }

  if (username.length < 3 || username.length > 20) {
    return res.status(400).json({ error: 'Username must be between 3 and 20 characters' })
  }

  if (password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters' })
  }

  try {
    const user = await createUser({ username, password })
    const token = generateToken(user.id, user.username)
    res.status(201).json({ user: { id: user.id, username: user.username }, token })
  } catch (error) {
    if (error instanceof Error && error.message === 'Username already exists') {
      return res.status(409).json({ error: error.message })
    }
    res.status(500).json({ error: 'Internal server error' })
  }
})

router.post('/login', async (req, res) => {
  const { username, password } = req.body

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' })
  }

  try {
    const userId = await authenticateUser(username, password)
    if (!userId) {
      return res.status(401).json({ error: 'Invalid username or password' })
    }

    const token = generateToken(parseInt(userId), username)
    res.json({ user: { id: userId, username }, token })
  } catch {
    res.status(500).json({ error: 'Internal server error' })
  }
})

export default router
