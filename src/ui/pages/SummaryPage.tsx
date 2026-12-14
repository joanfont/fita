import { useTranslation } from 'react-i18next'
import { GameSummaryDto } from '../../application/dtos/GameDto'
import { RoundCard } from '../components/RoundCard'
import { ThemeToggle } from '../components/ThemeToggle'
import { ShareButtons } from '../components/ShareButtons'

interface SummaryPageProps {
  summary: GameSummaryDto
}

export function SummaryPage({ summary }: SummaryPageProps) {
  const { t } = useTranslation()
  const accuracyPct = Math.round((summary.totalScore / summary.maxPossibleScore) * 100)

  return (
    <div className="min-h-screen bg-surface flex flex-col items-center px-4 py-10 overflow-y-auto">
      {/* Theme toggle */}
      <div className="fixed top-4 right-4 z-20">
        <ThemeToggle />
      </div>

      {/* Background glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-lg animate-fadeIn">
        {/* Header */}
        <div className="text-center mb-8">
          <p className="text-white/40 text-sm uppercase tracking-widest mb-2">{t('summary.gameOver')}</p>
          <h1 className="text-4xl font-bold text-white mb-1">
            {summary.totalScore.toLocaleString()}
            <span className="text-white/30 text-xl font-normal ml-1">{t('summary.pts')}</span>
          </h1>
          <p className="text-white/30 text-sm mt-1">{t('summary.accuracy', { pct: accuracyPct })}</p>
        </div>

        {/* Score meter */}
        <div className="mb-8 p-4 rounded-2xl bg-surface-soft border border-white/5">
          <div className="flex justify-between text-xs text-white/40 mb-2">
            <span>{t('summary.totalScore')}</span>
            <span>{summary.totalScore.toLocaleString()} / {summary.maxPossibleScore.toLocaleString()}</span>
          </div>
          <div className="h-3 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-accent to-emerald-400 rounded-full transition-all duration-1000"
              style={{ width: `${accuracyPct}%` }}
            />
          </div>
        </div>

        {/* Share buttons */}
        <ShareButtons
          summary={summary}
          accuracyPct={accuracyPct}
        />

        {/* Round breakdown */}
        <h2 className="text-white/50 text-xs uppercase tracking-widest mb-3 mt-8">{t('summary.roundBreakdown')}</h2>
        <div className="flex flex-col gap-2 mb-8">
          {summary.rounds.map((round) => (
            <RoundCard key={round.roundNumber} summary={round} />
          ))}
        </div>

        {/* Daily challenge notice */}
        <div className="mb-4 flex items-start gap-2 px-4 py-3 rounded-xl bg-accent/10 border border-accent/20">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-accent shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <p className="text-accent/80 dark:text-slate-300 text-xs leading-relaxed text-left">{t('welcome.dailyDisclaimer')}</p>
        </div>
      </div>
    </div>
  )
}
