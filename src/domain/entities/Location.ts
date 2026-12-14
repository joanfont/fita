import { Coordinates } from '../value-objects/Coordinates'

export type Difficulty = 'easy' | 'medium' | 'hard'

/** Represents a real-world location on Mallorca that can be used as a game target. */
export class Location {
  readonly id: string
  readonly name: string
  readonly coordinates: Coordinates
  readonly difficulty: Difficulty

  constructor(params: {
    id: string
    name: string
    coordinates: Coordinates
    difficulty?: Difficulty
  }) {
    this.id = params.id
    this.name = params.name
    this.coordinates = params.coordinates
    this.difficulty = params.difficulty ?? 'medium'
  }

  toString(): string {
    return `${this.name} ${this.coordinates}`
  }
}
