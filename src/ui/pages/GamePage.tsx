import { useState } from 'react'
import { GameDto } from '../../application/dtos/GameDto'
import { HUD } from '../components/HUD'
import { StreetViewScene } from '../components/StreetViewScene'
import { MiniMap } from '../components/MiniMap'
import { ResultOverlay } from '../components/ResultOverlay'
import { Screen } from '../store/gameState'
import { useGuessMap } from '../hooks/useGuessMap'

interface GamePageProps {
  gameDto: GameDto
  screen: Screen
  pendingGuess: { lat: number; lng: number } | null
  canSubmit: boolean
  timeRemaining: number
  onMapClick: (lat: number, lng: number) => void
  onConfirmGuess: () => void
  onNext: () => void
}

/**
 * Renders the active game view:
 * - Full-screen Street View panorama
 * - HUD (round/score)
 * - Collapsible minimap with guess controls
 * - Result overlay (shown after guess confirmation)
 */
export function GamePage({
  gameDto,
  screen,
  pendingGuess,
  canSubmit,
  timeRemaining,
  onMapClick,
  onConfirmGuess,
  onNext,
}: GamePageProps) {
  const currentRound = gameDto.currentRound
  const { lat, lng } = currentRound.location.coordinates
  const isLastRound = gameDto.currentRoundIndex === gameDto.totalRounds - 1

  const { isExpanded, hasEverExpanded, expand, collapse } = useGuessMap()

  // Swap: map fills screen, Street View becomes a PiP thumbnail
  const [isSwapped, setIsSwapped] = useState(false)
  const toggleSwap = () => setIsSwapped(s => !s)

  return (
    <div className="fixed inset-0 bg-black overflow-hidden">
      {/* Street View — always mounted to keep panorama alive; shrinks to PiP when swapped */}
      <div
        className={[
          'transition-all duration-300 ease-in-out overflow-hidden',
          isSwapped
            ? 'fixed bottom-4 right-4 z-30 w-44 h-32 rounded-2xl shadow-2xl border border-white/20 cursor-pointer'
            : 'fixed inset-0 z-0',
        ].join(' ')}
        onClick={isSwapped ? toggleSwap : undefined}
        title={isSwapped ? 'Tornar al Street View' : undefined}
      >
        <StreetViewScene lat={lat} lng={lng} />
        {/* PiP label */}
        {isSwapped && (
          <div className="absolute inset-0 flex items-end justify-center pb-1.5 pointer-events-none">
            <span className="text-[10px] text-slate-50/70 bg-black/40 rounded px-1">Street View</span>
          </div>
        )}
      </div>

      {/* HUD */}
      <HUD
        roundNumber={gameDto.roundNumber}
        totalRounds={gameDto.totalRounds}
        totalScore={gameDto.totalScore}
        timeRemaining={timeRemaining}
      />

      {/* Minimap — only visible during active guessing */}
      {screen === 'playing' && (
        <MiniMap
          pendingGuess={pendingGuess}
          onMapClick={onMapClick}
          onConfirmGuess={onConfirmGuess}
          canConfirm={canSubmit}
          isExpanded={isExpanded}
          hasEverExpanded={hasEverExpanded}
          onExpand={expand}
          onCollapse={collapse}
          isSwapped={isSwapped}
          onSwap={toggleSwap}
        />
      )}

      {/* Result overlay — shown after submission */}
      {screen === 'round-result' && (
        <ResultOverlay
          round={currentRound}
          isLastRound={isLastRound}
          onNext={onNext}
        />
      )}
    </div>
  )
}
