import { useEffect, useRef } from 'react'
import {
  Map,
  AdvancedMarker,
  useMap,
  Polyline,
} from '@vis.gl/react-google-maps'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../context/ThemeContext'
import { MALLORCA_CONFIG, MAPS_MAP_ID } from '../../infrastructure/config/mapsConfig'
import { RoundDto } from '../../application/dtos/GameDto'
import { ScoreDisplay } from './ScoreDisplay'
import { Button } from './Button'

interface ResultOverlayProps {
  round: RoundDto
  isLastRound: boolean
  onNext: () => void
}

/**
 * Full-screen overlay displayed after a guess is confirmed.
 * Shows both markers and a polyline between guess and actual location.
 */
export function ResultOverlay({ round, isLastRound, onNext }: ResultOverlayProps) {
  const { t } = useTranslation()
  const { theme } = useTheme()

  return (
    <div className="fixed inset-0 z-40 flex flex-col animate-fadeIn">
      {/* Map takes most of the screen */}
      <div className="flex-1 relative">
        <Map
          mapId={MAPS_MAP_ID}
          defaultCenter={MALLORCA_CONFIG.center}
          defaultZoom={MALLORCA_CONFIG.defaultZoom}
          gestureHandling="greedy"
          disableDefaultUI
          zoomControl
          style={{ width: '100%', height: '100%' }}
          colorScheme={theme === 'dark' ? 'DARK' : 'LIGHT'}
        >
          <ResultMapContents round={round} />
        </Map>
      </div>

      {/* Result panel */}
      <div className="bg-surface border-t border-white/10 px-4 py-4 animate-slideUp">
        <div className="max-w-lg mx-auto">
          {/* Location name */}
          <h2 className="text-white font-bold text-lg mb-1 truncate">
            {round.location.name}
          </h2>

          {/* Stats row */}
          <div className="flex items-center gap-6 mb-4">
            <div>
              <p className="text-white/40 text-xs uppercase tracking-widest">{t('result.distance')}</p>
              <p className="text-white font-semibold text-xl tabular-nums">
                {round.guess?.distanceLabel ?? '—'}
              </p>
            </div>
            <div className="flex-1">
              <p className="text-white/40 text-xs uppercase tracking-widest mb-1">{t('result.score')}</p>
              <ScoreDisplay score={round.score} maxScore={5000} />
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center gap-4 mb-4 text-xs text-white/50">
            <span className="flex items-center gap-1.5">
              <span className="inline-block w-3 h-3 rounded-full bg-result-guess" />
              {t('result.yourGuess')}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block w-3 h-3 rounded-full bg-result-actual" />
              {t('result.actualLocation')}
            </span>
          </div>

          <Button
            variant="primary"
            size="lg"
            fullWidth
            onClick={onNext}
          >
            {isLastRound ? t('result.seeFinalResults') : t('result.nextRound')}
          </Button>
        </div>
      </div>
    </div>
  )
}

/**
 * Inner component that has access to the map instance via useMap().
 * Fits the map bounds to show both markers after mount.
 */
function ResultMapContents({ round }: { round: RoundDto }) {
  const map = useMap()
  const { t } = useTranslation()
  const hasFit = useRef(false)

  const actualPos = round.location.coordinates
  const guessPos = round.guess?.coordinates ?? null

  useEffect(() => {
    if (!map || hasFit.current) return

    const bounds = new google.maps.LatLngBounds()
    bounds.extend(actualPos)
    if (guessPos) bounds.extend(guessPos)

    // Add padding so markers aren't right at the edge
    map.fitBounds(bounds, 80)
    hasFit.current = true
  }, [map, actualPos, guessPos])

  return (
    <>
      {/* Actual location marker */}
      <AdvancedMarker position={actualPos} title={t('result.actualLocation')}>
        <div className="flex flex-col items-center">
          <div className="w-5 h-5 rounded-full bg-result-actual border-2 border-white shadow-lg shadow-result-actual/60" />
          <div className="w-0.5 h-3 bg-result-actual" />
        </div>
      </AdvancedMarker>

      {/* Guess marker */}
      {guessPos && (
        <>
          <AdvancedMarker position={guessPos} title={t('result.yourGuess')}>
            <div className="flex flex-col items-center">
              <div className="w-5 h-5 rounded-full bg-result-guess border-2 border-white shadow-lg shadow-result-guess/60" />
              <div className="w-0.5 h-3 bg-result-guess" />
            </div>
          </AdvancedMarker>

          {/* Dashed line between both points */}
          <Polyline
            path={[guessPos, actualPos]}
            strokeColor="#ffffff"
            strokeOpacity={0.5}
            strokeWeight={2}
            icons={[
              {
                icon: { path: 'M 0,-1 0,1', strokeOpacity: 1, scale: 3 },
                offset: '0',
                repeat: '12px',
              },
            ]}
          />
        </>
      )}
    </>
  )
}
