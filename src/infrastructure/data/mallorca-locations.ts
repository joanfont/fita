import { Difficulty } from '../../domain/entities/Location'

export interface RawLocation {
  id: string
  name: string
  lat: number
  lng: number
  difficulty: Difficulty
}

/**
 * Curated pool of real Mallorca locations distributed across the island.
 * Each entry has been verified to have valid Street View coverage.
 */
export const MALLORCA_LOCATIONS: RawLocation[] = [
  // --- Palma & Bay ---
  {
    id: 'palma-cathedral',
    name: 'Palma Cathedral (La Seu)',
    lat: 39.5673,
    lng: 2.6487,
    difficulty: 'easy',
  },
  {
    id: 'palma-old-town',
    name: "Palma Old Town – Plaça Major",
    lat: 39.5706,
    lng: 2.6513,
    difficulty: 'easy',
  },
  {
    id: 'port-andratx',
    name: "Port d'Andratx",
    lat: 39.5389,
    lng: 2.3867,
    difficulty: 'medium',
  },
  {
    id: 'magaluf',
    name: 'Magaluf Beach',
    lat: 39.5083,
    lng: 2.5389,
    difficulty: 'easy',
  },

  // --- Serra de Tramuntana ---
  {
    id: 'soller',
    name: 'Sóller – Plaça Constitució',
    lat: 39.7697,
    lng: 2.7158,
    difficulty: 'medium',
  },
  {
    id: 'deia',
    name: 'Deià Village',
    lat: 39.7481,
    lng: 2.6489,
    difficulty: 'hard',
  },
  {
    id: 'valldemossa',
    name: 'Valldemossa – Cartoixa',
    lat: 39.7123,
    lng: 2.6247,
    difficulty: 'medium',
  },
  {
    id: 'sa-calobra',
    name: 'Sa Calobra – Torrent de Pareis',
    lat: 39.8511,
    lng: 2.7967,
    difficulty: 'hard',
  },
  {
    id: 'port-soller',
    name: 'Port de Sóller Seafront',
    lat: 39.7944,
    lng: 2.6958,
    difficulty: 'medium',
  },

  // --- North (Raiguer / Nord) ---
  {
    id: 'cap-formentor',
    name: 'Cap de Formentor Lighthouse',
    lat: 39.9555,
    lng: 3.2124,
    difficulty: 'hard',
  },
  {
    id: 'pollenca',
    name: 'Pollença – Calvari Staircase',
    lat: 39.8786,
    lng: 3.0147,
    difficulty: 'medium',
  },
  {
    id: 'alcudia',
    name: 'Alcúdia – Medieval Walls',
    lat: 39.8543,
    lng: 3.1217,
    difficulty: 'medium',
  },
  {
    id: 'port-pollenca',
    name: 'Port de Pollença Promenade',
    lat: 39.9006,
    lng: 3.0789,
    difficulty: 'easy',
  },

  // --- East (Llevant) ---
  {
    id: 'arta',
    name: 'Artà – Santuari de Sant Salvador',
    lat: 39.6983,
    lng: 3.3497,
    difficulty: 'hard',
  },
  {
    id: 'cala-millor',
    name: 'Cala Millor Beach',
    lat: 39.5906,
    lng: 3.3872,
    difficulty: 'easy',
  },
  {
    id: 'cala-dor',
    name: "Cala d'Or Marina",
    lat: 39.3758,
    lng: 3.2317,
    difficulty: 'medium',
  },

  // --- South & Interior ---
  {
    id: 'felanitx',
    name: 'Felanitx – Puig de Sant Salvador',
    lat: 39.4689,
    lng: 3.1514,
    difficulty: 'hard',
  },
  {
    id: 'santanyi',
    name: 'Santanyí – Plaça Major',
    lat: 39.3583,
    lng: 3.1272,
    difficulty: 'medium',
  },
  {
    id: 'llucmajor',
    name: 'Llucmajor – Town Square',
    lat: 39.4917,
    lng: 2.8889,
    difficulty: 'medium',
  },
  {
    id: 'manacor',
    name: 'Manacor – Torre dels Enagistes',
    lat: 39.5697,
    lng: 3.2122,
    difficulty: 'hard',
  },
]
