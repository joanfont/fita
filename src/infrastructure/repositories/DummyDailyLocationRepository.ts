import { Location } from '../../domain/entities/Location'
import { Coordinates } from '../../domain/value-objects/Coordinates'
import { ILocationRepository } from '../../domain/repositories/ILocationRepository'
import { MALLORCA_LOCATIONS } from '../data/mallorca-locations'

/**
 * Offline / development stand-in for the daily challenge API.
 *
 * Uses a deterministic seed derived from the current date (YYYY-MM-DD) so
 * the "challenge" is consistent throughout a day but changes every midnight,
 * faithfully mimicking the behaviour of a real daily-challenge endpoint.
 *
 * Algorithm: mulberry32 PRNG seeded with a djb2 hash of the date string.
 */
export class DummyDailyLocationRepository implements ILocationRepository {
  private readonly locations: Location[]

  constructor() {
    this.locations = MALLORCA_LOCATIONS.map(
      (raw) =>
        new Location({
          id: raw.id,
          name: raw.name,
          coordinates: Coordinates.create(raw.lat, raw.lng),
          difficulty: raw.difficulty,
        }),
    )
  }

  /** djb2 hash → 32-bit unsigned integer, stable across JS engines. */
  private static hashDate(dateStr: string): number {
    let h = 5381
    for (let i = 0; i < dateStr.length; i++) {
      h = ((h << 5) + h + dateStr.charCodeAt(i)) >>> 0
    }
    return h
  }

  /** mulberry32 — fast, seedable, good distribution for our use-case. */
  private static makeRng(seed: number): () => number {
    let s = seed >>> 0
    return () => {
      s += 0x6d2b79f5
      let t = Math.imul(s ^ (s >>> 15), 1 | s)
      t ^= t + Math.imul(t ^ (t >>> 7), 61 | t)
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296
    }
  }

  private getDailyLocations(count: number): Location[] {
    const today = new Date().toISOString().slice(0, 10) // "YYYY-MM-DD"
    const seed = DummyDailyLocationRepository.hashDate(today)
    const rng = DummyDailyLocationRepository.makeRng(seed)

    const pool = [...this.locations]

    // Seeded Fisher-Yates shuffle
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1))
      ;[pool[i], pool[j]] = [pool[j]!, pool[i]!]
    }

    return pool.slice(0, count)
  }

  async findAll(): Promise<Location[]> {
    return [...this.locations]
  }

  async findById(id: string): Promise<Location | null> {
    return this.locations.find((loc) => loc.id === id) ?? null
  }

  async getRandom(count: number): Promise<Location[]> {
    if (count > this.locations.length) {
      throw new Error(
        `Requested ${count} locations but only ${this.locations.length} are available`,
      )
    }
    return this.getDailyLocations(count)
  }
}
