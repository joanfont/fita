import { useTranslation } from 'react-i18next'
import { RoundSummaryDto } from '../../application/dtos/GameDto'
import { ScoreDisplay } from './ScoreDisplay'

interface RoundCardProps {
  summary: RoundSummaryDto
}

/** A single row in the final game summary, showing per-round stats. */
export function RoundCard({ summary }: RoundCardProps) {
  const { t } = useTranslation()

  return (
    <div className="flex items-center gap-4 p-4 rounded-xl bg-surface-soft border border-white/5 animate-fadeIn">
      {/* Round number badge */}
      <div className="shrink-0 w-9 h-9 rounded-full bg-surface-muted flex items-center justify-center">
        <span className="text-white/60 text-sm font-semibold">{summary.roundNumber}</span>
      </div>

      {/* Location name & distance */}
      <div className="flex-1 min-w-0">
        <p className="text-white font-medium text-sm truncate">{summary.locationName}</p>
        <p className="text-white/40 text-xs mt-0.5">
          {t('roundCard.away', { distance: summary.distanceLabel })}
        </p>
      </div>

      {/* Score bar */}
      <div className="w-40 shrink-0">
        <ScoreDisplay score={summary.score} maxScore={5000} animate={false} />
      </div>
    </div>
  )
}
