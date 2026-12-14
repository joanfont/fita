import { useEffect, useRef, useState, useCallback } from 'react'
import { useMap, useApiIsLoaded } from '@vis.gl/react-google-maps'
import { StreetViewAdapter } from '../../infrastructure/maps/StreetViewAdapter'

export type StreetViewState = 'idle' | 'loading' | 'ready' | 'error'

interface UseStreetViewOptions {
  lat: number
  lng: number
  /** DOM element id for the panorama container */
  containerId: string
}

interface UseStreetViewResult {
  status: StreetViewState
  errorMessage: string | null
  panorama: google.maps.StreetViewPanorama | null
}

const adapter = new StreetViewAdapter()

/**
 * Manages the imperative Street View panorama lifecycle.
 * Binds a StreetViewPanorama to a DOM element and loads the correct pano
 * whenever the target coordinates change.
 */
export function useStreetView({
  lat,
  lng,
  containerId,
}: UseStreetViewOptions): UseStreetViewResult {
  const apiIsLoaded = useApiIsLoaded()
  const [status, setStatus] = useState<StreetViewState>('idle')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const panoramaRef = useRef<google.maps.StreetViewPanorama | null>(null)

  const loadPanorama = useCallback(async () => {
    const container = document.getElementById(containerId)
    if (!container) return

    setStatus('loading')
    setErrorMessage(null)

    try {
      const result = await adapter.findNearestPanorama(lat, lng)

      if (!panoramaRef.current) {
        panoramaRef.current = new google.maps.StreetViewPanorama(container, {
          pano: result.panoId,
          pov: { heading: result.heading, pitch: result.pitch },
          showRoadLabels: false,
          addressControl: false,
          fullscreenControl: false,
          motionTracking: false,
          motionTrackingControl: false,
          linksControl: true,
          panControl: true,
          zoomControl: true,
        })
      } else {
        panoramaRef.current.setPano(result.panoId)
        panoramaRef.current.setPov({ heading: result.heading, pitch: result.pitch })
      }

      setStatus('ready')
    } catch (err) {
      setStatus('error')
      setErrorMessage(
        err instanceof Error ? err.message : 'Street View is unavailable for this location',
      )
    }
  }, [lat, lng, containerId])

  useEffect(() => {
    // Wait for the Google Maps JS SDK to be fully loaded by APIProvider before
    // calling StreetViewService — critical when restoring state from localStorage
    // causes GamePage to mount before the SDK bootstrap script has executed.
    if (!apiIsLoaded) return
    loadPanorama()
  }, [apiIsLoaded, loadPanorama])

  return { status, errorMessage, panorama: panoramaRef.current }
}

// Dummy export to satisfy the import in components that also use useMap
export { useMap }
