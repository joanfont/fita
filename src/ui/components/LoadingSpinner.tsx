interface LoadingSpinnerProps {
  message?: string
  size?: 'sm' | 'md' | 'lg'
}

const sizeMap = { sm: 'h-6 w-6', md: 'h-10 w-10', lg: 'h-16 w-16' }

export function LoadingSpinner({ message, size = 'md' }: LoadingSpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <div
        className={`${sizeMap[size]} animate-spin rounded-full border-4 border-white/20 border-t-accent`}
        aria-hidden="true"
      />
      {message && <p className="text-white/60 text-sm text-center">{message}</p>}
    </div>
  )
}
