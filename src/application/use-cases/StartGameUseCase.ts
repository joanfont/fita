import { Game } from '../../domain/entities/Game'
import { Round } from '../../domain/entities/Round'
import { Location } from '../../domain/entities/Location'
import { Coordinates } from '../../domain/value-objects/Coordinates'
import { ILocationRepository } from '../../domain/repositories/ILocationRepository'
import { IStreetViewResolver } from '../ports/IStreetViewResolver'
import { GameDto } from '../dtos/GameDto'
import { mapGameToDto } from '../dtos/GameDtoMapper'

interface StartGameInput {
  roundCount: number
}

/**
 * Initialises a new game by selecting locations and snapping each one to its
 * nearest Street View panorama position (resolved in parallel).
 * Scoring will be calculated against the actual panorama coordinates so the
 * player is always judged on what they see, not the raw API coordinates.
 */
export class StartGameUseCase {
  constructor(
    private readonly locationRepository: ILocationRepository,
    private readonly streetViewResolver: IStreetViewResolver,
  ) {}

  async execute(input: StartGameInput): Promise<{ game: Game; dto: GameDto }> {
    const { roundCount } = input
    if (roundCount < 1 || roundCount > 20) {
      throw new RangeError(`Round count must be between 1 and 20, got ${roundCount}`)
    }

    const locations = await this.locationRepository.getRandom(roundCount)

    if (locations.length < roundCount) {
      throw new Error(
        `Not enough locations in the repository. Requested ${roundCount}, got ${locations.length}`,
      )
    }

    // Resolve all panoramas in parallel — each location is snapped to its
    // nearest available Street View position before the game starts.
    const snappedLocations = await Promise.all(
      locations.map(async (loc) => {
        try {
          const snapped = await this.streetViewResolver.resolveNearestCoordinates(
            loc.coordinates.lat,
            loc.coordinates.lng,
          )
          // Only rebuild if the coordinates actually moved
          const coordsChanged =
            snapped.lat !== loc.coordinates.lat ||
            snapped.lng !== loc.coordinates.lng
          if (!coordsChanged) return loc

          return new Location({
            id: loc.id,
            name: loc.name,
            coordinates: Coordinates.create(snapped.lat, snapped.lng),
            difficulty: loc.difficulty,
          })
        } catch {
          // If resolution fails, keep the original coords — the StreetViewScene
          // will show its own error state for that individual round.
          return loc
        }
      }),
    )

    const rounds = snappedLocations.map((loc, i) => new Round(i + 1, loc))
    const gameId = `game-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    const game = new Game(gameId, rounds)
    game.start()

    return { game, dto: mapGameToDto(game) }
  }
}
