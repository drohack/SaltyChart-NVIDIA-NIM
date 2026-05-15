import { eq, and } from 'drizzle-orm'
import { db } from '../db/index.js'
import { seasonCache as seasonCacheTable } from '../db/schema.js'
import anilistClient, { AniListMedia } from './anilistClient.js'

export interface CachedSeasonData {
  season: string
  year: number
  data: AniListMedia[]
  cachedAt: Date
  expiresAt: Date
}

const CACHE_TTL_MS = 24 * 60 * 60 * 1000 // 24 hours
const IN_MEMORY_CACHE = new Map<string, CachedSeasonData>()

function getCacheKey(season: string, year: number): string {
  return `${season.toLowerCase()}_${year}`
}

function parseDbData(data: string): AniListMedia[] {
  return JSON.parse(data) as AniListMedia[]
}

function stringifyDbData(data: AniListMedia[]): string {
  return JSON.stringify(data)
}

export async function getSeasonalAnime(
  season: string,
  year: number
): Promise<AniListMedia[]> {
  const cacheKey = getCacheKey(season, year)
  const now = new Date()

  // Check in-memory cache first
  const cached = IN_MEMORY_CACHE.get(cacheKey)
  if (cached && cached.expiresAt > now) {
    return cached.data
  }

  // Check database cache
  try {
    const dbCached = await db.query.seasonCache?.findFirst({
      where: and(
        eq(seasonCacheTable.season, season.toLowerCase()),
        eq(seasonCacheTable.year, year)
      ),
    })

    if (dbCached && new Date(dbCached.expiresAt) > now) {
      const data = parseDbData(dbCached.data)
      // Populate in-memory cache
      IN_MEMORY_CACHE.set(cacheKey, {
        season: season.toLowerCase(),
        year,
        data,
        cachedAt: new Date(dbCached.cachedAt),
        expiresAt: new Date(dbCached.expiresAt),
      })
      return data
    }
  } catch {
    // DB might not be initialized yet, continue to fetch fresh
  }

  // Fetch from AniList
  const data = await anilistClient.getSeasonalAnime(season, year)

  // Cache the result
  const cachedData: CachedSeasonData = {
    season: season.toLowerCase(),
    year,
    data,
    cachedAt: now,
    expiresAt: new Date(now.getTime() + CACHE_TTL_MS),
  }

  // Update in-memory cache
  IN_MEMORY_CACHE.set(cacheKey, cachedData)

  // Update database cache
  try {
    await db
      .insert(seasonCacheTable)
      .values({
        season: season.toLowerCase(),
        year,
        data: stringifyDbData(data),
        cachedAt: cachedData.cachedAt.toISOString(),
        expiresAt: cachedData.expiresAt.toISOString(),
      })
      .run()
  } catch (error) {
    // DB write failed, but we still have in-memory cache
    console.warn('Failed to write to DB cache:', error)
  }

  return data
}

export async function invalidateCache(season: string, year: number): Promise<void> {
  const cacheKey = getCacheKey(season, year)
  IN_MEMORY_CACHE.delete(cacheKey)

  try {
    await db
      .delete(seasonCacheTable)
      .where(
        and(
          eq(seasonCacheTable.season, season.toLowerCase()),
          eq(seasonCacheTable.year, year)
        )
      )
      .run()
  } catch {
    // DB might not be initialized
  }
}

export function clearInMemoryCache(): void {
  IN_MEMORY_CACHE.clear()
}

export { IN_MEMORY_CACHE }
