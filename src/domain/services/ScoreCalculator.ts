import { Distance } from '../value-objects/Distance'
import { Score } from '../value-objects/Score'

/**
 * Domain service that converts a distance into a round score.
 * Delegates to Score.fromDistance() to keep the formula co-located with the value object.
 */
export class ScoreCalculator {
  calculate(distance: Distance): Score {
    return Score.fromDistance(distance)
  }
}
