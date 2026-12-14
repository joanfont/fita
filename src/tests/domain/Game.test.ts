import { describe, it, expect } from 'vitest'
import { Game } from '../../domain/entities/Game'
import { Round } from '../../domain/entities/Round'
import { Location } from '../../domain/entities/Location'
import { Coordinates } from '../../domain/value-objects/Coordinates'
import { Guess } from '../../domain/entities/Guess'
import { Distance } from '../../domain/value-objects/Distance'
import { Score } from '../../domain/value-objects/Score'

function makeLocation(id: string): Location {
  return new Location({
    id,
    name: `Location ${id}`,
    coordinates: Coordinates.create(39.5, 2.9),
  })
}

function makeGuess(distanceKm: number): Guess {
  const d = Distance.fromKilometers(distanceKm)
  return new Guess({
    coordinates: Coordinates.create(39.6, 2.8),
    distance: d,
    score: Score.fromDistance(d),
  })
}

describe('Game entity', () => {
  it('cannot be created with zero rounds', () => {
    expect(() => new Game('g1', [])).toThrow()
  })

  it('starts in idle status', () => {
    const game = new Game('g1', [new Round(1, makeLocation('loc1'))])
    expect(game.status).toBe('idle')
  })

  it('transitions to playing after start()', () => {
    const game = new Game('g1', [new Round(1, makeLocation('loc1'))])
    game.start()
    expect(game.status).toBe('playing')
  })

  it('cannot be started twice', () => {
    const game = new Game('g1', [new Round(1, makeLocation('loc1'))])
    game.start()
    expect(() => game.start()).toThrow()
  })

  it('reports correct roundNumber (1-indexed)', () => {
    const game = new Game('g1', [new Round(1, makeLocation('loc1'))])
    game.start()
    expect(game.roundNumber).toBe(1)
  })

  it('isLastRound is true for a 1-round game', () => {
    const game = new Game('g1', [new Round(1, makeLocation('loc1'))])
    game.start()
    expect(game.isLastRound).toBe(true)
  })

  it('isLastRound is false when rounds remain', () => {
    const rounds = [new Round(1, makeLocation('l1')), new Round(2, makeLocation('l2'))]
    const game = new Game('g1', rounds)
    game.start()
    expect(game.isLastRound).toBe(false)
  })

  it('cannot advance before current round is revealed', () => {
    const rounds = [new Round(1, makeLocation('l1')), new Round(2, makeLocation('l2'))]
    const game = new Game('g1', rounds)
    game.start()
    expect(() => game.advance()).toThrow()
  })

  it('advances to the next round after reveal', () => {
    const rounds = [new Round(1, makeLocation('l1')), new Round(2, makeLocation('l2'))]
    const game = new Game('g1', rounds)
    game.start()
    game.currentRound.reveal(makeGuess(10))
    game.advance()
    expect(game.roundNumber).toBe(2)
  })

  it('cannot advance past the final round', () => {
    const rounds = [new Round(1, makeLocation('l1')), new Round(2, makeLocation('l2'))]
    const game = new Game('g1', rounds)
    game.start()
    game.currentRound.reveal(makeGuess(10))
    game.advance()
    game.currentRound.reveal(makeGuess(20))
    expect(() => game.advance()).toThrow()
  })

  it('finishes after the final round is revealed', () => {
    const game = new Game('g1', [new Round(1, makeLocation('l1'))])
    game.start()
    game.currentRound.reveal(makeGuess(5))
    game.finish()
    expect(game.status).toBe('finished')
  })

  it('totalScore sums all revealed round scores', () => {
    const rounds = [
      new Round(1, makeLocation('l1')),
      new Round(2, makeLocation('l2')),
    ]
    const game = new Game('g1', rounds)
    game.start()

    const guess1 = makeGuess(0)  // 5000 pts
    const guess2 = makeGuess(10) // 1839 pts (1/e decay point on Mallorca scale)

    game.currentRound.reveal(guess1)
    game.advance()
    game.currentRound.reveal(guess2)

    expect(game.totalScore.points).toBe(5000 + 1839)
  })

  it('totalScore is 0 before any round is revealed', () => {
    const game = new Game('g1', [new Round(1, makeLocation('l1'))])
    game.start()
    expect(game.totalScore.points).toBe(0)
  })
})

describe('Round entity', () => {
  it('starts in pending status', () => {
    const round = new Round(1, makeLocation('l1'))
    expect(round.status).toBe('pending')
  })

  it('transitions to revealed after reveal()', () => {
    const round = new Round(1, makeLocation('l1'))
    round.reveal(makeGuess(15))
    expect(round.status).toBe('revealed')
    expect(round.isRevealed).toBe(true)
  })

  it('cannot be revealed twice', () => {
    const round = new Round(1, makeLocation('l1'))
    round.reveal(makeGuess(15))
    expect(() => round.reveal(makeGuess(20))).toThrow()
  })

  it('score returns zero before reveal', () => {
    const round = new Round(1, makeLocation('l1'))
    expect(round.score.points).toBe(0)
  })

  it('score returns guess score after reveal', () => {
    const round = new Round(1, makeLocation('l1'))
    const guess = makeGuess(0) // 5000 pts
    round.reveal(guess)
    expect(round.score.points).toBe(5000)
  })
})
