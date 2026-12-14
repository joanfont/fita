/**
 * Application-layer port for resolving the nearest available Street View
 * panorama coordinates to a given position.
 *
 * Implemented by StreetViewAdapter in the infrastructure layer.
 */
export interface IStreetViewResolver {
  /**
   * Returns the lat/lng of the nearest Street View panorama to the given
   * coordinates. Throws if no panorama is found within a reasonable radius.
   */
  resolveNearestCoordinates(
    lat: number,
    lng: number,
  ): Promise<{ lat: number; lng: number }>
}
