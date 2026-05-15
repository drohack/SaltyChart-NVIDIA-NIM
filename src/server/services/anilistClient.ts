import axios, { AxiosInstance, AxiosError } from 'axios'

export interface AniListSeasonalQuery {
  season: string
  year: number
}

export interface AniListMedia {
  id: number
  title: {
    romaji: string
    english: string | null
    native: string
  }
  coverImage: {
    large: string
    medium: string
  }
  description: string | null
  episodes: number | null
  status: string
  season: string
  seasonYear: number
  averageScore: number | null
  genres: string[]
  isAdult: boolean
}

export interface AniListSeasonalResponse {
  data: {
    Page: {
      media: AniListMedia[]
    }
  }
}

const ANILIST_API = 'https://graphql.anilist.co'

class AniListClient {
  private client: AxiosInstance
  private requestTimeout: number = 10000
  private backoffMs: number = 1000
  private maxBackoffMs: number = 60000
  private consecutive429s: number = 0

  constructor() {
    this.client = axios.create({
      baseURL: ANILIST_API,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      timeout: this.requestTimeout,
    })
  }

  async getSeasonalAnime(season: string, year: number): Promise<AniListMedia[]> {
    const query = `
      query ($season: MediaSeason, $year: Int, $perPage: Int) {
        Page(page: 1, perPage: $perPage) {
          media(season: $season, seasonYear: $year, type: ANIME, sort: POPULARITY_DESC) {
            id
            title {
              romaji
              english
              native
            }
            coverImage {
              large
              medium
            }
            description
            episodes
            status
            season
            seasonYear
            averageScore
            genres
            isAdult
          }
        }
      }
    `

    try {
      const response = await this.client.post('', {
        query,
        variables: {
          season: season.toUpperCase(),
          year,
          perPage: 50,
        },
      })

      this.consecutive429s = 0
      this.backoffMs = 1000

      return (response.data as AniListSeasonalResponse).data.Page.media
    } catch (error) {
      if (error instanceof AxiosError && error.response?.status === 429) {
        this.consecutive429s++
        const nextBackoff = Math.min(this.backoffMs * 2, this.maxBackoffMs)
        this.backoffMs = nextBackoff
        throw new RateLimitError(
          `Rate limited by AniList. Backoff: ${this.backoffMs}ms`,
          this.backoffMs
        )
      }
      throw error
    }
  }

  getCurrentBackoff(): number {
    return this.backoffMs
  }

  getConsecutive429s(): number {
    return this.consecutive429s
  }
}

export class RateLimitError extends Error {
  backoffMs: number

  constructor(message: string, backoffMs: number) {
    super(message)
    this.name = 'RateLimitError'
    this.backoffMs = backoffMs
  }
}

export const anilistClient = new AniListClient()
export default anilistClient
