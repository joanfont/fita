/** Mallorca bounding box and map defaults used across the application. */
export const MALLORCA_CONFIG = {
  /** Approximate center of Mallorca */
  center: { lat: 39.695, lng: 2.92 },
  /** Default zoom for the guess minimap */
  defaultZoom: 9,
  /** Minimum zoom — prevent zooming out past island level */
  minZoom: 8,
  /** Maximum zoom on the guess map */
  maxZoom: 16,
  /** Strict bounds to restrict panning to Mallorca area */
  bounds: {
    north: 39.975,
    south: 39.27,
    east: 3.49,
    west: 2.3,
  },
} as const

export const MAPS_API_KEY: string = import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? ''

/**
 * Map ID for Cloud-based map styling.
 * Set VITE_GOOGLE_MAPS_MAP_ID in .env.local to use a custom style.
 * Falls back to 'DEMO_MAP_ID' — Google's built-in testing ID that enables
 * AdvancedMarker and prevents the "page can't load Google Maps" overlay.
 */
export const MAPS_MAP_ID: string =
  import.meta.env.VITE_GOOGLE_MAPS_MAP_ID || 'DEMO_MAP_ID'

/**
 * Base URL for the daily challenge API (e.g. https://api.example.com).
 * When set, the app fetches today's locations from GET {API_URL}/challenge.
 * When absent, falls back to DummyDailyLocationRepository (date-seeded static data).
 */
export const API_URL: string = import.meta.env.VITE_API_URL ?? ''
