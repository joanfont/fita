# Fita · Mallorca GeoGuessr

A production-quality GeoGuessr-style web game focused exclusively on Mallorca, Spain. Built with React, TypeScript, Vite, Tailwind CSS, and the Google Maps JavaScript API—structured with Domain-Driven Design and Hexagonal Architecture.

---

## Quick Start

### Prerequisites

- Node.js 20+ (or use [`nvm`](https://github.com/nvm-sh/nvm))
- pnpm 9+ (recommended) — or npm/yarn

### 1. Install dependencies

```bash
pnpm install
```

### 2. Configure Google Maps API

Copy the example env file:

```bash
cp .env.example .env.local
```

Open `.env.local` and fill in your key:

```
VITE_GOOGLE_MAPS_API_KEY=YOUR_KEY_HERE
```

#### Getting an API key

1. Go to [Google Cloud Console](https://console.cloud.google.com/).
2. Create or select a project.
3. Enable the following APIs:
   - **Maps JavaScript API**
   - **Street View Static API**
4. Create an API key under **Credentials**.
5. (Recommended) Restrict the key to `localhost` for development.

### 3. Run the development server

```bash
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173).

### 4. Build for production

```bash
pnpm build
```

Output is in `dist/`. Preview it with:

```bash
pnpm preview
```

---

## Available Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Start the Vite dev server with HMR |
| `pnpm build` | Type-check + build for production |
| `pnpm preview` | Preview the production build locally |
| `pnpm typecheck` | Run TypeScript type checking only |
| `pnpm test` | Run Vitest unit tests once |
| `pnpm test:watch` | Run Vitest in watch mode |
| `pnpm test:coverage` | Run tests with V8 coverage report |

---

## Architecture

Fita follows **Hexagonal Architecture** (Ports & Adapters) organised by **Domain-Driven Design** layers.

```
src/
├── domain/             ← Pure business logic. Zero deps on React, Google Maps, etc.
│   ├── value-objects/  ← Coordinates, Distance, Score
│   ├── entities/       ← Game, Round, Guess, Location
│   ├── services/       ← DistanceCalculator (Haversine), ScoreCalculator
│   └── repositories/   ← ILocationRepository (port / interface only)
│
├── application/        ← Orchestrates domain logic. No UI or infra deps.
│   ├── dtos/           ← Plain serialisable types for the UI layer
│   └── use-cases/      ← StartGame, SubmitGuess, NextRound, GetGameSummary
│
├── infrastructure/     ← Concrete adapters implementing domain ports.
│   ├── config/         ← mapsConfig.ts (Mallorca bounds, API key)
│   ├── data/           ← 20 curated Mallorca locations (in-memory dataset)
│   ├── repositories/   ← InMemoryLocationRepository
│   ├── maps/           ← StreetViewAdapter (wraps google.maps.StreetViewService)
│   └── container.ts    ← Composition root; wires use-cases to adapters
│
├── ui/                 ← React presentation layer. No domain logic.
│   ├── store/          ← gameState, gameActions, gameReducer (pure)
│   ├── context/        ← GameContext + GameProvider (useReducer)
│   ├── hooks/          ← useGame (only place that calls use-cases), useStreetView, useGuessMap
│   ├── components/     ← Button, HUD, StreetViewScene, MiniMap, GuessMap, ResultOverlay, …
│   └── pages/          ← WelcomePage, GamePage, SummaryPage
│
└── tests/
    └── domain/          ← Unit tests: DistanceCalculator, ScoreCalculator, Game
```

### Key Design Decisions

| Decision | Rationale |
|---|---|
| **Mutable entities, immutable value objects** | `Game` and `Round` have controlled state mutations via named methods that enforce invariants. `Coordinates`, `Distance`, `Score` are constructed-once pure value objects. |
| **`useReducer` + Context (no Redux/Zustand)** | Game has a clear state machine with ~6 transitions. The pure reducer is trivially testable and avoids external dependencies. |
| **Use-case layer owns all async** | `useGame` hook is the single caller; components never import use-cases directly. Enables swapping infrastructure (e.g., REST API) without touching any component. |
| **`@vis.gl/react-google-maps`** | Declarative React API with active maintenance. The Street View panorama uses an imperative `useStreetView` hook since it must attach to a DOM ref. |
| **Composition root in `infrastructure/container.ts`** | The UI layer imports concrete instances only from this file. Every other import across app/domain layers is to interfaces or pure types. |
| **No router** | The `GameState.screen` field acts as a lightweight state machine (`welcome → playing → round-result → summary`). Adding a router later is trivial. |

### Scoring Formula

$$\text{points} = \max\!\left(0,\ \left\lfloor 5000 \times e^{-d / 40} \right\rfloor\right)$$

Where $d$ is the Haversine distance in kilometres between the guess and the actual location.
The decay rate is calibrated to Mallorca's scale (area ≈ 3 640 km², ~100 × 75 km; island diagonal ≈ 125 km).

| Distance | Score |
|---|---|
| 0 km (perfect) | 5000 |
| 10 km | 3894 |
| 20 km | 3032 |
| 40 km (1/e point) | 1839 |
| 80 km | 676 |
| 125 km (island diagonal) | 219 |

---

## Gameplay

1. Click **Start Game** on the welcome screen.
2. A Street View panorama from a random Mallorca location loads.
3. Click the **minimap** (bottom-left) to expand it.
4. Click on the map to place your guess marker (you can reposition it).
5. Click **Confirm Guess** to lock in your answer.
6. The result overlay reveals:
   - The actual location marker (green)
   - Your guess marker (blue)
   - A dashed line between them
   - Distance in km and your round score
7. Click **Next Round** to continue.
8. After 5 rounds, the **Summary screen** shows your total score, rank, and per-round breakdown.

---

## Extending the App

The architecture is intentionally easy to extend:

- **Add a timer mode**: Add a `timeRemaining` field to `GameState` and dispatch a `TICK` action from a `useTimer` hook.
- **Difficulty filter**: Pass `difficulty: 'hard'` to `StartGameUseCase`; filter in `InMemoryLocationRepository.getRandom()`.
- **Backend persistence**: Implement `ILocationRepository` against a REST/GraphQL API in a new infrastructure adapter. No domain or application code changes needed.
- **Leaderboard**: `GetGameSummaryUseCase` already returns a serialisable `GameSummaryDto`; POST it to a backend endpoint.
- **Multiplayer**: Lift `Game` state to a server; replace `InMemoryLocationRepository` with a server-backed repository.
- **More locations**: Add entries to `src/infrastructure/data/mallorca-locations.ts`.

---

## License

MIT
