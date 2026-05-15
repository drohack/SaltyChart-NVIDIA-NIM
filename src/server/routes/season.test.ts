import { describe, it, expect } from 'vitest'
import express from 'express'
import request from 'supertest'
import seasonRoutes from './season.js'

const app = express()
app.use('/api/season', seasonRoutes)

describe('Season API Endpoint', () => {
  it('should return 400 for invalid season', async () => {
    const response = await request(app).get('/api/season/invalid/2024')
    expect(response.status).toBe(400)
    expect(response.body.error).toBe('Invalid season')
  })

  it('should return 400 for invalid year', async () => {
    const response = await request(app).get('/api/season/spring/abcd')
    expect(response.status).toBe(400)
    expect(response.body.error).toBe('Invalid year')
  })

  it('should return 400 for year out of range', async () => {
    const response = await request(app).get('/api/season/spring/1990')
    expect(response.status).toBe(400)
  })

  it('should accept valid season and year', async () => {
    const response = await request(app).get('/api/season/spring/2024')
    expect(response.status).not.toBe(400)
  })

  it('should handle all valid seasons', async () => {
    const seasons = ['winter', 'spring', 'summer', 'fall']
    for (const season of seasons) {
      const response = await request(app).get(`/api/season/${season}/2024`)
      expect(response.status).not.toBe(400)
    }
  })
})
