import { useTranslation } from 'react-i18next'
import { Button } from '../components/Button'
import { ThemeToggle } from '../components/ThemeToggle'
import { DevClearButton } from '../components/DevClearButton'

interface WelcomePageProps {
  onStart: () => void
  isLoading: boolean
  error: string | null
}

export function WelcomePage({ onStart, isLoading, error }: WelcomePageProps) {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-surface relative overflow-hidden px-4">
      {/* Theme toggle + dev tools */}
      <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
        <DevClearButton />
        <ThemeToggle />
      </div>

      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface-muted via-surface to-surface opacity-80 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-accent/10 rounded-full blur-3xl pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 text-center max-w-md animate-scaleIn">
        {/* Pin icon */}
        <div className="mx-auto mb-8 w-20 h-20 rounded-full bg-accent/10 dark:bg-brand/10 border border-accent/30 dark:border-brand/30 flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-10 w-10 text-accent dark:text-brand"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
            />
          </svg>
        </div>

        <h1 className="text-5xl font-bold text-accent dark:text-brand mb-2 tracking-tight">Fita</h1>
        <p className="text-white/50 text-lg mb-2">{t('welcome.subtitle')}</p>
        <p className="text-white/30 text-sm mb-8 leading-relaxed">
          {t('welcome.description')}
        </p>

        {error && (
          <div className="mb-6 p-3 rounded-xl bg-red-900/30 border border-red-500/30 text-red-300 text-sm">
            {error}
          </div>
        )}

        <Button variant="primary" size="lg" onClick={onStart} isLoading={isLoading} fullWidth>
          {isLoading ? t('welcome.loading') : t('welcome.startGame')}
        </Button>

      </div>

      {/* Footer */}
      <footer className="absolute bottom-4 left-0 right-0 text-center z-10">
        <p className="text-white/20 text-xs">
          {t('welcome.madeBy')}{' '}
          <a
            href="https://joanfont.cat"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-white/50 transition-colors"
          >
            Joan Font
          </a>
        </p>
      </footer>
    </div>
  )
}
