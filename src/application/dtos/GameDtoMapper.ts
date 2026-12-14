import { Game } from '../../domain/entities/Game'
import { Round } from '../../domain/entities/Round'
import { GameDto, RoundDto } from './GameDto'

/** Converts domain entities to plain DTOs consumed by the UI layer. */
export function mapRoundToDto(round: Round, index: number): RoundDto {
  return {
    id: round.id,
    roundNumber: index + 1,
    location: {
      id: round.location.id,
      name: round.location.name,
      coordinates: round.location.coordinates.toPlain(),
      difficulty: round.location.difficulty,
    },
    guess: round.guess
      ? {
          coordinates: round.guess.coordinates.toPlain(),
          distanceKm: round.guess.distance.kilometers,
          distanceLabel: round.guess.distance.toString(),
          score: round.guess.score.points,
        }
      : null,
    status: round.status,
    score: round.score.points,
  }
}

export function mapGameToDto(game: Game): GameDto {
  const rounds = Array.from(game.rounds).map((r, i) => mapRoundToDto(r, i))
  return {
    id: game.id,
    status: game.status,
    currentRoundIndex: game.currentRoundIndex,
    totalRounds: game.totalRounds,
    roundNumber: game.roundNumber,
    totalScore: game.totalScore.points,
    rounds,
    currentRound: rounds[game.currentRoundIndex]!,
  }
}
