import { Game } from '../../domain/entities/Game'
import { GameDto, GameSummaryDto } from '../../application/dtos/GameDto'

/** Describes what phase the UI is in, separate from the domain Game.status. */
export type Screen = 'welcome' | 'playing' | 'round-result' | 'summary'

export interface PendingGuess {
  lat: number
  lng: number
}

export const ROUND_DURATION_SECONDS = 60

export interface GameState {
  screen: Screen
  /** The live domain Game aggregate. Null until a game is started. */
  game: Game | null
  /** Serialisable snapshot used exclusively by the UI — derives from game. */
  gameDto: GameDto | null
  /** Summary built after the final round. */
  summary: GameSummaryDto | null
  /** Coordinates the player has clicked on the map, not yet confirmed. */
  pendingGuess: PendingGuess | null
  /** True while an async operation (e.g., starting game) is in-flight. */
  isLoading: boolean
  /** Non-null when an error has occurred. */
  error: string | null
  /** Seconds remaining in the current round countdown. */
  timeRemaining: number
}

export const initialGameState: GameState = {
  screen: 'welcome',
  game: null,
  gameDto: null,
  summary: null,
  pendingGuess: null,
  isLoading: false,
  error: null,
  timeRemaining: ROUND_DURATION_SECONDS,
}
