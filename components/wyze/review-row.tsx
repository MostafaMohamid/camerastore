'use client'

import { QuantityStepper } from './quantity-stepper'

type ReviewRowProps = {
  icon: string
  name: string
  sublabel?: string
  quantity: number
  min?: number
  disabled?: boolean
  onQty: (next: number) => void
  unitPrice: number
  unitOriginal?: number
  free?: boolean
}

const money = (n: number) => `$${n.toFixed(2)}`

export function ReviewRow({
  icon,
  name,
  sublabel,
  quantity,
  min = 0,
  disabled = false,
  onQty,
  unitPrice,
  unitOriginal,
  free = false,
}: ReviewRowProps) {
  const original =
    unitOriginal !== undefined ? money(unitOriginal * quantity) : null
  const price = free ? 'FREE' : money(unitPrice * quantity)

  return (
    <li className="flex items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-card text-muted-foreground">
          <i className={`fa-solid ${icon}`} aria-hidden="true" />
        </span>
        <span className="min-w-0 truncate text-sm font-medium text-foreground">
          {name}
          {sublabel ? (
            <span className="ml-1.5 text-xs font-normal text-muted-foreground">
              ({sublabel})
            </span>
          ) : null}
        </span>
      </div>
      <div className="flex shrink-0 items-center gap-4">
        <QuantityStepper
          size="sm"
          value={quantity}
          min={min}
          disabled={disabled}
          onChange={onQty}
          label={`${name} quantity`}
        />
        <div className="flex w-24 items-baseline justify-end gap-2 text-sm">
          {original ? (
            <span className="text-price-strike line-through">{original}</span>
          ) : null}
          <span
            className={`font-semibold ${free ? 'text-success' : 'text-brand'}`}
          >
            {price}
          </span>
        </div>
      </div>
    </li>
  )
}
