import { Game } from '../../domain/entities/Game'
import { GameDto, GameSummaryDto } from '../../application/dtos/GameDto'
import { PendingGuess } from './gameState'

export type GameAction =
  | { type: 'START_GAME_REQUEST' }
  | { type: 'START_GAME_SUCCESS'; payload: { game: Game; dto: GameDto } }
  | { type: 'START_GAME_FAILURE'; payload: { error: string } }
  | { type: 'SET_PENDING_GUESS'; payload: PendingGuess }
  | { type: 'CLEAR_PENDING_GUESS' }
  | { type: 'SUBMIT_GUESS_SUCCESS'; payload: { game: Game; dto: GameDto } }
  | { type: 'NEXT_ROUND_SUCCESS'; payload: { game: Game; dto: GameDto } }
  | { type: 'GAME_FINISHED'; payload: { game: Game; dto: GameDto; summary: GameSummaryDto } }
  | { type: 'CLEAR_ERROR' }
  | { type: 'TICK' }
  | { type: 'DAY_CHANGED' }
