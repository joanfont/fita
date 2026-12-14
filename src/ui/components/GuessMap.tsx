import {
  Map,
  AdvancedMarker,
  MapMouseEvent,
} from '@vis.gl/react-google-maps'
import { useTheme } from '../context/ThemeContext'
import { MALLORCA_CONFIG, MAPS_MAP_ID } from '../../infrastructure/config/mapsConfig'

interface GuessMapProps {
  pendingGuess: { lat: number; lng: number } | null
  onMapClick: (lat: number, lng: number) => void
}

/**
 * Interactive map where the player places their guess marker.
 * Restricted to the Mallorca bounding box.
 */
export function GuessMap({ pendingGuess, onMapClick }: GuessMapProps) {
  const { theme } = useTheme()

  const handleClick = (event: MapMouseEvent) => {
    if (!event.detail.latLng) return
    const { lat, lng } = event.detail.latLng
    onMapClick(lat, lng)
  }

  return (
    <Map
      mapId={MAPS_MAP_ID}
      defaultCenter={MALLORCA_CONFIG.center}
      defaultZoom={MALLORCA_CONFIG.defaultZoom}
      minZoom={MALLORCA_CONFIG.minZoom}
      maxZoom={MALLORCA_CONFIG.maxZoom}
      restriction={{
        latLngBounds: MALLORCA_CONFIG.bounds,
        strictBounds: false,
      }}
      gestureHandling="greedy"
      disableDefaultUI
      zoomControl
      onClick={handleClick}
      style={{ width: '100%', height: '100%' }}
      colorScheme={theme === 'dark' ? 'DARK' : 'LIGHT'}
    >
      {pendingGuess && (
        <AdvancedMarker position={pendingGuess} title="Your guess">
          <div className="flex flex-col items-center">
            <div className="w-4 h-4 rounded-full bg-result-guess border-2 border-white shadow-lg shadow-result-guess/50" />
            <div className="w-0.5 h-3 bg-result-guess" />
          </div>
        </AdvancedMarker>
      )}
    </Map>
  )
}
