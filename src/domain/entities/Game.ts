import { Round } from './Round'
import { Score } from '../value-objects/Score'

export type GameStatus = 'idle' | 'playing' | 'finished'

/**
 * Aggregate root that encapsulates the full lifecycle of a game session.
 * Owns the collection of rounds and enforces game-state transitions.
 */
export class Game {
  readonly id: string
  private readonly _rounds: Round[]
  private _currentRoundIndex: number = 0
  private _status: GameStatus = 'idle'

  constructor(id: string, rounds: Round[]) {
    if (rounds.length === 0) {
      throw new Error('A game must have at least one round')
    }
    this.id = id
    this._rounds = [...rounds]
  }

  get status(): GameStatus {
    return this._status
  }

  get rounds(): ReadonlyArray<Round> {
    return this._rounds
  }

  get currentRoundIndex(): number {
    return this._currentRoundIndex
  }

  get currentRound(): Round {
    const round = this._rounds[this._currentRoundIndex]
    if (!round) {
      throw new Error('No current round available')
    }
    return round
  }

  get roundNumber(): number {
    return this._currentRoundIndex + 1
  }

  get totalRounds(): number {
    return this._rounds.length
  }

  get isLastRound(): boolean {
    return this._currentRoundIndex === this._rounds.length - 1
  }

  get totalScore(): Score {
    return this._rounds
      .filter((r) => r.isRevealed)
      .reduce((acc, r) => acc.add(r.score), Score.zero())
  }

  /** Starts the game. Must be called before play begins. */
  start(): void {
    if (this._status !== 'idle') {
      throw new Error('Game has already been started')
    }
    this._status = 'playing'
  }

  /**
   * Advances to the next round.
   * Throws if the current round has not been revealed yet,
   * or if the game is already on the last round.
   */
  advance(): void {
    if (!this.currentRound.isRevealed) {
      throw new Error('Cannot advance before the current round is revealed')
    }
    if (this.isLastRound) {
      throw new Error('Cannot advance past the final round — call finish() instead')
    }
    this._currentRoundIndex++
  }

  /** Marks the game as finished after the final round is revealed. */
  finish(): void {
    if (!this.currentRound.isRevealed) {
      throw new Error('Cannot finish before the final round is revealed')
    }
    this._status = 'finished'
  }
}
