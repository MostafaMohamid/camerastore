"use client";

import type { Product } from "./data";
import { QuantityStepper } from "./quantity-stepper";

type CameraCardProps = {
  product: Product;
  selectedColor: string;
  /** Quantity of the currently selected variant. */
  quantity: number;
  /** Total quantity across all variants (drives the selected highlight). */
  totalQuantity: number;
  onColorChange: (color: string) => void;
  onQuantityChange: (quantity: number) => void;
};

export function CameraCard({
  product,
  selectedColor,
  quantity,
  totalQuantity,
  onColorChange,
  onQuantityChange,
}: CameraCardProps) {
  const isSelected = totalQuantity > 0;

  return (
    <div
      className={`relative flex h-full flex-col rounded-xl border bg-card p-3 transition-colors ${
        isSelected ? "border-brand ring-1 ring-brand" : "border-border"
      }`}
    >
      {product.badge ? (
        <span className="absolute left-3 top-3 z-10 rounded-md bg-brand px-2 py-1 text-[11px] font-semibold text-brand-foreground">
          {product.badge}
        </span>
      ) : null}

      <div className="mb-3 flex h-40 items-center justify-center overflow-hidden rounded-lg">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="h-full w-full object-contain"
        />
      </div>

      <h3 className="font-display text-base font-semibold leading-snug text-foreground">
        {product.name}
      </h3>

      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
        {product.description}{" "}
        <a
          href="#"
          className="font-medium text-link underline underline-offset-2"
        >
          Learn More
        </a>
      </p>

      {/* Color options */}
      {product.colors.length > 0 ? (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {product.colors.map((color) => {
            const active = color.name === selectedColor;
            return (
              <button
                key={color.name}
                type="button"
                onClick={() => onColorChange(color.name)}
                className={`flex items-center gap-1.5 rounded-md border px-2 py-1 text-xs transition-colors ${
                  active
                    ? "border-foreground text-foreground"
                    : "border-border text-muted-foreground hover:border-foreground/40"
                }`}
              >
                <span
                  className="h-3.5 w-3.5 rounded-full border border-black/10"
                  style={{ backgroundColor: color.swatch }}
                  aria-hidden="true"
                />
                {color.name}
              </button>
            );
          })}
        </div>
      ) : null}

      {/* Price + stepper */}
      <div className="mt-auto flex flex-wrap items-center justify-between gap-y-2 pt-4">
        <QuantityStepper
          value={quantity}
          onChange={onQuantityChange}
          label={`${product.name} quantity`}
        />
        <div className="flex items-baseline gap-1.5 text-sm">
          {product.originalPrice ? (
            <span className="text-price-strike line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          ) : null}
          <span className="font-semibold text-foreground">
            ${product.price.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}
