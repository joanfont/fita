import { Coordinates } from '../value-objects/Coordinates'
import { Distance } from '../value-objects/Distance'

/**
 * Domain service for computing geographic distance between two coordinates.
 * Wraps Distance.between() with a named service boundary,
 * making the intent explicit in application-layer use-cases.
 */
export class DistanceCalculator {
  calculate(from: Coordinates, to: Coordinates): Distance {
    return Distance.between(from, to)
  }
}
