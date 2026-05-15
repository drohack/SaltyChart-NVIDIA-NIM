import { describe, it, expect } from 'vitest'

describe('SeasonCache Service', () => {
  it('should export getSeasonalAnime function', async () => {
    const { getSeasonalAnime } = await import('../services/seasonCache.js')
    expect(typeof getSeasonalAnime).toBe('function')
  })

  it('should export invalidateCache function', async () => {
    const { invalidateCache } = await import('../services/seasonCache.js')
    expect(typeof invalidateCache).toBe('function')
  })

  it('should export clearInMemoryCache function', async () => {
    const { clearInMemoryCache } = await import('../services/seasonCache.js')
    expect(typeof clearInMemoryCache).toBe('function')
  })

  it('should fetch seasonal anime from AniList', async () => {
    const { getSeasonalAnime } = await import('../services/seasonCache.js')
    const result = await getSeasonalAnime('spring', 2024)

    // Verify we got back an array of anime
    expect(Array.isArray(result)).toBe(true)
    expect(result.length).toBeGreaterThan(0)

    // Verify structure of first item
    const first = result[0]
    expect(first).toHaveProperty('id')
    expect(first).toHaveProperty('title')
    expect(first.title).toHaveProperty('romaji')
    expect(first).toHaveProperty('coverImage')
  })

  it('should cache results and reuse them', async () => {
    const { getSeasonalAnime, clearInMemoryCache } = await import('../services/seasonCache.js')

    clearInMemoryCache()

    // First call fetches from API
    const result1 = await getSeasonalAnime('spring', 2024)
    // Second call should use cache
    const result2 = await getSeasonalAnime('spring', 2024)

    // Results should be the same reference (cached)
    expect(result1).toBe(result2)
  })
})
