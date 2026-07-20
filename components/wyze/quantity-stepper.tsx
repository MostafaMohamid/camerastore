'use client'

type QuantityStepperProps = {
  value: number
  onChange: (next: number) => void
  min?: number
  disabled?: boolean
  size?: 'sm' | 'md'
  label?: string
}

export function QuantityStepper({
  value,
  onChange,
  min = 0,
  disabled = false,
  size = 'md',
  label = 'quantity',
}: QuantityStepperProps) {
  const btn =
    size === 'sm'
      ? 'h-6 w-6 text-xs'
      : 'h-7 w-7 text-sm'
  const box = size === 'sm' ? 'text-sm min-w-5' : 'text-sm min-w-6'

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-md border border-border bg-card px-1.5 py-1 ${
        disabled ? 'opacity-60' : ''
      }`}
    >
      <button
        type="button"
        aria-label={`Decrease ${label}`}
        disabled={disabled || value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
        className={`${btn} flex items-center justify-center rounded text-muted-foreground transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40`}
      >
        <i className="fa-solid fa-minus" aria-hidden="true" />
      </button>
      <span className={`${box} text-center font-medium tabular-nums text-foreground`}>
        {value}
      </span>
      <button
        type="button"
        aria-label={`Increase ${label}`}
        disabled={disabled}
        onClick={() => onChange(value + 1)}
        className={`${btn} flex items-center justify-center rounded text-muted-foreground transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40`}
      >
        <i className="fa-solid fa-plus" aria-hidden="true" />
      </button>
    </div>
  )
}
