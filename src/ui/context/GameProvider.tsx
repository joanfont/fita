import { useReducer, useEffect, useRef } from 'react'
import { GameContext } from './GameContext'
import { gameReducer } from '../store/gameReducer'
import {
  buildInitialState,
  saveGame,
  clearGame,
  todayDateString,
} from '../../infrastructure/persistence/GamePersistence'

interface GameProviderProps {
  children: React.ReactNode
}

export function GameProvider({ children }: GameProviderProps) {
  // Lazy initialiser: reads localStorage once at mount to restore a previous session
  const [state, dispatch] = useReducer(gameReducer, undefined, buildInitialState)

  // Persist state after every meaningful transition
  useEffect(() => {
    saveGame(state)
  }, [state])

  // Track the date at mount so we can detect midnight rollovers while the app
  // is open. Check once per minute — cheap enough and accurate to ±1 min.
  const mountDateRef = useRef(todayDateString())
  useEffect(() => {
    const intervalId = setInterval(() => {
      const current = todayDateString()
      if (current !== mountDateRef.current) {
        mountDateRef.current = current
        clearGame()
        dispatch({ type: 'DAY_CHANGED' })
      }
    }, 60_000)

    return () => clearInterval(intervalId)
  }, [])

  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  )
}
