import { Distance } from './Distance'

const MAX_POINTS = 5000
/**
 * Decay rate calibrated to Mallorca's scale (area ~3 640 km², ~100 × 75 km).
 * The island diagonal is ≈ 125 km. With a 10 km decay:
 *   - 10 km away  → ~1 839 pts  (1/e of max)
 *   - 20 km away  →   ~676 pts
 *   - 50 km away  →    ~33 pts
 *   - 125 km away →     ~0 pts
 * Half score (2 500 pts) is reached at ~7 km — appropriately aggressive
 * for an island where the maximum possible error is only ~125 km.
 */
const DECAY_RATE_KM = 10

/**
 * Immutable value object representing the score for a single round guess.
 * Uses exponential decay: score = floor(MAX * e^(-distance / DECAY_RATE))
 */
export class Score {
  readonly points: number

  private constructor(points: number) {
    this.points = points
  }

  /**
   * Calculates score from a distance.
   * - 0 km   → 5000 pts
   * - 5 km   → ~2840 pts
   * - 10 km  → ~1839 pts (1/e decay point)
   * - 20 km  →  ~676 pts
   * - 50 km  →   ~33 pts
   * - 125 km →    ~0 pts (island diagonal)
   */
  static fromDistance(distance: Distance): Score {
    const raw = MAX_POINTS * Math.exp(-distance.kilometers / DECAY_RATE_KM)
    const points = Math.max(0, Math.floor(raw))
    return new Score(points)
  }

  static zero(): Score {
    return new Score(0)
  }

  static max(): Score {
    return new Score(MAX_POINTS)
  }

  add(other: Score): Score {
    return new Score(this.points + other.points)
  }

  toString(): string {
    return `${this.points.toLocaleString()} pts`
  }
}
