/**
 * Composition root — wires concrete infrastructure adapters to application use-cases.
 * The UI layer imports from here, never directly from infrastructure.
 */

import { ApiDailyChallengeRepository } from './repositories/ApiDailyChallengeRepository'
import { DummyDailyLocationRepository } from './repositories/DummyDailyLocationRepository'
import { StartGameUseCase } from '../application/use-cases/StartGameUseCase'
import { SubmitGuessUseCase } from '../application/use-cases/SubmitGuessUseCase'
import { NextRoundUseCase } from '../application/use-cases/NextRoundUseCase'
import { GetGameSummaryUseCase } from '../application/use-cases/GetGameSummaryUseCase'
import { TimeoutRoundUseCase } from '../application/use-cases/TimeoutRoundUseCase'
import { StreetViewAdapter } from './maps/StreetViewAdapter'
import { API_URL } from './config/mapsConfig'

// --- Repositories ---
// Use the real API when VITE_API_URL is configured; fall back to the
// date-seeded dummy for local development / offline use.
const locationRepository = API_URL
  ? new ApiDailyChallengeRepository(API_URL)
  : new DummyDailyLocationRepository()

// --- Infrastructure Adapters ---
// A single shared instance; StreetViewAdapter lazily initialises its internal
// google.maps.StreetViewService on first use (after the Maps SDK is loaded).
export const streetViewAdapter = new StreetViewAdapter()

// --- Use Cases ---
export const startGameUseCase = new StartGameUseCase(locationRepository, streetViewAdapter)
export const submitGuessUseCase = new SubmitGuessUseCase()
export const timeoutRoundUseCase = new TimeoutRoundUseCase()
export const nextRoundUseCase = new NextRoundUseCase()
export const getGameSummaryUseCase = new GetGameSummaryUseCase()

// Keep named export for the hook that also uses it for panorama loading
export { StreetViewAdapter }
