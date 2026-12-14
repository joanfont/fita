import { describe, it, expect } from 'vitest'
import { Coordinates } from '../../domain/value-objects/Coordinates'
import { Distance } from '../../domain/value-objects/Distance'
import { DistanceCalculator } from '../../domain/services/DistanceCalculator'

describe('DistanceCalculator', () => {
  const calculator = new DistanceCalculator()

  it('returns zero distance for the same point', () => {
    const coords = Coordinates.create(39.695, 2.92)
    const dist = calculator.calculate(coords, coords)
    expect(dist.kilometers).toBe(0)
  })

  it('calculates Palma → Alcúdia as approximately 51 km', () => {
    const palma = Coordinates.create(39.5673, 2.6487)
    const alcudia = Coordinates.create(39.8543, 3.1217)
    const dist = calculator.calculate(palma, alcudia)
    // Haversine: ~50-55 km
    expect(dist.kilometers).toBeGreaterThan(45)
    expect(dist.kilometers).toBeLessThan(60)
  })

  it('calculates Palma → Cap Formentor as approximately 65 km', () => {
    const palma = Coordinates.create(39.5673, 2.6487)
    const formentor = Coordinates.create(39.9555, 3.2124)
    const dist = calculator.calculate(palma, formentor)
    expect(dist.kilometers).toBeGreaterThan(55)
    expect(dist.kilometers).toBeLessThan(80)
  })

  it('is symmetric — distance A→B equals B→A', () => {
    const a = Coordinates.create(39.5673, 2.6487)
    const b = Coordinates.create(39.7697, 2.7158)
    const ab = calculator.calculate(a, b)
    const ba = calculator.calculate(b, a)
    expect(ab.kilometers).toBeCloseTo(ba.kilometers, 8)
  })

  it('Distance.between produces same result as DistanceCalculator', () => {
    const a = Coordinates.create(39.5673, 2.6487)
    const b = Coordinates.create(39.8543, 3.1217)
    const direct = Distance.between(a, b)
    const via = calculator.calculate(a, b)
    expect(direct.kilometers).toBe(via.kilometers)
  })
})

describe('Distance value object', () => {
  it('throws on negative distance', () => {
    expect(() => Distance.fromKilometers(-1)).toThrow(RangeError)
  })

  it('formats < 1 km in metres', () => {
    const d = Distance.fromKilometers(0.3)
    expect(d.toString()).toBe('300 m')
  })

  it('formats >= 1 km with one decimal', () => {
    const d = Distance.fromKilometers(12.456)
    expect(d.toString()).toBe('12.5 km')
  })
})

describe('Coordinates value object', () => {
  it('throws on invalid latitude', () => {
    expect(() => Coordinates.create(91, 0)).toThrow(RangeError)
    expect(() => Coordinates.create(-91, 0)).toThrow(RangeError)
  })

  it('throws on invalid longitude', () => {
    expect(() => Coordinates.create(0, 181)).toThrow(RangeError)
    expect(() => Coordinates.create(0, -181)).toThrow(RangeError)
  })

  it('accepts boundary values', () => {
    expect(() => Coordinates.create(90, 180)).not.toThrow()
    expect(() => Coordinates.create(-90, -180)).not.toThrow()
  })

  it('toPlain returns a plain object', () => {
    const c = Coordinates.create(39.695, 2.92)
    expect(c.toPlain()).toEqual({ lat: 39.695, lng: 2.92 })
  })
})
