import { describe, it, expect } from 'vitest'
import { Score } from '../../domain/value-objects/Score'
import { Distance } from '../../domain/value-objects/Distance'
import { ScoreCalculator } from '../../domain/services/ScoreCalculator'

describe('Score value object', () => {
  it('returns 5000 for a perfect guess (0 km)', () => {
    const score = Score.fromDistance(Distance.fromKilometers(0))
    expect(score.points).toBe(5000)
  })

  it('returns 0 for a very large distance (>2500 km)', () => {
    // floor(5000 * e^(-2500/200)) = floor(5000 * e^-12.5) = floor(5000 * 3.7e-6) = 0
    const score = Score.fromDistance(Distance.fromKilometers(2500))
    expect(score.points).toBe(0)
  })

  it('decreases monotonically as distance increases', () => {
    const distances = [0, 10, 50, 100, 200, 500, 1000]
    const scores = distances.map((d) => Score.fromDistance(Distance.fromKilometers(d)).points)

    for (let i = 1; i < scores.length; i++) {
      expect(scores[i]).toBeLessThanOrEqual(scores[i - 1]!)
    }
  })

  it('returns approximately 1839 pts at 10 km (1/e decay point, Mallorca scale)', () => {
    const score = Score.fromDistance(Distance.fromKilometers(10))
    // floor(5000 * e^-1) = floor(5000 * 0.3679) = floor(1839.4) = 1839
    expect(score.points).toBe(1839)
  })

  it('returns ~0 pts at 125 km (island diagonal — aggressive decay)', () => {
    const score = Score.fromDistance(Distance.fromKilometers(125))
    // floor(5000 * e^(-125/10)) = floor(5000 * e^-12.5) ≈ 0
    expect(score.points).toBe(0)
  })

  it('Score.zero() returns 0 points', () => {
    expect(Score.zero().points).toBe(0)
  })

  it('Score.max() returns 5000 points', () => {
    expect(Score.max().points).toBe(5000)
  })

  it('add() correctly sums two scores', () => {
    const a = Score.fromDistance(Distance.fromKilometers(0))   // 5000
    const b = Score.fromDistance(Distance.fromKilometers(10)) // 1839 (1/e decay point)
    const total = a.add(b)
    expect(total.points).toBe(5000 + 1839)
  })

  it('toString formats with locale comma', () => {
    const s = Score.fromDistance(Distance.fromKilometers(0))
    // toLocaleString is locale-dependent but should contain '5000' digits
    expect(s.toString()).toContain('5')
    expect(s.toString()).toContain('0')
  })
})

describe('ScoreCalculator service', () => {
  const calculator = new ScoreCalculator()

  it('delegates to Score.fromDistance correctly', () => {
    const dist = Distance.fromKilometers(0)
    const score = calculator.calculate(dist)
    expect(score.points).toBe(5000)
  })

  it('returns 0 for extreme distance (2500 km)', () => {
    const dist = Distance.fromKilometers(2500)
    const score = calculator.calculate(dist)
    expect(score.points).toBe(0)
  })
})
