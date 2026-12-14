import { Game } from '../../domain/entities/Game'
import { GameDto } from '../dtos/GameDto'
import { mapGameToDto } from '../dtos/GameDtoMapper'

/**
 * Handles a round ending by timer expiry with no guess placed.
 * The round is revealed with a null guess, scoring 0 points.
 * No marker will be shown on the result map.
 */
export class TimeoutRoundUseCase {
  execute(game: Game): { game: Game; dto: GameDto } {
    game.currentRound.revealWithTimeout()
    return { game, dto: mapGameToDto(game) }
  }
}
