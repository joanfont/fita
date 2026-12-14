/**
 * Immutable value object representing a geographic point.
 * Validates that coordinates are within real-world lat/lng bounds.
 */
export class Coordinates {
  readonly lat: number
  readonly lng: number

  private constructor(lat: number, lng: number) {
    this.lat = lat
    this.lng = lng
  }

  static create(lat: number, lng: number): Coordinates {
    if (lat < -90 || lat > 90) {
      throw new RangeError(`Latitude must be between -90 and 90, got ${lat}`)
    }
    if (lng < -180 || lng > 180) {
      throw new RangeError(`Longitude must be between -180 and 180, got ${lng}`)
    }
    return new Coordinates(lat, lng)
  }

  equals(other: Coordinates): boolean {
    return this.lat === other.lat && this.lng === other.lng
  }

  toPlain(): { lat: number; lng: number } {
    return { lat: this.lat, lng: this.lng }
  }

  toString(): string {
    return `(${this.lat.toFixed(5)}, ${this.lng.toFixed(5)})`
  }
}
