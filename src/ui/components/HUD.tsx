import { useTranslation } from 'react-i18next'
import { ThemeToggle } from './ThemeToggle'
import { DevClearButton } from './DevClearButton'
import { ROUND_DURATION_SECONDS } from '../store/gameState'

interface HUDProps {
  roundNumber: number
  totalRounds: number
  totalScore: number
  timeRemaining: number
}

/** Circular countdown ring displayed in the HUD. */
function TimerRing({ timeRemaining }: { timeRemaining: number }) {
  const r = 14
  const circ = 2 * Math.PI * r
  const progress = timeRemaining / ROUND_DURATION_SECONDS
  const dashOffset = circ * (1 - progress)

  const isUrgent = timeRemaining <= 10
  const ringColor = '#facc15'
  const textColor = 'text-brand'

  return (
    <div className="relative flex items-center justify-center w-9 h-9 drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
      <svg
        className="absolute inset-0 -rotate-90"
        width="36"
        height="36"
        viewBox="0 0 36 36"
        aria-hidden="true"
      >
        {/* Track */}
        <circle cx="18" cy="18" r={r} fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="2.5" />
        {/* Progress */}
        <circle
          cx="18"
          cy="18"
          r={r}
          fill="none"
          stroke={ringColor}
          strokeWidth="2.5"
          strokeDasharray={circ}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.9s linear, stroke 0.3s' }}
        />
      </svg>
      <span
        className={`relative text-xs font-bold tabular-nums leading-none ${textColor} ${isUrgent ? 'animate-pulse' : ''}`}
      >
        {timeRemaining}
      </span>
    </div>
  )
}

/** Top-bar heads-up display showing round progress, countdown and running score. */
export function HUD({ roundNumber, totalRounds, totalScore, timeRemaining }: HUDProps) {
  const { t } = useTranslation()

  return (
    <header className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-4 py-3 bg-gradient-to-b from-black/70 to-transparent pointer-events-none select-none">
      {/* Brand */}
      <div className="flex items-center gap-2">
        <span className="text-brand font-bold text-xl tracking-tight">Fita</span>
        <span className="text-slate-50/40 text-xs hidden sm:inline">{t('hud.subtitle')}</span>
      </div>

      {/* Round indicator */}
      <div className="flex items-center gap-3">
        {Array.from({ length: totalRounds }, (_, i) => (
          <span
            key={i}
            className={`h-2 w-2 rounded-full transition-colors duration-300 drop-shadow-[0_1px_3px_rgba(0,0,0,0.7)] ${
              i < roundNumber - 1
                ? 'bg-slate-50/40'
                : i === roundNumber - 1
                  ? 'bg-brand'
                  : 'bg-slate-50/15'
            }`}
          />
        ))}
        <span className="ml-1 text-slate-50/70 text-sm font-medium">
          {roundNumber} / {totalRounds}
        </span>
      </div>

      {/* Score + timer + theme toggle */}
      <div className="flex items-center gap-3">
        <TimerRing timeRemaining={timeRemaining} />
        <div className="text-right">
          <p className="text-slate-50/50 text-xs uppercase tracking-widest">{t('hud.score')}</p>
          <p className="text-slate-50 font-bold text-lg leading-none tabular-nums">
            {totalScore.toLocaleString()}
          </p>
        </div>
        <ThemeToggle className="pointer-events-auto !text-slate-50/60 hover:!text-slate-50 drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]" />
        <DevClearButton />
      </div>
    </header>
  )
}
