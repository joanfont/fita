import { GameState, initialGameState, ROUND_DURATION_SECONDS } from './gameState'
import { GameAction } from './gameActions'

/**
 * Pure reducer for all game UI state transitions.
 * No side-effects, no async, no domain logic — just state shape changes.
 */
export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'START_GAME_REQUEST':
      return { ...state, isLoading: true, error: null }

    case 'START_GAME_SUCCESS':
      return {
        ...state,
        isLoading: false,
        game: action.payload.game,
        gameDto: action.payload.dto,
        screen: 'playing',
        pendingGuess: null,
        summary: null,
        error: null,
        timeRemaining: ROUND_DURATION_SECONDS,
      }

    case 'START_GAME_FAILURE':
      return { ...state, isLoading: false, error: action.payload.error }

    case 'SET_PENDING_GUESS':
      return { ...state, pendingGuess: action.payload }

    case 'CLEAR_PENDING_GUESS':
      return { ...state, pendingGuess: null }

    case 'SUBMIT_GUESS_SUCCESS':
      return {
        ...state,
        game: action.payload.game,
        gameDto: action.payload.dto,
        screen: 'round-result',
        pendingGuess: null,
      }

    case 'NEXT_ROUND_SUCCESS':
      return {
        ...state,
        game: action.payload.game,
        gameDto: action.payload.dto,
        screen: 'playing',
        pendingGuess: null,
        timeRemaining: ROUND_DURATION_SECONDS,
      }

    case 'GAME_FINISHED':
      return {
        ...state,
        game: action.payload.game,
        gameDto: action.payload.dto,
        summary: action.payload.summary,
        screen: 'summary',
      }

    case 'CLEAR_ERROR':
      return { ...state, error: null }

    case 'TICK':
      return { ...state, timeRemaining: Math.max(0, state.timeRemaining - 1) }

    case 'DAY_CHANGED':
      // A new day has started — reset everything so the new challenge can be played
      return { ...initialGameState }

    default: {
      // Exhaustive check — TypeScript will error if any action is unhandled
      const _exhaustive: never = action
      return state
      // eslint-disable-next-line no-unreachable
      void _exhaustive
    }
  }
}

export { initialGameState }
