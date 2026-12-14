import { APIProvider } from '@vis.gl/react-google-maps'
import { useTranslation } from 'react-i18next'
import { ThemeProvider } from './ui/context/ThemeContext'
import { GameProvider } from './ui/context/GameProvider'
import { useGame } from './ui/hooks/useGame'
import { WelcomePage } from './ui/pages/WelcomePage'
import { GamePage } from './ui/pages/GamePage'
import { SummaryPage } from './ui/pages/SummaryPage'
import { MAPS_API_KEY } from './infrastructure/config/mapsConfig'

/** Root component — routes between screens based on game state. */
function GameRoot() {
  const {
    screen,
    gameDto,
    summary,
    pendingGuess,
    canSubmit,
    isLoading,
    error,
    timeRemaining,
    startGame,
    setPendingGuess,
    submitGuess,
    nextRound,
  } = useGame()

  if (screen === 'welcome' || screen === 'summary' && !summary) {
    return (
      <WelcomePage
        onStart={startGame}
        isLoading={isLoading}
        error={error}
      />
    )
  }

  if (screen === 'summary' && summary) {
    return <SummaryPage summary={summary} />
  }

  if ((screen === 'playing' || screen === 'round-result') && gameDto) {
    return (
      <GamePage
        gameDto={gameDto}
        screen={screen}
        pendingGuess={pendingGuess}
        canSubmit={canSubmit}
        timeRemaining={timeRemaining}
        onMapClick={setPendingGuess}
        onConfirmGuess={submitGuess}
        onNext={nextRound}
      />
    )
  }

  // Fallback — should not happen in normal flow
  return (
    <WelcomePage
      onStart={startGame}
      isLoading={isLoading}
      error={error}
    />
  )
}

function MissingApiKey() {
  const { t } = useTranslation()
  return (
    <div className="min-h-screen bg-surface flex items-center justify-center p-8">
      <div className="max-w-md text-center">
        <p className="text-accent font-semibold text-lg mb-2">{t('app.apiKeyMissing')}</p>
        <p className="text-white/60 text-sm">
          {t('app.apiKeyInstructions', {
            defaultValue: 'app.apiKeyInstructions',
          })}
        </p>
        <p className="text-white/40 text-xs mt-2">
          <code className="text-white/70">.env.example</code>
          {' → '}
          <code className="text-white/70">.env.local</code>
          {' · '}
          <code className="text-white/70">VITE_GOOGLE_MAPS_API_KEY</code>
        </p>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      {!MAPS_API_KEY ? (
        <MissingApiKey />
      ) : (
        <APIProvider apiKey={MAPS_API_KEY}>
          <GameProvider>
            <GameRoot />
          </GameProvider>
        </APIProvider>
      )}
    </ThemeProvider>
  )
}
