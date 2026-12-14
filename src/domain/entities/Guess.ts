import { Coordinates } from '../value-objects/Coordinates'
import { Distance } from '../value-objects/Distance'
import { Score } from '../value-objects/Score'

/**
 * Represents the player's submitted guess for a single round.
 * Immutable once created — all validation happens at construction time.
 */
export class Guess {
  readonly coordinates: Coordinates
  readonly distance: Distance
  readonly score: Score

  constructor(params: {
    coordinates: Coordinates
    distance: Distance
    score: Score
  }) {
    this.coordinates = params.coordinates
    this.distance = params.distance
    this.score = params.score
  }
}
