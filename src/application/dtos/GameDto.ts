import { Difficulty } from '../../domain/entities/Location'

export interface CoordinatesDto {
  lat: number
  lng: number
}

export interface LocationDto {
  id: string
  name: string
  coordinates: CoordinatesDto
  difficulty: Difficulty
}

export interface GuessDto {
  coordinates: CoordinatesDto
  distanceKm: number
  distanceLabel: string
  score: number
}

export interface RoundDto {
  id: number
  roundNumber: number
  location: LocationDto
  guess: GuessDto | null
  status: 'pending' | 'revealed'
  score: number
}

export interface GameDto {
  id: string
  status: 'idle' | 'playing' | 'finished'
  currentRoundIndex: number
  totalRounds: number
  roundNumber: number
  totalScore: number
  rounds: RoundDto[]
  currentRound: RoundDto
}

export interface GameSummaryDto {
  gameId: string
  totalScore: number
  maxPossibleScore: number
  rounds: RoundSummaryDto[]
}

export interface RoundSummaryDto {
  roundNumber: number
  locationName: string
  guessCoordinates: CoordinatesDto | null
  actualCoordinates: CoordinatesDto
  distanceKm: number
  distanceLabel: string
  score: number
}
