import { Router } from 'express'
import { getSeasonalAnime, invalidateCache, clearInMemoryCache } from '../services/seasonCache.js'
import { RateLimitError } from '../services/anilistClient.js'

const router = Router()

const VALID_SEASONS = ['winter', 'spring', 'summer', 'fall']

function isValidSeason(season: string): boolean {
  return VALID_SEASONS.includes(season.toLowerCase())
}

function isValidYear(year: number): boolean {
  const currentYear = new Date().getFullYear()
  return year >= 2000 && year <= currentYear + 2
}

router.get('/:season/:year', async (req, res) => {
  const { season, year } = req.params
  const yearNum = parseInt(year)

  if (!isValidSeason(season)) {
    return res.status(400).json({
      error: 'Invalid season',
      validSeasons: VALID_SEASONS,
    })
  }

  if (isNaN(yearNum) || !isValidYear(yearNum)) {
    return res.status(400).json({
      error: 'Invalid year',
      message: 'Year must be between 2000 and current year + 2',
    })
  }

  try {
    const anime = await getSeasonalAnime(season, yearNum)
    res.json({
      season: season.toLowerCase(),
      year: yearNum,
      count: anime.length,
      media: anime,
    })
  } catch (error) {
    if (error instanceof RateLimitError) {
      return res.status(429).json({
        error: 'Rate limited by AniList',
        retryAfter: error.backoffMs,
        message: 'Please try again later',
      })
    }

    console.error('Error fetching seasonal anime:', error)
    res.status(500).json({
      error: 'Failed to fetch seasonal anime',
      message: error instanceof Error ? error.message : String(error),
    })
  }
})

// Cache management endpoints
router.delete('/cache/:season/:year', async (req, res) => {
  const { season, year } = req.params
  const yearNum = parseInt(year)

  if (!isValidSeason(season) || isNaN(yearNum) || !isValidYear(yearNum)) {
    return res.status(400).json({ error: 'Invalid season or year' })
  }

  try {
    await invalidateCache(season, yearNum)
    res.json({ status: 'ok', message: `Cache cleared for ${season} ${yearNum}` })
  } catch (error) {
    console.error('Error clearing cache:', error)
    res.status(500).json({ error: 'Failed to clear cache' })
  }
})

router.delete('/cache', async (req, res) => {
  try {
    clearInMemoryCache()
    res.json({ status: 'ok', message: 'In-memory cache cleared' })
  } catch (error) {
    console.error('Error clearing in-memory cache:', error)
    res.status(500).json({ error: 'Failed to clear in-memory cache' })
  }
})

export default router
