"use client";

import { CameraCard } from "./camera-card";
import { OrderSummary } from "./order-summary";
import { ReviewRow } from "./review-row";
import {
  SystemProvider,
  plan,
  products,
  steps,
  useSystem,
} from "./system-context";

function CamerasStep() {
  const {
    openSteps,
    toggleStep,
    openStep,
    selectedVariant,
    getVariantQty,
    getProductTotal,
    setVariantQty,
    selectVariant,
    selectedCounts,
  } = useSystem();

  const open = openSteps.cameras !== false;

  return (
    <section className="overflow-hidden rounded-2xl bg-brand-tint">
      <div className="border-b border-border/60 px-6 py-2.5">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Step 1 of 4
        </p>
      </div>

      <div className="px-6 py-5 sm:px-8">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-3 font-display text-2xl font-semibold text-foreground">
            <i className="fa-solid fa-video text-brand" aria-hidden="true" />
            Choose your cameras
          </h2>
          <button
            type="button"
            onClick={() => toggleStep("cameras")}
            className="flex items-center gap-1.5 text-sm font-medium text-brand"
            aria-expanded={open}
          >
            {selectedCounts.cameras} selected
            <i
              className={`fa-solid fa-chevron-up text-xs transition-transform ${
                open ? "" : "rotate-180"
              }`}
              aria-hidden="true"
            />
          </button>
        </div>

        {open ? (
          <>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {products.map((product) => {
                const variant = selectedVariant[product.id] ?? "default";
                return (
                  <CameraCard
                    key={product.id}
                    product={product}
                    selectedColor={variant}
                    quantity={getVariantQty(product.id, variant)}
                    totalQuantity={getProductTotal(product.id)}
                    onColorChange={(color) => selectVariant(product.id, color)}
                    onQuantityChange={(q) =>
                      setVariantQty(product.id, variant, q)
                    }
                  />
                );
              })}
            </div>

            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={() => {
                  openStep("sensors");
                  toggleStep("cameras");
                }}
                className=" rounded-lg border border-brand bg-card px-6 py-3 text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-brand-foreground"
              >
                Next: Choose your sensors
              </button>
            </div>
          </>
        ) : null}
      </div>
    </section>
  );
}

function ExtrasStepContent({
  kind,
}: {
  kind: "plan" | "sensors" | "accessories";
}) {
  const {
    sensorItems,
    accessoryItems,
    extraQty,
    setExtraQty,
    planSelected,
    togglePlan,
  } = useSystem();

  if (kind === "plan") {
    return (
      <div className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3">
        <span className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
          <i
            className={`fa-solid ${plan.icon} text-brand`}
            aria-hidden="true"
          />
          {plan.name} <span className="text-brand">{plan.highlight}</span>
        </span>
        <div className="flex items-center gap-4">
          <div className="flex items-baseline gap-2 text-sm">
            <span className="text-price-strike line-through">
              ${plan.originalPrice.toFixed(2)}/mo
            </span>
            <span className="font-semibold text-brand">
              ${plan.price.toFixed(2)}/mo
            </span>
          </div>
          <button
            type="button"
            onClick={togglePlan}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
              planSelected
                ? "border border-brand text-brand hover:bg-brand/5"
                : "bg-brand text-brand-foreground hover:opacity-90"
            }`}
          >
            {planSelected ? "Remove" : "Add plan"}
          </button>
        </div>
      </div>
    );
  }

  const items = kind === "sensors" ? sensorItems : accessoryItems;

  return (
    <ul className="flex flex-col gap-3">
      {items.map((item) => (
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
  );
}

function CollapsibleStep({ step }: { step: (typeof steps)[number] }) {
  const { openSteps, toggleStep, selectedCounts } = useSystem();
  const open = !!openSteps[step.id];
  const count = selectedCounts[step.id] ?? 0;

  return (
    <div className="border-b border-border">
      <div className="px-1 pt-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Step {step.order} of 4
        </p>
      </div>
      <button
        type="button"
        onClick={() => toggleStep(step.id)}
        aria-expanded={open}
        className="flex w-full items-center justify-between px-1 py-4 text-left "
      >
        <span className="flex items-center gap-3 font-display text-2xl font-semibold text-foreground">
          <i
            className={`fa-solid ${step.icon} text-brand`}
            aria-hidden="true"
          />
          {step.label}
        </span>
        <span className="flex items-center gap-3">
          {count > 0 ? (
            <span className="text-sm font-medium text-brand">
              {count} selected
            </span>
          ) : null}
          <i
            className={`fa-solid fa-chevron-down text-brand transition-transform ${
              open ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </span>
      </button>
      {open ? (
        <div className="px-1 pb-6">
          <ExtrasStepContent kind={step.kind} />
        </div>
      ) : null}
    </div>
  );
}

function BuilderBody() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <CamerasStep />

      <div className="mt-8">
        {steps.map((step) => (
          <CollapsibleStep key={step.id} step={step} />
        ))}
      </div>

      <div className="mt-10">
        <OrderSummary />
      </div>
    </main>
  );
}

export function SecurityBuilder() {
  return (
    <SystemProvider>
      <BuilderBody />
    </SystemProvider>
  );
}
