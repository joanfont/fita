import { createContext, useContext } from 'react'
import { GameState } from '../store/gameState'
import { GameAction } from '../store/gameActions'

export interface GameContextValue {
  state: GameState
  dispatch: React.Dispatch<GameAction>
}

export const GameContext = createContext<GameContextValue | null>(null)

/** Hook to access game context; throws if used outside GameProvider. */
export function useGameContext(): GameContextValue {
  const ctx = useContext(GameContext)
  if (!ctx) {
    throw new Error('useGameContext must be used within a <GameProvider>')
  }
  return ctx
}
