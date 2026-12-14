import { Game } from '../../domain/entities/Game'
import { GameSummaryDto, RoundSummaryDto } from '../dtos/GameDto'

const MAX_POINTS_PER_ROUND = 5000

/**
 * Builds a final game summary DTO for display on the results screen.
 */
export class GetGameSummaryUseCase {
  execute(game: Game): GameSummaryDto {
    const rounds: RoundSummaryDto[] = Array.from(game.rounds).map((round, i) => ({
      roundNumber: i + 1,
      locationName: round.location.name,
      guessCoordinates: round.guess?.coordinates.toPlain() ?? null,
      actualCoordinates: round.location.coordinates.toPlain(),
      distanceKm: round.guess?.distance.kilometers ?? 0,
      distanceLabel: round.guess?.distance.toString() ?? '—',
      score: round.score.points,
    }))

    return {
      gameId: game.id,
      totalScore: game.totalScore.points,
      maxPossibleScore: game.totalRounds * MAX_POINTS_PER_ROUND,
      rounds,
    }
  }
}
