import { Coordinates } from './Coordinates'

const EARTH_RADIUS_KM = 6371

/**
 * Immutable value object representing the geographic distance between two points.
 * Construction is only possible through the static factory to ensure valid semantics.
 */
export class Distance {
  readonly kilometers: number

  private constructor(kilometers: number) {
    if (kilometers < 0) {
      throw new RangeError('Distance cannot be negative')
    }
    this.kilometers = kilometers
  }

  /** Computes the Haversine great-circle distance between two coordinates. */
  static between(a: Coordinates, b: Coordinates): Distance {
    const toRad = (deg: number) => (deg * Math.PI) / 180

    const dLat = toRad(b.lat - a.lat)
    const dLng = toRad(b.lng - a.lng)

    const sinDLat = Math.sin(dLat / 2)
    const sinDLng = Math.sin(dLng / 2)

    const haversine =
      sinDLat * sinDLat +
      Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sinDLng * sinDLng

    const angularDistance = 2 * Math.asin(Math.sqrt(haversine))

    return new Distance(EARTH_RADIUS_KM * angularDistance)
  }

  static fromKilometers(km: number): Distance {
    return new Distance(km)
  }

  toString(): string {
    if (this.kilometers < 1) {
      return `${Math.round(this.kilometers * 1000)} m`
    }
    return `${this.kilometers.toFixed(1)} km`
  }
}
