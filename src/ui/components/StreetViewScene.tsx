import { useTranslation } from 'react-i18next'
import { useStreetView } from '../hooks/useStreetView'
import { LoadingSpinner } from './LoadingSpinner'

interface StreetViewSceneProps {
  lat: number
  lng: number
}

const CONTAINER_ID = 'street-view-panorama'

/**
 * Renders the full-screen Street View panorama.
 * Handles loading and error states inline.
 */
export function StreetViewScene({ lat, lng }: StreetViewSceneProps) {
  const { status, errorMessage } = useStreetView({ lat, lng, containerId: CONTAINER_ID })
  const { t } = useTranslation()

  return (
    <div className="relative w-full h-full">
      {/* The panorama mounts into this div imperatively */}
      <div id={CONTAINER_ID} className="w-full h-full" />

      {/* Loading overlay */}
      {status === 'loading' && (
        <div className="absolute inset-0 flex items-center justify-center bg-surface/80 backdrop-blur-sm z-10">
          <LoadingSpinner message={t('streetView.loading')} size="lg" />
        </div>
      )}

      {/* Error overlay */}
      {status === 'error' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-surface z-10 gap-4 p-8 text-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-12 w-12 text-accent"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
            />
          </svg>
          <p className="text-white/80 font-medium">{t('streetView.unavailable')}</p>
          <p className="text-white/40 text-sm max-w-xs">{errorMessage}</p>
        </div>
      )}

      {/* Subtle gradient to separate from HUD */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/40 to-transparent z-[1]" />
    </div>
  )
}
