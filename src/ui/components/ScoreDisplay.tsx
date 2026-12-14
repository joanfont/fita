interface ScoreDisplayProps {
  score: number
  maxScore?: number
  animate?: boolean
}

/** Visual score bar with numeric label. */
export function ScoreDisplay({ score, maxScore = 5000, animate = true }: ScoreDisplayProps) {
  const pct = Math.min(100, (score / maxScore) * 100)
  const color =
    pct >= 70 ? 'bg-emerald-400' : pct >= 40 ? 'bg-yellow-400' : 'bg-accent'

  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${animate ? 'duration-700 ease-out' : ''} ${color}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-white font-bold text-lg tabular-nums min-w-[4rem] text-right">
        {score.toLocaleString()}
      </span>
    </div>
  )
}
