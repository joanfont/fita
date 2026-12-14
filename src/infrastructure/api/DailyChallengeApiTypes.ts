import { Difficulty } from '../../domain/entities/Location'

/** Shape returned by GET /challenge */
export interface DailyChallengeResponse {
  date: string   // "YYYY-MM-DD"
  count: number
  locations: DailyChallengeLocation[]
}

export interface DailyChallengeLocation {
  id: string
  name: string
  latitude: number
  longitude: number
  area: string
  difficulty: Difficulty
}
