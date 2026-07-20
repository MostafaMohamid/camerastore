'use client'

import { ReviewRow } from './review-row'
import { plan, shipping, useSystem } from './system-context'

const money = (n: number) => `$${n.toFixed(2)}`

export function OrderSummary() {
  const {
    cameraLines,
    sensorItems,
    accessoryItems,
    extraQty,
    setExtraQty,
    setVariantQty,
    planSelected,
    totals,
    saveSystem,
    justSaved,
  } = useSystem()

  const sensorLines = sensorItems.filter((s) => (extraQty[s.id] ?? 0) > 0)
  const accessoryLines = accessoryItems.filter((a) => (extraQty[a.id] ?? 0) > 0)

  return (
    <section className="rounded-2xl bg-brand-tint px-6 py-8 sm:px-10 sm:py-10">
      {/* 
        RESPONSIVE GRID: Uses custom height breakpoint from globals.css
        - Height ≤ 1337px: grid-cols-[1.4fr_1fr] (horizontal layout)
        - Height > 1337px: grid-cols-1 (vertical stacked layout)
      */}
      <div className="grid gap-10 grid-cols-1 min-h-screen:grid-cols-[1.4fr_1fr]">
        {/* Left: itemized system */}
        <div>
          <h2 className="font-display text-2xl font-semibold text-foreground">
            Your security system
          </h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            Review your personalized protection system designed to keep what
            matters most safe.
          </p>
          <div className="mt-5 border-t border-border/70" />

          {/* Cameras */}
          {cameraLines.length > 0 ? (
            <div className="border-b border-border/70 py-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Cameras
              </p>
              <ul className="flex flex-col gap-3">
                {cameraLines.map((line) => (
                  <ReviewRow
                    key={line.key}
                    icon={line.icon}
                    name={line.name}
                    sublabel={line.sublabel}
                    quantity={line.quantity}
                    onQty={(n) =>
                      setVariantQty(line.productId, line.variant, n)
                    }
                    unitPrice={line.unitPrice}
                    unitOriginal={line.unitOriginal}
                  />
                ))}
              </ul>
            </div>
          ) : null}

          {/* Sensors */}
          {sensorLines.length > 0 ? (
            <div className="border-b border-border/70 py-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Sensors
              </p>
              <ul className="flex flex-col gap-3">
                {sensorLines.map((item) => (
                  <ReviewRow
                    key={item.id}
                    icon={item.icon}
                    name={item.name}
                    quantity={extraQty[item.id] ?? 0}
                    min={item.required ? 1 : 0}
                    disabled={item.required}
                    onQty={(n) => setExtraQty(item.id, n)}
                    unitPrice={item.price}
                    unitOriginal={item.originalPrice}
                    free={item.free}
                  />
                ))}
              </ul>
            </div>
          ) : null}

          {/* Accessories */}
          {accessoryLines.length > 0 ? (
            <div className="border-b border-border/70 py-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Accessories
              </p>
              <ul className="flex flex-col gap-3">
                {accessoryLines.map((item) => (
                  <ReviewRow
                    key={item.id}
                    icon={item.icon}
                    name={item.name}
                    quantity={extraQty[item.id] ?? 0}
                    onQty={(n) => setExtraQty(item.id, n)}
                    unitPrice={item.price}
                    unitOriginal={item.originalPrice}
                    free={item.free}
                  />
                ))}
              </ul>
            </div>
          ) : null}

          {/* Plan */}
          {planSelected ? (
            <div className="border-b border-border/70 py-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Plan
              </p>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
                  <i
                    className={`fa-solid ${plan.icon} text-brand`}
                    aria-hidden="true"
                  />
                  {plan.name} <span className="text-brand">{plan.highlight}</span>
                </span>
                <div className="flex items-baseline gap-2 text-sm">
                  <span className="text-price-strike line-through">
                    ${plan.originalPrice.toFixed(2)}/mo
                  </span>
                  <span className="font-semibold text-brand">
                    ${plan.price.toFixed(2)}/mo
                  </span>
                </div>
              </div>
            </div>
          ) : null}

          {/* Shipping */}
          <div className="py-4">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-3 text-sm font-medium text-foreground">
                <span className="flex h-9 w-9 items-center justify-center rounded-md bg-card text-success">
                  <i className={`fa-solid ${shipping.icon}`} aria-hidden="true" />
                </span>
                {shipping.name}
              </span>
              <div className="flex items-baseline gap-2 text-sm">
                <span className="text-price-strike line-through">
                  ${shipping.originalPrice.toFixed(2)}
                </span>
                <span className="font-semibold text-success">FREE</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: guarantee + checkout */}
        <div>
          <div className="flex items-start gap-4">
            <div className="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-full bg-brand text-center text-brand-foreground shadow-md">
              <span className="text-xl font-bold leading-none">100%</span>
              <span className="mt-1 px-2 text-[9px] font-medium leading-tight">
                Wyze satisfaction guarantee
              </span>
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-foreground">
                30-day hassle-free returns
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                If you&apos;re not totally in love with the product, we will
                refund you 100%.
              </p>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between gap-3">
            <span className="rounded-md bg-brand px-3 py-2 text-sm font-semibold text-brand-foreground">
              as low as {money(totals.monthly)}/mo
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-lg text-price-strike line-through">
                {money(totals.subtotal)}
              </span>
              <span className="font-display text-3xl font-bold text-brand">
                {money(totals.total)}
              </span>
            </div>
          </div>

          {totals.savings > 0 ? (
            <p className="mt-3 text-center text-sm font-semibold text-success">
              Congrats! You&apos;re saving {money(totals.savings)} on your
              security bundle!
            </p>
          ) : null}

          <button
            type="button"
            onClick={saveSystem}
            className="mt-3 w-full rounded-lg bg-brand py-4 font-display text-base font-semibold text-brand-foreground transition-opacity hover:opacity-90"
          >
            Checkout
          </button>

          <div className="mt-3 text-center">
            <button
              type="button"
              onClick={saveSystem}
              className="text-sm italic text-muted-foreground underline underline-offset-2 transition-colors hover:text-foreground"
            >
              {justSaved ? 'System saved!' : 'Save my system for later'}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
