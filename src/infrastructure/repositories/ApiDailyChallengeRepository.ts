import { Location } from '../../domain/entities/Location'
import { Coordinates } from '../../domain/value-objects/Coordinates'
import { ILocationRepository } from '../../domain/repositories/ILocationRepository'
import { DailyChallengeResponse } from '../api/DailyChallengeApiTypes'

/**
 * Fetches today's challenge from the remote API (GET /challenge).
 * Results are cached in memory for the lifetime of the page so the network
 * is only hit once per session.
 */
export class ApiDailyChallengeRepository implements ILocationRepository {
  private cache: Location[] | null = null

  constructor(private readonly apiUrl: string) {}

  private async fetch(): Promise<Location[]> {
    if (this.cache) return this.cache

    const now = new Date()
    const dateStr = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, '0'),
      String(now.getDate()).padStart(2, '0'),
    ].join('-')

    const response = await window.fetch(`${this.apiUrl}/challenge?date=${dateStr}`)

    if (!response.ok) {
      throw new Error(
        `Daily challenge API responded with ${response.status}: ${response.statusText}`,
      )
    }

    const data: DailyChallengeResponse = await response.json()

    this.cache = data.locations.map(
      (raw) =>
        new Location({
          id: raw.id,
          name: raw.name,
          coordinates: Coordinates.create(raw.latitude, raw.longitude),
          difficulty: raw.difficulty,
        }),
    )

    return this.cache
  }

  async findAll(): Promise<Location[]> {
    return this.fetch()
  }

  async findById(id: string): Promise<Location | null> {
    const all = await this.fetch()
    return all.find((loc) => loc.id === id) ?? null
  }

  /**
   * Returns all locations from today's challenge.
   * The API already defines the set and count — the `count` param is ignored
   * intentionally, since for a daily challenge the server is the authority.
   */
  async getRandom(_count: number): Promise<Location[]> {
    return this.fetch()
  }
}
