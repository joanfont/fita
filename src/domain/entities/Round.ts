import { Location } from './Location'
import { Guess } from './Guess'
import { Score } from '../value-objects/Score'

export type RoundStatus = 'pending' | 'revealed'

/**
 * A single round of the game.
 * Transitions from 'pending' (awaiting a guess) to 'revealed' (guess submitted).
 */
export class Round {
  readonly id: number
  readonly location: Location
  private _guess: Guess | null = null
  private _status: RoundStatus = 'pending'

  constructor(id: number, location: Location) {
    this.id = id
    this.location = location
  }

  get guess(): Guess | null {
    return this._guess
  }

  get status(): RoundStatus {
    return this._status
  }

  get isRevealed(): boolean {
    return this._status === 'revealed'
  }

  get score(): Score {
    return this._guess?.score ?? Score.zero()
  }

  /**
   * Records the player's guess and transitions the round to 'revealed'.
   * A round can only be revealed once.
   */
  reveal(guess: Guess): void {
    if (this._status === 'revealed') {
      throw new Error(`Round ${this.id} has already been revealed`)
    }
    this._guess = guess
    this._status = 'revealed'
  }

  /**
   * Transitions the round to 'revealed' without a guess (timer expiry).
   * Score will be 0 and no guess marker is shown on the result map.
   */
  revealWithTimeout(): void {
    if (this._status === 'revealed') {
      throw new Error(`Round ${this.id} has already been revealed`)
    }
    this._guess = null
    this._status = 'revealed'
  }
}
