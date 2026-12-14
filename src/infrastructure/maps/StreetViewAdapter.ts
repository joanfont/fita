import { IStreetViewResolver } from '../../application/ports/IStreetViewResolver'

/**
 * Infrastructure adapter for the Google Maps Street View Service.
 *
 * Responsibilities:
 * - Wraps the imperative google.maps.StreetViewService into a Promise-based API.
 * - Searches for a panorama near the given coordinates within a configurable radius.
 * - Falls back gracefully when no Street View is available at an exact position.
 */

export interface PanoramaResult {
  panoId: string
  lat: number
  lng: number
  heading: number
  pitch: number
}

const DEFAULT_RADIUS_METERS = 50_000 // 50 km — generous for curated Mallorca pool
const PREFERRED_RADIUS_METERS = 5_000 //  5 km — try close first

export class StreetViewAdapter implements IStreetViewResolver {
  private service: google.maps.StreetViewService | null = null

  private getService(): google.maps.StreetViewService {
    if (!this.service) {
      this.service = new google.maps.StreetViewService()
    }
    return this.service
  }

  /**
   * Implements IStreetViewResolver: returns only the snapped lat/lng.
   * Used by StartGameUseCase to normalise location coordinates before play.
   */
  async resolveNearestCoordinates(
    lat: number,
    lng: number,
  ): Promise<{ lat: number; lng: number }> {
    const result = await this.findNearestPanorama(lat, lng)
    return { lat: result.lat, lng: result.lng }
  }

  /**
   * Finds the nearest available Street View panorama to a lat/lng.
   * Tries a tight radius first; falls back to a wider search.
   */
  async findNearestPanorama(lat: number, lng: number): Promise<PanoramaResult> {
    const latlng = { lat, lng }

    // First attempt: prefer panoramas very close to the target
    try {
      return await this.queryPanorama(latlng, PREFERRED_RADIUS_METERS)
    } catch {
      // Widen the search before giving up
    }

    // Second attempt: wider radius
    return this.queryPanorama(latlng, DEFAULT_RADIUS_METERS)
  }

  private queryPanorama(
    location: google.maps.LatLngLiteral,
    radius: number,
  ): Promise<PanoramaResult> {
    return new Promise((resolve, reject) => {
      this.getService().getPanorama(
        {
          location,
          radius,
          preference: google.maps.StreetViewPreference.NEAREST,
          source: google.maps.StreetViewSource.OUTDOOR,
        },
        (data, status) => {
          if (status !== google.maps.StreetViewStatus.OK || !data?.location?.latLng) {
            reject(new Error(`Street View unavailable: ${status}`))
            return
          }

          const panoLat = data.location.latLng.lat()
          const panoLng = data.location.latLng.lng()

          // Calculate a heading pointing roughly north from the panorama
          const heading = data.tiles?.centerHeading ?? 0
          const pitch = 0

          resolve({
            panoId: data.location.pano,
            lat: panoLat,
            lng: panoLng,
            heading,
            pitch,
          })
        },
      )
    })
  }
}
