import { useTranslation } from 'react-i18next'
import { GuessMap } from './GuessMap'
import { Button } from './Button'

interface MiniMapProps {
  pendingGuess: { lat: number; lng: number } | null
  onMapClick: (lat: number, lng: number) => void
  onConfirmGuess: () => void
  canConfirm: boolean
  /** Controlled expand state — managed by parent via useGuessMap */
  isExpanded: boolean
  hasEverExpanded: boolean
  onExpand: () => void
  onCollapse: () => void
  /** Swap mode: map is full-screen, Street View is the PiP thumbnail */
  isSwapped?: boolean
  onSwap?: () => void
}

/** Icon: two overlapping rectangles with arrows — swap/picture-in-picture */
function SwapIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
    </svg>
  )
}

/**
 * Collapsible map panel anchored to the bottom-left corner.
 * Expand/collapse state is controlled by the parent (GamePage) so the
 * tutorial can observe whether the map is open.
 *
 * When `isSwapped` the map fills the full screen and Street View becomes
 * a PiP thumbnail (rendered by GamePage).
 */
export function MiniMap({
  pendingGuess,
  onMapClick,
  onConfirmGuess,
  canConfirm,
  isExpanded,
  hasEverExpanded,
  onExpand,
  onCollapse,
  isSwapped = false,
  onSwap,
}: MiniMapProps) {
  const { t } = useTranslation()

  // ── Swapped (full-screen map) mode ─────────────────────────────────────────
  if (isSwapped) {
    return (
      <div className="fixed inset-0 z-20">
        {/* Full-screen map */}
        <GuessMap pendingGuess={pendingGuess} onMapClick={onMapClick} />

        {/* Top-right controls */}
        <div className="absolute top-16 right-4 flex flex-col gap-2 pointer-events-none">
          {/* Swap back button */}
          {onSwap && (
            <button
              onClick={onSwap}
              title={t('minimap.swapToStreetView')}
              className="pointer-events-auto flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/60 backdrop-blur-sm border border-white/15 text-slate-50 text-xs font-medium hover:bg-black/80 transition-colors shadow-lg"
            >
              <SwapIcon />
              {t('minimap.swapToStreetView')}
            </button>
          )}
        </div>

        {/* Bottom confirm bar */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-none">
          <Button
            variant="primary"
            size="lg"
            disabled={!canConfirm}
            onClick={onConfirmGuess}
            className="pointer-events-auto shadow-2xl"
          >
            {pendingGuess ? t('minimap.confirmGuess') : t('minimap.placePin')}
          </Button>
        </div>
      </div>
    )
  }

  // ── Default (thumbnail / expanded panel) mode ──────────────────────────────
  return (
    <>
      {/* Backdrop — visible only when expanded on mobile */}
      {isExpanded && (
        <div
          className="fixed inset-0 z-20 bg-black/40 backdrop-blur-sm sm:hidden"
          onClick={onCollapse}
          aria-hidden="true"
        />
      )}

      {/* Map container */}
      <div
        className={[
          'fixed bottom-4 left-4 z-30 rounded-2xl overflow-hidden shadow-2xl',
          'border border-white/10 bg-surface',
          'transition-all duration-300 ease-in-out',
          isExpanded
            ? 'w-[min(480px,calc(100vw-2rem))] h-[min(360px,calc(100vh-120px))]'
            : 'w-36 h-28 cursor-pointer hover:scale-105',
        ]
          .filter(Boolean)
          .join(' ')}
        onClick={!isExpanded ? onExpand : undefined}
        role={!isExpanded ? 'button' : undefined}
        aria-label={!isExpanded ? t('minimap.expandAriaLabel') : undefined}
      >
        {/* Map — lazy mounted on first expand, then kept alive to avoid re-init */}
        <div className={isExpanded ? 'w-full h-full' : 'w-full h-full pointer-events-none'}>
          {hasEverExpanded && (
            <GuessMap pendingGuess={pendingGuess} onMapClick={isExpanded ? onMapClick : () => {}} />
          )}
        </div>

        {/* Collapsed hint overlay */}
        {!isExpanded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/30 text-slate-50 text-xs font-medium gap-1 pointer-events-none">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-slate-50/70"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6-10l6-3m0 16l5.447-2.724A1 1 0 0021 16.382V5.618a1 1 0 00-1.447-.894L15 7m0 13V7"
              />
            </svg>
            <span>{t('minimap.clickToGuess')}</span>
          </div>
        )}

        {/* Expanded controls */}
        {isExpanded && (
          <div className="absolute bottom-3 left-0 right-0 px-3 flex items-center justify-between gap-2 pointer-events-none">
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={onCollapse}
                className="pointer-events-auto !bg-black/50 backdrop-blur-sm"
                aria-label={t('minimap.collapseAriaLabel')}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
                {t('minimap.close')}
              </Button>
              {onSwap && (
                <button
                  onClick={onSwap}
                  title={t('minimap.swapToMap')}
                  className="pointer-events-auto flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-black/50 backdrop-blur-sm border border-white/15 text-slate-50/70 hover:text-slate-50 text-xs transition-colors"
                >
                  <SwapIcon />
                </button>
              )}
            </div>

            <Button
              variant="primary"
              size="sm"
              disabled={!canConfirm}
              onClick={onConfirmGuess}
              className="pointer-events-auto"
            >
              {pendingGuess ? t('minimap.confirmGuess') : t('minimap.placePin')}
            </Button>
          </div>
        )}
      </div>
    </>
  )
}


