import { Location } from '../entities/Location'

/**
 * Port (outbound) — defines the contract for location data access.
 * Concrete adapters live in the infrastructure layer.
 */
export interface ILocationRepository {
  /** Returns all available locations. */
  findAll(): Promise<Location[]>

  /** Returns `count` distinct locations chosen at random. */
  getRandom(count: number): Promise<Location[]>

  /** Returns a single location by id, or null if not found. */
  findById(id: string): Promise<Location | null>
}
