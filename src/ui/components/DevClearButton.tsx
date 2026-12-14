/**
 * Development-only button that wipes all localStorage keys and reloads.
 * Only rendered when `import.meta.env.DEV` is true — removed from production builds.
 */
export function DevClearButton() {
  if (!import.meta.env.DEV) return null

  function handleClear() {
    localStorage.clear()
    window.location.reload()
  }

  return (
    <button
      onClick={handleClear}
      title="[DEV] Clear storage & reload"
      className="pointer-events-auto flex items-center gap-1 px-2 py-1 rounded-lg bg-red-600/80 hover:bg-red-500 text-slate-50 text-[10px] font-semibold uppercase tracking-wide transition-colors"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-3 w-3"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
        />
      </svg>
      Reset
    </button>
  )
}
