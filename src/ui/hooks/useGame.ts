import { useCallback, useEffect } from 'react'
import { useGameContext } from '../context/GameContext'
import {
  startGameUseCase,
  submitGuessUseCase,
  timeoutRoundUseCase,
  nextRoundUseCase,
  getGameSummaryUseCase,
} from '../../infrastructure/container'
import { GameState } from '../store/gameState'

const ROUND_COUNT = 5

/**
 * Primary game hook — the only place that invokes application use-cases.
 * Keeps all async orchestration out of React components.
 */
export function useGame() {
  const { state, dispatch } = useGameContext()

  const startGame = useCallback(async () => {
    dispatch({ type: 'START_GAME_REQUEST' })
    try {
      const { game, dto } = await startGameUseCase.execute({ roundCount: ROUND_COUNT })
      dispatch({ type: 'START_GAME_SUCCESS', payload: { game, dto } })
    } catch (err) {
      dispatch({
        type: 'START_GAME_FAILURE',
        payload: { error: err instanceof Error ? err.message : 'Failed to start game' },
      })
    }
  }, [dispatch])

  const setPendingGuess = useCallback(
    (lat: number, lng: number) => {
      dispatch({ type: 'SET_PENDING_GUESS', payload: { lat, lng } })
    },
    [dispatch],
  )

  const clearPendingGuess = useCallback(() => {
    dispatch({ type: 'CLEAR_PENDING_GUESS' })
  }, [dispatch])

  const submitGuess = useCallback(() => {
    const { game, pendingGuess } = state
    if (!game || !pendingGuess) return

    const { game: updatedGame, dto } = submitGuessUseCase.execute(game, pendingGuess)
    dispatch({ type: 'SUBMIT_GUESS_SUCCESS', payload: { game: updatedGame, dto } })
  }, [state, dispatch])

  const nextRound = useCallback(() => {
    const { game } = state
    if (!game) return

    const { game: updatedGame, dto } = nextRoundUseCase.execute(game)

    if (updatedGame.status === 'finished') {
      const summary = getGameSummaryUseCase.execute(updatedGame)
      dispatch({
        type: 'GAME_FINISHED',
        payload: { game: updatedGame, dto, summary },
      })
    } else {
      dispatch({ type: 'NEXT_ROUND_SUCCESS', payload: { game: updatedGame, dto } })
    }
  }, [state, dispatch])

  const clearError = useCallback(() => {
    dispatch({ type: 'CLEAR_ERROR' })
  }, [dispatch])

  // ── Timer ──────────────────────────────────────────────────────────────────
  // Tick every second while a round is active.
  useEffect(() => {
    if (state.screen !== 'playing') return
    const id = setInterval(() => dispatch({ type: 'TICK' }), 1000)
    return () => clearInterval(id)
  }, [state.screen, dispatch])

  // Auto-submit when the countdown reaches zero.
  useEffect(() => {
    if (state.screen !== 'playing' || state.timeRemaining > 0) return
    if (!state.game) return
    if (state.pendingGuess) {
      // Player placed a pin — submit it normally
      const { game: updated, dto } = submitGuessUseCase.execute(state.game, state.pendingGuess)
      dispatch({ type: 'SUBMIT_GUESS_SUCCESS', payload: { game: updated, dto } })
    } else {
      // No guess placed — reveal with 0 pts, no marker
      const { game: updated, dto } = timeoutRoundUseCase.execute(state.game)
      dispatch({ type: 'SUBMIT_GUESS_SUCCESS', payload: { game: updated, dto } })
    }
  }, [state.screen, state.timeRemaining, state.game, state.pendingGuess, dispatch])

  return {
    // State
    screen: state.screen,
    gameDto: state.gameDto,
    summary: state.summary,
    pendingGuess: state.pendingGuess,
    isLoading: state.isLoading,
    error: state.error,
    timeRemaining: state.timeRemaining,
    // Derived convenience flags
    canSubmit: state.pendingGuess !== null && state.screen === 'playing',
    // Actions
    startGame,
    setPendingGuess,
    clearPendingGuess,
    submitGuess,
    nextRound,
    clearError,
  }
}

// Re-export state type for convenience
export type { GameState }
