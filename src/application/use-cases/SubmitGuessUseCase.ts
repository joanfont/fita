import { Game } from '../../domain/entities/Game'
import { Guess } from '../../domain/entities/Guess'
import { Coordinates } from '../../domain/value-objects/Coordinates'
import { DistanceCalculator } from '../../domain/services/DistanceCalculator'
import { ScoreCalculator } from '../../domain/services/ScoreCalculator'
import { GameDto } from '../dtos/GameDto'
import { mapGameToDto } from '../dtos/GameDtoMapper'

interface SubmitGuessInput {
  lat: number
  lng: number
}

/**
 * Records the player's guess for the current round:
 * 1. Creates Coordinates from raw lat/lng.
 * 2. Computes Haversine distance to the actual location.
 * 3. Derives a score from that distance.
 * 4. Reveals the current round with the constructed Guess.
 * 5. Returns updated DTOs.
 */
export class SubmitGuessUseCase {
  private readonly distanceCalculator = new DistanceCalculator()
  private readonly scoreCalculator = new ScoreCalculator()

  execute(
    game: Game,
    input: SubmitGuessInput,
  ): { game: Game; dto: GameDto } {
    const guessCoords = Coordinates.create(input.lat, input.lng)
    const actualCoords = game.currentRound.location.coordinates

    const distance = this.distanceCalculator.calculate(guessCoords, actualCoords)
    const score = this.scoreCalculator.calculate(distance)

    const guess = new Guess({ coordinates: guessCoords, distance, score })
    game.currentRound.reveal(guess)

    return { game, dto: mapGameToDto(game) }
  }
}
