import { useState, useCallback } from 'react'

export interface MapMarker {
  lat: number
  lng: number
}

interface UseGuessMapResult {
  isExpanded: boolean
  /** True once the panel has been opened at least once (used for lazy mounting). */
  hasEverExpanded: boolean
  expand: () => void
  collapse: () => void
  toggle: () => void
}

/**
 * Manages the expand/collapse state of the minimap.
 * Tracks whether the panel has ever been opened so the map can be
 * lazy-mounted (avoiding API errors before the user interacts with it).
 */
export function useGuessMap(): UseGuessMapResult {
  const [isExpanded, setIsExpanded] = useState(false)
  const [hasEverExpanded, setHasEverExpanded] = useState(false)

  const expand = useCallback(() => {
    setIsExpanded(true)
    setHasEverExpanded(true)
  }, [])

  const collapse = useCallback(() => setIsExpanded(false), [])
  const toggle = useCallback(() => {
    setIsExpanded((prev) => {
      if (!prev) setHasEverExpanded(true)
      return !prev
    })
  }, [])

  return { isExpanded, hasEverExpanded, expand, collapse, toggle }
}
