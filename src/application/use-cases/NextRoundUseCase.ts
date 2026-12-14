import { Game } from '../../domain/entities/Game'
import { GameDto } from '../dtos/GameDto'
import { mapGameToDto } from '../dtos/GameDtoMapper'

/**
 * Advances the game to the next round, or finishes the game if
 * the current round is the last one.
 */
export class NextRoundUseCase {
  execute(game: Game): { game: Game; dto: GameDto } {
    if (game.isLastRound) {
      game.finish()
    } else {
      game.advance()
    }
    return { game, dto: mapGameToDto(game) }
  }
}
