import { Location } from '../../domain/entities/Location'
import { Coordinates } from '../../domain/value-objects/Coordinates'
import { ILocationRepository } from '../../domain/repositories/ILocationRepository'
import { MALLORCA_LOCATIONS } from '../data/mallorca-locations'

/**
 * In-memory adapter for ILocationRepository.
 * Hydrates domain entities from the static Mallorca dataset.
 */
export class InMemoryLocationRepository implements ILocationRepository {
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

  async findAll(): Promise<Location[]> {
    return [...this.locations]
  }

  async findById(id: string): Promise<Location | null> {
    return this.locations.find((loc) => loc.id === id) ?? null
  }

  /**
   * Returns `count` distinct locations chosen with a Fisher-Yates shuffle.
   * Throws if the repository has fewer locations than requested.
   */
  async getRandom(count: number): Promise<Location[]> {
    if (count > this.locations.length) {
      throw new Error(
        `Requested ${count} locations but only ${this.locations.length} are available`,
      )
    }

    // Defensive copy so we don't mutate the source array
    const pool = [...this.locations]

    // Fisher-Yates shuffle
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[pool[i], pool[j]] = [pool[j]!, pool[i]!]
    }

    return pool.slice(0, count)
  }
}
