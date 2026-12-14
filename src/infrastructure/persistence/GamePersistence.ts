import { Game } from '../../domain/entities/Game'
import { Round } from '../../domain/entities/Round'
import { Location } from '../../domain/entities/Location'
import { Guess } from '../../domain/entities/Guess'
import { Coordinates } from '../../domain/value-objects/Coordinates'
import { Distance } from '../../domain/value-objects/Distance'
import { Score } from '../../domain/value-objects/Score'
import { GameDto, GameSummaryDto } from '../../application/dtos/GameDto'
import { Screen, PendingGuess, GameState, initialGameState } from '../../ui/store/gameState'

const STORAGE_KEY = 'fita-game'
const SCHEMA_VERSION = 1

/** Returns today's date as a YYYY-MM-DD string in the local timezone. */
export function todayDateString(): string {
  const now = new Date()
  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('-')
}

interface PersistedSnapshot {
  v: number
  /** ISO date (YYYY-MM-DD) of the day the snapshot was saved. */
  date: string
  screen: Screen
  gameDto: GameDto
  summary: GameSummaryDto | null
  pendingGuess: PendingGuess | null
}

/**
 * Reconstructs the full `Game` domain aggregate from a plain `GameDto`.
 * Each round is rebuilt with its location, and revealed rounds have their
 * guess restored so that score totals and advance logic remain correct.
 */
function restoreGameFromDto(dto: GameDto): Game {
  const rounds = dto.rounds.map((rDto) => {
    const location = new Location({
      id: rDto.location.id,
      name: rDto.location.name,
      coordinates: Coordinates.create(
        rDto.location.coordinates.lat,
        rDto.location.coordinates.lng,
      ),
      difficulty: rDto.location.difficulty,
    })

    const round = new Round(rDto.id, location)

    if (rDto.status === 'revealed' && rDto.guess) {
      const coords = Coordinates.create(
        rDto.guess.coordinates.lat,
        rDto.guess.coordinates.lng,
      )
      const dist = Distance.fromKilometers(rDto.guess.distanceKm)
      const score = Score.fromDistance(dist)
      round.reveal(new Guess({ coordinates: coords, distance: dist, score }))
    } else if (rDto.status === 'revealed' && !rDto.guess) {
      // Round was revealed via timeout (no guess placed) — restore that state
      round.revealWithTimeout()
    }

    return round
  })

  const game = new Game(dto.id, rounds)
  game.start()

  // Advance through completed rounds to reach the persisted round index.
  // advance() requires the current round to be already revealed — which
  // we guaranteed above for all indices < currentRoundIndex.
  for (let i = 0; i < dto.currentRoundIndex; i++) {
    game.advance()
  }

  if (dto.status === 'finished') {
    game.finish()
  }

  return game
}

/**
 * Persists the relevant slices of game state.
 * Called whenever a meaningful state transition occurs.
 * Clears storage if there is no active game.
 */
export function saveGame(state: GameState): void {
  try {
    if (!state.gameDto || state.screen === 'welcome') {
      clearGame()
      return
    }

    const snapshot: PersistedSnapshot = {
      v: SCHEMA_VERSION,
      date: todayDateString(),
      screen: state.screen,
      gameDto: state.gameDto,
      summary: state.summary,
      pendingGuess: state.pendingGuess,
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot))
  } catch {
    // localStorage unavailable (e.g. private browsing quota exceeded) — silently ignore
  }
}

/**
 * Attempts to restore a previous game session from localStorage.
 * Returns the full `GameState` override if a valid snapshot is found,
 * or `null` if there is nothing to restore.
 */
export function loadGame(): Partial<GameState> | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null

    const snapshot = JSON.parse(raw) as PersistedSnapshot

    // Ignore snapshots from incompatible schema versions
    if (snapshot.v !== SCHEMA_VERSION) {
      clearGame()
      return null
    }

    // Discard snapshots from a previous day — a new challenge awaits
    if (snapshot.date !== todayDateString()) {
      clearGame()
      return null
    }

    const game = restoreGameFromDto(snapshot.gameDto)

    return {
      screen: snapshot.screen,
      game,
      gameDto: snapshot.gameDto,
      summary: snapshot.summary,
      pendingGuess: snapshot.pendingGuess,
    }
  } catch {
    clearGame()
    return null
  }
}

/** Removes the persisted game snapshot. */
export function clearGame(): void {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // ignore
  }
}

/**
 * Builds the initial `GameState` by merging localStorage data
 * over the clean default. Used as the lazy initialiser of `useReducer`.
 */
export function buildInitialState(): GameState {
  const restored = loadGame()
  if (!restored) return { ...initialGameState }
  return { ...initialGameState, ...restored }
}
