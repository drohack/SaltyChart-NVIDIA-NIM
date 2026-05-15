import { Router } from 'express'
import { verifyToken } from '../auth.js'
import type { Request } from 'express'

export interface AuthRequest extends Request {
  user?: {
    userId: number
    username: string
  }
}

const router = Router()

router.use((req: Request, res, next) => {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: No token provided' })
  }

  const token = authHeader.split(' ')[1]
  const decoded = verifyToken(token)

  if (!decoded) {
    return res.status(401).json({ error: 'Unauthorized: Invalid token' })
  }

  const authReq = req as AuthRequest
  authReq.user = decoded
  next()
})

export default router
